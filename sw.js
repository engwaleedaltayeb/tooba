const VERSION = 'tooba-v2.5.198';
const CORE = [
  '/', '/index.html', '/manifest.webmanifest',
  '/icon-192.png', '/icon-512.png', '/icon-maskable-512.png', '/badge-96.png',
  '/apple-touch-icon.png', '/favicon.ico', '/favicon-32.png', '/favicon-64.png',
  '/fonts/plex-400.woff', '/fonts/plex-500.woff', '/fonts/plex-600.woff',
  '/fonts/naskh-400.woff', '/fonts/naskh-700.woff', '/fonts/amiri-700.woff',
  '/fonts/hafs.ttf', '/fonts/QCF_BSML.TTF'
];

// ملفات البيانات الكبيرة (التفسير): مخزن مستقل لا يُعاد تنزيله مع كل إصدار. غيّر الاسم فقط إذا تغيّر الملف نفسه.
const DATA = 'tooba-data-1';
const DATA_FILES = ['/tafsir.js'];
// خطوط المصحف المطبوع: تديرها الصفحة نفسها في مخزن مستقل، ولا تُمسح مع تحديث الإصدار
const QCF = 'tooba-qcf4';
const keepData = () => caches.open(DATA).then((c) => Promise.allSettled(DATA_FILES.map(async (u) => {
  if (await c.match(u)) return;
  const r = await fetch(u, { cache: 'reload' });
  if (r.ok && !r.redirected) await c.put(u, r);
})));

self.addEventListener('install', (e) => {
  e.waitUntil(
    keepData().then(() => caches.open(VERSION)).then((cache) =>
      Promise.allSettled(CORE.map(async (url) => {
        // /index.html بيتحوّل (308) لـ/ على Cloudflare Pages؛ رد محوَّل لا يصلح لطلب تنقّل (ERR_FAILED)، فنخزّن نسخة نظيفة
        const res = await fetch(url, { cache: 'reload' });
        if (!res.ok) return;
        await cache.put(url, res.redirected ? new Response(await res.blob(), { status: 200, headers: res.headers }) : res);
      }))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION && k !== DATA && k !== QCF).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // واجهات الخادم (المزامنة وغيرها) لا تُخزَّن أبدًا: لازم ترجع بيانات حيّة
  if (url.origin === location.origin && url.pathname.startsWith('/api/')) return;
  if (url.origin === location.origin && url.pathname.startsWith('/fonts/qcf4/')) return;

  // الصفحة نفسها: الشبكة أولًا، ولو مفيش نت من الكاش
  if (url.origin === location.origin && DATA_FILES.includes(url.pathname)) {
    e.respondWith(
      caches.open(DATA).then((c) => c.match(url.pathname).then((hit) => hit || fetch(req).then((res) => {
        if (res && res.ok && !res.redirected) c.put(url.pathname, res.clone());
        return res;
      })))
    );
    return;
  }

  if (req.mode === 'navigate') {
    // نخزّن الصفحة الرئيسية فقط كنسخة /index.html، فلا تحلّ صفحة الخصوصية مكانها في الكاش
    const isApp = url.origin === location.origin && (url.pathname === '/' || url.pathname === '/index.html');
    if (isApp) {
      // الصفحة الرئيسية: من الكاش فورًا (فيختفي انتظار شاشة البداية البيضاء)، وتتحدّث في الخلفية للمرة الجاية
      e.respondWith(
        caches.match('/index.html').then((cached) => {
          const fresh = fetch(req).then((res) => {
            if (res && res.ok && !res.redirected) {
              const copy = res.clone();
              caches.open(VERSION).then((c) => c.put('/index.html', copy));
            }
            return res;
          });
          if (cached && !cached.redirected) { e.waitUntil(fresh.catch(() => {})); return cached; }
          return fresh.catch(() => caches.match('/'));
        })
      );
      return;
    }
    e.respondWith(
      fetch(req)
        .then((res) => {
          if (isApp) {
            const copy = res.clone();
            caches.open(VERSION).then((c) => c.put('/index.html', copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match('/index.html') || caches.match('/')))
    );
    return;
  }

  // باقي الملفات (الأيقونات والخطوط): من الكاش فورًا وتتحدّث في الخلفية
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin === location.origin || isFont) {
    e.respondWith(
      caches.match(req).then((cached) => {
        const fresh = fetch(req)
          .then((res) => {
            if (res && (res.ok || res.type === 'opaque')) {
              const copy = res.clone();
              caches.open(VERSION).then((c) => c.put(req, copy));
            }
            return res;
          })
          .catch(() => cached);
        return cached || fresh;
      })
    );
  }
});

// ---------- إشعارات التذكير (Web Push بدون نص: الصباح قبل 1 ظهرًا بتوقيت الجهاز) ----------
self.addEventListener('push', (e) => {
  const morning = new Date().getHours() < 13;
  e.waitUntil(self.registration.showNotification(morning ? 'أذكار الصباح' : 'أذكار المساء', {
    body: morning ? 'حان وقت أذكار الصباح، اضغط للبدء.' : 'حان وقت أذكار المساء، اضغط للبدء.',
    icon: '/icon-192.png',
    // أيقونة شريط الحالة في أندرويد: لازم تكون أحادية اللون بخلفية شفافة وإلا تظهر مربعًا أبيض
    badge: '/badge-96.png',
    tag: 'tooba-reminder',
    lang: 'ar',
    dir: 'rtl',
    data: { m: morning ? 'morning' : 'evening' }
  }));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const m = (e.notification.data && e.notification.data.m) || 'morning';
  const target = '/?m=' + m;
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const c of list) {
        if ('focus' in c) {
          return c.focus().then((w) => (w && w.navigate ? w.navigate(target) : null));
        }
      }
      return self.clients.openWindow(target);
    })
  );
});
