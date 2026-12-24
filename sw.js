/* Plinta Offline-Ready Service Worker (v3: Cache-First for immutable fonts & fonts.css, Network-First for pages/code) */
const CACHE_NAME = "plinta-os-v4";
const CORE_ASSETS = [
  "/",
  "/index.html",
  "/tools.html",
  "/articles.html",
  "/articles/01-qwen4-local-12gb-gpu.html",
  "/articles/02-why-ai-agents-lie-about-ui.html",
  "/history.html",
  "/godmode.html",
  "/prompts.html",
  "/roadmap.html",
  "/rss.xml",
  "/favicon.svg",
  "/manifest.webmanifest",
  "/css/fonts.css",
  "/fonts/golos-text-latin.woff2",
  "/fonts/golos-text-cyrillic.woff2",
  "/fonts/jetbrains-mono-latin.woff2"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Immutable WOFF2 fonts & fonts.css: Cache-First so reloads NEVER wait or swap fonts
  if (url.pathname.endsWith(".woff2") || url.pathname === "/css/fonts.css") {
    event.respondWith(
      caches.match(event.request).then((cached) =>
        cached ||
        fetch(event.request).then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
          }
          return res;
        })
      )
    );
    return;
  }

  // HTML, CSS, JS, Images: Network-First (zero stale-cache flash on reload, offline fallback intact)
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
