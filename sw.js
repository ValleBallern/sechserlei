/* Hält die App auf dem Gerät bereit. Bei jeder Änderung an der App die Nummer erhöhen. */
var STAND = 'sechserlei-20261226150458';
var DATEIEN = ['./', 'index.html', 'app2.bin', 'manifest.webmanifest', 'icon-192.png', 'icon-180.png'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(STAND).then(function (c) { return Promise.all(DATEIEN.map(function (d) { return fetch(d, { cache: 'reload' }).then(function (r) { if (!r.ok) throw new Error(d); return c.put(d, r); }); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (n) { return n.indexOf('sechserlei-') === 0 && n !== STAND; }).map(function (n) { return caches.delete(n); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(STAND).then(function (c) { return c.match(e.request, { ignoreSearch: true }).then(function (r) { return r || fetch(e.request); }); }));
});
