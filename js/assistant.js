/* مساعد المذاكرة — دردشة بتجاوب من مادة الموقع */
(() => {
  "use strict";

  const css = `
.ai-fab{position:fixed;bottom:5.2rem;inset-inline-start:1rem;z-index:60;display:flex;align-items:center;gap:.45rem;
 background:linear-gradient(135deg,#1d4ed8,#0ea5e9);color:#fff;border:none;border-radius:999px;padding:.6rem 1rem;
 font:inherit;font-weight:800;font-size:.92rem;box-shadow:0 6px 22px rgba(14,165,233,.35);cursor:pointer}
.ai-panel{position:fixed;inset-inline-start:1rem;bottom:5.2rem;z-index:61;width:min(26rem,calc(100vw - 2rem));height:min(34rem,calc(100dvh - 8rem));
 display:flex;flex-direction:column;background:var(--bg-soft,#162033);border:1px solid rgba(148,163,184,.25);border-radius:1rem;overflow:hidden;
 box-shadow:0 18px 50px rgba(0,0,0,.45);font-family:'Cairo','IBM Plex Sans Arabic','Noto Color Emoji',sans-serif}
.ai-panel[hidden]{display:none}
.ai-head{display:flex;align-items:center;justify-content:space-between;padding:.7rem .9rem;border-bottom:1px solid rgba(148,163,184,.2);font-weight:800}
.ai-head small{display:block;font-weight:600;opacity:.7;font-size:.72rem}
.ai-close{background:none;border:none;color:inherit;font-size:1.3rem;cursor:pointer;line-height:1}
.ai-log{flex:1;overflow-y:auto;padding:.8rem;display:flex;flex-direction:column;gap:.6rem}
.ai-msg{max-width:88%;padding:.55rem .75rem;border-radius:.9rem;font-size:.9rem;line-height:1.75;white-space:pre-wrap;word-break:break-word}
.ai-msg.user{align-self:flex-start;background:#1d4ed8;color:#fff;border-end-start-radius:.2rem}
.ai-msg.bot{align-self:flex-end;background:rgba(148,163,184,.14);border-end-end-radius:.2rem}
.ai-msg.bot.err{background:rgba(220,38,38,.12);border:1px solid rgba(220,38,38,.35)}
.ai-mic.on{background:#dc2626;color:#fff;animation:aimic 1.2s ease-in-out infinite}
@keyframes aimic{50%{opacity:.65}}
.ai-speak{display:inline-flex;align-items:center;justify-content:center;width:1.9rem;height:1.9rem;margin:.35rem 0 0;padding:0;border:none;border-radius:50%;background:rgba(148,163,184,.22);color:inherit;cursor:pointer}
.ai-speak.on{background:#16a34a;color:#fff}
.ai-speak svg{pointer-events:none}
.ai-msg img{max-width:100%;border-radius:.5rem;margin-bottom:.35rem;display:block}
.ai-hint{text-align:center;opacity:.65;font-size:.78rem;margin:.4rem 0}
.ai-typing{align-self:flex-end;opacity:.7;font-size:.85rem;padding:.3rem .6rem}
.ai-form{display:flex;align-items:flex-end;gap:.45rem;padding:.6rem;border-top:1px solid rgba(148,163,184,.2)}
.ai-form textarea{flex:1;resize:none;max-height:6rem;background:rgba(148,163,184,.1);border:1px solid rgba(148,163,184,.25);
 border-radius:.7rem;color:inherit;font:inherit;font-size:.9rem;padding:.5rem .65rem}
.ai-form button{border:none;border-radius:.7rem;padding:.55rem .7rem;font:inherit;font-weight:800;cursor:pointer}
.ai-send{background:#16a34a;color:#fff}
.ai-attach{background:rgba(148,163,184,.15);color:inherit}
.ai-thumb{display:flex;align-items:center;gap:.4rem;padding:.35rem .6rem;font-size:.75rem;opacity:.85}
.ai-thumb img{height:2.2rem;border-radius:.35rem}
@media (max-width:480px){.ai-panel{inset-inline-start:.5rem;bottom:4.8rem;width:calc(100vw - 1rem);height:calc(100dvh - 7rem)}.ai-fab{bottom:4.8rem}}
`;

  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  const fab = document.createElement("button");
  fab.className = "ai-fab";
  fab.type = "button";
  fab.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8" width="16" height="11" rx="3.5"/><path d="M12 8V4.5"/><circle cx="12" cy="3.6" r="1.1" fill="currentColor"/><circle cx="9" cy="13" r="1.3" fill="currentColor"/><circle cx="15" cy="13" r="1.3" fill="currentColor"/><path d="M2 12.5v3M22 12.5v3"/></svg> اسأل Bahaa AI';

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
      <input type="file" accept="image/*" hidden>
      <input type="file" accept="image/*" capture="environment" hidden class="ai-camfile">
      <button type="button" class="ai-attach ai-cam" title="صوّر السؤال بالكاميرا"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></button>
      <button type="button" class="ai-attach" title="أرفق صورة سؤال"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg></button>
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

  function currentCourse() {
    const m = location.hash.match(/^#c\/([a-z-]+)\//);
    return m ? m[1] : null;
  }
  // ---------- قراءة الرد بصوت عالي (صوت المتصفح ar-EG، من غير أي كوتا) ----------
  const SPK = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
  const STOPI = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>';
  const canSpeak = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  const speakText = (t) => String(t).replace(/\n*[^\n]*📚\s*المصدر[\s\S]*$/u, "").replace(/[*_#`>]+/g, " ")
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, " ").replace(/\s+/g, " ").trim();
  function pickVoice() {
    const vs = speechSynthesis.getVoices().filter((v) => /^ar/i.test(v.lang));
    if (!vs.length) return null;
    const female = /female|laila|leila|salma|hoda|zariyah|mariam|amira|noura|fatima|sara|مريم|ليلى|سلمى/i;
    const male = /majed|maged|naayf|hamed|tarik|tareq|ahmed|male|مجد|طارق|حامد/i;
    const score = (v) => (/EG/i.test(v.lang) ? 4 : 0) + (male.test(v.name) ? 3 : 0) - (female.test(v.name) ? 3 : 0) + (v.localService ? 0 : 0.5);
    return vs.sort((a, b) => score(b) - score(a))[0];
  }
  let speakingBtn = null;
  function stopSpeak() { if (curAudio) { curAudio.pause(); curAudio = null; } if (canSpeak) speechSynthesis.cancel(); if (speakingBtn) { speakingBtn.classList.remove("on"); speakingBtn.innerHTML = SPK; speakingBtn = null; } }
  const AUDIO = new Map(); // نص → data URL (كاش في الجلسة)
  let curAudio = null;
  function fallbackSpeak(btn, text) {
    if (!canSpeak) return stopSpeak();
    const u = new SpeechSynthesisUtterance(speakText(text));
    const v = pickVoice();
    u.lang = v ? v.lang : "ar-EG"; if (v) u.voice = v;
    u.rate = 0.95; u.pitch = 0.9;
    u.onend = u.onerror = () => { if (speakingBtn === btn) stopSpeak(); };
    speechSynthesis.speak(u);
  }
  async function toggleSpeak(btn, text) {
    if (speakingBtn === btn) return stopSpeak();
    stopSpeak();
    speakingBtn = btn; btn.classList.add("on"); btn.innerHTML = STOPI;
    const clean = speakText(text);
    try {
      let url = AUDIO.get(clean);
      if (!url) {
        const r = await fetch("/api/tts", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: clean }) });
        const j = await r.json();
        if (!r.ok || !j.audio) throw new Error("tts");
        url = "data:audio/wav;base64," + j.audio; AUDIO.set(clean, url);
      }
      if (speakingBtn !== btn) return; // اتوقف وهو بيحمّل
      curAudio = new Audio(url);
      curAudio.onended = () => { if (speakingBtn === btn) stopSpeak(); };
      await curAudio.play();
    } catch (e) {
      if (speakingBtn === btn) fallbackSpeak(btn, text);
    }
  }
  if (canSpeak) speechSynthesis.getVoices();
  function addMsg(cls, text, imgUrl) {
    const d = document.createElement("div");
    d.className = "ai-msg " + cls;
    if (imgUrl) { const im = document.createElement("img"); im.src = imgUrl; d.appendChild(im); }
    d.appendChild(document.createTextNode(text));
    if (canSpeak && cls === "bot" && !d.dataset.nospeak && speakText(text).length > 1) {
      const b = document.createElement("button");
      b.type = "button"; b.className = "ai-speak"; b.title = "اسمع الرد"; b.setAttribute("aria-label", "اسمع الرد"); b.innerHTML = SPK;
      b.addEventListener("click", () => toggleSpeak(b, text));
      d.appendChild(document.createElement("br")); d.appendChild(b);
    }
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }
  function welcome() {
    if (log.children.length) return;
    addMsg("bot welcome", "أهلاً بيك! اسألني أي حاجة، تعريف، قانون، مسألة، أو ابعت صورة السؤال. بجاوب من المادة وبقولك المصدر.");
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

  // ---------- إملاء بالصوت (SpeechRecognition، ar-EG) ----------
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const micBtn = panel.querySelector(".ai-mic");
  if (SR && micBtn) {
    micBtn.hidden = false;
    let rec = null, base = "";
    const stopMic = () => { if (rec) { try { rec.stop(); } catch (e) {} } };
    const micOff = () => { micBtn.classList.remove("on"); rec = null; };
    micBtn.addEventListener("click", () => {
      if (rec) return stopMic();
      if (typeof stopSpeak === "function") stopSpeak();
      base = ta.value.trim();
      const r = new SR();
      r.lang = "ar-EG"; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
      r.onresult = (ev) => {
        let t = "";
        for (let k = 0; k < ev.results.length; k++) t += ev.results[k][0].transcript;
        ta.value = (base ? base + " " : "") + t.trim();
        ta.dispatchEvent(new Event("input", { bubbles: true }));
      };
      r.onerror = (ev) => {
        micOff();
        if (ev.error === "not-allowed" || ev.error === "service-not-allowed") addMsg("bot err", "المايك مش مسموح. فعّل إذن المايك للموقع من إعدادات المتصفح وجرّب تاني.");
      };
      r.onend = () => { micOff(); ta.focus(); };
      try { rec = r; r.start(); micBtn.classList.add("on"); } catch (e) { micOff(); }
    });
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = ta.value.trim();
    if (!msg && !imgData) return;
    addMsg("user", msg || "جاوب على السؤال اللي في الصورة", imgData && imgData.url);
    ta.value = "";
    const payload = { message: msg, course: currentCourse(), image: imgData ? { data: imgData.data, mime: imgData.mime } : null };
    imgData = null; thumb.hidden = true;
    typing.hidden = false;
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.reply) addMsg("bot", j.reply);
      else addMsg("bot err", j.message || "حصلت مشكلة مؤقتة، جرّب تاني");
    } catch {
      addMsg("bot err", "مفيش نت أو السيرفر مش متاح دلوقتي — جرّب تاني بعد شوية");
    } finally { typing.hidden = true; }
  });
})();

