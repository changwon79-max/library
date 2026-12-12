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

// Code (html/js/css) is fetched fresh when the network answers within 3 s, so a new version
// shows up on the next open; pictures and everything offline come from the cache.
function isCode(url) { return /\.(html|js|css)$/.test(url.pathname) || /\/$/.test(url.pathname); }
function fromNetwork(req) {
  return fetch(req).then(function (res) {
    if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
    return res;
  });
}
self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin === location.origin && isCode(url)) {
    event.respondWith(new Promise(function (resolve) {
      var done = false;
      var timer = setTimeout(function () {
        caches.match(req, { ignoreSearch: true }).then(function (hit) { if (hit && !done) { done = true; resolve(hit); } });
      }, 3000);
      fromNetwork(req).then(function (res) { if (!done) { done = true; clearTimeout(timer); resolve(res); } })
        .catch(function () {
          clearTimeout(timer);
          caches.match(req, { ignoreSearch: true }).then(function (hit) { if (!done) { done = true; resolve(hit || Response.error()); } });
        });
    }));
    return;
  }
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (hit) {
      return hit || fetch(req).then(function (res) {
        if (res && res.ok && url.origin === location.origin) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      });
    })
  );
});
