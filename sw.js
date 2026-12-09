/* Amen Christian School Library — service worker
   Caches only the app shell. It never opens, clears or upgrades
   IndexedDB, so saved library data survives every update. */
const CACHE = "amen-library-shell-v1.3.0";
// Story pictures live in their own cache so an app update does not throw them away.
const MEDIA = "amen-library-media-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./data.js",
  "./manifest.json",
  "./icon.svg",
  "./books/storybooks.js",
  "./books/covers/sb-a01.webp",
  "./books/covers/sb-a02.webp",
  "./books/covers/sb-a03.webp",
  "./books/covers/sb-a04.webp",
  "./books/covers/sb-a05.webp",
  "./books/covers/sb-a06.webp",
  "./books/covers/sb-a07.webp",
  "./books/covers/sb-a08.webp",
  "./books/covers/sb-a09.webp",
  "./books/covers/sb-a10.webp",
  "./books/covers/sb-a11.webp",
  "./books/covers/sb-a12.webp",
  "./books/covers/sb-a13.webp",
  "./books/covers/sb-a14.webp",
  "./books/covers/sb-a15.webp",
  "./books/covers/sb-a16.webp",
  "./books/covers/sb-a17.webp",
  "./books/covers/sb-a18.webp",
  "./books/covers/sb-a19.webp",
  "./books/covers/sb-a20.webp",
  "./books/covers/sb-a21.webp",
  "./fonts/fredoka-latin-500-normal.woff2",
  "./fonts/fredoka-latin-700-normal.woff2",
  "./fonts/andika-latin-400-normal.woff2",
  "./fonts/andika-latin-700-normal.woff2"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.indexOf("amen-library-") === 0 && key !== CACHE && key !== MEDIA)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put("./index.html", copy));
          return response;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  const isStoryMedia = url.pathname.indexOf("/stories/") >= 0 && /\.(webp|png|jpg|jpeg|svg)$/i.test(url.pathname);

  event.respondWith(
    caches.match(request).then((hit) => {
      if (hit) return hit;
      return fetch(request).then((response) => {
        if (response && response.status === 200 && response.type === "basic") {
          const copy = response.clone();
          caches.open(isStoryMedia ? MEDIA : CACHE).then((cache) => cache.put(request, copy));
        }
        return response;
      }).catch(() => caches.match("./index.html"));
    })
  );
});
