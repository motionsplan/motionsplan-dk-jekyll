// Motionsplan.dk — Service Worker
// Skift versionsnummer (fx v4) ved større ændringer i CSS/JS-arkitekturen
const CACHE_NAME = "motionsplan-cache-v3";
const MAX_CACHE_ITEMS = 100;
const PRECACHE_URLS = ["/"];

const SKIP_PATH_PREFIXES = [
  "/admin/",
  "/assets/pdf/",
  "/assets/images/",
  "/pagefind/",
  "/og-preview/",
  "/generate-image/"
];

const STATIC_ASSET_PREFIXES = [
  "/assets/css/",
  "/assets/js/"
];

const OFFLINE_HTML = `<!doctype html>
<html lang="da">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ingen forbindelse – Motionsplan</title>
  <style>
    :root { color-scheme: light dark; }
    body {
      font-family: system-ui, -apple-system, sans-serif;
      display: grid;
      place-items: center;
      min-height: 100vh;
      margin: 0;
      padding: 1.5rem;
      background: #f8fafc;
      color: #0f172a;
      text-align: center;
    }
    .card {
      max-width: 420px;
      padding: 2rem;
      border-radius: 12px;
      background: #ffffff;
      border: 1px solid #e2e8f0;
    }
    @media (prefers-color-scheme: dark) {
      body { background: #0f172a; color: #f1f5f9; }
      .card { background: #1e293b; border-color: #334155; }
    }
    h1 { font-size: 1.3rem; margin: 0 0 0.75rem; }
    p { line-height: 1.5; opacity: 0.85; margin: 0 0 1.25rem; }
    .actions { display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap; }
    button, a {
      padding: 0.6rem 1.1rem;
      border-radius: 8px;
      font-weight: 600;
      font-size: 0.95rem;
      cursor: pointer;
      text-decoration: none;
      border: 1px solid transparent;
    }
    button { background: #0f766e; color: #fff; }
    a { border-color: currentColor; color: inherit; }
  </style>
</head>
<body>
  <main class="card">
    <h1>Du er offline</h1>
    <p>Denne side ligger ikke i cachen endnu. Tidligere besøgte beregnere, timere og artikler kan stadig åbnes offline.</p>
    <div class="actions">
      <button type="button" onclick="location.reload()">Prøv igen</button>
      <a href="/">Gå til forsiden</a>
    </div>
  </main>
</body>
</html>`;

async function putInCache(key, response) {
  const cache = await caches.open(CACHE_NAME);
  await cache.put(key, response);
  const keys = await cache.keys();
  if (keys.length > MAX_CACHE_ITEMS) {
    await Promise.all(
      keys.slice(0, keys.length - MAX_CACHE_ITEMS).map((k) => cache.delete(k))
    );
  }
}

// 1. INSTALLATION: Pre-cache forsiden
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
  );
  self.skipWaiting();
});

// 2. AKTIVERING: Slet gamle caches (inkl. meteoric-cache-v2)
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// 3. FETCH: Kun same-origin; Network-First til HTML, Stale-While-Revalidate til CSS/JS
self.addEventListener("fetch", (event) => {
  const { request } = event;

  if (request.method !== "GET" || request.headers.has("range")) {
    return;
  }

  const url = new URL(request.url);

  // Lad browseren håndtere tredjeparter direkte (Ezoic, GTM, Cloudinary, CDN'er)
  if (url.origin !== self.location.origin) {
    return;
  }

  if (SKIP_PATH_PREFIXES.some((prefix) => url.pathname.startsWith(prefix))) {
    return;
  }

  // A. HTML-sidevisninger: Network-First med offline-fallback
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.status === 200 && response.type === "basic" && !response.redirected) {
            const copy = response.clone();
            event.waitUntil(putInCache(url.pathname, copy));
          }
          return response;
        })
        .catch(async () => {
          const cached = (await caches.match(url.pathname)) || (await caches.match(request));
          if (cached) return cached;

          return new Response(OFFLINE_HTML, {
            status: 503,
            headers: { "Content-Type": "text/html; charset=utf-8" }
          });
        })
    );
    return;
  }

  // B. Sitet's egne CSS/JS-moduler & PWA-ikoner: Stale-While-Revalidate
  const isCoreAsset =
    STATIC_ASSET_PREFIXES.some((prefix) => url.pathname.startsWith(prefix)) ||
    /^\/(manifest\.json|favicon.*|android-chrome-.*|apple-touch-icon.*)$/.test(url.pathname);

  if (!isCoreAsset) {
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (response.status === 200 && response.type === "basic" && !response.redirected) {
            const copy = response.clone();
            event.waitUntil(putInCache(request, copy));
          }
          return response;
        })
        .catch(() => {
          if (cached) return cached;
          return new Response("", { status: 503, statusText: "Offline" });
        });

      return cached || networkFetch;
    })
  );
});