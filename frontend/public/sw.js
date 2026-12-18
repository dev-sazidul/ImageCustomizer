const CACHE = "solva-shell-v2";
const CORE = ["/offline.html", "/favicon.svg", "/icons/icon-192.png", "/icons/icon-512.png", "/apple-touch-icon.png"];
const PRIVATE_PATH = /^\/(api|profile|account|forgot-password|reset-password)(\/|$)/;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(CORE).catch(() => undefined))
      .then(() => self.skipWaiting())
      .catch(() => undefined),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
      .catch(() => undefined),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (PRIVATE_PATH.test(url.pathname)) return;
  if (request.headers.get("authorization")) return;

  if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/icons/") || url.pathname.endsWith(".svg")) {
    event.respondWith(cacheFirst(request));
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(networkFirst(request));
  }
});

async function cacheFirst(request) {
  try {
    const cached = await caches.match(request);
    if (cached) return cached;
  } catch {
    // Ignore CacheStorage lookup errors.
  }
  try {
    const response = await fetch(request);
    if (response.ok && response.type === "basic") {
      caches
        .open(CACHE)
        .then((cache) => cache.put(request, response.clone()))
        .catch(() => undefined);
    }
    return response;
  } catch {
    return Response.error();
  }
}

async function networkFirst(request) {
  try {
    const response = await fetch(request);
    if (response.ok && response.type === "basic") {
      caches
        .open(CACHE)
        .then((cache) => cache.put(request, response.clone()))
        .catch(() => undefined);
    }
    return response;
  } catch {
    try {
      const cached = await caches.match(request);
      if (cached) return cached;
      const offline = await caches.match("/offline.html");
      return offline || Response.error();
    } catch {
      return Response.error();
    }
  }
}
