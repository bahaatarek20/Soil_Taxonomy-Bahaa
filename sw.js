const CACHE = "soil-water-v69";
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

self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    // ملف ملف مش addAll: لو ملف واحد فشل التثبيت كله مايفشلش
    await Promise.all(CORE.map((u) => c.add(u).catch(() => {})));
    await precacheFonts();
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE && k !== FONTS).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);

  // الخطوط: من الكاش الأول، عشان تشتغل من غير نت
  if (FONT_HOSTS.indexOf(url.hostname) !== -1) {
    e.respondWith(
      caches.match(e.request, { ignoreSearch: false }).then((hit) =>
        hit || fetch(e.request).then((res) => {
          if (res && (res.status === 200 || res.type === "opaque")) {
            const copy = res.clone();
            caches.open(FONTS).then((c) => c.put(e.request, copy));
          }
          return res;
        }).catch(() => hit)
      )
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  // ملفات PDF: من الكاش الأول — مش بننزّلها تاني كل مرة، وبتشتغل أوفلاين بعد أول فتح
  if (/\.pdf$/i.test(url.pathname)) {
    e.respondWith(
      caches.match(e.request).then((hit) =>
        hit || fetch(e.request).then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(e.request, copy));
          }
          return res;
        })
      )
    );
    return;
  }

  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() =>
        caches.match(e.request).then((r) => r ||
          (e.request.mode === "navigate" ? caches.match("./index.html") : undefined))
      )
  );
});
