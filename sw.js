const CACHE_NAME = "halo-ranked-randomizer-v2";
const CORE_ASSETS = [
  "./", "./index.html", "./styles.css", "./app.js", "./config.js", "./manifest.json",
  "./assets/icons/icon.svg",
  "./assets/maps/aqua.svg", "./assets/maps/argyle.svg", "./assets/maps/empyrean.svg",
  "./assets/maps/lattice.svg", "./assets/maps/livefire.svg", "./assets/maps/recharge.svg",
  "./assets/maps/solitude.svg", "./assets/maps/streets.svg", "./assets/maps/vacancy.svg"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  // Never cache API responses: history and individual draws must always be current.
  if (new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
      return response;
    }).catch(() => caches.match("./index.html")))
  );
});
