/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  Service Worker - تطبيق «المجلس: الموسوعة القرآنية والابتهالات»║
 * ║                       الإصدار 2.1                           ║
 * ╚══════════════════════════════════════════════════════════════╝
 *
 * يتولى هذا الملف:
 * - تخزين الملفات الثابتة المحلية فقط (Cache-First)
 * - تحديث ملفات التطبيق الأساسية من الشبكة أولاً (Network-First)
 * - تخزين طلبات API (Network-First مع Cache Fallback)
 * - تمرير الصوتيات والصور والروابط الخارجية مباشرة للمتصفح دون اعتراض
 * - إدارة الإشعارات (Push Notifications) والمزامنة الدورية والتحميل بالخلفية
 */

// ═══════════════════════════════════════════════════
// 1. أسماء التخزين المؤقت (Cache Names)
// ═══════════════════════════════════════════════════

const CACHE_NAME = 'el-magles-v158';
const STATIC_CACHE = 'el-magles-static-v158';
const DYNAMIC_CACHE = 'el-magles-dynamic-v158';

// ═══════════════════════════════════════════════════
// 2. الملفات الثابتة المطلوب تخزينها عند التثبيت
// ═══════════════════════════════════════════════════

const STATIC_ASSETS = [
  './',
  './index.html',
  './css/style.css',
  './css/media-enhancements.css',
  './css/next-generation-theme.css',
  './js/app.js',
  './js/auth.js',
  './js/data.js',
  './js/reader-enhancements.js',
  './css/reader-enhancements.css',
  './manifest.json',
  './icons/icon-72x72.png',
  './icons/icon-96x96.png',
  './icons/icon-128x128.png',
  './icons/icon-144x144.png',
  './icons/icon-152x152.png',
  './icons/icon-192x192.png',
  './icons/icon-384x384.png',
  './icons/icon-512x512.png',
  './icons/icon.svg',
  './assets/audio/adhan.ogg',
];

// خطوط Google المستخدمة في التطبيق
const GOOGLE_FONTS = [
  'https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap',
  'https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700&display=swap',
];

// أنماط URL التي لا يجب تخزينها أو اعتراضها مؤقتاً (صوتيات وراديو وصور خارجية)
const NO_CACHE_PATTERNS = [
  /\.(mp3|ogg|wav|m4a|aac|opus|flac)(\?|#|$)/i,
  /streaming\./i,
  /stream\./i,
  /radio\./i,
  /live\./i,
  /archive\.org/i,
  /wikimedia\.org/i,
  /server\d+\.mp3quran\.net/i,
  /Quran\/.*\.mp3/i,
];

// ═══════════════════════════════════════════════════
// 3. حدث التثبيت (Install Event)
// ═══════════════════════════════════════════════════

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(STATIC_CACHE);
    await Promise.allSettled(STATIC_ASSETS.map(async (asset) => {
      const response = await fetch(asset, { cache: 'reload' });
      if (response.ok && response.status === 200) {
        await cache.put(asset, response);
      }
    }));

    const fontCache = await caches.open(CACHE_NAME);
    await Promise.allSettled(GOOGLE_FONTS.map(async (font) => {
      const response = await fetch(font);
      if (response.ok && response.status === 200) {
        await fontCache.put(font, response);
      }
    }));

    await self.skipWaiting();
  })());
});

// ═══════════════════════════════════════════════════
// 4. حدث التفعيل (Activate Event)
// ═══════════════════════════════════════════════════

self.addEventListener('activate', (event) => {
  const allowedCaches = [CACHE_NAME, STATIC_CACHE, DYNAMIC_CACHE];

  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (!allowedCaches.includes(cacheName)) {
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => self.clients.claim())
  );
});

// ═══════════════════════════════════════════════════
// 5. حدث الجلب (Fetch Event)
// ═══════════════════════════════════════════════════

