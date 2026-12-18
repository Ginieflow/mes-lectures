// Service worker minimal : permet l'installation de l'appli sur Android. Aucune donnée n'est stockée.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
