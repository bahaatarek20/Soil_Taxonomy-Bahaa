/* تثبيت التطبيق (PWA) — عنصر في القائمة الجانبية + بانر أسفل الشاشة
   ١) الاتنين بيظهروا بس لما المتصفح يقدر يثبّت المنصة فعلاً (وصل beforeinstallprompt، وفيه حدث محفوظ)،
      وبيفتحوا نافذة التثبيت الرسمية مرة واحدة لما يتضغطوا.
   ٢) أول ما التطبيق يتثبت — أو الصفحة بقت شغالة standalone — الاتنين بيختفوا، ويفضلوا مخفيين بعد كده.
   ٣) البانر كمان بيحترم الإغلاق: لو المستخدم قفله، مايرجعش قبل ١٤ يوم (محفوظ في localStorage).
   ٤) لو المتصفح مش قادر يثبّت (زي سفاري على iOS) مفيش أي عنصر ومفيش أي بانر. */
(() => {
  "use strict";
  const INSTALLED_KEY = "sw_installed_v1";
  const standalone = () =>
    window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  const flag = {
    get() { try { return localStorage.getItem(INSTALLED_KEY) === "1"; } catch (e) { return false; } },
    set() { try { localStorage.setItem(INSTALLED_KEY, "1"); } catch (e) {} },
    clear() { try { localStorage.removeItem(INSTALLED_KEY); } catch (e) {} }
  };

  let deferred = null;   // حدث التثبيت من المتصفح — بيتصرف مرة واحدة بس

  /* إغلاق البانر: محفوظ على الجهاز، ومايرجعش قبل المدة دي */
  const DISMISS_KEY = "sw_install_dismissed_v1";
  const DISMISS_DAYS = 14;
  const dismissedRecently = () => {
    try {
      const t = Number(localStorage.getItem(DISMISS_KEY) || 0);
      return t > 0 && Date.now() - t < DISMISS_DAYS * 86400000;
    } catch (e) { return false; }
  };
  const rememberDismiss = () => { try { localStorage.setItem(DISMISS_KEY, String(Date.now())); } catch (e) {} };

  const entry = () => document.getElementById("sideInstall");
  const barEl = () => document.getElementById("installBanner");
  const barGo = () => document.getElementById("installBannerGo");
  const barX = () => document.getElementById("installBannerX");
  const dotEl = () => document.getElementById("menuInstallDot");
  const menuEl = () => document.getElementById("menuBtn");
  let menuLabel = null;

  /* نقطة صغيرة على زر القائمة على الموبايل: نفس شرط زر السايدبار بالظبط */
  function setDot(on) {
    const d = dotEl(), m = menuEl();
    if (d) d.hidden = !on;
    if (!m) return;
    if (menuLabel === null) menuLabel = m.getAttribute("aria-label") || "فتح القائمة";
    m.setAttribute("aria-label", on ? menuLabel + "، التطبيق قابل للتثبيت" : menuLabel);
    if (on) m.setAttribute("title", "التطبيق قابل للتثبيت");
    else m.removeAttribute("title");
  }

  function hideEntry() {
    setDot(false);
    const el = entry();
    if (!el) return;
    el.hidden = true;
    el.classList.remove("is-shown");
    el.setAttribute("aria-hidden", "true");
  }

  function showEntry() {
    const el = entry();
    if (!el) return;
    if (!deferred || standalone() || flag.get()) { hideEntry(); return; }
    el.hidden = false;
    el.classList.add("is-shown");
    el.setAttribute("aria-hidden", "false");
    setDot(true);
  }

  /* البانر: بيظهر بس لو فيه حدث تثبيت محفوظ، والمنصة مش standalone، والتطبيق مش متثبت، والمستخدم مقفلوش قريب */
  function hideBar() {
    const el = barEl();
    if (el) { el.hidden = true; el.setAttribute("aria-hidden", "true"); }
    document.body.classList.remove("pwa-shown");
    document.body.style.removeProperty("--pwa-h");
  }

  function showBar() {
    const el = barEl();
    if (!el) return;
    if (!deferred || standalone() || flag.get() || dismissedRecently()) { hideBar(); return; }
    el.hidden = false;
    el.setAttribute("aria-hidden", "false");
    document.body.classList.add("pwa-shown");
    /* نرفع الزرار العايم فوق البانر على قد طوله الحقيقي */
    requestAnimationFrame(() => document.body.style.setProperty("--pwa-h", el.offsetHeight + "px"));
  }

  /* استدعاء نافذة التثبيت الرسمية مرة واحدة — العنصر والبانر بيمشوا من نفس المكان */
  function runPrompt(onFail) {
    if (!deferred) return false;
    const ev = deferred;
    deferred = null;
    hideEntry();
    hideBar();
    try { ev.prompt(); } catch (e) { deferred = ev; if (onFail) onFail(); return false; }
    Promise.resolve(ev.userChoice).then((choice) => {
      if (choice && choice.outcome === "accepted") { flag.set(); hideEntry(); hideBar(); }
    }).catch(() => {});
    return true;
  }

  function onEntryClick() {
    if (!deferred) { hideEntry(); return; }   // مفيش prompt جاهز: مش بنسيب زر ميت
    runPrompt(showEntry);
  }

  function onBarGo() { if (!runPrompt(showBar)) hideBar(); }

  function onBarClose() {
    rememberDismiss();
    hideBar();
  }

  function wireBar() {
    const go = barGo(), x = barX();
    if (go && !go.dataset.installWired) { go.dataset.installWired = "1"; go.addEventListener("click", onBarGo); }
    if (x && !x.dataset.installWired) { x.dataset.installWired = "1"; x.addEventListener("click", onBarClose); }
  }

  function wire() {
    const el = entry();
    if (el && !el.dataset.installWired) {
      el.dataset.installWired = "1";
      el.addEventListener("click", onEntryClick);
    }
    wireBar();
    if (deferred) { showEntry(); showBar(); }
  }

  wire();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire);

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferred = e;
    flag.clear();          // لو التطبيق اتشال من الجهاز، العنصر يرجع تاني
    showEntry();
    showBar();
  });

  window.addEventListener("appinstalled", () => {
    deferred = null;
    flag.set();
    hideEntry();
    hideBar();
  });

  const mq = window.matchMedia("(display-mode: standalone)");
  const sync = () => { if (standalone()) { hideEntry(); hideBar(); } else { showEntry(); showBar(); } };
  if (mq.addEventListener) mq.addEventListener("change", sync);
  else if (mq.addListener) mq.addListener(sync);

  if (standalone() || flag.get()) { hideEntry(); hideBar(); }
})();
