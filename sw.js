const CACHE = 'azrael-home-lab-shell-v23';
const APP_FILES = ['./', './index.html', './styles.css?v=12', './app.js?v=17', './tool-guides.js?v=1', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png', './logo/azrael-emblem.webp', './sw.js?v=23'];
const APP_URLS = APP_FILES.map(path => new URL(path, self.registration.scope).href);
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const results = await Promise.all(APP_URLS.map(async url => {
      try {
        const response = await fetch(new Request(url, {cache: 'reload'}));
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        await cache.put(url, response);
        return {url, ok: true};
      } catch (error) {
        return {url, ok: false};
      }
    }));
    const required = APP_URLS.slice(0, 4);
    if (results.some(result => required.includes(result.url) && !result.ok)) throw new Error('Falha ao armazenar o app shell');
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('azrael-home-lab-shell-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then(response => {
      const copy = response.clone();
      caches.open(CACHE).then(cache => cache.put(new URL('./index.html', self.registration.scope).href, copy));
      return response;
    }).catch(async () => {
      const index = new URL('./index.html', self.registration.scope).href;
      return await caches.match(index) || await caches.match(request) || Response.error();
    }));
    return;
  }
  event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => {
    if (response.ok) caches.open(CACHE).then(cache => cache.put(request, response.clone()));
    return response;
  })));
});