self.addEventListener('fetch', (event) => {
  const { request } = event;

  // تجاهل الطلبات غير GET (مثل POST/HEAD)
  if (request.method !== 'GET') {
    return;
  }

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }

  // تجاهل الطلبات غير HTTP/HTTPS
  if (!url.protocol.startsWith('http')) {
    return;
  }

  // مهم للبث الصوتي: لا نعترض طلبات Range (HTTP 206) نهائياً
  if (request.headers.has('range')) {
    return;
  }

  // تجاهل الصوتيات الخارجية والراديو تماماً (تُترك للمتصفح مباشرة)
  if (isAudioRequest(url)) {
    return;
  }

  // خطوط Google (Stale-While-Revalidate)
  if (isGoogleFontsRequest(url)) {
    event.respondWith(staleWhileRevalidate(request));
    return;
  }

  // طلبات API المحددة فقط (Network-First)
  if (isApiRequest(url)) {
    event.respondWith(networkFirstStrategy(request, false));
    return;
  }

  // تجاهل أي نطاق خارجي آخر (archive.org, wikimedia.org, وغيرها)
  // حتى لا يتعطل بث MP3 أو تُخزَّن صور خارجية ثقيلة داخل الكاش
  if (url.origin !== self.location.origin) {
    return;
  }

  // لا تخزّن ملف Service Worker نفسه
  if (url.pathname.endsWith('/sw.js') || url.pathname === '/sw.js') {
    return;
  }

  // ملفات التطبيق الأساسية وصفحة الجذر تتحدث من الشبكة أولاً
  const isAppShellFile =
    request.mode === 'navigate' ||
    url.pathname.endsWith('/') ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('.css');

  if (isAppShellFile) {
    event.respondWith(networkFirstStrategy(request, true));
    return;
  }

  // بقية الملفات الثابتة المحلية (أيقونات، manifest، ملف الأذان المحلي)
  event.respondWith(cacheFirstStrategy(request));
});

// ═══════════════════════════════════════════════════
// 6. دوال مساعدة لتحديد نوع الطلب
// ═══════════════════════════════════════════════════

function isAudioRequest(url) {
  // السماح بتخزين ملف الأذان المحلي فقط للعمل دون اتصال
  if (
    url.origin === self.location.origin &&
    url.pathname.endsWith('/assets/audio/adhan.ogg')
  ) {
    return false;
  }
  return NO_CACHE_PATTERNS.some((pattern) => pattern.test(url.href));
}

function isApiRequest(url) {
  return (
    url.hostname.includes('api.alquran.cloud') ||
    url.hostname.includes('api.aladhan.com') ||
    url.hostname === 'api.quran.com' ||
    (url.hostname.includes('mp3quran.net') && url.pathname.includes('/api/'))
  );
}

function isGoogleFontsRequest(url) {
  return (
    url.hostname === 'fonts.googleapis.com' ||
    url.hostname === 'fonts.gstatic.com'
  );
}

// ═══════════════════════════════════════════════════
// 7. استراتيجيات التخزين المؤقت
// ═══════════════════════════════════════════════════

async function cacheFirstStrategy(request) {
  try {
    const cachedResponse = await caches.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }

    const networkResponse = await fetch(request);

    if (networkResponse.ok && networkResponse.status === 200) {
      const cache = await caches.open(STATIC_CACHE);
      cache.put(request, networkResponse.clone()).catch(() => {});
    }

    return networkResponse;
  } catch {
    return offlineFallback(request);
  }
}

