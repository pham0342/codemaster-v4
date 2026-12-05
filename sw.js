/* ==========================================================================
   sw.js — service worker: cache app shell để học offline (roadmap §17)

   Chiến lược:
     • Điều hướng (HTML): network-first, fallback sang cache → mở được offline
     • Tài nguyên tĩnh (js/css/wasm): cache-first → nhanh và chạy offline
     • Bất cứ thứ gì khác origin: không can thiệp
   ========================================================================== */

const VERSION = 'cm-v4-004';   // tăng mỗi lần đổi file để trình duyệt lấy bản mới
const SHELL = `shell-${VERSION}`;
const ASSETS = `assets-${VERSION}`;

/* Danh sách tối thiểu để app mở được offline. sql.js nặng nhất nên được
   cache ngay từ đầu — lab SQL offline là một acceptance criterion. */
const PRECACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/app.css',
  './icons/icon.svg',

  './js/main.js',
  './js/core/ui.js',
  './js/core/db.js',
  './js/core/state.js',

  './js/data/curriculum.js',
  './js/data/foundation-a.js',
  './js/data/foundation-b.js',
  './js/data/core.js',
  './js/data/tracks.js',
  './js/data/diagnostic.js',
  './js/data/sqlseeds.js',

  './js/engine/exercises.js',
  './js/engine/mission.js',
  './js/engine/agents.js',
  './js/engine/runner.js',
  './js/engine/sqlengine.js',

  './js/screens/onboarding.js',
  './js/screens/today.js',
  './js/screens/learn.js',
  './js/screens/labs.js',
  './js/screens/aistudio.js',
  './js/screens/me.js',

  './js/workers/js-runner.worker.js',
  './vendor/sql-wasm-inline.js',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    (async () => {
      const cache = await caches.open(SHELL);
      // addAll() thất bại cả lô nếu một file lỗi, nên thêm từng file.
      await Promise.all(
        PRECACHE.map((url) =>
          cache.add(new Request(url, { cache: 'reload' })).catch(() => {
            console.warn('[sw] bỏ qua khi precache:', url);
          })
        )
      );
      self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((k) => k !== SHELL && k !== ASSETS).map((k) => caches.delete(k))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener('message', (e) => {
  if (e.data === 'skipWaiting') self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  // Điều hướng: ưu tiên mạng để nhận bản mới, nhưng offline vẫn mở được.
  if (req.mode === 'navigate') {
    e.respondWith(
      (async () => {
        try {
          const fresh = await fetch(req);
          const cache = await caches.open(SHELL);
          cache.put('./index.html', fresh.clone()).catch(() => {});
          return fresh;
        } catch {
          const cache = await caches.open(SHELL);
          return (
            (await cache.match('./index.html')) ||
            (await cache.match('./')) ||
            new Response(
              '<!doctype html><meta charset="utf-8"><body style="font-family:sans-serif;background:#131F24;color:#fff;padding:24px">' +
              '<h1>CodeMaster</h1><p>Chưa có bản offline nào được lưu. Hãy mở app một lần khi có mạng.</p>',
              { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
            )
          );
        }
      })()
    );
    return;
  }

  // Tài nguyên tĩnh: cache-first, nền tự cập nhật.
  e.respondWith(
    (async () => {
      const shell = await caches.open(SHELL);
      const hit = await shell.match(req);
      if (hit) {
        fetch(req)
          .then((res) => { if (res.ok) shell.put(req, res.clone()); })
          .catch(() => {});
        return hit;
      }

      const assets = await caches.open(ASSETS);
      const hit2 = await assets.match(req);
      if (hit2) return hit2;

      try {
        const res = await fetch(req);
        if (res.ok && res.type === 'basic') assets.put(req, res.clone()).catch(() => {});
        return res;
      } catch (err) {
        return new Response('Tài nguyên này không có bản offline.', {
          status: 504,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        });
      }
    })()
  );
});
