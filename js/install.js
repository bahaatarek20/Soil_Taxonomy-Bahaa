/* تثبيت التطبيق (PWA)
   ١) عنصر «تثبيت» في القائمة الجانبية بيظهر بس لما المتصفح يقدر يثبّت المنصة فعلاً
      (يعني وصل beforeinstallprompt)، وبيفتح نافذة التثبيت الرسمية لما يتضغط.
   ٢) أول ما التطبيق يتثبت — أو الصفحة بقت شغالة standalone — العنصر بيختفي من القائمة الجانبية
      ومن أي حتة تانية في المنصة، ويفضل مخفي بعد كده.
   ٣) لو المتصفح مش قادر يثبّت (سفاري على iOS ماعندهوش prompt من الكود) مفيش عنصر ميت:
      بنعرض دليل «إضافة إلى الشاشة الرئيسية» بس. */
(() => {
  "use strict";
  const INSTALLED_KEY = "sw_installed_v1";
  const qs = new URLSearchParams(location.search).get("pwa"); // للمعاينة فقط: ios
  const standalone = () =>
    window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  const flag = {
    get() { try { return localStorage.getItem(INSTALLED_KEY) === "1"; } catch (e) { return false; } },
    set() { try { localStorage.setItem(INSTALLED_KEY, "1"); } catch (e) {} },
    clear() { try { localStorage.removeItem(INSTALLED_KEY); } catch (e) {} }
  };

  let deferred = null;   // حدث التثبيت من المتصفح — بيتصرف مرة واحدة بس
  let bar = null, timer = null;

  /* ---------- عنصر «تثبيت» في القائمة الجانبية ---------- */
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
      if (choice && choice.outcome === "accepted") { flag.set(); hideAll(); }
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

  function hideAll() { hideEntry(); removeBar(); }

  /* ---------- بانر iOS: دليل يدوي، لأن سفاري مش بيسمح بفتح نافذة تثبيت من الكود ---------- */
  const KEY = "sw_install_dismiss_count";
  const getCount = () => { try { return +sessionStorage.getItem(KEY) || 0; } catch (e) { return 0; } };
  const canShow = () => !standalone() && !flag.get() && getCount() < 2;
  const ua = navigator.userAgent;
  const isIOS = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isIOSSafari = isIOS && /safari/i.test(ua) && !/crios|fxios|edgios|opios/i.test(ua);

  function removeBar() { if (bar) { bar.remove(); bar = null; } }

  function dismiss() {
    const c = getCount() + 1;
    try { sessionStorage.setItem(KEY, String(c)); } catch (e) {}
    removeBar();
    if (c === 1 && !standalone()) {
      clearTimeout(timer);
      timer = setTimeout(() => { if (canShow()) showIOS(); }, 5 * 60 * 1000);
    }
  }

  function showIOS() {
    if (bar || (!qs && !canShow())) return;
    bar = document.createElement("div");
    bar.className = "pwa-bar";
    bar.setAttribute("role", "dialog");
    bar.setAttribute("aria-label", "تثبيت التطبيق");
    const guide = `<ol class="pwa-steps"><li>اضغط زر المشاركة <span class="pwa-share" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3M8 7l4-4 4 4M5 11v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8"/></svg></span> أسفل المتصفح.</li><li>اختار «إضافة إلى الشاشة الرئيسية».</li><li>اضغط «إضافة».</li></ol>`;
    bar.innerHTML = `
      <img class="pwa-ic" src="assets/icon-192.png" alt="" width="44" height="44">
      <div class="pwa-tx"><b>ثبّت المنصة على موبايلك</b><span>تفتح أسرع زي أي تطبيق وتشتغل بدون نت.</span>${guide}</div>
      <div class="pwa-act"><button type="button" class="pwa-x" aria-label="إغلاق">لاحقًا</button></div>`;
    document.body.appendChild(bar);
    bar.querySelector(".pwa-x").addEventListener("click", dismiss);
  }

  /* ---------- ربط كل حاجة ---------- */
  wire();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire);

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferred = e;
    flag.clear();          // لو التطبيق اتشال من الجهاز، العنصر يرجع تاني
    removeBar();           // مستحيل يبقى فيه بانر وزر قائمة في نفس الوقت بنفس الرسالة
    showEntry();
  });

  window.addEventListener("appinstalled", () => {
    deferred = null;
    flag.set();
    hideAll();
  });

  const mq = window.matchMedia("(display-mode: standalone)");
  const sync = () => { if (standalone()) hideAll(); else showEntry(); };
  if (mq.addEventListener) mq.addEventListener("change", sync);
  else if (mq.addListener) mq.addListener(sync);

  if (standalone() || flag.get()) hideAll();

  if (qs === "ios") setTimeout(showIOS, 800);
  else if (isIOSSafari && canShow()) setTimeout(showIOS, 3000);
})();