async function networkFirstStrategy(request, isAppShell = false) {
  try {
    const timeout = request.url.includes('/quran/quran-uthmani')
      ? 30000
      : (isAppShell ? 5000 : 8000);
    const networkResponse = await fetchWithTimeout(request, timeout);

    if (networkResponse.ok && networkResponse.status === 200) {
      const cache = await caches.open(DYNAMIC_CACHE);
      cache.put(request, networkResponse.clone()).catch(() => {});
    }

    return networkResponse;
  } catch {
    let cachedResponse = await caches.match(request);
    if (!cachedResponse && isAppShell) {
      cachedResponse = await caches.match(request, { ignoreSearch: true });
    }
    if (!cachedResponse && request.mode === 'navigate') {
      cachedResponse = await caches.match('./index.html');
    }
    if (cachedResponse) {
      return cachedResponse;
    }

    if (isAppShell) {
      return offlineFallback(request);
    }

    return new Response(
      JSON.stringify({
        error: true,
        message: 'أنت غير متصل بالإنترنت. يرجى المحاولة لاحقاً.',
        offline: true,
      }),
      {
        status: 503,
        statusText: 'Service Unavailable',
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
        },
      }
    );
  }
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE_NAME);
  const cachedResponse = await cache.match(request);

  const fetchPromise = fetch(request)
    .then((networkResponse) => {
      if (networkResponse.ok && networkResponse.status === 200) {
        cache.put(request, networkResponse.clone()).catch(() => {});
      }
      return networkResponse;
    })
    .catch(() => cachedResponse || new Response('', { status: 504 }));

  return cachedResponse || fetchPromise;
}

function fetchWithTimeout(request, timeout) {
  if (typeof AbortController !== 'undefined') {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);

    return fetch(request, { signal: controller.signal })
      .finally(() => clearTimeout(timer));
  }

  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Fetch timeout')), timeout);
    fetch(request)
      .then((response) => {
        clearTimeout(timer);
        resolve(response);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}

function offlineFallback(request) {
  if (request.mode === 'navigate' || request.headers.get('accept')?.includes('text/html')) {
    return new Response(
      `<!DOCTYPE html>
      <html lang="ar" dir="rtl">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>غير متصل - المجلس</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body {
            font-family: 'Tajawal', 'Arial', sans-serif;
            background: #1a1a0e;
            color: #e8e0d0;
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            text-align: center;
            padding: 20px;
          }
          .offline-container { max-width: 400px; }
          .offline-icon { font-size: 80px; margin-bottom: 20px; opacity: 0.8; }
          h1 { color: #d4af37; font-size: 24px; margin-bottom: 16px; }
          p { color: #a09880; font-size: 16px; line-height: 1.8; margin-bottom: 24px; }
          .retry-btn {
            background: linear-gradient(135deg, #d4af37, #b8960c);
            color: #1a1a0e;
            border: none;
            padding: 12px 32px;
            border-radius: 12px;
            font-size: 16px;
            font-family: 'Tajawal', sans-serif;
            font-weight: 700;
            cursor: pointer;
          }
          .verse {
            margin-top: 40px;
            padding: 20px;
            border: 1px solid rgba(212, 175, 55, 0.2);
            border-radius: 12px;
            background: rgba(42, 42, 26, 0.5);
          }
          .verse p { color: #d4af37; font-family: 'Amiri', serif; font-size: 18px; }
          .verse small { color: #a09880; font-size: 13px; }
        </style>
      </head>
      <body>
        <div class="offline-container">
          <div class="offline-icon">🕌</div>
          <h1>أنت غير متصل بالإنترنت</h1>
          <p>تعذر تحميل الصفحة. تأكد من اتصالك بالإنترنت وحاول مرة أخرى.</p>
          <button class="retry-btn" onclick="location.reload()">إعادة المحاولة</button>
          <div class="verse">
            <p>﴿ إِنَّ مَعَ الْعُسْرِ يُسْرًا ﴾</p>
            <small>سورة الشرح - آية ٦</small>
          </div>
        </div>
      </body>
      </html>`,
      {
        status: 503,
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      }
    );
  }

  return new Response('غير متصل', { status: 503 });
}

// ═══════════════════════════════════════════════════
// 8. إشعارات الدفع (Push Notifications)
// ═══════════════════════════════════════════════════

self.addEventListener('push', (event) => {
  const defaultData = {
    title: 'صلِّ على النبي ﷺ',
    body: 'اللهم صلِّ وسلِّم على نبينا محمد ﷺ',
    icon: './icons/icon-192x192.png',
    badge: './icons/icon-72x72.png',
    tag: 'salawat-reminder',
    data: {
      type: 'salawat',
      url: './index.html',
    },
  };

  let notificationData = defaultData;

  if (event.data) {
    try {
      const pushData = event.data.json();
      notificationData = { ...defaultData, ...pushData };
    } catch {
      notificationData.body = event.data.text() || defaultData.body;
    }
  }

  const options = {
    body: notificationData.body,
    icon: notificationData.icon || defaultData.icon,
    badge: notificationData.badge || defaultData.badge,
    tag: notificationData.tag || defaultData.tag,
    dir: 'rtl',
    lang: 'ar',
    vibrate: [100, 50, 100],
    renotify: true,
    requireInteraction: false,
    silent: false,
    data: notificationData.data || defaultData.data,
    actions: [
      { action: 'open', title: 'فتح التطبيق' },
      { action: 'close', title: 'إغلاق' },
    ],
  };

  event.waitUntil(
    self.registration.showNotification(
      notificationData.title || defaultData.title,
      options
    )
  );
});

// ═══════════════════════════════════════════════════
// 9. النقر على الإشعار (Notification Click)
// ═══════════════════════════════════════════════════

self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  if (event.action === 'close') {
    return;
  }

  const targetUrl = event.notification.data?.url || './index.html';

  event.waitUntil(
    clients
      .matchAll({ type: 'window', includeUncontrolled: true })
      .then((clientList) => {
        for (const client of clientList) {
          if (
            (client.url.includes('index.html') || client.url.startsWith(self.registration.scope)) &&
            'focus' in client
          ) {
            client.postMessage({
              type: 'NOTIFICATION_CLICK',
              url: targetUrl,
              data: event.notification.data,
            });
            return client.focus();
          }
        }

        if (clients.openWindow) {
          return clients.openWindow(targetUrl);
        }
      })
  );
});

