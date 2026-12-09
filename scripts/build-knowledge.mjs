// Builds api/knowledge.json from the course JS files (verbatim study material only).
import { readFileSync, writeFileSync } from "fs";
import vm from "vm";

// كل المقررات المسجلة في registry.js (الاسم من العنوان هناك)
const REG = readFileSync(new URL("../js/courses/registry.js", import.meta.url), "utf8");
const COURSES = [...REG.matchAll(/^      id: "([a-z-]+)",\s*\n\s*title: "([^"]+)"/gm)].map((m) => [m[1], m[2]]);

function stripHtml(s) {
  return String(s || "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|li|tr|h[1-6]|table|ul|ol)>/gi, "\n")
    .replace(/<li>/gi, "• ")
    .replace(/<\/t[dh]>/gi, " | ")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}
const srcOf = (s) => (String(s || "").match(/✅ من ملف[^:\n]*/)?.[0] || "").trim();

const chunks = [];
let cid = 0;
function add(course, courseName, kind, ref, source, text) {
  text = stripHtml(text);
  if (text.length < 15) return;
  if (text.length > 3500) text = text.slice(0, 3500);
  if (!source) source = `من مادة ${courseName}${ref ? " — " + ref : ""}`;
  chunks.push({ id: ++cid, course, courseName, kind, ref: String(ref || ""), source, text });
}

for (const [id, name] of COURSES) {
  const code = readFileSync(new URL(`../js/courses/${id}.js`, import.meta.url), "utf8");
  const captured = {};
  const sandbox = {
    window: { SW: { registerCourse: (d) => { captured[id] = d; } } },
    document: { createElement: () => ({ style: {} }), head: { appendChild() {} } },
    console
  };
  vm.createContext(sandbox);
  try { vm.runInContext(code, sandbox, { timeout: 5000 }); }
  catch (e) { console.error(`FAILED ${id}: ${e.message}`); continue; }
  const d = captured[id];
  if (!d) { console.error(`NOT REGISTERED ${id}`); continue; }

  for (const lec of d.lectures || []) {
    const refM = (lec.title || "").match(/^م[٠-٩0-9]+|^ن[٠-٩0-9]+|^س[٠-٩0-9]+|^S\d+/);
    const refLabel = refM ? refM[0] : String(lec.id);
    const head = `${lec.title || ""}\n${lec.topic || ""}`;
    const secList = lec.sections || [];
    if (secList.length) {
      secList.forEach((s) => add(id, name, "lecture", refLabel, `من ملخص ${(lec.title || refLabel).split(":")[0]} — ${name}${s.title ? " — " + stripHtml(s.title) : ""}`, `${head}\n${stripHtml(s.title)}\n${stripHtml(s.html)}`));
      add(id, name, "outline", refLabel, `من ملخص ${(lec.title || refLabel).split(":")[0]} — ${name}`, `محتويات ${lec.title || refLabel} (أهم النقاط للمذاكرة):\n${secList.map((s) => "• " + stripHtml(s.title)).join("\n")}`);
    } else {
      add(id, name, "lecture", refLabel, `من ملخص ${(lec.title || refLabel).split(":")[0]} — ${name}`, `${head}\n\n${stripHtml(lec.html || lec.body || "")}`);
    }
  }
  // خطة المقرر وأهم نقاط المذاكرة: بتجاوب على «أذاكر إيه / إيه المطلوب»
  const planTxt = (d.plan || []).map((x) => `• ${stripHtml(x.title)}${x.desc ? ": " + stripHtml(x.desc) : ""}`).join("\n");
  const heroTxt = d.hero ? `${stripHtml(d.hero.title || "").replace(/\n+/g, " ")}\n${stripHtml(d.hero.desc || "")}` : "";
  const lecList = (d.lectures || []).map((l) => "• " + stripHtml(l.title || l.id)).join("\n");
  add(id, name, "plan", "خطة", `من خطة مقرر ${name}`, `خطة مذاكرة مقرر ${name} وأهم النقاط المطلوبة:\n${heroTxt}\n${planTxt}\n\nمحاضرات المقرر:\n${lecList}`);
  const oral = d.oral || {};
  for (const grp of Object.values(oral)) {
    for (const x of (grp && grp.qa) || []) {
      add(id, name, "oral", x.tag || "", srcOf(x.a), `سؤال شفوي: ${x.q}\nالإجابة: ${stripHtml(x.a)}`);
    }
  }
  for (const c of d.cards || []) {
    if (c.img && String(c.f).includes("الصورة")) continue; // image-only cards can't ground text chat
    const ref = typeof c.l === "number" ? "م" + c.l : (c.l || "");
    add(id, name, "card", ref, srcOf(c.b), `${stripHtml(c.f)}\n${stripHtml(c.b)}`);
  }
  for (const q of d.questions || []) {
    const opts = Array.isArray(q.o) ? q.o : [];
    const correct = (typeof q.a === "number" && opts[q.a] != null) ? opts[q.a] : (q.a != null ? String(q.a) : "");
    const ref = typeof q.l === "number" ? "م" + q.l : (q.l || "");
    add(id, name, "question", ref, srcOf(q.e), `${stripHtml(q.q)}\nالإجابة: ${stripHtml(correct)}\n${stripHtml(q.e || "")}`);
  }
  for (const c of d.comparisons || []) {
    add(id, name, "compare", c.title || "", "", `${c.title || ""}\n${stripHtml(c.html || c.body || "")}`);
  }
}
writeFileSync(new URL("../api/knowledge.json", import.meta.url), JSON.stringify({ v: 3, chunks }));
const per = {}; for (const c of chunks) per[c.course] = (per[c.course] || 0) + 1;
console.log(`chunks=${chunks.length} bytes=${JSON.stringify({chunks}).length}`, per);
console.log("no-source:", chunks.filter(c=>c.source.startsWith("من مادة")).length);
console.log("html-left:", chunks.filter(c=>/<[a-z]/i.test(c.text)).length);
