const GAVETA = 'idle-road-6b691a4d349d';
const ARQUIVOS = ["./","assets/index-C7mjrP4O.js","assets/base-CbQvhemq.js","assets/motor-BuSEnW0f.js","assets/compositor.worker-YGkLK4AS.js","assets/index-D-W352nx.css","assets/jersey-10-latin-400-normal-DsSZal0O.woff2","assets/jersey-10-latin-ext-400-normal-DkBHRmS3.woff2","assets/oficina.worker-CMKYoVki.js","icone-192.png","icone-512.png","icone-recorte-512.png","manifest.webmanifest","placar.html","privacidade.html"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(GAVETA).then((c) => c.addAll(ARQUIVOS.map((a) => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('idle-road-') && k !== GAVETA).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const mesma = new URL(e.request.url).origin === location.origin;
  if (e.request.method !== 'GET' || !mesma) return;
  // A página vem da rede quando há rede, para a atualização chegar; o resto tem nome único e vem da gaveta.
  e.respondWith(e.request.mode === 'navigate'
    ? fetch(e.request).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r ?? caches.match('./')))
    : caches.match(e.request).then((r) => r ?? fetch(e.request)));
});
