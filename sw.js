/* Amen Christian School Library — service worker
   Caches only the app shell. It never opens, clears or upgrades
   IndexedDB, so saved library data survives every update. */
const CACHE = "amen-library-shell-v1.5.28";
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
  "./books/storybooks-f.js",
  "./books/storybooks-e.js",
  "./books/storybooks-g.js",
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
  "./books/covers/sb-a22.webp",
  "./books/covers/sb-a23.webp",
  "./books/covers/sb-a24.webp",
  "./books/covers/sb-a25.webp",
  "./books/covers/sb-a26.webp",
  "./books/covers/sb-a27.webp",
  "./books/covers/sb-a28.webp",
  "./books/covers/sb-a29.webp",
  "./books/covers/sb-a30.webp",
  "./books/covers/sb-a31.webp",
  "./books/covers/sb-a32.webp",
  "./books/covers/sb-a33.webp",
  "./books/covers/sb-a34.webp",
  "./books/covers/sb-a35.webp",
  "./books/covers/sb-a36.webp",
  "./books/covers/sb-a37.webp",
  "./books/covers/sb-a38.webp",
  "./books/covers/sb-a39.webp",
  "./books/covers/sb-a40.webp",
  "./books/covers/sb-a41.webp",
  "./books/covers/sb-a42.webp",
  "./books/covers/sb-a43.webp",
  "./books/covers/sb-a44.webp",
  "./books/covers/sb-a45.webp",
  "./books/covers/sb-a46.webp",
  "./books/covers/sb-a47.webp",
  "./books/covers/sb-a48.webp",
  "./books/covers/sb-a49.webp",
  "./books/covers/sb-a50.webp",
  "./books/covers/sb-b01.webp",
  "./books/covers/sb-b02.webp",
  "./books/covers/sb-b03.webp",
  "./books/covers/sb-b04.webp",
  "./books/covers/sb-b05.webp",
  "./books/covers/sb-b06.webp",
  "./books/covers/sb-b07.webp",
  "./books/covers/sb-b08.webp",
  "./books/covers/sb-b09.webp",
  "./books/covers/sb-b10.webp",
  "./books/covers/sb-b11.webp",
  "./books/covers/sb-b12.webp",
  "./books/covers/sb-b13.webp",
  "./books/covers/sb-b14.webp",
  "./books/covers/sb-b15.webp",
  "./books/covers/sb-b16.webp",
  "./books/covers/sb-b17.webp",
  "./books/covers/sb-b18.webp",
  "./books/covers/sb-b19.webp",
  "./books/covers/sb-b20.webp",
  "./books/covers/sb-b21.webp",
  "./books/covers/sb-b22.webp",
  "./books/covers/sb-b23.webp",
  "./books/covers/sb-b24.webp",
  "./books/covers/sb-b25.webp",
  "./books/covers/sb-b26.webp",
  "./books/covers/sb-b27.webp",
  "./books/covers/sb-b28.webp",
  "./books/covers/sb-b29.webp",
  "./books/covers/sb-b30.webp",
  "./books/covers/sb-b31.webp",
  "./books/covers/sb-b32.webp",
  "./books/covers/sb-b33.webp",
  "./books/covers/sb-b34.webp",
  "./books/covers/sb-b35.webp",
  "./books/covers/sb-b36.webp",
  "./books/covers/sb-b37.webp",
  "./books/covers/sb-b38.webp",
  "./books/covers/sb-b39.webp",
  "./books/covers/sb-b40.webp",
  "./books/covers/sb-b41.webp",
  "./books/covers/sb-b42.webp",
  "./books/covers/sb-b43.webp",
  "./books/covers/sb-b44.webp",
  "./books/covers/sb-b45.webp",
  "./books/covers/sb-b46.webp",
  "./books/covers/sb-b47.webp",
  "./books/covers/sb-b48.webp",
  "./books/covers/sb-b49.webp",
  "./books/covers/sb-b50.webp",
  "./books/covers/sb-c01.webp",
  "./books/covers/sb-c02.webp",
  "./books/covers/sb-c03.webp",
  "./books/covers/sb-c04.webp",
  "./books/covers/sb-c05.webp",
  "./books/covers/sb-c06.webp",
  "./books/covers/sb-c07.webp",
  "./books/covers/sb-c08.webp",
  "./books/covers/sb-c09.webp",
  "./books/covers/sb-c10.webp",
  "./books/covers/sb-c11.webp",
  "./books/covers/sb-c12.webp",
  "./books/covers/sb-c13.webp",
  "./books/covers/sb-c14.webp",
  "./books/covers/sb-c15.webp",
  "./books/covers/sb-c16.webp",
  "./books/covers/sb-c17.webp",
  "./books/covers/sb-c18.webp",
  "./books/covers/sb-c19.webp",
  "./books/covers/sb-c20.webp",
  "./books/covers/sb-c21.webp",
  "./books/covers/sb-c22.webp",
  "./books/covers/sb-c23.webp",
  "./books/covers/sb-c24.webp",
  "./books/covers/sb-c25.webp",
  "./books/covers/sb-c26.webp",
  "./books/covers/sb-c27.webp",
  "./books/covers/sb-c28.webp",
  "./books/covers/sb-c29.webp",
  "./books/covers/sb-c30.webp",
  "./books/covers/sb-c31.webp",
  "./books/covers/sb-c32.webp",
  "./books/covers/sb-c33.webp",
  "./books/covers/sb-c34.webp",
  "./books/covers/sb-c35.webp",
  "./books/covers/sb-c36.webp",
  "./books/covers/sb-c37.webp",
  "./books/covers/sb-c38.webp",
  "./books/covers/sb-c39.webp",
  "./books/covers/sb-c40.webp",
  "./books/covers/sb-c41.webp",
  "./books/covers/sb-c42.webp",
  "./books/covers/sb-c43.webp",
  "./books/covers/sb-c44.webp",
  "./books/covers/sb-c45.webp",
  "./books/covers/sb-c46.webp",
  "./books/covers/sb-c47.webp",
  "./books/covers/sb-c48.webp",
  "./books/covers/sb-c49.webp",
  "./books/covers/sb-c50.webp",
  "./books/covers/sb-d01.webp",
  "./books/covers/sb-d02.webp",
  "./books/covers/sb-d03.webp",
  "./books/covers/sb-d04.webp",
  "./books/covers/sb-d05.webp",
  "./books/covers/sb-d06.webp",
  "./books/covers/sb-d07.webp",
  "./books/covers/sb-d08.webp",
  "./books/covers/sb-d09.webp",
  "./books/covers/sb-d10.webp",
  "./books/covers/sb-d11.webp",
  "./books/covers/sb-d12.webp",
  "./books/covers/sb-d13.webp",
  "./books/covers/sb-d14.webp",
  "./books/covers/sb-d15.webp",
  "./books/covers/sb-d16.webp",
  "./books/covers/sb-d17.webp",
  "./books/covers/sb-d18.webp",
  "./books/covers/sb-d19.webp",
  "./books/covers/sb-d20.webp",
  "./books/covers/sb-d21.webp",
  "./books/covers/sb-d22.webp",
  "./books/covers/sb-d23.webp",
  "./books/covers/sb-d24.webp",
  "./books/covers/sb-d25.webp",
  "./books/covers/sb-d26.webp",
  "./books/covers/sb-d27.webp",
  "./books/covers/sb-d28.webp",
  "./books/covers/sb-d29.webp",
  "./books/covers/sb-d30.webp",
  "./books/covers/sb-d31.webp",
  "./books/covers/sb-d32.webp",
  "./books/covers/sb-d33.webp",
  "./books/covers/sb-d34.webp",
  "./books/covers/sb-d35.webp",
  "./books/covers/sb-d36.webp",
  "./books/covers/sb-d37.webp",
  "./books/covers/sb-d38.webp",
  "./books/covers/sb-d39.webp",
  "./books/covers/sb-d40.webp",
  "./books/covers/sb-d41.webp",
  "./books/covers/sb-d42.webp",
  "./books/covers/sb-d43.webp",
  "./books/covers/sb-d44.webp",
  "./books/covers/sb-d45.webp",
  "./books/covers/sb-d46.webp",
  "./books/covers/sb-d47.webp",
  "./books/covers/sb-d48.webp",
  "./books/covers/sb-d49.webp",
  "./books/covers/sb-d50.webp",
  "./books/covers/sb-e01.webp",
  "./books/covers/sb-e02.webp",
  "./books/covers/sb-e03.webp",
  "./books/covers/sb-e04.webp",
  "./books/covers/sb-e05.webp",
  "./books/covers/sb-e06.webp",
  "./books/covers/sb-e07.webp",
  "./books/covers/sb-e08.webp",
  "./books/covers/sb-e09.webp",
  "./books/covers/sb-e10.webp",
  "./books/covers/sb-e11.webp",
  "./books/covers/sb-e12.webp",
  "./books/covers/sb-e13.webp",
  "./books/covers/sb-e14.webp",
  "./books/covers/sb-e15.webp",
  "./books/covers/sb-e16.webp",
  "./books/covers/sb-e17.webp",
  "./books/covers/sb-e18.webp",
  "./books/covers/sb-e19.webp",
  "./books/covers/sb-e20.webp",
  "./books/covers/sb-e21.webp",
  "./books/covers/sb-e22.webp",
  "./books/covers/sb-e23.webp",
  "./books/covers/sb-e24.webp",
  "./books/covers/sb-e25.webp",
  "./books/covers/sb-e26.webp",
  "./books/covers/sb-e27.webp",
  "./books/covers/sb-e28.webp",
  "./books/covers/sb-e29.webp",
  "./books/covers/sb-e30.webp",
  "./books/covers/sb-e31.webp",
  "./books/covers/sb-e32.webp",
  "./books/covers/sb-e33.webp",
  "./books/covers/sb-e34.webp",
  "./books/covers/sb-e35.webp",
  "./books/covers/sb-e36.webp",
  "./books/covers/sb-e37.webp",
  "./books/covers/sb-e38.webp",
  "./books/covers/sb-e39.webp",
  "./books/covers/sb-e40.webp",
  "./books/covers/sb-e41.webp",
  "./books/covers/sb-e42.webp",
  "./books/covers/sb-e43.webp",
  "./books/covers/sb-e44.webp",
  "./books/covers/sb-e45.webp",
  "./books/covers/sb-e46.webp",
  "./books/covers/sb-e47.webp",
  "./books/covers/sb-e48.webp",
  "./books/covers/sb-e49.webp",
  "./books/covers/sb-e50.webp",
  "./books/covers/sb-e51.webp",
  "./books/covers/sb-e52.webp",
  "./books/covers/sb-e53.webp",
  "./books/covers/sb-e54.webp",
  "./books/covers/sb-e55.webp",
  "./books/covers/sb-e56.webp",
  "./books/covers/sb-e57.webp",
  "./books/covers/sb-e58.webp",
  "./books/covers/sb-e59.webp",
  "./books/covers/sb-e60.webp",
  "./books/covers/sb-e61.webp",
  "./books/covers/sb-e62.webp",
  "./books/covers/sb-e63.webp",
  "./books/covers/sb-e64.webp",
  "./books/covers/sb-e65.webp",
  "./books/covers/sb-e66.webp",
  "./books/covers/sb-e67.webp",
  "./books/covers/sb-e68.webp",
  "./books/covers/sb-e69.webp",
  "./books/covers/sb-e70.webp",
  "./books/covers/sb-g01.webp",
  "./books/covers/sb-g02.webp",
  "./books/covers/sb-g03.webp",
  "./books/covers/sb-g04.webp",
  "./books/covers/sb-g05.webp",
  "./books/covers/sb-g06.webp",
  "./books/covers/sb-g07.webp",
  "./books/covers/sb-g08.webp",
  "./books/covers/sb-g09.webp",
  "./books/covers/sb-g10.webp",
  "./books/covers/sb-g11.webp",
  "./books/covers/sb-g12.webp",
  "./books/covers/sb-g13.webp",
  "./books/covers/sb-g14.webp",
  "./books/covers/sb-g15.webp",
  "./books/covers/sb-g16.webp",
  "./books/covers/sb-g17.webp",
  "./books/covers/sb-g18.webp",
  "./books/covers/sb-g19.webp",
  "./books/covers/sb-g20.webp",
  "./books/covers/sb-g21.webp",
  "./books/covers/sb-g22.webp",
  "./books/covers/sb-g23.webp",
  "./books/covers/sb-g24.webp",
  "./books/covers/sb-g25.webp",
  "./books/covers/sb-g26.webp",
  "./books/covers/sb-f01.webp",
  "./books/covers/sb-f02.webp",
  "./books/covers/sb-f03.webp",
  "./books/covers/sb-f04.webp",
  "./books/covers/sb-f05.webp",
  "./books/covers/sb-f06.webp",
  "./books/covers/sb-f07.webp",
  "./books/covers/sb-f08.webp",
  "./books/covers/sb-f09.webp",
  "./books/covers/sb-f10.webp",
  "./books/covers/sb-f11.webp",
  "./books/covers/sb-f12.webp",
  "./books/covers/sb-f13.webp",
  "./books/covers/sb-f14.webp",
  "./books/covers/sb-f15.webp",
  "./books/covers/sb-f16.webp",
  "./books/covers/sb-f17.webp",
  "./books/covers/sb-f18.webp",
  "./books/covers/sb-f19.webp",
  "./books/covers/sb-f20.webp",
  "./books/covers/sb-f21.webp",
  "./books/covers/sb-f22.webp",
  "./books/covers/sb-f23.webp",
  "./books/covers/sb-f24.webp",
  "./books/covers/sb-f25.webp",
  "./books/covers/sb-f26.webp",
  "./books/covers/sb-f27.webp",
  "./books/covers/sb-f28.webp",
  "./books/covers/sb-f29.webp",
  "./books/covers/sb-f30.webp",
  "./books/covers/sb-f31.webp",
  "./books/covers/sb-f32.webp",
  "./books/covers/sb-f33.webp",
  "./books/covers/sb-f34.webp",
  "./books/covers/sb-f35.webp",
  "./books/covers/sb-f36.webp",
  "./books/covers/sb-f37.webp",
  "./books/covers/sb-f38.webp",
  "./books/covers/sb-f39.webp",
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

  // Code is fetched fresh when the network answers within 3 s (new versions appear on the next open);
  // the cache answers when offline or slow. Pictures stay cache-first.
  if (/\.(js|css|json)$/i.test(url.pathname) && url.pathname.indexOf("/stories/") < 0 || /\/stories\/reader\/.*\.(js|css|html)$/i.test(url.pathname)) {
    event.respondWith(new Promise((resolve) => {
      let done = false;
      const timer = setTimeout(() => {
        caches.match(request).then((hit) => { if (hit && !done) { done = true; resolve(hit); } });
      }, 3000);
      fetch(request).then((response) => {
        if (response && response.status === 200 && response.type === "basic") {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy));
        }
        if (!done) { done = true; clearTimeout(timer); resolve(response); }
      }).catch(() => {
        clearTimeout(timer);
        caches.match(request).then((hit) => { if (!done) { done = true; resolve(hit || Response.error()); } });
      });
    }));
    return;
  }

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
