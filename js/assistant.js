/* مساعد المذاكرة — دردشة بتجاوب من مادة الموقع */
(() => {
  "use strict";

  const css = `
.ai-fab{position:fixed;bottom:calc(7rem + env(safe-area-inset-bottom));inset-inline-start:0.85rem;z-index:80;
 display:flex;align-items:center;justify-content:center;width:2.6rem;height:2.6rem;padding:0;
 background:linear-gradient(135deg,#1d4ed8,#0ea5e9);color:#fff;border:none;border-radius:999px;
 box-shadow:0 6px 22px rgba(14,165,233,.35);cursor:pointer;
 transition:transform .18s ease,box-shadow .18s ease}
.ai-fab svg{width:1.15rem;height:1.15rem}
.ai-panel{position:fixed;inset-inline-start:1rem;bottom:5.2rem;z-index:61;width:min(26rem,calc(100vw - 1rem));height:min(36rem,calc(100dvh - 7rem));max-height:calc(100dvh - 6rem);
 display:flex;flex-direction:column;background:var(--bg-soft,#162033);color:var(--text,#e2e8f0);border:1px solid rgba(148,163,184,.25);border-radius:1rem;overflow:hidden;
 box-shadow:0 18px 50px rgba(0,0,0,.45);font-family:'Cairo','IBM Plex Sans Arabic','Noto Color Emoji',sans-serif}
.ai-panel[hidden]{display:none}
.ai-head{display:flex;flex-direction:column;align-items:stretch;gap:.2rem;padding:.6rem .9rem .55rem;border-bottom:1px solid rgba(148,163,184,.2);font-weight:800}
.ai-hrow{display:flex;align-items:center;justify-content:space-between;gap:.4rem;min-width:0}
.ai-ttl{font-size:1rem;line-height:1.2;white-space:nowrap}
.ai-sub{display:block;font-weight:600;opacity:.7;font-size:.72rem;line-height:1.4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ai-close{background:none;border:none;color:inherit;font-size:1.3rem;cursor:pointer;line-height:1}
.ai-hactions{display:flex;align-items:center;gap:.15rem}
.ai-hbtn{background:none;border:none;color:inherit;cursor:pointer;padding:.3rem;display:inline-flex;align-items:center;justify-content:center;border-radius:.5rem;opacity:.8;transition:transform .15s,opacity .15s}
.ai-hbtn:hover{opacity:1}
.ai-hbtn:active{transform:scale(.92)}
.ai-log{flex:1;overflow-y:auto;padding:.8rem;display:flex;flex-direction:column;gap:.6rem}
.ai-msg{max-width:92%;overflow-wrap:anywhere;padding:.55rem .75rem;border-radius:.9rem;font-size:.9rem;line-height:1.75;white-space:pre-wrap;word-break:break-word}
.ai-msg.user{align-self:flex-start;background:#1d4ed8;color:#fff;border-end-start-radius:.2rem}
.ai-msg.bot{align-self:flex-end;background:rgba(148,163,184,.14);border-end-end-radius:.2rem}
.ai-msg.bot.err{background:rgba(220,38,38,.12);border:1px solid rgba(220,38,38,.35)}
.ai-src{margin-top:.4rem;font-size:.72rem;opacity:.75;line-height:1.6}
.ai-src b{font-weight:700}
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
.ai-msgwrap{display:flex;flex-direction:column;align-items:flex-end;max-width:100%}
.ai-msgwrap.mine{align-items:flex-start}
.ai-msgwrap .ai-msg{max-width:100%}
.ai-tools{display:flex;gap:.3rem;margin-top:.15rem;padding-inline:.15rem}
.ai-star{background:none;border:none;color:inherit;opacity:.45;padding:.1rem;cursor:pointer;line-height:0;transition:opacity .15s,transform .15s}
.ai-star:hover{opacity:.8}
.ai-star:active{transform:scale(.9)}
.ai-star.on{opacity:1;color:#f59e0b}
.ai-drawer{position:absolute;inset:0;background:var(--bg-soft,#162033);display:flex;flex-direction:column;z-index:4}
.ai-drawer[hidden]{display:none}
.ai-dr-top{display:flex;align-items:center;gap:.4rem;padding:.55rem;border-bottom:1px solid rgba(148,163,184,.18)}
.ai-dr-top input{flex:1;min-width:0;background:rgba(148,163,184,.1);border:1px solid rgba(148,163,184,.25);border-radius:.6rem;color:inherit;font:inherit;font-size:.85rem;padding:.45rem .6rem}
.ai-new{background:#16a34a;color:#fff;border:none;border-radius:.6rem;font:inherit;font-weight:800;font-size:.8rem;padding:.45rem .7rem;cursor:pointer;white-space:nowrap}
.ai-dr-list{flex:1;overflow-y:auto}
.ai-dr-list h4{margin:.7rem .7rem .25rem;font-size:.75rem;opacity:.6;font-weight:800}
.ai-row{display:flex;align-items:center;gap:.4rem;padding:.6rem .7rem;border-bottom:1px solid rgba(148,163,184,.13);cursor:pointer}
.ai-row:active{background:rgba(148,163,184,.12)}
.ai-row .t{flex:1;min-width:0}
.ai-row .t b{display:block;font-size:.85rem;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ai-row .t span{display:block;font-size:.72rem;opacity:.62;margin-top:.15rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ai-del{background:none;border:none;color:inherit;opacity:.45;padding:.35rem;cursor:pointer;flex:0 0 auto;line-height:0}
.ai-del:hover{opacity:.85}
.ai-empty{opacity:.6;font-size:.8rem;text-align:center;padding:1.4rem .8rem;line-height:1.9}
.ai-dr-foot{padding:.5rem .55rem;border-top:1px solid rgba(148,163,184,.18)}
.ai-clear{width:100%;background:none;border:1px solid rgba(220,38,38,.4);color:#e05252;border-radius:.6rem;font:inherit;font-weight:800;font-size:.8rem;padding:.45rem;cursor:pointer}
.ai-undo{position:absolute;inset-inline:0;bottom:0;display:flex;align-items:center;justify-content:space-between;gap:.5rem;padding:.5rem .7rem;background:rgba(15,23,42,.95);color:#fff;font-size:.8rem;z-index:6}
.ai-undo[hidden]{display:none}
.ai-menu{position:absolute;top:2.9rem;inset-inline-end:.6rem;z-index:7;background:var(--bg-soft,#162033);border:1px solid rgba(148,163,184,.3);
 border-radius:.7rem;box-shadow:0 10px 26px rgba(0,0,0,.35);padding:.3rem;display:flex;flex-direction:column;gap:.15rem;min-width:9rem}
.ai-menu[hidden]{display:none}
.ai-menu button{background:none;border:none;color:inherit;font:inherit;font-size:.82rem;font-weight:700;text-align:start;padding:.45rem .6rem;border-radius:.5rem;cursor:pointer}
.ai-menu button:hover{background:rgba(148,163,184,.14)}
.ai-quiz{background:rgba(22,163,74,.14);border:1px solid rgba(22,163,74,.45);color:inherit;font:inherit;font-size:.78rem;font-weight:800;
 border-radius:999px;padding:0 .7rem;height:2.05rem;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;white-space:nowrap;line-height:1}
.ai-quiz-b{height:1.85rem;font-size:.75rem;padding:0 .85rem}
.ai-hbtn{height:2.05rem;width:2.05rem;box-sizing:border-box}
.ai-close{width:1.6rem;display:inline-flex;align-items:center;justify-content:center}
.ai-quiz:active{transform:scale(.96)}
.ai-undo button{background:none;border:none;color:#7dd3fc;font:inherit;font-weight:800;cursor:pointer;padding:.1rem .3rem}
@media (max-width:480px){.ai-panel{inset-inline-start:.5rem;inset-inline-end:.5rem;top:5.9rem;bottom:calc(5.1rem + env(safe-area-inset-bottom));width:auto;height:auto;max-height:none;border-radius:1rem}.ai-panel .ai-log,.ai-panel .ai-msgs{padding-bottom:.4rem}.ai-fab{bottom:calc(4.9rem + env(safe-area-inset-bottom));width:2.6rem;height:2.6rem;padding:0;box-shadow:0 4px 16px rgba(14,165,233,.32)}.ai-fab svg,.ai-fab img{width:1.15rem;height:1.15rem}}
@media (max-width:340px){.ai-fab{padding:.55rem .8rem;font-size:.82rem}.ai-form .ai-attach{width:2.3rem;height:2.3rem}.ai-send{padding:0 1rem}}
@media (min-width:900px){.ai-panel{width:28rem;height:min(40rem,calc(100dvh - 8rem))}}
body.drawer-open .ai-fab{opacity:0;visibility:hidden;pointer-events:none}
.ai-dock-btn{flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.16rem;min-height:48px;padding:.35rem .2rem;border-radius:11px;background:transparent;border:0;font:inherit;font-size:.72rem;font-weight:700;color:var(--muted);cursor:pointer}
.ai-dock-btn svg{width:20px;height:20px}
.ai-dock-btn span{white-space:nowrap}
body.ai-open .ai-dock-btn{color:var(--clay)}
body.ai-open .mob-dock{display:none !important}
body.ai-open .ai-fab{display:none !important}

`;

  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  const fab = document.createElement("button");
  fab.className = "ai-fab";
  fab.setAttribute("aria-label", "اسأل Bahaa AI");
  fab.title = "اسأل Bahaa AI";
  fab.type = "button";
  fab.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8" width="16" height="11" rx="3.5"/><path d="M12 8V4.5"/><circle cx="12" cy="3.6" r="1.1" fill="currentColor"/><circle cx="9" cy="13" r="1.3" fill="currentColor"/><circle cx="15" cy="13" r="1.3" fill="currentColor"/><path d="M2 12.5v3M22 12.5v3"/></svg>';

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
  // الزرار ثابت دايرة صغيرة فوق الشريط — بنعيد حساب مكانه بس لو الفوتر قرب منه
  let fabTick = false;
  function fabSync() {
    fabTick = false;
    liftFab();
  }
  function fabQueue() {
    if (fabTick) return;
    fabTick = true;
    requestAnimationFrame(fabSync);
  }
  window.addEventListener("scroll", fabQueue, { passive: true });
  window.addEventListener("resize", fabQueue);
  fabQueue();

  const ICON = {
    hist: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v4h4"/><path d="M12 8v4l3 2"/></svg>',
    back: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    trash: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"/><path d="M9 7V5h6v2"/><path d="M6 7l1 13h10l1-13"/></svg>',
    star: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.6 9.7l5.8-.8z"/></svg>',
    starOn: '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.6 9.7l5.8-.8z"/></svg>'
  };

  const panel = document.createElement("section");
  panel.className = "ai-panel";
  panel.hidden = true;
  panel.setAttribute("aria-label", "Bahaa AI");
  panel.innerHTML = `
    <div class="ai-head">
      <div class="ai-hrow">
        <span class="ai-ttl">Bahaa AI</span>
        <div class="ai-hactions">
          <button type="button" class="ai-quiz ai-quiz-a" aria-label="امتحني">امتحني</button>
          <button type="button" class="ai-hbtn ai-expbtn" aria-label="تصدير المحادثة" title="تصدير المحادثة"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v11"/><path d="M8 11l4 4 4-4"/><path d="M4 17v3h16v-3"/></svg></button>
          <button type="button" class="ai-hbtn ai-histbtn" aria-label="محادثاتك">${ICON.hist}</button>
          <button type="button" class="ai-close" aria-label="قفل">×</button>
        </div>
      </div>
      <small class="ai-sub">يجاوب على أسئلتك من مقرراتك</small>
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
    </form>
    <div class="ai-drawer" hidden>
      <div class="ai-dr-top">
        <button type="button" class="ai-hbtn ai-drback" aria-label="رجوع">${ICON.back}</button>
        <input type="search" class="ai-dr-search" placeholder="دوّر في محادثاتك…" aria-label="دوّر في محادثاتك">
        <button type="button" class="ai-new">جديد</button>
      </div>
      <div class="ai-dr-list"></div>
      <div class="ai-dr-foot"><button type="button" class="ai-clear">امسح كل المحادثات</button></div>
    </div>
    <div class="ai-menu" hidden>
      <button type="button" data-exp="txt">تصدير كنص (.txt)</button>
      <button type="button" data-exp="pdf">تصدير PDF</button>
    </div>
    <div class="ai-undo" hidden><span class="ai-undo-txt"></span><button type="button" class="ai-undo-btn">رجّع</button></div>`;

  document.body.appendChild(fab);
  document.body.appendChild(panel);

  const dockBtns = [];

  const log = panel.querySelector(".ai-log");
  const typing = panel.querySelector(".ai-typing");
  const form = panel.querySelector(".ai-form");
  const ta = form.querySelector("textarea");
  const file = form.querySelector("input[type=file]");
  const thumb = panel.querySelector(".ai-thumb");
  const drawer = panel.querySelector(".ai-drawer");
  const drList = panel.querySelector(".ai-dr-list");
  const drSearch = panel.querySelector(".ai-dr-search");
  const undoBar = panel.querySelector(".ai-undo");
  let imgData = null;

  /* =========================================================
     المحادثات — تخزين محلي
     ========================================================= */
  const LS = "sw:v2:ai:";
  const MAX_CONVS = 40, MAX_MSGS = 80;
  const rd = (k, d) => { try { const v = localStorage.getItem(LS + k); return v === null ? d : JSON.parse(v); } catch { return d; } };
  const wr = (k, v) => { try { localStorage.setItem(LS + k, JSON.stringify(v)); } catch { /* ممتلئ أو وضع خاص */ } };
  const rm = (k) => { try { localStorage.removeItem(LS + k); } catch { /* ignore */ } };

  const nid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const norm = (s) => String(s || "")
    .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/ؤ/g, "و").replace(/ئ/g, "ي")
    .toLowerCase();

  let convs = rd("convs", []);       // [{id,title,course,updatedAt}]
  let cur = null;                    // {id,title,course,updatedAt,msgs:[],lastSources:[]}

  function loadConv(id) {
    const meta = convs.find((c) => c.id === id);
    if (!meta) return null;
    const msgs = rd("m:" + id, []);
    return { id: meta.id, title: meta.title, course: meta.course, updatedAt: meta.updatedAt, msgs, lastSources: meta.lastSources || [] };
  }
  function saveConv() {
    if (!cur) return;
    const keep = cur.msgs.slice(-MAX_MSGS);
    cur.msgs = keep;
    if (!keep.length) {
      // محادثة فاضية مش بتتحفظ: مفيش صف بيدخل السجل غير لما يبقى فيها كلام
      const i = convs.findIndex((c) => c.id === cur.id);
      if (i !== -1) { convs.splice(i, 1); wr("convs", convs); }
      rm("m:" + cur.id);
      rm("cur");
      return;
    }
    wr("m:" + cur.id, keep);
    const meta = { id: cur.id, title: cur.title || "", course: cur.course || null, updatedAt: cur.updatedAt || Date.now(), lastSources: cur.lastSources || [] };
    const i = convs.findIndex((c) => c.id === cur.id);
    if (i === -1) convs.unshift(meta); else convs[i] = meta;
    convs.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    if (convs.length > MAX_CONVS) {
      convs.slice(MAX_CONVS).forEach((c) => rm("m:" + c.id));
      convs = convs.slice(0, MAX_CONVS);
    }
    wr("convs", convs);
    wr("cur", cur.id);
  }
  function startConv(silent) {
    cur = { id: nid(), title: "", course: currentCourse(), updatedAt: Date.now(), msgs: [], lastSources: [] };
    saveConv();
    renderThread();
    if (!silent) ta.focus();
  }
  function openConv(id) {
    const c = loadConv(id);
    if (!c) return;
    cur = c;
    wr("cur", id);
    renderThread();
    closeDrawer();
  }
  function deleteConv(id) {
    const i = convs.findIndex((c) => c.id === id);
    if (i === -1) return;
    const meta = convs[i];
    const msgs = rd("m:" + id, []);
    convs.splice(i, 1);
    wr("convs", convs);
    rm("m:" + id);
    if (cur && cur.id === id) { const next = convs[0]; if (next) openConv(next.id); else startConv(true); }
    renderDrawer();
    showUndo("اتمسحت: " + (meta.title || "محادثة"), () => {
      convs.splice(i, 0, meta);
      convs.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
      wr("convs", convs);
      wr("m:" + id, msgs);
      renderDrawer();
      if (!cur || !cur.msgs.length) openConv(id);
    });
  }
  function deleteAll() {
    const snapshot = convs.map((c) => ({ meta: c, msgs: rd("m:" + c.id, []) }));
    convs.forEach((c) => rm("m:" + c.id));
    convs = [];
    wr("convs", convs);
    startConv(true);
    renderDrawer();
    showUndo("اتمسحت كل المحادثات", () => {
      snapshot.forEach((s) => wr("m:" + s.meta.id, s.msgs));
      convs = snapshot.map((s) => s.meta);
      wr("convs", convs);
      renderDrawer();
      if (snapshot[0]) openConv(snapshot[0].meta.id);
    });
  }

  let undoTimer = 0, undoFn = null;
  function showUndo(txt, fn) {
    undoFn = fn;
    undoBar.querySelector(".ai-undo-txt").textContent = txt;
    undoBar.hidden = false;
    clearTimeout(undoTimer);
    undoTimer = setTimeout(() => { undoBar.hidden = true; undoFn = null; }, 6000);
  }
  undoBar.querySelector(".ai-undo-btn").addEventListener("click", () => {
    const fn = undoFn;
    undoFn = null; undoBar.hidden = true; clearTimeout(undoTimer);
    if (fn) fn();
  });

  function currentCourse() {
    const m = location.hash.match(/^#c\/([a-z-]+)(?:\/|$)/);
    return m ? m[1] : null;
  }

  /* =========================================================
     عرض الرسايل
     ========================================================= */
  const fmtWhen = (ts) => {
    try {
      return new Date(ts).toLocaleString("ar-EG", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
    } catch { return ""; }
  };

  function bubble(m) {
    const wrap = document.createElement("div");
    wrap.className = "ai-msgwrap" + (m.r === "user" ? " mine" : "");
    const d = document.createElement("div");
    d.className = "ai-msg " + (m.r === "user" ? "user" : m.r === "err" ? "bot err" : "bot");
    if (m.img) { const im = document.createElement("img"); im.src = m.img; d.appendChild(im); }
    d.appendChild(document.createTextNode(m.t || ""));
    wrap.appendChild(d);
    if (m.r === "bot" && m.src && m.src.length) {
      const s = document.createElement("div");
      s.className = "ai-src";
      s.textContent = "📚 " + m.src.join(" | ");
      d.appendChild(s);
    }
    if (m.r !== "user") {
      const tools = document.createElement("div");
      tools.className = "ai-tools";
      const b = document.createElement("button");
      b.type = "button";
      b.className = "ai-star" + (m.star ? " on" : "");
      b.innerHTML = m.star ? ICON.starOn : ICON.star;
      b.setAttribute("aria-label", m.star ? "شيل النجمة" : "ثبّت الإجابة");
      b.addEventListener("click", () => {
        m.star = !m.star;
        b.className = "ai-star" + (m.star ? " on" : "");
        b.innerHTML = m.star ? ICON.starOn : ICON.star;
        saveConv();
      });
      tools.appendChild(b);
      wrap.appendChild(tools);
    }
    return wrap;
  }

  function renderThread() {
    log.innerHTML = "";
    const msgs = cur ? cur.msgs : [];
    if (!msgs.length) {
      addMsg("bot", "أهلاً بيك، عندك أي سؤال؟");
      return;
    }
    msgs.forEach((m) => log.appendChild(bubble(m)));
    log.scrollTop = log.scrollHeight;
  }

  function addMsg(cls, text, imgUrl, extra) {
    const d = document.createElement("div");
    d.className = "ai-msg " + cls;
    if (imgUrl) { const im = document.createElement("img"); im.src = imgUrl; d.appendChild(im); }
    d.appendChild(document.createTextNode(text));
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }

  /* =========================================================
     سجل المحادثات
     ========================================================= */
  function renderDrawer() {
    const q = norm(drSearch.value.trim());
    drList.innerHTML = "";
    const pinned = [];
    convs.forEach((c) => rd("m:" + c.id, []).forEach((m) => { if (m.star && m.r !== "user") pinned.push({ c, m }); }));
    if (pinned.length) {
      const h = document.createElement("h4");
      h.textContent = "المثبتة";
      drList.appendChild(h);
      pinned.slice(0, 20).forEach(({ c, m }) => {
        drList.appendChild(row(c, m.t, "من: " + (c.title || "محادثة")));
      });
    }
    const h2 = document.createElement("h4");
    h2.textContent = q ? "نتايج البحث" : "كل المحادثات";
    drList.appendChild(h2);
    let shown = 0;
    convs.forEach((c) => {
      const msgs = rd("m:" + c.id, []);
      let sub = fmtWhen(c.updatedAt);
      if (q) {
        const hit = msgs.find((m) => norm(m.t).includes(q));
        if (!norm(c.title).includes(q) && !hit) return;
        if (hit) sub = String(hit.t).slice(0, 70);
      }
      shown++;
      drList.appendChild(row(c, c.title || "محادثة جديدة", sub));
    });
    if (!shown) {
      const e = document.createElement("div");
      e.className = "ai-empty";
      e.textContent = q ? "مفيش حاجة بالكلام ده في محادثاتك" : "لسه مفيش محادثات محفوظة";
      drList.appendChild(e);
    }
  }

  function row(c, title, sub) {
    const r = document.createElement("div");
    r.className = "ai-row";
    const t = document.createElement("div");
    t.className = "t";
    const b = document.createElement("b");
    b.textContent = title;
    const s = document.createElement("span");
    s.textContent = sub;
    t.appendChild(b); t.appendChild(s);
    r.appendChild(t);
    const del = document.createElement("button");
    del.type = "button";
    del.className = "ai-del";
    del.setAttribute("aria-label", "امسح المحادثة");
    del.innerHTML = ICON.trash;
    del.addEventListener("click", (e) => { e.stopPropagation(); deleteConv(c.id); });
    r.appendChild(del);
    r.addEventListener("click", () => openConv(c.id));
    return r;
  }

  function openDrawer() { drawer.hidden = false; drSearch.value = ""; renderDrawer(); }
  function closeDrawer() { drawer.hidden = true; }

  let clearArmed = 0;
  const clearBtn = panel.querySelector(".ai-clear");
  clearBtn.addEventListener("click", () => {
    if (!convs.length) return;
    if (!clearArmed) {
      clearArmed = setTimeout(() => { clearArmed = 0; clearBtn.textContent = "امسح كل المحادثات"; }, 4000);
      clearBtn.textContent = "متأكد؟ اضغط تاني";
      return;
    }
    clearTimeout(clearArmed); clearArmed = 0;
    clearBtn.textContent = "امسح كل المحادثات";
    deleteAll();
  });

  panel.querySelector(".ai-histbtn").addEventListener("click", openDrawer);
  panel.querySelector(".ai-drback").addEventListener("click", closeDrawer);
  panel.querySelector(".ai-new").addEventListener("click", () => { startConv(); closeDrawer(); });
  let searchT = 0;
  drSearch.addEventListener("input", () => { clearTimeout(searchT); searchT = setTimeout(renderDrawer, 120); });

  /* =========================================================
     إرسال
     ========================================================= */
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
    const rd2 = new FileReader();
    rd2.onload = () => {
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
      im.src = rd2.result;
    };
    rd2.readAsDataURL(f);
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

  function toggleAI() {
    panel.hidden = !panel.hidden;
    document.body.classList.toggle("ai-open", !panel.hidden);
    if (!panel.hidden) {
      if (!cur) { const last = convs[0] ? loadConv(convs[0].id) : null; if (last) cur = last; else startConv(true); }
      renderThread();
      ta.focus();
    }
  }
  fab.addEventListener("click", toggleAI);
  dockBtns.forEach((b) => b.addEventListener("click", toggleAI));
  panel.querySelector(".ai-close").addEventListener("click", () => { panel.hidden = true; document.body.classList.remove("ai-open"); });


  /* =========================================================
     وضع «امتحني» - بيسأل عن المقرر الأول، ومبيمتحنش في كل المقررات
     ========================================================= */
  let quiz = null;

  async function startQuiz(courseId, courseName) {
    if (!cur) startConv(true);
    closeDrawer();
    typing.hidden = false;
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "quiz-start", course: courseId || currentCourse(), courseName: courseName || "" }) });
      const j = await r.json().catch(() => ({}));
      if (j && j.askCourse) {
        quiz = { askCourse: true };
        addMsg("bot", String(j.reply || "في مقرر إيه؟"));
        return;
      }
      if (j && j.question) {
        quiz = { chunkId: j.chunkId, course: j.course };
        const m = { r: "bot", t: "سؤال من " + j.courseName + ":\n" + j.question + "\n\nاكتب إجابتك وأنا أصححها.", src: [], star: false, ts: Date.now() };
        cur.msgs.push(m); cur.updatedAt = Date.now(); saveConv();
        log.appendChild(bubble(m)); log.scrollTop = log.scrollHeight;
        return;
      }
      addMsg("bot err", (j && j.message) || "مش عارف أبدأ امتحان دلوقتي، جرّب تاني.");
    } catch {
      addMsg("bot err", "مفيش نت أو السيرفر مش متاح دلوقتي - جرّب تاني بعد شوية");
    } finally { typing.hidden = true; }
  }

  panel.querySelectorAll(".ai-quiz").forEach((b) => b.addEventListener("click", () => startQuiz(null)));


  /* =========================================================
     تصدير المحادثة — نص أو PDF (من غير أي مكتبة، طباعة المتصفح)
     ========================================================= */
  const expMenu = panel.querySelector(".ai-menu");

  function convLines() {
    const out = [];
    (cur ? cur.msgs : []).forEach((m) => {
      if (!m.t) return;
      out.push((m.r === "user" ? "الطالب: " : "Bahaa AI: ") + String(m.t));
      if (m.src && m.src.length) out.push("المصدر: " + m.src.join(" | "));
      out.push("");
    });
    return out;
  }

  function exportTxt() {
    const head = "Bahaa AI - " + (cur && cur.title ? cur.title : "محادثة") + "\n" + new Date().toLocaleString("ar-EG") + "\n\n";
    const txt = head + convLines().join("\n");
    const blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "bahaa-ai-" + new Date().toISOString().slice(0, 10) + ".txt";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  function exportPdf() {
    const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
    const rows = (cur ? cur.msgs : []).filter((m) => m.t).map((m) =>
      '<div class="m ' + (m.r === "user" ? "u" : "b") + '"><div class="w">' + (m.r === "user" ? "الطالب" : "Bahaa AI") + "</div>" +
      '<div class="t">' + esc(m.t) + "</div>" +
      (m.src && m.src.length ? '<div class="s">المصدر: ' + esc(m.src.join(" | ")) + "</div>" : "") + "</div>").join("");
    const html = '<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>' +
      esc(cur && cur.title ? cur.title : "محادثة") + '</title><style>' +
      "@page{size:A4;margin:16mm}body{font-family:'Cairo','IBM Plex Sans Arabic',sans-serif;color:#0f172a;margin:0}" +
      "h1{font-size:16pt;margin:0 0 2mm}.meta{font-size:9pt;color:#555;margin-bottom:6mm}" +
      ".m{margin:0 0 4mm;padding:3mm 4mm;border-radius:3mm;border:1px solid #dbe3ec;page-break-inside:avoid}" +
      ".m.u{background:#eef4ff;border-color:#c9d8f5}.m.b{background:#f7fafc}" +
      ".w{font-size:8.5pt;font-weight:700;color:#475569;margin-bottom:1mm}" +
      ".t{font-size:11pt;line-height:1.9;white-space:pre-wrap}" +
      ".s{font-size:8.5pt;color:#475569;margin-top:2mm}" +
      "</style></head><body><h1>" + esc(cur && cur.title ? cur.title : "محادثة") + "</h1>" +
      '<div class="meta">Bahaa AI — ' + new Date().toLocaleString("ar-EG") + "</div>" + rows + "</body></html>";
    const w = window.open("", "_blank");
    if (!w) { addMsg("bot err", "المتصفح منع فتح نافذة الطباعة. اسمح بالنوافذ المنبثقة وجرّب تاني."); return; }
    w.document.open(); w.document.write(html); w.document.close();
    setTimeout(() => { try { w.focus(); w.print(); } catch (e) { /* المتصفح مش بيدعم */ } }, 400);
  }

  panel.querySelector(".ai-expbtn").addEventListener("click", () => { expMenu.hidden = !expMenu.hidden; });
  expMenu.addEventListener("click", (e) => {
    const b = e.target.closest("[data-exp]");
    if (!b) return;
    expMenu.hidden = true;
    if (!cur || !cur.msgs.length) { addMsg("bot", "مفيش محادثة أصدّرها لسه."); return; }
    if (b.dataset.exp === "txt") exportTxt(); else exportPdf();
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = ta.value.trim();
    if (!msg && !imgData) return;
    if (!cur) startConv(true);
    const shownText = (imgData && imgData.mime === "application/pdf" ? "[PDF: " + imgData.name + "]\n" : "") + (msg || (imgData && imgData.mime === "application/pdf" ? "اشرحلي الملف ده" : "جاوب على السؤال اللي في الصورة"));
    const userMsg = { r: "user", t: shownText, img: (imgData && imgData.url) || null, ts: Date.now() };
    cur.msgs.push(userMsg);
    if (!cur.title && msg) cur.title = msg.slice(0, 60);
    if (!cur.title && imgData) cur.title = imgData.mime === "application/pdf" ? "ملف: " + String(imgData.name || "").slice(0, 40) : "سؤال بصورة";
    cur.updatedAt = Date.now();
    saveConv();
    log.appendChild(bubble(userMsg));
    log.scrollTop = log.scrollHeight;

    resetMic(); ta.value = ""; ta.style.height = "auto";
    const payload = {
      message: msg || (imgData && imgData.mime === "application/pdf" ? "اشرحلي الملف ده" : ""),
      course: currentCourse(),
      history: cur.msgs.filter((m) => m.r !== "err").slice(-7, -1).map((m) => ({ role: m.r === "user" ? "user" : "bot", text: String(m.t || "").slice(0, 500) })),
      lastSources: cur.lastSources || [],
      image: imgData ? { data: imgData.data, mime: imgData.mime } : null
    };
    imgData = null; thumb.hidden = true;
    typing.hidden = false;
    if (quiz && quiz.askCourse && !payload.image) {
      quiz = null;
      await startQuiz(null, msg);
      return;
    }
    if (quiz && quiz.chunkId && !payload.image) {
      const q = quiz;
      quiz = null;
      try {
        const rq = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mode: "quiz-grade", chunkId: q.chunkId, course: q.course, message: msg }) });
        const jq = await rq.json().catch(() => ({}));
        if (rq.ok && jq.reply) {
          const bm = { r: "bot", t: String(jq.reply), src: [], star: false, ts: Date.now() };
          cur.msgs.push(bm); cur.updatedAt = Date.now(); saveConv();
          log.appendChild(bubble(bm)); log.scrollTop = log.scrollHeight;
          addMsg("bot", "تحب سؤال تاني في نفس المقرر؟ اضغط «امتحني».");
        } else addMsg("bot err", (jq && jq.reply) || "مش عارف أصحح دلوقتي، جرّب تاني.");
      } catch {
        addMsg("bot err", "مفيش نت أو السيرفر مش متاح دلوقتي - جرّب تاني بعد شوية");
      } finally { typing.hidden = true; }
      return;
    }
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.reply) {
        const botMsg = { r: "bot", t: String(j.reply), src: Array.isArray(j.sources) ? j.sources.slice(0, 6) : [], star: false, ts: Date.now() };
        cur.msgs.push(botMsg);
        if (!j.keepSources) cur.lastSources = botMsg.src;
        cur.updatedAt = Date.now();
        saveConv();
        log.appendChild(bubble(botMsg));
        log.scrollTop = log.scrollHeight;
        } else {
        addMsg("bot err", j.message || "حصلت مشكلة مؤقتة، جرّب تاني");
      }
    } catch {
      addMsg("bot err", "مفيش نت أو السيرفر مش متاح دلوقتي — جرّب تاني بعد شوية");
    } finally { typing.hidden = true; }
  });

  /* v77: في آخر الصفحة الشريط وزر «اسأل» يختفوا ويظهر الفوتر لوحده */
  (function () {
    var raf = 0, on = false;
    function sync() {
      raf = 0;
      var doc = document.documentElement;
      var atEnd = (window.scrollY + window.innerHeight) >= (doc.scrollHeight - 6);
      if (atEnd === on) return;
      on = atEnd;
      document.body.classList.toggle("at-end", on);
    }
    function kick() { if (!raf) raf = requestAnimationFrame(sync); }
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick, { passive: true });
    window.addEventListener("hashchange", function () { setTimeout(kick, 60); });
    var mo = new MutationObserver(function () { setTimeout(kick, 50); });
    var app = document.getElementById("app");
    if (app) mo.observe(app, { childList: true, subtree: true });
    setTimeout(sync, 400);
    setTimeout(sync, 1200);
  })();
})();
