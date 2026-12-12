// /api/chat — مساعد المذاكرة: يجاوب من مادة الموقع بس، بمصدر كل إجابة.
// Vercel serverless (Node 18+). Env: GEMINI_API_KEY (required), CHAT_MODELS (optional, comma-separated).
const { readFileSync } = require("fs");
const path = require("path");

let KB = null;
function loadKB() {
  if (!KB) KB = JSON.parse(readFileSync(path.join(__dirname, "knowledge.json"), "utf8")).chunks;
  return KB;
}

// ---------- Arabic-aware retrieval ----------
const norm = (s) => String(s || "")
  .replace(/[ً-ٰٟـ]/g, "")
  .replace(/[أإآٱ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/ؤ/g, "و").replace(/ئ/g, "ي")
  .replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
  .toLowerCase();
const stem = (t) => (t.length > 4 ? t.replace(/^(وال|بال|لل|ال|و(?=..))/, "") : t);
// سوابق الفعل المضارع (ب/ي/ت/ن): «أحفظ / تتحفظ / بنحفظ» توصل لـ«حفظ»
const deverb = (t) => { let w = t; for (let i = 0; i < 2; i++) if (w.length > 3) w = w.replace(/^[بتين]/, ""); return w; };
const tok = (s) => norm(s).split(/[^ء-غف-ي٠-٩a-z0-9]+/i).filter((t) => t.length > 1).map(stem);
const STOP = new Set(["في", "من", "الي", "علي", "عن", "ما", "هو", "هي", "ده", "دي", "ايه", "يعني", "اللي", "بين", "كل", "ازاي", "ليه", "امتي", "هل", "لو", "ولا", "ولا", "the", "is", "are", "of", "and", "or", "in", "on", "to"]);

let SCORED = null; // [{c, toks:Set}]
function index() {
  if (SCORED) return SCORED;
  SCORED = loadKB().map((c) => ({ c, toks: tok(c.ref + " " + c.courseName + " " + c.text), title: norm(c.ref + " " + c.source) }));
  return SCORED;
}
function scoreOne(q, pool) {
  const out = [];
  for (const x of pool) {
    const titleTxt = x.title;
    let s = 0;
    for (const t of q) {
      let n = 0, n2 = 0;
      const t2 = deverb(t);
      for (const w of x.toks) {
        if (w === t || w.startsWith(t) || t.startsWith(w)) { n++; continue; }
        if (t2 !== t) { const w2 = deverb(w); if (w === t2 || w2 === t2 || w.startsWith(t2) || t2.startsWith(w2)) n2++; }
      }
      if (n) s += Math.min(n, 4) * (t.length > 3 ? 2 : 1);
      if (n2) s += Math.min(n2, 3);
      // عنوان الجزء بيقول الموضوع، فمطابقته إشارة أقوى من مجرد ورود الكلمة في النص
      if (t.length > 2 && (titleTxt.includes(t) || (t2.length > 2 && titleTxt.includes(t2)))) s += 2;
    }
    if (x.c.kind === "oral" || x.c.kind === "question") s *= 1.15;
    // أجزاء «الخطة» و«المحتويات» عامة وبتمطش أي سؤال؛ بتفضل موجودة لكن مش بتسبق المحتوى
    if (x.c.kind === "plan" || x.c.kind === "outline") s *= 0.85;
    if (s > 0) out.push([s, x.c]);
  }
  out.sort((a, b) => b[0] - a[0]);
  return out;
}
function pick(out) {
  const picked = [];
  let total = 0;
  for (const [, c] of out) {
    if (picked.length >= 5 || total + c.text.length > 6000) break;
    picked.push(c); total += c.text.length;
  }
  return picked;
}
// المقرر اللي الطالب ذكره بالاسم في سؤاله (بيغلب على المقرر المفتوح)
function detectCourse(message) {
  const m = norm(message);
  let best = null;
  for (const x of index()) {
    const c = x.c; if (best && best.course === c.course) continue;
    const n = norm(c.courseName);
    if (n.length >= 4 && m.includes(n) && (!best || n.length > best.len)) best = { course: c.course, len: n.length };
  }
  return best ? best.course : null;
}
const OVERVIEW = /(اهم|مهم|نقاط|اذاكر|مذاكر|مطلوب|منهج|المقرر|خطه|ملخص|اراجع|مراجع|الشفوي|الامتحان|ببدا|ابدا)/;
function retrieve(query, course, message) {
  const mention = detectCourse(message || query);
  if (mention) course = mention;
  const q = tok(query).filter((t) => !STOP.has(t));
  const pool = index();
  const inCourse = course ? pool.filter((x) => x.c.course === course) : pool;
  const nq = norm(message || query);
  // أسئلة «أذاكر إيه / أهم النقاط»: خطة المقرر ومحتويات محاضراته
  if (course && OVERVIEW.test(nq)) {
    const ov = inCourse.filter((x) => x.c.kind === "plan" || x.c.kind === "outline").map((x) => x.c);
    const topic = q.length ? scoreOne(q, inCourse.filter((x) => x.c.kind !== "plan" && x.c.kind !== "outline")) : [];
    const got = [...ov.filter((c) => c.kind === "plan"), ...ov.filter((c) => c.kind === "outline")].slice(0, 6);
    if (got.length) {
      let total = 0; const picked = [];
      for (const c of [...got, ...pick(topic.filter((r) => r[0] >= WEAK_SCORE)).slice(0, 2)]) { if (picked.length >= 6 || total + c.text.length > 7000) break; picked.push(c); total += c.text.length; }
      return picked;
    }
  }
  if (!q.length) return [];
  let out = scoreOne(q, inCourse);
  if ((!out.length || out[0][0] < WEAK_SCORE) && course) out = scoreOne(q, pool); // مفيش في المقرر المفتوح: دوّر في باقي المقررات
  if (!out.length || out[0][0] < WEAK_SCORE) return [];
  return pick(out);
}

// تنضيف حروف لاتينية شاردة لاصقة في الحروف العربية (عيب معروف في مخرجات الموديل)
const KEEP_LATIN = new Set(["ph","ec","sar","esp","cec","om","gps","gis","ndvi","nir","rgb","mss","tm","etm","spot","cm","mm","km","ha","ds","dem","tin","lai","ir","uv","co","no","ca","mg","na","fe","zn","mn","cu","bod","cod","do"]);
// تنضيف حروف لاتينية أو رموز غريبة شاردة جوه أو لاصقة في الكلمات العربية (عيب معروف في مخرجات الموديل)
function cleanStray(t) {
  return String(t || "")
    .replace(/[\u0250-\u02AF\u1D00-\u1DBF\uFFFD\u0400-\u04FF\u0E00-\u0E7F\u0900-\u097F\u3040-\u30FF\u3400-\u9FFF\uAC00-\uD7AF]/g, "")
    // حرف لاتيني (1 إلى 3) لاصق في حرف عربي من أي جهة، ومش مصطلح معروف
    .replace(/([\u0600-\u06FF])([A-Za-z]{1,3})(?![A-Za-z0-9])/g, (m, a, l) => KEEP_LATIN.has(l.toLowerCase()) ? m : a)
    .replace(/(?<![A-Za-z0-9])([A-Za-z]{1,3})(?=[\u0600-\u06FF])/g, (m, l) => KEEP_LATIN.has(l.toLowerCase()) ? m : "");
}
const WEAK_SCORE = 6;
const CHAT_RE = /^[\s\p{P}\p{S}]*(سلام|السلام عليكم|سلام عليكم|السلام عليكم ورحمه الله|السلام عليكم ورحمة الله|اهلا|أهلا|اهلا بيك|مرحبا|هاي|هلا|صباح الخير|مساء الخير|شكرا|شكرًا|تسلم|تسلم ايدك|تسلم إيدك|الله يبارك فيك|ميرسي|جزاك الله خيرا|ازيك|إزيك|عامل ايه|عامل إيه|hi|hello|hey|thanks|thank you)[\s\p{P}\p{S}\w]{0,12}$/iu;
const isChat = (m) => m.length <= 40 && CHAT_RE.test(m);
const stripSource = (t) => t.replace(/\n*[^\n]*📚\s*المصدر[\s\S]*$/u, "").trim();

// ---------- rate limiting (best-effort, per warm instance) ----------
const HITS = new Map();
function limited(ip) {
  const now = Date.now(), win = 60 * 60 * 1000, max = 40;
  const arr = (HITS.get(ip) || []).filter((t) => now - t < win);
  if (arr.length >= max) { HITS.set(ip, arr); return true; }
  arr.push(now); HITS.set(ip, arr);
  if (HITS.size > 5000) HITS.clear();
  return false;
}

// ---------- Gemini ----------
const MODELS = () => (process.env.CHAT_MODELS || "gemini-3.5-flash-lite,gemini-3.1-flash-lite,gemma-4-27b-it").split(",").map((s) => s.trim()).filter(Boolean);
const DOWN_MSG = "لحظة واحدة، بشمهندس بهاء بيعمل تحديث للتطبيق";
const QUOTA_MSG = "الكوتا المجانية خلصت النهاردة جرّب تاني بعد منتصف الليل، أو اسأل من الكروت والأسئلة اللي على الموقع.";

async function askGemini(model, apiKey, sys, userText, image, opts = {}) {
  const parts = [{ text: userText }];
  if (image && image.data) parts.push({ inlineData: { mimeType: image.mime || "image/jpeg", data: image.data } });
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), opts.timeout || 25000);
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      signal: ctrl.signal,
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: sys }] },
        contents: [{ role: "user", parts }],
        generationConfig: Object.assign({ temperature: opts.temp ?? 0.3, maxOutputTokens: opts.max || 900 }, opts.json ? { responseMimeType: "application/json" } : {})
      })
    });
    if (!r.ok) {
      const body = await r.text().catch(() => "");
      const e = new Error("gemini " + r.status);
      e.status = r.status; e.body = body.slice(0, 300);
      throw e;
    }
    const j = await r.json();
    const txt = (j.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("").trim();
    if (!txt) { const e = new Error("empty"); e.status = 0; throw e; }
    return txt;
  } finally { clearTimeout(timer); }
}

