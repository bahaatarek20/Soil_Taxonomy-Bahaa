/* تثبيت التطبيق (PWA) — عنصر واحد بس في القائمة الجانبية
   ١) عنصر «تثبيت» بيظهر بس لما المتصفح يقدر يثبّت المنصة فعلاً
      (يعني وصل beforeinstallprompt)، وبيفتح نافذة التثبيت الرسمية لما يتضغط.
   ٢) أول ما التطبيق يتثبت — أو الصفحة بقت شغالة standalone — العنصر بيختفي، ويفضل مخفي بعد كده.
   ٣) لو المتصفح مش قادر يثبّت (زي سفاري على iOS) مفيش أي عنصر ومفيش أي بانر — السايدبار بس. */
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

  const entry = () => document.getElementById("sideInstall");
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

  function onEntryClick() {
    if (!deferred) { hideEntry(); return; }   // مفيش prompt جاهز: مش بنسيب زر ميت
    const ev = deferred;
    deferred = null;
    hideEntry();
    try { ev.prompt(); } catch (e) { deferred = ev; showEntry(); return; }
    Promise.resolve(ev.userChoice).then((choice) => {
      if (choice && choice.outcome === "accepted") { flag.set(); hideEntry(); }
    }).catch(() => {});
  }

  function wire() {
    const el = entry();
    if (el && !el.dataset.installWired) {
      el.dataset.installWired = "1";
      el.addEventListener("click", onEntryClick);
    }
    if (deferred) showEntry();
  }

  wire();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire);

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferred = e;
    flag.clear();          // لو التطبيق اتشال من الجهاز، العنصر يرجع تاني
    showEntry();
  });

  window.addEventListener("appinstalled", () => {
    deferred = null;
    flag.set();
    hideEntry();
  });

  const mq = window.matchMedia("(display-mode: standalone)");
  const sync = () => { if (standalone()) hideEntry(); else showEntry(); };
  if (mq.addEventListener) mq.addEventListener("change", sync);
  else if (mq.addListener) mq.addListener(sync);

  if (standalone() || flag.get()) hideEntry();
})();
