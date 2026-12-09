/* مساعد المذاكرة — دردشة بتجاوب من مادة الموقع */
(() => {
  "use strict";

  const css = `
.ai-fab{position:fixed;bottom:5.2rem;inset-inline-start:1rem;z-index:60;transition:transform .2s;display:flex;align-items:center;gap:.45rem;
 background:linear-gradient(135deg,#1d4ed8,#0ea5e9);color:#fff;border:none;border-radius:999px;padding:.6rem 1rem;
 font:inherit;font-weight:800;font-size:.92rem;box-shadow:0 6px 22px rgba(14,165,233,.35);cursor:pointer}
.ai-panel{position:fixed;inset-inline-start:1rem;bottom:5.2rem;z-index:61;width:min(26rem,calc(100vw - 1rem));height:min(36rem,calc(100dvh - 7rem));max-height:calc(100dvh - 6rem);
 display:flex;flex-direction:column;background:var(--bg-soft,#162033);border:1px solid rgba(148,163,184,.25);border-radius:1rem;overflow:hidden;
 box-shadow:0 18px 50px rgba(0,0,0,.45);font-family:'Cairo','IBM Plex Sans Arabic','Noto Color Emoji',sans-serif}
.ai-panel[hidden]{display:none}
.ai-head{display:flex;align-items:center;justify-content:space-between;padding:.7rem .9rem;border-bottom:1px solid rgba(148,163,184,.2);font-weight:800}
.ai-head small{display:block;font-weight:600;opacity:.7;font-size:.72rem}
.ai-close{background:none;border:none;color:inherit;font-size:1.3rem;cursor:pointer;line-height:1}
.ai-log{flex:1;overflow-y:auto;padding:.8rem;display:flex;flex-direction:column;gap:.6rem}
.ai-msg{max-width:92%;overflow-wrap:anywhere;padding:.55rem .75rem;border-radius:.9rem;font-size:.9rem;line-height:1.75;white-space:pre-wrap;word-break:break-word}
.ai-msg.user{align-self:flex-start;background:#1d4ed8;color:#fff;border-end-start-radius:.2rem}
.ai-msg.bot{align-self:flex-end;background:rgba(148,163,184,.14);border-end-end-radius:.2rem}
.ai-msg.bot.err{background:rgba(220,38,38,.12);border:1px solid rgba(220,38,38,.35)}
.ai-mic.on{background:#dc2626;color:#fff;animation:aimic 1.2s ease-in-out infinite}
@keyframes aimic{50%{opacity:.65}}
.ai-msg img{max-width:100%;border-radius:.5rem;margin-bottom:.35rem;display:block}
.ai-hint{text-align:center;opacity:.65;font-size:.78rem;margin:.4rem 0}
.ai-typing{align-self:flex-end;opacity:.7;font-size:.85rem;padding:.3rem .6rem}
.ai-form{display:flex;flex-wrap:wrap;align-items:center;gap:.45rem;padding:.55rem .6rem;border-top:1px solid rgba(148,163,184,.2)}
.ai-form textarea{order:-1;flex:1 1 100%;min-width:0;width:100%;box-sizing:border-box;resize:none;min-height:2.7rem;max-height:9rem;overflow-y:auto;background:rgba(148,163,184,.1);border:1px solid rgba(148,163,184,.25);
 border-radius:.7rem;color:inherit;font:inherit;font-size:1rem;line-height:1.6;padding:.5rem .7rem}
.ai-form button{border:none;font:inherit;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}
.ai-form .ai-attach{width:2.5rem;height:2.5rem;padding:0;border-radius:50%;flex:0 0 auto}
.ai-send{background:#16a34a;color:#fff;margin-inline-start:auto;height:2.5rem;padding:0 1.3rem;border-radius:999px}
.ai-attach{background:rgba(148,163,184,.15);color:inherit}
.ai-thumb{display:flex;align-items:center;gap:.4rem;padding:.35rem .6rem;font-size:.75rem;opacity:.85}
.ai-thumb img{height:2.2rem;border-radius:.35rem}
@media (max-width:480px){.ai-panel{inset-inline-start:.5rem;inset-inline-end:.5rem;bottom:4.8rem;width:auto;height:calc(100dvh - 6.5rem)}.ai-fab{bottom:7.4rem}}
@media (max-width:340px){.ai-fab{padding:.55rem .8rem;font-size:.82rem}.ai-form .ai-attach{width:2.3rem;height:2.3rem}.ai-send{padding:0 1rem}}
@media (min-width:900px){.ai-panel{width:28rem;height:min(40rem,calc(100dvh - 8rem))}}
`;

  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  const fab = document.createElement("button");
  fab.className = "ai-fab";
  fab.type = "button";
  fab.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8" width="16" height="11" rx="3.5"/><path d="M12 8V4.5"/><circle cx="12" cy="3.6" r="1.1" fill="currentColor"/><circle cx="9" cy="13" r="1.3" fill="currentColor"/><circle cx="15" cy="13" r="1.3" fill="currentColor"/><path d="M2 12.5v3M22 12.5v3"/></svg> اسأل Bahaa AI';

  // لما الفوتر يظهر، الزرار يطلع فوقه بدل ما يغطيه
  function liftFab() {
    const foot = document.querySelector(".foot");
    if (!foot || !fab.isConnected) return;
    fab.style.transform = "";
    const f = foot.getBoundingClientRect();
    const b = fab.getBoundingClientRect();
    if (f.height && f.top < window.innerHeight && b.bottom > f.top - 8) {
      fab.style.transform = "translateY(" + -Math.round(b.bottom - f.top + 8) + "px)";
    }
  }
  window.addEventListener("scroll", liftFab, { passive: true });
  window.addEventListener("resize", liftFab);
  setInterval(liftFab, 800);

  const panel = document.createElement("section");
  panel.className = "ai-panel";
  panel.hidden = true;
  panel.setAttribute("aria-label", "Bahaa AI");
  panel.innerHTML = `
    <div class="ai-head">
      <div>Bahaa AI<small>بيجاوب من المقررات وبيقولك لو الإجابة من بره المادة</small></div>
      <button type="button" class="ai-close" aria-label="قفل">×</button>
    </div>
    <div class="ai-log"></div>
    <div class="ai-typing" hidden>بيفكر…</div>
    <div class="ai-thumb" hidden></div>
    <form class="ai-form">
      <input type="file" accept="application/pdf,.pdf,.doc,.docx,.ppt,.pptx,.txt,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" hidden>
      <input type="file" accept="image/*" capture="environment" hidden class="ai-camfile">
      <button type="button" class="ai-attach ai-cam" title="صوّر السؤال بالكاميرا"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></button>
      <button type="button" class="ai-attach" title="أرفق صورة أو ملف PDF" aria-label="أرفق صورة أو ملف PDF"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg></button>
      <button type="button" class="ai-attach ai-mic" title="اتكلم بدل ما تكتب" aria-label="اتكلم بدل ما تكتب" hidden><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8"/></svg></button>
      <textarea rows="1" placeholder="اكتب سؤالك في أي مادة…"></textarea>
      <button type="submit" class="ai-send">ابعت</button>
    </form>`;

  document.body.appendChild(fab);
  document.body.appendChild(panel);

  const log = panel.querySelector(".ai-log");
  const typing = panel.querySelector(".ai-typing");
  const form = panel.querySelector(".ai-form");
  const ta = form.querySelector("textarea");
  const file = form.querySelector("input[type=file]");
  const thumb = panel.querySelector(".ai-thumb");
  let imgData = null;
  const hist = []; // آخر الرسايل لسياق المحادثة وتعليمات المصدر
  let lastSources = [];

  function currentCourse() {
    const m = location.hash.match(/^#c\/([a-z-]+)\//);
    return m ? m[1] : null;
  }
  function addMsg(cls, text, imgUrl) {
    const d = document.createElement("div");
    d.className = "ai-msg " + cls;
    if (imgUrl) { const im = document.createElement("img"); im.src = imgUrl; d.appendChild(im); }
    d.appendChild(document.createTextNode(text));
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }
  function welcome() {
    if (log.children.length) return;
    addMsg("bot", "أهلاً بيك! اسألني أي حاجة، تعريف، قانون، مسألة، أو ابعت صورة السؤال. بجاوب من المادة وبقولك المصدر.");
    const c = currentCourse();
    if (c) { const h = document.createElement("div"); h.className = "ai-hint"; h.textContent = "هجاوب في سياق المادة اللي انت فاتحها دلوقتي"; log.appendChild(h); }
  }

  fab.addEventListener("click", () => { panel.hidden = !panel.hidden; if (!panel.hidden) { welcome(); ta.focus(); } });
  panel.querySelector(".ai-close").addEventListener("click", () => { panel.hidden = true; });

  const camFile = panel.querySelector(".ai-camfile");
  panel.querySelector(".ai-attach:not(.ai-cam)").addEventListener("click", () => file.click());
  panel.querySelector(".ai-cam").addEventListener("click", () => camFile.click());
  const onPick = (inp) => {
    const f = inp.files[0];
    if (!f) return;
    if (f.type === "application/pdf" || /\.pdf$/i.test(f.name)) {
      if (f.size > 3 * 1024 * 1024) { addMsg("bot err", "ملف الـ PDF كبير (أكتر من ٣ ميجا). قسّمه أو ابعت الصفحات المهمة بس."); inp.value = ""; return; }
      const rp = new FileReader();
      rp.onload = () => {
        imgData = { data: String(rp.result).split(",")[1], mime: "application/pdf", url: null, name: f.name };
        thumb.hidden = false; thumb.innerHTML = "";
        const s2 = document.createElement("span"); s2.textContent = "ملف PDF جاهز: " + f.name.slice(0, 40) + " (ابعت سؤالك)"; thumb.appendChild(s2);
      };
      rp.readAsDataURL(f); inp.value = "";
      return;
    }
    if (!/^image\//.test(f.type)) { addMsg("bot err", "الملف ده مش مدعوم لسه. ابعته PDF (أو صوّر الصفحة بالكاميرا)."); inp.value = ""; return; }
    const rd = new FileReader();
    rd.onload = () => {
      const im = new Image();
      im.onload = () => {
        const max = 1024, sc = Math.min(1, max / Math.max(im.width, im.height));
        const cv = document.createElement("canvas");
        cv.width = Math.round(im.width * sc); cv.height = Math.round(im.height * sc);
        cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height);
        imgData = { data: cv.toDataURL("image/jpeg", 0.8).split(",")[1], mime: "image/jpeg", url: cv.toDataURL("image/jpeg", 0.8) };
        thumb.hidden = false;
        thumb.innerHTML = "";
        const t = document.createElement("img"); t.src = imgData.url; thumb.appendChild(t);
        const s = document.createElement("span"); s.textContent = "الصورة جاهزة — ابعت سؤالك"; thumb.appendChild(s);
      };
      im.src = rd.result;
    };
    rd.readAsDataURL(f);
    inp.value = "";
  };
  file.addEventListener("change", () => onPick(file));
  camFile.addEventListener("change", () => onPick(camFile));

  // ---------- إملاء بالصوت (SpeechRecognition، ar-EG) مستمر لحد ما الطالب يدوس إيقاف ----------
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const micBtn = panel.querySelector(".ai-mic");
  const grow = () => { ta.style.height = "auto"; ta.style.height = Math.min(ta.scrollHeight + 2, Math.round(window.innerHeight * 0.3), 144) + "px"; };
  ta.addEventListener("input", grow);
  const joinTxt = (...p) => p.map((x) => String(x || "").trim()).filter(Boolean).join(" ");
  // دمج النتايج النهائية: بيشيل التكرار التراكمي اللي بيحصل في أندرويد كروم
  const mergeFinals = (list) => {
    const out = [];
    for (let t of list) {
      t = String(t || "").trim();
      if (!t) continue;
      const last = out[out.length - 1];
      if (last && t.startsWith(last)) out[out.length - 1] = t;
      else if (last && last.endsWith(t)) continue;
      else out.push(t);
    }
    return out.join(" ");
  };
  let resetMic = () => {};
  if (SR && micBtn) {
    micBtn.hidden = false;
    let gotAny = false, rec = null, active = false, base = "", committed = "", sessFinal = "", fastEnds = 0, startedAt = 0;
    const render = (interim) => { ta.value = joinTxt(base, committed, sessFinal, interim); grow(); ta.scrollTop = ta.scrollHeight; };
    const finish = () => { active = false; micBtn.classList.remove("on"); micBtn.setAttribute("aria-pressed", "false"); rec = null; ta.focus(); };
    const stopMic = () => { active = false; if (rec) { try { rec.stop(); } catch (e) {} } };
    resetMic = () => { active = false; base = ""; committed = ""; sessFinal = ""; if (rec) { try { rec.abort(); } catch (e) {} } finish(); };
    const begin = () => {
      const r = new SR();
      r.lang = "ar-EG"; r.continuous = true; r.interimResults = true; r.maxAlternatives = 1;
      sessFinal = "";
      r.onresult = (ev) => {
        gotAny = true; const fin = []; let interim = "";
        for (let k = 0; k < ev.results.length; k++) {
          const res = ev.results[k];
          if (res.isFinal) fin.push(res[0].transcript); else interim += res[0].transcript;
        }
        sessFinal = mergeFinals(fin);
        render(interim.trim());
      };
      r.onerror = (ev) => {
        if (ev.error === "not-allowed" || ev.error === "service-not-allowed") {
          active = false;
          if (gotAny) return; // اشتغل قبل كده في نفس الضغطة: الخطأ جاي من إعادة تشغيل الجلسة، مش من الإذن
          addMsg("bot err", "المايك مش مسموح. فعّل إذن المايك للموقع من إعدادات المتصفح وجرّب تاني.");
        } else if (ev.error === "audio-capture") { active = false; addMsg("bot err", "مفيش مايك شغال على الجهاز."); }
      };
      r.onend = () => {
        committed = joinTxt(committed, sessFinal); sessFinal = "";
        if (!active) { render(""); return finish(); }
        // لسه الطالب ما وقفش: كمّل في جلسة جديدة (المتصفح بيقفل بعد سكوت)
        fastEnds = Date.now() - startedAt < 700 ? fastEnds + 1 : 0;
        if (fastEnds >= 3) { render(""); return finish(); }
        setTimeout(() => { if (active) { try { startedAt = Date.now(); rec = begin(); } catch (e) { finish(); } } }, 150);
      };
      r.start();
      return r;
    };
    micBtn.addEventListener("click", () => {
      if (active) return stopMic();
      base = ta.value.trim(); committed = ""; sessFinal = ""; fastEnds = 0; gotAny = false;
      try { active = true; startedAt = Date.now(); rec = begin(); micBtn.classList.add("on"); micBtn.setAttribute("aria-pressed", "true"); }
      catch (e) { active = false; rec = null; }
    });
    ta.addEventListener("input", (e) => { if (active && e.isTrusted) stopMic(); });
  } else { ta.addEventListener("input", grow); }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = ta.value.trim();
    if (!msg && !imgData) return;
    addMsg("user", (imgData && imgData.mime === "application/pdf" ? "[PDF: " + imgData.name + "]\n" : "") + (msg || (imgData && imgData.mime === "application/pdf" ? "اشرحلي الملف ده" : "جاوب على السؤال اللي في الصورة")), imgData && imgData.url);
    resetMic(); ta.value = ""; ta.style.height = "auto";
    const payload = { message: msg || (imgData && imgData.mime === "application/pdf" ? "اشرحلي الملف ده" : ""), course: currentCourse(), history: hist.slice(-6), lastSources, image: imgData ? { data: imgData.data, mime: imgData.mime } : null };
    hist.push({ role: "user", text: String(msg || "").slice(0, 500) });
    imgData = null; thumb.hidden = true;
    typing.hidden = false;
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.reply) { addMsg("bot", j.reply); hist.push({ role: "bot", text: String(j.reply).slice(0, 500) }); if (!j.keepSources) lastSources = Array.isArray(j.sources) ? j.sources.slice(0, 6) : []; if (hist.length > 12) hist.splice(0, hist.length - 12); }
      else addMsg("bot err", j.message || "حصلت مشكلة مؤقتة، جرّب تاني");
    } catch {
      addMsg("bot err", "مفيش نت أو السيرفر مش متاح دلوقتي — جرّب تاني بعد شوية");
    } finally { typing.hidden = true; }
  });
})();

