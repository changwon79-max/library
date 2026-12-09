/* Story Reader offline cache. Scope: stories/reader/ only.
   The file list comes from stories-bundle.js (tools/build.py), so new
   stories are cached without editing this file. It only touches caches
   named "story-reader-*" and never the library app's caches. */
importScripts("stories-bundle.js");
var B = self.READER_BUNDLE || { files: [], version: "0" };
var CACHE = "story-reader-" + B.version;

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(B.files.map(function (f) {
        return cache.add(new Request(f, { cache: "reload" })).catch(function () { /* skip a missing file */ });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) {
        return k.indexOf("story-reader-") === 0 && k !== CACHE;
      }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (hit) {
      return hit || fetch(req).then(function (res) {
        if (res && res.ok && new URL(req.url).origin === location.origin) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      });
    })
  );
});
