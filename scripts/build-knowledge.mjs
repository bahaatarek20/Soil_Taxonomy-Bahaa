// Builds api/knowledge.json from the course JS files (verbatim study material only).
import { readFileSync, writeFileSync } from "fs";
import vm from "vm";

const COURSES = [
  ["soil-survey", "حصر وتصنيف وتقييم الأراضي"],
  ["irrigation", "إدارة الري والصرف"],
  ["pollution", "تلوث البيئة"],
  ["chem-min", "كيمياء ومعادن"],
  ["statistics", "إحصاء"]
];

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
  if (text.length > 4000) text = text.slice(0, 4000);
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
    const refM = (lec.title || "").match(/^م[٠-٩0-9]+|^س[٠-٩0-9]+|^S\d+/);
    const refLabel = refM ? refM[0] : String(lec.id);
    const head = `${lec.title || ""}\n${lec.topic || ""}`;
    const secs = (lec.sections || []).map((s) => `${stripHtml(s.title)}\n${stripHtml(s.html)}`).join("\n\n");
    add(id, name, "lecture", refLabel, `من ملخص محاضرة ${refLabel} — ${name}`, `${head}\n\n${secs}`);
  }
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
writeFileSync(new URL("../api/knowledge.json", import.meta.url), JSON.stringify({ v: 2, chunks }));
const per = {}; for (const c of chunks) per[c.course] = (per[c.course] || 0) + 1;
console.log(`chunks=${chunks.length} bytes=${JSON.stringify({chunks}).length}`, per);
console.log("no-source:", chunks.filter(c=>c.source.startsWith("من مادة")).length);
console.log("html-left:", chunks.filter(c=>/<[a-z]/i.test(c.text)).length);