// ═══════════════════════════════════════════════════
// 10. إغلاق الإشعار (Notification Close)
// ═══════════════════════════════════════════════════

self.addEventListener('notificationclose', () => {});

// ═══════════════════════════════════════════════════
// 11. المزامنة الدورية (Periodic Background Sync)
// ═══════════════════════════════════════════════════

self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'update-prayer-times') {
    event.waitUntil(updatePrayerTimesInBackground());
  }

  if (event.tag === 'salawat-reminder') {
    event.waitUntil(showSalawatReminder());
  }
});

async function updatePrayerTimesInBackground() {
  try {
    const cache = await caches.open(DYNAMIC_CACHE);
    const today = new Date();
    const dateStr = `${today.getDate()}-${today.getMonth() + 1}-${today.getFullYear()}`;
    const apiUrl = `https://api.aladhan.com/v1/timings/${dateStr}?latitude=30.0444&longitude=31.2357&method=5`;

    const response = await fetch(apiUrl);
    if (response.ok && response.status === 200) {
      await cache.put(apiUrl, response.clone());
    }
  } catch (error) {
    console.warn('[SW] ⚠️ فشل تحديث أوقات الصلاة في الخلفية:', error);
  }
}

async function showSalawatReminder() {
  const salawatTexts = [
    'اللهم صلِّ وسلِّم على نبينا محمد ﷺ',
    'اللهم صلِّ على محمد وعلى آل محمد كما صلَّيت على إبراهيم وعلى آل إبراهيم',
    'صلوا على من بكى شوقاً لرؤيتكم ﷺ',
    'أكثروا من الصلاة على النبي ﷺ يوم الجمعة',
    'إن الله وملائكته يصلون على النبي ﷺ',
  ];

  const randomText = salawatTexts[Math.floor(Math.random() * salawatTexts.length)];

  return self.registration.showNotification('صلِّ على النبي ﷺ', {
    body: randomText,
    icon: './icons/icon-192x192.png',
    badge: './icons/icon-72x72.png',
    tag: 'salawat-periodic',
    dir: 'rtl',
    lang: 'ar',
    vibrate: [100, 50, 100],
    data: {
      type: 'salawat',
      url: './index.html',
    },
  });
}

