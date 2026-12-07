// Retires the old DAYMATE worker at /daymate-/ and sends open pages to /orvane/.
// Caches are NOT deleted here: they share an origin with the new app, whose own
// worker already removes stale daymate-* caches.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: 'window', includeUncontrolled: true })) {
      try { c.navigate(c.url.replace('/daymate-/', '/orvane/')); } catch (_) { /* ignore */ }
    }
  })());
});
