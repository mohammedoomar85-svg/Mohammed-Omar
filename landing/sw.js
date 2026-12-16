// Fizz & Play web app: works offline with the last pages and photos seen.
var V = 'fp-v5';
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

// Notifications sent from the Fizz & Play send page (/notify).
self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'فز ولعب', {
    body: d.body || '', icon: '/icon-192.png', badge: '/icon-192.png', dir: 'auto', lang: 'ar',
    data: { url: d.url || '/' }, tag: 'fp-' + Date.now()
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var url = new URL((e.notification.data && e.notification.data.url) || '/', self.location.origin).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) { var c = list[i]; if (c.url.indexOf(self.location.origin) === 0 && 'navigate' in c) return c.focus().then(function () { return c.navigate(url); }); }
    return self.clients.openWindow(url);
  }));
});
