/* Minimaler Service Worker: nur damit Chrome die App installieren kann. Kein Offline-Cache. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
