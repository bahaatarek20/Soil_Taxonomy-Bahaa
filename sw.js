const CACHE = "soil-water-v67";
const CORE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./assets/icon.svg",
  "./assets/bg-hex.mp4",
  "./assets/bg-hex.jpg",
  "./assets/bg-hex-light.mp4",
  "./assets/bg-hex-light.jpg",
  "./assets/bg-hex-m.mp4",
  "./assets/bg-hex-m.jpg",
  "./assets/bg-hex-light-m.mp4",
  "./assets/bg-hex-light-m.jpg",
  "./css/style.css",
  "./js/courses/registry.js",
  "./js/courses/soil-survey.js",
  "./js/courses/statistics.js",
  "./js/courses/maintenance.js",
  "./js/courses/albaan.js",
  "./js/courses/hort.js",
  "./js/courses/climate.js",
  "./js/courses/pollution.js",
  "./js/courses/chem-min.js",
  "./js/courses/ecology.js",
  "./js/courses/islah.js",
  "./js/courses/irrigation.js",
  "./js/courses/remote.js",
  "./js/install.js",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/apple-touch-icon.png",
  "./js/courses/economics.js",
  "./js/courses/recycling.js",
  "./files/pollution/part1-sara.pdf",
  "./files/pollution/part2-mohamed-kamel.pdf",
  "./img/albaan/lacto.jpg",
  "./img/albaan/gerber.jpg",
  "./img/albaan/acid.jpg",
  "./img/albaan/plates.jpg",
  "./img/albaan/micro.jpg",
  "./js/lab.js",
  "./js/app.js",
  "./js/assistant.js"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;

  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request).then((r) => r || caches.match("./index.html")))
  );
});