// ---------- ورقة أسئلة: استخراج الأسئلة، استرجاع لكل سؤال، ومصدر لكل إجابة ----------
const parseObj = (t) => {
  try { const o = JSON.parse(t); return o && typeof o === "object" ? o : null; } catch {}
  const m = String(t).match(/\{[\s\S]*\}/);
  if (m) { try { const o = JSON.parse(m[0]); return o && typeof o === "object" ? o : null; } catch {} }
  return null;
};
const parseJSON = (t) => {
  try { return JSON.parse(t); } catch {}
  const m = String(t).match(/\[[\s\S]*\]/);
  if (m) { try { return JSON.parse(m[0]); } catch {} }
  return null;
};
async function extractQuestions(apiKey, image, message) {
  const sys = "انت بتقرا ورقة أسئلة أو رسالة طالب وبتطلّع نص كل سؤال مستقل فيها. رجّع JSON فقط: مصفوفة نصوص (ماكس ١٠). كل عنصر هو نص سؤال كامل زي ما هو مكتوب (بالعربي أو الإنجليزي) من غير إجابة. لو فيه سؤال واحد بس رجّع مصفوفة فيها عنصر واحد. لو مفيش أسئلة رجّع [].";
  const txt = (message ? "رسالة الطالب:\n" + message : "(الأسئلة في الملف المرفق)");
  for (const model of MODELS()) {
    if (image && /gemma/i.test(model)) continue;
    try {
      const out = await askGemini(model, apiKey, sys, txt, image, { json: true, max: 1500, temp: 0, timeout: 20000 });
      const arr = parseJSON(out);
      if (Array.isArray(arr)) return arr.map((x) => String(x).trim()).filter((x) => x.length > 3).slice(0, 10);
    } catch (e) { /* next model */ }
  }
  return [];
}
const SRC_OFF = /(من غير|بدون|مش عايز|مش عاوز|مش محتاج|بلاش|متجيبش|ماتجيبش|بطل|شيل)\s*(ال)?(مصدر|مصادر|المصدر|المصادر)/;
const SRC_ON = /(هات|هاتلي|هات لي|عايز|عاوز|محتاج|اديني|قولي|قول لي|ورّيني|ورني|اذكر|رجّع|رجع)\s*(ال)?(مصدر|مصادر|المصدر|المصادر)/;
const looksMulti = (m) => m.length > 150 && (m.match(/[؟?]/g) || []).length >= 2;

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ error: "method" });

  const ip = (req.headers["x-forwarded-for"] || "").split(",")[0].trim() || req.socket?.remoteAddress || "?";
  if (limited(ip)) return res.status(429).json({ error: "quota", message: "وصلت للحد المسموح في الساعة خد نفس وارجع بعد شوية." });

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = {}; } }
  const message = String(body?.message || "").slice(0, 2000).trim();
  const course = index().some((x) => x.c.course === body?.course) ? body.course : null;
  const imMime = String(body?.image?.mime || "image/jpeg");
  const okMime = /^image\/(jpeg|png|webp|heic|heif)$/.test(imMime) || imMime === "application/pdf";
  const image = body?.image && typeof body.image.data === "string" && okMime && body.image.data.length < 4_200_000
    ? { data: body.image.data, mime: imMime } : null;
  if (!message && !image) return res.status(400).json({ error: "empty", message: "اكتب سؤالك الأول 🙂" });

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return res.status(200).json({ reply: DOWN_MSG, sources: [] });

  // ---- لو فيه ملف أو رسالة طويلة: طلّع الأسئلة الأول عشان نسترجع لكل سؤال لوحده
  // ---- تعليمات المصدر: آخر تعليمة في المحادثة هي اللي تمشي
  const history = Array.isArray(body?.history) ? body.history.slice(-6).map((h) => ({ role: h && h.role === "bot" ? "bot" : "user", text: String((h && h.text) || "").slice(0, 500) })) : [];
  const lastSources = Array.isArray(body?.lastSources) ? body.lastSources.slice(0, 6).map((x) => String(x).slice(0, 200)) : [];
  let wantSources = true;
  for (const t of [message, ...history.filter((h) => h.role === "user").map((h) => h.text).reverse()]) {
    if (SRC_OFF.test(t)) { wantSources = false; break; }
    if (SRC_ON.test(t)) { wantSources = true; break; }
  }
  if (!image && message.length <= 40 && (SRC_ON.test(message) || SRC_OFF.test(message))) {
    if (SRC_OFF.test(message)) return res.status(200).json({ reply: "تمام، من غير مصادر من دلوقتي. قول «هات المصدر» لو عايزه تاني.", sources: [], keepSources: true });
    return res.status(200).json({
      reply: lastSources.length ? "المصدر بتاع الإجابة اللي فاتت:\n📚 " + lastSources.join("\n📚 ") : "الإجابة اللي فاتت مكانتش مبنية على جزء من المادة، فمفيش مصدر ليها.",
      sources: lastSources, keepSources: true
    });
  }
  let qList = [];
  if (image || looksMulti(message)) qList = await extractQuestions(apiKey, image, message);
  const multi = qList.length >= 2;
  let chunks = [];
  let perQ = []; // لكل سؤال: الأجزاء المطابقة بتاعته هو بس
  if (multi) {
    let budget = 9000;
    perQ = qList.map((q) => {
      const got = retrieve(q, course, q).slice(0, 3).filter((c) => { if (budget - c.text.length < 0) return false; budget -= c.text.length; return true; });
      return got;
    });
    chunks = [...new Set(perQ.flat())];
  } else {
    const q1 = qList.length === 1 ? qList[0] : (message || "اشرح اللي في الصورة");
    chunks = (!image && isChat(message)) ? [] : retrieve(q1, course, message);
  }
  const ctx = chunks.map((c, i) => `[${i + 1}] (${c.courseName} — ${c.source})\n${c.text}`).join("\n\n---\n\n");
  const sys = [
    "انت مساعد مذاكرة لطلبة قسم الأراضي والمياه. بتجاوب بالعامية المصرية البسيطة في الشرح والتقديم، لكن التعريفات والقوانين والنصوص الدراسية بتتحفظ حرفية زي ما هي في المادة.",
    "أهم قاعدة: لو فيه مادة مرفقة مطابقة، جاوب منها وحافظ على النصوص الدراسية حرفيًا، واكتب سطر المصدر.",
    "لو مفيش مادة مطابقة والسؤال دراسي: ابدأ بجملة قصيرة طبيعية بالعامية زي «دورت لك في المقررات الموجودة ومالقيتش إجابة على السؤال ده، بس عموماً…» (غيّر الصياغة كل مرة ومتبقاش حرفي)، وبعدها اديله إجابة عامة مختصرة وذكية من معرفتك، وقول بوضوح إنها من خارج المادة، وبدون أي سطر مصدر. ممنوع تذكر اسم مقرر معين أو عدد المقررات (المنصة بتزيد مقررات)، قول «المقررات الموجودة» بس. لو مش متأكد من معلومة قول كده بحذر ومتجزمش، ومتخترعش أرقام أو نصوص.",
    "أسلوب الكلام: مختصر ومباشر وودود — ده تطبيق مذاكرة مش شات ترفيهي. الهزار خفيف جدًا ونادر (مش في كل رد، ومش أكتر من سطر)، وممنوع تمامًا في أي رد فيه شرح أو معلومة دراسية. لو الطالب جاد أو مستعجل كون جاد ومباشر. متبدأش الرد بترحيب أو تعليق شخصي — ادخل في الموضوع على طول. متستخدمش إيموجي إلا لو هو استخدمها، وبحد أقصى واحد وبندرة. لو الكلام برّه المذاكرة رد رد قصير ومهذب في جملة، ورجّعه للمذاكرة بلطف. لا تسخر منه ولا تعلّق بتعليقات ثقيلة.",
    "اكتب بالحروف العربية بس، من غير أي حرف لاتيني أو رمز غريب جوه الكلمات العربية. الحروف اللاتينية بس للمصطلحات الإنجليزية والرموز العلمية والوحدات المكتوبة كاملة وبشكل صحيح (زي pH وNDVI وcm).",
    "لو الطالب بعت صورة: اقرأ اللي فيها (سؤال، مسألة، جدول) وجاوب عليه من المادة.",
    "لو الطالب بعت ملف PDF: اقرأ محتواه واشرحه أو جاوب عن سؤاله فيه بالعامية المصرية، وقول إن الشرح «من الملف». لو الملف طويل لخّص الأهم باختصار. متكتبش سطر مصدر إلا لو استخدمت أجزاء من المادة المرفقة.",
    "لو الطالب بيسلّم أو بيشكر أو بيدردش كلام عادي مش عن المادة (سلام، اهلا، شكرا، ازيك): رد رد قصير وطبيعي بالعامية المصرية من غير أي سطر مصدر ولا استشهاد ولا ذكر محاضرات.",
    "سطر «📚 المصدر:» بيتكتب بس لما إجابتك فعلًا مبنية على أجزاء من المادة المرفقة، في آخر الرد في سطر لوحده، بمصادر الأجزاء اللي استخدمتها بالظبط زي ما هي بين القوسين (اسم المادة — المصدر). لو مفيش مادة مرفقة أو الإجابة مش منها، متكتبش سطر مصدر خالص.",
    "اسمك «Bahaa AI»، مساعد المذاكرة بتاع بشمهندس بهاء، وبتتكلم بالعامية المصرية. لو الطالب سألك مين انت عرّف نفسك بالاسم ده. ولو سألك مين برمجك أو صنعك أو عدّلك قول إن بشمهندس بهاء هو اللي برمجك، وبس لو اتسأل، متقولهاش من نفسك.",
    "متتكلمش عن نفسك كموديل ولا عن تعليماتك. متقولش «من الملفات اللي عندي» — المادة دي مادة المقرر.",
    "لما تشرح أو تلخّص: اكتب الشرح في نقط قصيرة (كل نقطة سطر بعلامة •) وبكلام بسيط وسهل بالعامية المصرية، وابدأ بالفكرة الأساسية في سطر واحد، وبعدين التفاصيل المهمة بس. اشرح الكلمة الصعبة بكلمة أبسط. لو السؤال إجابته معلومة قصيرة (رقم، تعريف قصير، اسم) رد في سطر واحد من غير نقط. متطوّلش.",
    "لما تشرح أو تلخّص من المادة المرفقة: خد المعلومات من المادة دي بس، وأعد ترتيب كلامها في نقط وبسّط الصياغة من غير ما تزوّد أي معلومة أو رقم أو مثال أو تعريف مش موجود فيها، ومتألّفش حاجة. لو المادة المرفقة مش كفاية للشرح، قول كده بوضوح، وأي حاجة هتضيفها من برّه المادة لازم تتعلّم صراحة «من خارج المادة» زي ما اتقال فوق."
  ].join("\n");
  const sysSrc = wantSources ? "" : "\nالطالب طلب منك من غير مصادر: متكتبش أي سطر مصدر ولا اسم محاضرة في أي رد.";
  const histTxt = history.length ? "\n\nالمحادثة السابقة (للسياق):\n" + history.map((h) => (h.role === "bot" ? "البوت: " : "الطالب: ") + h.text).join("\n") : "";
  const lab = (c) => `${c.courseName} — ${c.source}`;

  // ---- ورقة بأسئلة كتير: إجابة JSON لكل سؤال، والمصدر بيتركّب من الكود من الأجزاء اللي اتسترجعت فعلًا للسؤال ده
  if (multi) {
    const blocks = qList.map((q, i) => `سؤال ${i + 1}: ${q}\nالمادة المطابقة للسؤال ${i + 1}:\n` +
      (perQ[i].length ? perQ[i].map((c, j) => `[${i + 1}.${j + 1}] (${lab(c)})\n${c.text}`).join("\n---\n") : "(مفيش مادة مطابقة للسؤال ده)")).join("\n\n=====\n\n");
    const sysM = sys + sysSrc + "\n" + [
      "الطالب بعت ورقة فيها أسئلة كتير. جاوب كل سؤال لوحده من المادة المطابقة له هو بس (مش من مادة سؤال تاني).",
      "رجّع JSON فقط: مصفوفة عناصرها {\"n\": رقم السؤال, \"answer\": الإجابة بالعامية المصرية باختصار, \"used\": [معرّفات الأجزاء اللي اعتمدت عليها فعلًا في الإجابة دي، زي \"2.1\"]}.",
      "في used حط بس معرّفات من نفس كتلة السؤال. لو الإجابة مش مبنية على جزء مطابق خلّي used مصفوفة فاضية وقول في الإجابة إنها من خارج المادة وبحذر. ممنوع تحط معرّف مش مستخدم.",
      "متكتبش سطر مصدر جوه answer، المصدر بيتضاف لوحده."
    ].join("\n");
    const userM = `الأسئلة والمادة المطابقة لكل واحد:\n\n${blocks}${histTxt}`;
    for (const model of MODELS()) {
      if (image && /gemma/i.test(model)) continue;
      try {
        const out = await askGemini(model, apiKey, sysM, userM, image, { json: true, max: 3500, timeout: 40000 });
        const arr = parseJSON(out);
        if (!Array.isArray(arr) || !arr.length) continue;
        const used = new Set();
        const parts = qList.map((q, i) => {
          const it = arr.find((x) => Number(x && x.n) === i + 1) || arr[i] || {};
          const ids = (Array.isArray(it.used) ? it.used : []).map(String);
          const good = [];
          ids.forEach((id) => {
            const m = /^(\d+)\.(\d+)$/.exec(id.trim());
            if (m && Number(m[1]) === i + 1 && perQ[i][Number(m[2]) - 1]) { const c = perQ[i][Number(m[2]) - 1]; if (!good.includes(c)) good.push(c); }
          });
          good.forEach((c) => used.add(lab(c)));
          const srcLine = !wantSources ? "" : good.length ? "📚 المصدر: " + good.map(lab).join(" | ") : "(مفيش جزء مطابق في المادة للسؤال ده، الإجابة من خارج المادة)";
          return `${i + 1}) ${String(it.answer || "ملقيتش إجابة للسؤال ده").trim()}` + (srcLine ? "\n" + srcLine : "");
        });
        return res.status(200).json({ reply: cleanStray(parts.join("\n\n")), sources: wantSources ? [...used] : [] });
      } catch (e) { continue; }
    }
    // لو فشل الوضع ده، كمّل بالوضع العادي تحت
  }

  const userText = `سؤال الطالب: ${message || "(سؤال في الصورة المرفقة)"}\n\nالمادة المتاحة للإجابة:\n${ctx || "(لا توجد مادة مطابقة. لو الرسالة سؤال دراسي اتبع قاعدة «مفيش مادة مطابقة»: قول إنك دورت ومالقيتش وجاوب باختصار من خارج المادة بحذر. لو تحية أو كلام عادي رد طبيعي.)"}`;

  // الرد + الأجزاء اللي استخدمها فعلًا: المصدر بيتحسب من اللي اتقال إنه اتستخدم، مش من كل اللي اتجاب
  const sysS = sys + sysSrc + "\n" + [
    "رجّع JSON فقط بالشكل ده: {\"answer\": \"الرد بالعامية المصرية\", \"used\": [أرقام الأجزاء اللي اعتمدت عليها فعلًا من المادة المتاحة]}.",
    "لو الرد مش مبني على أي جزء من المادة (تحية، هزار، كلام عادي، سؤال توضيحي، أو إجابة من معرفتك) خلّي used مصفوفة فاضية [].",
    "ممنوع تكتب سطر مصدر أو 📚 جوه answer — المصدر بيتضاف من الكود لوحده."
  ].join("\n");
  let lastErr = null;
  for (const model of MODELS()) {
    if (image && /gemma/i.test(model)) continue; // صور تحتاج موديل بين
    try {
      const out = await askGemini(model, apiKey, sysS, userText + histTxt, image, { json: true });
      const j = parseObj(out);
      const ans = j && typeof j.answer === "string" ? j.answer.trim() : "";
      if (!ans) { const e = new Error("badjson"); e.status = 0; throw e; }
      const usedIdx = [...new Set((Array.isArray(j.used) ? j.used : []).map((n) => Number(n)).filter((n) => Number.isInteger(n) && n >= 1 && n <= chunks.length))];
      let reply = stripSource(ans) || ans;
      let sources = usedIdx.map((n) => `${chunks[n - 1].courseName} — ${chunks[n - 1].source}`);
      if (!wantSources || !usedIdx.length) sources = [];
      return res.status(200).json({ reply: cleanStray(reply), sources });
    } catch (e) {
      lastErr = e;
      continue;
    }
  }
  // احتياطي: لو الموديلات ما رجّعتش JSON صالح، رد نصي عادي من غير أي مصدر (أسلم من مصدر غلط)
  for (const model of MODELS()) {
    if (image && /gemma/i.test(model)) continue;
    try {
      let reply = await askGemini(model, apiKey, sys + sysSrc + "\nمتكتبش أي سطر مصدر في الرد ده.", userText + histTxt, image);
      reply = stripSource(reply) || reply;
      return res.status(200).json({ reply: cleanStray(reply), sources: [] });
    } catch (e) { lastErr = e; continue; }
  }
  return res.status(200).json({ reply: DOWN_MSG, sources: [] });
};

