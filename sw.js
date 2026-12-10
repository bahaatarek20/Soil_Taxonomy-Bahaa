const CACHE = "soil-water-v101";
const FONTS = "soil-water-fonts-v1";
const FONT_CSS = "https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800;900&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Noto+Color+Emoji&display=swap";
const FONT_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"];
const CORE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/style.css",
  "./css/palette-demo.css",
  "./js/app.js",
  "./js/palette-demo.js",
  "./js/assistant.js",
  "./js/install.js",
  "./js/lab.js",
  "./js/courses/albaan.js",
  "./js/courses/chem-min.js",
  "./js/courses/climate.js",
  "./js/courses/ecology.js",
  "./js/courses/economics.js",
  "./js/courses/hort.js",
  "./js/courses/irrigation.js",
  "./js/courses/islah.js",
  "./js/courses/organic.js",
  "./js/courses/waqaya.js",
  "./js/courses/maintenance.js",
  "./js/courses/pollution.js",
  "./js/courses/recycling.js",
  "./js/courses/registry.js",
  "./js/courses/remote.js",
  "./js/courses/soil-survey.js",
  "./js/courses/statistics.js",
  "./assets/apple-touch-icon.png",
  "./assets/bg-hex-light-m.jpg",
  "./assets/bg-hex-light-m.mp4",
  "./assets/bg-hex-light.jpg",
  "./assets/bg-hex-light.mp4",
  "./assets/bg-hex-m.jpg",
  "./assets/bg-hex-m.mp4",
  "./assets/bg-hex.jpg",
  "./assets/bg-hex.mp4",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/icon-maskable-512.png",
  "./assets/icon.svg",
  "./assets/lab/color-indicators.jpg",
  "./assets/lab/colorimeter.jpg",
  "./assets/lab/drying-oven.jpg",
  "./assets/lab/ec-meter.jpg",
  "./assets/lab/field-kit.jpg",
  "./assets/lab/hydrometer.jpg",
  "./assets/lab/kjeldahl.jpg",
  "./assets/lab/litmus-paper.jpg",
  "./assets/lab/munsell-book.jpg",
  "./assets/lab/paste-extractor.jpg",
  "./assets/lab/ph-meter.jpg",
  "./assets/lab/ph-portable.jpg",
  "./assets/lab/sieve-shaker.jpg",
  "./assets/lab/soil-augers.jpg",
  "./assets/lab/soil-sieves.jpg",
  "./img/ir-prac/extra-moisture.jpg",
  "./img/ir-prac/m-01.jpg",
  "./img/ir-prac/m-02.jpg",
  "./img/ir-prac/m-03.jpg",
  "./img/ir-prac/m-04.jpg",
  "./img/ir-prac/m-05.jpg",
  "./img/ir-prac/m-06.jpg",
  "./img/ir-prac/m-07.jpg",
  "./img/ir-prac/m-08.jpg",
  "./img/ir-prac/m-09.jpg",
  "./img/ir-prac/m-10.jpg",
  "./img/ir-prac/m-11.jpg",
  "./img/ir-prac/m-12.jpg",
  "./img/ir-prac/m-13.jpg",
  "./img/ir-prac/m-14.jpg",
  "./img/ir-prac/m-15.jpg",
  "./img/hort/grape-01.jpg",
  "./img/hort/grape-02.jpg",
  "./img/hort/grape-03.jpg",
  "./img/hort/grape-04.jpg",
  "./img/hort/grape-05.jpg",
  "./img/hort/grape-06.jpg",
  "./img/hort/grape-07.jpg",
  "./img/hort/grape-08.jpg",
  "./img/hort/grape-09.jpg",
  "./img/hort/grape-10.jpg",
  "./img/hort/grape-11.jpg",
  "./img/hort/grape-12.jpg",
  "./img/hort/grape-13.jpg",
  "./img/hort/grape-14.jpg",
  "./img/hort/grape-15.jpg",
  "./img/hort/grape-16.jpg",
  "./img/hort/grape-17.jpg",
  "./img/hort/grape-18.jpg",
  "./img/hort/grape-19.jpg",
  "./img/hort/grape-20.jpg",
  "./img/hort/grape-21.jpg",
  "./img/hort/grape-22.jpg",
  "./img/hort/grape-23.jpg",
  "./img/hort/grape-24.jpg",
  "./img/hort/grape-25.jpg",
  "./img/hort/mango-01.jpg",
  "./img/hort/mango-02.jpg",
  "./img/hort/mango-03.jpg",
  "./img/hort/mango-04.jpg",
  "./img/hort/mango-05.jpg",
  "./img/hort/mango-06.jpg",
  "./img/hort/mango-07.jpg",
  "./img/hort/mango-08.jpg",
  "./img/hort/mango-09.jpg",
  "./img/hort/mango-10.jpg",
  "./img/hort/mango-11.jpg",
  "./img/albaan/acid.jpg",
  "./img/albaan/gerber.jpg",
  "./img/albaan/lacto.jpg",
  "./img/albaan/micro.jpg",
  "./img/albaan/plates.jpg",
  "./img/albaan/rep1.jpg",
  "./img/albaan/rep2.jpg",
  "./img/albaan/rep3.jpg",
  "./img/albaan/rep4.jpg",
  "./img/albaan/rep5.jpg",
  "./img/albaan/rep6.jpg",
  "./img/stats/sheet1.jpg",
  "./img/stats/sheet10.jpg",
  "./img/stats/sheet11.jpg",
  "./img/stats/sheet2.jpg",
  "./img/stats/sheet3.jpg",
  "./img/stats/sheet4.jpg",
  "./img/stats/sheet5.jpg",
  "./img/stats/sheet6.jpg",
  "./img/stats/sheet7.jpg",
  "./img/stats/sheet8.jpg",
  "./img/stats/sheet9.jpg",
  "./files/albaan/practical-reports.pdf",
  "./files/stats/sheet-solution.pdf",
  "./files/pollution/part1-sara.pdf",
  "./files/pollution/part2-mohamed-kamel.pdf"
];

