// Fizz & Play web app: works offline with the last pages and photos seen.
var V = 'fp-v1';
var CORE = ['/', '/shop/', '/shop/catalog.js', '/logo.png', '/icon-192.png', '/manifest.webmanifest'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(V).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
function put(req, res) { if (res && res.ok) { var copy = res.clone(); caches.open(V).then(function (c) { c.put(req, copy); }); } return res; }
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  var fonts = url.host === 'fonts.googleapis.com' || url.host === 'fonts.gstatic.com';
  if (url.origin !== location.origin && !fonts) return;
  if (url.pathname.indexOf('/play/') === 0) return;
  // Pages and the toy list: newest first, saved copy when offline.
  if (req.mode === 'navigate' || url.pathname === '/shop/catalog.js') {
    e.respondWith(fetch(req).then(function (r) { return put(req, r); }).catch(function () {
      return caches.match(req, { ignoreSearch: req.mode === 'navigate' }).then(function (m) { return m || caches.match('/'); });
    }));
    return;
  }
  // Photos, icons, fonts: saved copy first, refreshed in the background.
  e.respondWith(caches.match(req).then(function (m) {
    var net = fetch(req).then(function (r) { return put(req, r); }).catch(function () { return m; });
    return m || net;
  }));
});
