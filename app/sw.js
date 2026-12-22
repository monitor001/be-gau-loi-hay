// Service worker cho Bé Gấu Lời Hay: cache app shell trước, cache âm thanh MP3 khi phát hoặc khi bấm nút tải offline.
// Chạy hoàn toàn local: không gọi API ngoài, không thu dữ liệu cá nhân.

const CACHE = 'be-gau-loi-hay-v4';
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './styles.css',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './assets/art/cover-hero.jpg',
  './assets/art/playground-slide.jpg',
  './assets/art/queue-school.jpg',
  './assets/art/board-game.jpg',
  './assets/art/classroom.jpg',
  './assets/art/supermarket.jpg',
  './assets/art/emotion-calm.jpg',
  './assets/art/tidy-toys.jpg',
  './assets/art/wash-hands.jpg',
  './assets/art/shoes-door.jpg',
  './assets/art/home-kitchen.jpg',
  './src/ui.mjs',
  './src/game.mjs',
  './src/curriculum.mjs',
  './src/audio.mjs',
  './src/speech.mjs',
  './src/art.mjs',
  './src/audio-clips.mjs',
  './content/approved/xa-hoi-luot.mjs',
  './content/approved/loi-hay.mjs',
  './content/approved/cam-xuc.mjs',
  './content/approved/nha-gon.mjs',
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(SHELL);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const isAudio = url.pathname.includes('/assets/audio/');
  const isMedia = isAudio || url.pathname.includes('/assets/art/') || url.pathname.includes('/icons/');

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (isMedia) {
      const hit = await cache.match(request);
      if (hit) return hit;
      try {
        const response = await fetch(request);
        if (response.ok) cache.put(request, response.clone());
        return response;
      } catch {
        if (isAudio) return new Response('', { status: 404, statusText: 'offline' });
        return Response.error();
      }
    }

    // Network-first cho app shell (HTML, JS, CSS) để luôn nhận bản cập nhật mới khi có mạng
    try {
      const response = await fetch(request);
      if (response.ok) cache.put(request, response.clone());
      return response;
    } catch {
      const hit = await cache.match(request, { ignoreSearch: true });
      if (hit) return hit;
      const fallback = await cache.match('./index.html');
      return fallback ?? Response.error();
    }
  })());
});