// خلفية الصفحة (فيديو + بوستر) — بتتكاش مع التثبيت عشان تشتغل أوفلاين من غير نت
const BG = [
  "./assets/bg-hex-light.mp4",
  "./assets/bg-hex-light-m.mp4",
  "./assets/bg-hex.mp4",
  "./assets/bg-hex-m.mp4",
  "./assets/bg-hex-light.jpg",
  "./assets/bg-hex-light-m.jpg",
  "./assets/bg-hex.jpg",
  "./assets/bg-hex-m.jpg"
];

// الخطوط من جوجل: بتتكاش عند التثبيت عشان تشتغل أوفلاين
async function precacheFonts() {
  try {
    const res = await fetch(FONT_CSS, { mode: "cors", credentials: "omit" });
    if (!res || !res.ok) return;
    const css = await res.text();
    const c = await caches.open(FONTS);
    await c.put(FONT_CSS, new Response(css, { headers: { "Content-Type": "text/css; charset=utf-8" } }));
    const urls = [];
    const re = /url\((https:[^)]+)\)/g;
    let m;
    while ((m = re.exec(css))) urls.push(m[1].replace(/["']/g, ""));
    await Promise.all(urls.map((u) => c.add(u).catch(() => {})));
  } catch (e) { /* أوفلاين وقت التثبيت: الكاش القديم بيفضل شغال */ }
}

// الهيكل بس (HTML/CSS/JS/manifest/أيقونات): الصور والفيديو والـPDF بتتكاش وقت الاستخدام
// عشان تحديث النسخة مايسحبش ٨٠ ميجا في نفس وقت تحميل الصفحة
const SHELL = CORE.filter((u) => !/\.(png|jpe?g|webp|avif|gif|ico|mp4|webm|mp3|pdf)$/i.test(u));

self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    // ملف ملف مش addAll: لو ملف واحد فشل التثبيت كله مايفشلش
    await Promise.all(SHELL.map((u) => c.add(u).catch(() => {})));
    // خلفية الصفحة: ملف ملف عشان ملف واحد فاشل مايوقفش الباقي
    await Promise.all(BG.map((u) => c.add(u).catch(() => {})));
    await self.skipWaiting();
  })());
  // الخطوط في الخلفية: مش بتوقف التثبيت ولا أول رسم
  e.waitUntil(precacheFonts());
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE && k !== FONTS).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

const NET_TIMEOUT = 3500;      // أقصى انتظار للنت قبل الرجوع للكاش
const STATIC_RE = /\.(png|jpe?g|webp|avif|gif|svg|ico|mp4|webm|mp3|wav|woff2?|ttf|otf)$/i;

// نجيب من النت الأول (عشان أول ما يفتح يلاقي أحدث نسخة)، وبعد مهلة قصيرة نرجع للكاش
async function networkFirst(e) {
  const cache = await caches.open(CACHE);
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), NET_TIMEOUT);
    const res = await fetch(e.request, { signal: ctrl.signal, cache: "no-store" });
    clearTimeout(timer);
    if (res && res.status === 200) cache.put(e.request, res.clone());
    return res;
  } catch (err) {
    const hit = await caches.match(e.request);
    if (hit) return hit;
    if (e.request.mode === "navigate") {
      const shell = await caches.match("./index.html");
      if (shell) return shell;
    }
    throw err;
  }
}

// الملفات الثقيلة (صور/خطوط/PDF): من الكاش الأول
async function cacheFirst(e, box) {
  const cache = await caches.open(box || CACHE);
  const hit = await cache.match(e.request);
  if (hit) return hit;
  const res = await fetch(e.request);
  if (res && (res.status === 200 || res.type === "opaque")) cache.put(e.request, res.clone());
  return res;
}

// كاش أول + تحديث في الخلفية: الفتح يبقى فوري والملف يتحدّث لوحده
async function staleWhileRevalidate(e) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(e.request);
  const net = fetch(e.request)
    .then((res) => {
      if (res && res.status === 200) cache.put(e.request, res.clone());
      return res;
    })
    .catch(() => null);
  if (hit) return hit;
  const res = await net;
  return res || Response.error();
}

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);

  // الخطوط من جوجل: كاش أول
  if (FONT_HOSTS.indexOf(url.hostname) !== -1) {
    e.respondWith(cacheFirst(e, FONTS));
    return;
  }

  if (url.origin !== self.location.origin) return;

  // PDF والصور والوسائط: كاش أول
  if (/\.pdf$/i.test(url.pathname) || STATIC_RE.test(url.pathname)) {
    e.respondWith(cacheFirst(e));
    return;
  }

  // CSS/JS: من الكاش فوراً وفي نفس الوقت بنحدّثه في الخلفية
  // (النسخة بتتغير مع كل تحديث، فالكاش دايماً متطابق مع الـCACHE الحالي)
  if (/\.(css|js|mjs|json)$/i.test(url.pathname)) {
    e.respondWith(staleWhileRevalidate(e));
    return;
  }

  // HTML وأي حاجة تانية: نت أول بمهلة قصيرة، وبعدها كاش
  e.respondWith(networkFirst(e));
});
