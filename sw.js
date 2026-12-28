const CACHE_NAME = "aurashot-v3-locked";
const ASSETS = ["./", "./index.html", "./styles.css", "./config.js", "./license.js", "./app.js"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)));
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || e.request.url.includes("api.gumroad.com")) return;
  e.respondWith(caches.match(e.request).then(cached => cached || fetch(e.request)));
});