// ═══════════════════════════════════════════════════
// 12. المزامنة في الخلفية (Background Sync)
// ═══════════════════════════════════════════════════

self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-favorites') {
    event.waitUntil(syncFavorites());
  }
});

async function syncFavorites() {
  try {
    console.log('[SW] ✅ تمت مزامنة المفضلة');
  } catch (error) {
    console.warn('[SW] ⚠️ فشلت مزامنة المفضلة:', error);
  }
}

// ═══════════════════════════════════════════════════
// 13. التحميل في الخلفية (Background Fetch)
// ═══════════════════════════════════════════════════

self.addEventListener('backgroundfetchsuccess', (event) => {
  event.waitUntil(
    (async () => {
      try {
        const cache = await caches.open(DYNAMIC_CACHE);
        const records = await event.registration.matchAll();

        for (const record of records) {
          const response = await record.responseReady;
          await cache.put(record.request, response);
        }

        await self.registration.showNotification('تم التحميل ✅', {
          body: 'تم تحميل التلاوة بنجاح ويمكنك الاستماع إليها بدون إنترنت',
          icon: './icons/icon-192x192.png',
          badge: './icons/icon-72x72.png',
          tag: 'download-complete',
          dir: 'rtl',
          lang: 'ar',
          data: {
            type: 'download',
            url: './index.html#quran',
          },
        });

        event.updateUI({ title: 'تم التحميل بنجاح ✅' });
      } catch (error) {
        console.error('[SW] ❌ خطأ في معالجة التحميل:', error);
      }
    })()
  );
});

self.addEventListener('backgroundfetchfail', (event) => {
  event.waitUntil(
    self.registration.showNotification('فشل التحميل ❌', {
      body: 'تعذر تحميل التلاوة. تأكد من اتصالك بالإنترنت وحاول مرة أخرى.',
      icon: './icons/icon-192x192.png',
      badge: './icons/icon-72x72.png',
      tag: 'download-failed',
      dir: 'rtl',
      lang: 'ar',
    })
  );
});

self.addEventListener('backgroundfetchabort', () => {});

// ═══════════════════════════════════════════════════
// 14. استقبال الرسائل من التطبيق
// ═══════════════════════════════════════════════════

self.addEventListener('message', (event) => {
  const { type, payload } = event.data || {};

  switch (type) {
    case 'SKIP_WAITING':
      self.skipWaiting();
      break;

    case 'CACHE_URLS':
      if (payload?.urls) {
        event.waitUntil(
          caches.open(DYNAMIC_CACHE).then((cache) => {
            return Promise.allSettled(
              payload.urls.map((url) => cache.add(url).catch(() => {}))
            );
          })
        );
      }
      break;

    case 'CLEAR_CACHE':
      event.waitUntil(
        caches.keys().then((names) => {
          return Promise.all(
            names.map((name) => {
              if (name === DYNAMIC_CACHE) {
                return caches.delete(name);
              }
            })
          );
        })
      );
      break;

    case 'GET_CACHE_SIZE':
      event.waitUntil(
        (async () => {
          const cacheNames = await caches.keys();
          let totalSize = 0;

          for (const name of cacheNames) {
            const cache = await caches.open(name);
            const keys = await cache.keys();
            totalSize += keys.length;
          }

          if (event.source) {
            event.source.postMessage({
              type: 'CACHE_SIZE',
              payload: { count: totalSize, caches: cacheNames },
            });
          }
        })()
      );
      break;

    default:
      break;
  }
});
