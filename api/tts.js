// /api/tts — قراءة الرد بصوت رجالي بالعامية المصرية (Gemini TTS). لو فشل، الواجهة بترجع لصوت المتصفح.
const HITS = new Map();
function limited(ip) {
  const now = Date.now(), win = 60 * 60 * 1000, max = 30;
  const arr = (HITS.get(ip) || []).filter((t) => now - t < win);
  if (arr.length >= max) { HITS.set(ip, arr); return true; }
  arr.push(now); HITS.set(ip, arr);
  if (HITS.size > 5000) HITS.clear();
  return false;
}
function wav(pcm, rate) {
  const h = Buffer.alloc(44);
  h.write("RIFF", 0); h.writeUInt32LE(36 + pcm.length, 4); h.write("WAVEfmt ", 8);
  h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22);
  h.writeUInt32LE(rate, 24); h.writeUInt32LE(rate * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34);
  h.write("data", 36); h.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([h, pcm]);
}
const MODEL = () => process.env.TTS_MODEL || "gemini-2.5-flash-preview-tts";
const VOICE = () => process.env.TTS_VOICE || "Achird";
module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ error: "method" });
  const ip = (req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "?";
  if (limited(ip)) return res.status(429).json({ error: "quota" });
  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = {}; } }
  const text = String(body?.text || "").replace(/\n*[^\n]*📚\s*المصدر[\s\S]*$/u, "").replace(/[*_#`>]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 700);
  if (!text) return res.status(400).json({ error: "empty" });
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return res.status(503).json({ error: "nokey" });
  const prompt = "اقرأ الكلام ده بصوت شاب مصري ودود، بالعامية المصرية اللي بتتقال في الكلام العادي مش بالفصحى، بإيقاع طبيعي ومريح، وانطق الكلمات زي ما المصريين بينطقوها:\n\n" + text;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 25000);
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL()}:generateContent`, {
      method: "POST", signal: ctrl.signal,
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE() } } } }
      })
    });
    if (!r.ok) return res.status(r.status === 429 ? 429 : 502).json({ error: "upstream" });
    const j = await r.json();
    const d = j.candidates?.[0]?.content?.parts?.find((p) => p.inlineData)?.inlineData;
    if (!d || !d.data) return res.status(502).json({ error: "empty" });
    const rate = Number((/rate=(\d+)/.exec(d.mimeType || "") || [])[1]) || 24000;
    return res.status(200).json({ audio: wav(Buffer.from(d.data, "base64"), rate).toString("base64"), mime: "audio/wav" });
  } catch { return res.status(502).json({ error: "upstream" }); }
  finally { clearTimeout(timer); }
};
