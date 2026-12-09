/* بانر تثبيت التطبيق (PWA): لا يظهر أبداً لو التطبيق متثبت. أول ضغطة «لاحقًا» تعيد إظهاره بعد ٥ دقائق في نفس الجلسة، وثاني ضغطة تخفيه لباقي الجلسة، ومع كل فتحة جديدة يظهر من جديد حتى يتم التثبيت */
(() => {
  "use strict";
  const KEY = "sw_install_dismiss_count";
  const qs = new URLSearchParams(location.search).get("pwa"); // للمعاينة فقط: android / ios
  const standalone = () =>
    window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  const getCount = () => { try { return +sessionStorage.getItem(KEY) || 0; } catch (e) { return 0; } };
  const canShow = () => !standalone() && getCount() < 2;
  const ua = navigator.userAgent;
  const isIOS = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isIOSSafari = isIOS && /safari/i.test(ua) && !/crios|fxios|edgios|opios/i.test(ua);
  let deferred = null, bar = null, timer = null;
  let mode = isIOSSafari ? "ios" : "android";

  function remove() { if (bar) { bar.remove(); bar = null; } }
  function dismiss() {
    const c = getCount() + 1;
    try { sessionStorage.setItem(KEY, String(c)); } catch (e) {}
    remove();
    if (c === 1 && !standalone()) {
      clearTimeout(timer);
      timer = setTimeout(() => { if (canShow()) show(mode); }, 5 * 60 * 1000);
    }
  }

  function show(m) {
    mode = m;
    if (bar || (!qs && !canShow())) return;
    bar = document.createElement("div");
    bar.className = "pwa-bar";
    bar.setAttribute("role", "dialog");
    bar.setAttribute("aria-label", "تثبيت التطبيق");
    const guide = m === "ios"
      ? `<ol class="pwa-steps"><li>اضغط زر المشاركة <span class="pwa-share" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3M8 7l4-4 4 4M5 11v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8"/></svg></span> أسفل المتصفح.</li><li>اختار «إضافة إلى الشاشة الرئيسية».</li><li>اضغط «إضافة».</li></ol>`
      : "";
    bar.innerHTML = `
      <img class="pwa-ic" src="assets/icon-192.png" alt="" width="44" height="44">
      <div class="pwa-tx"><b>ثبّت المنصة على موبايلك</b><span>تفتح أسرع زي أي تطبيق وتشتغل بدون نت.</span>${guide}</div>
      <div class="pwa-act">${m === "ios" ? "" : '<button type="button" class="pwa-go">تثبيت</button>'}<button type="button" class="pwa-x" aria-label="إغلاق">لاحقًا</button></div>`;
    document.body.appendChild(bar);
    bar.querySelector(".pwa-x").addEventListener("click", dismiss);
    const go = bar.querySelector(".pwa-go");
    if (go) go.addEventListener("click", async () => {
      if (!deferred) { remove(); return; }
      deferred.prompt();
      try { await deferred.userChoice; } catch (e) {}
      deferred = null; remove();
    });
  }

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault(); deferred = e; mode = "android";
    if (canShow()) setTimeout(() => show("android"), 2500);
  });
  window.addEventListener("appinstalled", () => {
    deferred = null; clearTimeout(timer); remove();
  });
  if (qs === "android" || qs === "ios") setTimeout(() => show(qs), 800);
  else if (isIOSSafari && canShow()) setTimeout(() => show("ios"), 3000);
})();
