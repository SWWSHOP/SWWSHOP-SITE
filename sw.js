// Минимальный service worker: без кэша, всегда свежие файлы (нужен для установки на Android)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
