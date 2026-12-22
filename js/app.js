/* =============================================================================
   تطبيق «المجلس: الموسوعة القرآنية والابتهالات»
   الملف البرمجي الرئيسي المعتمد: js/app.js
   الإصدار: 2.1 - ترميز UTF-8 نقي 100%
   - إذاعة القرآن الكريم من القاهرة (بث مباشر 24 ساعة)
   - المصحف التفاعلي المرتل والمجود مع نظام الترقيم الثلاثي وعلامة الختمة
   - مؤقت النوم والإيقاف التلقائي (15، 30، 45، 60 دقيقة)
   - السبحة الإلكترونية الذكية مع الاهتزاز والعداد اليومي
   - موسوعة التواشيح والابتهالات الشاملة في صفحة واحدة
   - مواقيت الصلاة ونظام التجدد التلقائي اليومي
   ============================================================================= */

// ═══════════════════════════════════════════════════════════════
// 1. حالة التطبيق المركزية (State Management)
// ═══════════════════════════════════════════════════════════════
const STATE = {
  currentPage: 'home',
  currentSurahNumber: 1,
  currentAyahIndex: 0,
  currentMode: 'murattal', // 'murattal' | 'mojawwad'
  currentReciter: null,

  // المشغل الصوتي للمصحف ونظام الاسترداد الذكي
  quranAudio: null,
  audioFallbackChain: [],
  audioFallbackIndex: 0,
  wordSegments: [],
  activeWordIndex: -1,

  // المشغل الصوتي العام (إذاعة القاهرة والابتهالات)
  globalAudio: null,
  activeAudioTrack: null,
  isGlobalPlaying: false,
  isCairoRadioPlaying: false,

  // المشغل الصوتي التفاعلي الموحد (النوادر والابتهالات)
  modernPlayer: {
    track: null,
    isLooping: false,
    isMinimized: false,
    isLyricsVisible: true
  },

  // مؤقت النوم والإيقاف التلقائي (Sleep Timer)
  sleepTimer: {
    minutes: 0,
    targetTimestamp: null,
    intervalId: null
  },

  // علامة الختمة والتوقف (Bookmark)
  bookmark: null,
  lastRead: null,

  // قارئ القصص الصوتي الآلي (Speech Synthesis)
  speechSynth: window.speechSynthesis || null,
  speechUtterance: null,
  isSpeechPlaying: false,

  // مواقيت الصلاة والأذان
  prayerTimes: null,
  nextPrayer: null,
  countdownInterval: null,
  adhanMuteSettings: { Fajr: true, Dhuhr: true, Asr: true, Maghrib: true, Isha: true },
  adhanSettings: { enabled: false, playedToday: {} },
  adhanAudio: null,
  isAdhanActive: false,

  // السبحة الإلكترونية الذكية
  tasbeeh: {
    count: 0,
    total: 0,
    dailyTotal: 0,
    lastDate: '',
    dhikrId: 'subhanallah'
  }
};

// ═══════════════════════════════════════════════════════════════
// 2. تشغيل التطبيق (DOM Initialization)
// ═══════════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  initCouncilTheme();
  initIslamicApp();
});

function initCouncilTheme() {
  const root = document.documentElement;
  root.dataset.theme = 'dark';
  root.dataset.themePreference = 'dark';
  root.style.colorScheme = 'dark';
  try { localStorage.setItem('el-magles-color-mode', 'dark'); } catch (_) {}
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', '#050505');
}

function applyCouncilTheme() {
  const root = document.documentElement;
  root.dataset.theme = 'dark';
  root.dataset.themePreference = 'dark';
  root.style.colorScheme = 'dark';
  try { localStorage.setItem('el-magles-color-mode', 'dark'); } catch (_) {}
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', '#050505');
}

function initWinterSeasonEffect() {
  const snow = document.getElementById('winter-snow');
  if (!snow) return;
  let enabled = true;
  try { enabled = localStorage.getItem('el-magles-winter-effects') !== 'off'; } catch (_) {}
  document.body.classList.toggle('winter-effects-off', !enabled);
  const button = document.getElementById('winter-season-toggle');
  if (button) {
    button.setAttribute('aria-pressed', String(enabled));
    button.textContent = enabled ? '❄️ أجواء الشتاء' : '❄️ تشغيل أجواء الشتاء';
    button.addEventListener('click', () => {
      enabled = !enabled;
      document.body.classList.toggle('winter-effects-off', !enabled);
      button.setAttribute('aria-pressed', String(enabled));
      button.textContent = enabled ? '❄️ أجواء الشتاء' : '❄️ تشغيل أجواء الشتاء';
      try { localStorage.setItem('el-magles-winter-effects', enabled ? 'on' : 'off'); } catch (_) {}
    });
  }
}

function initIslamicApp() {
  console.log('🕌 بدء تشغيل تطبيق المجلس - الموسوعة القرآنية والابتهالات...');
  initWinterSeasonEffect();

  // لا نسمح بتعطل قسم واحد بإيقاف التطبيق بالكامل.
  const runInitStep = (label, task) => {
    try {
      task();
    } catch (error) {
      console.error(`[المجلس] تعذر تهيئة قسم: ${label}`, error);
    }
  };

  try {
    runInitStep('التخزين المحلي', loadPersistedData);
    runInitStep('مشغلات الصوت', initAudioElements);
    runInitStep('مواقيت الصلاة', initPrayerSystem);
    runInitStep('ورد اليوم', initDailyRenewalSystem);
    runInitStep('المصحف التفاعلي', initQuranReader);
    runInitStep('تجهيز نص المصحف دون اتصال', scheduleQuranOfflineWarmup);
    runInitStep('علامة الختمة', initBookmarkSystem);
    runInitStep('إذاعة القرآن', initRadioSection);
    runInitStep('النوادر والابتهالات', initRareAndIbtehalatSection);
    runInitStep('موسوعة القراء', initRecitersEncyclopedia);
    runInitStep('تحديث مكتبة القراء الرسمية', () => loadMp3QuranV4Catalog().catch(error => console.warn('[المجلس] تعذر تحديث فهرس MP3Quran v4:', error)));
    runInitStep('حصن المسلم', initAzkarSection);
    runInitStep('قصص الأنبياء', initStoriesSection);
    runInitStep('المسبحة', initTasbeehSection);
    runInitStep('التذكير بالصلاة على النبي', setupSalawatReminder);
    runInitStep('التنقل الداخلي', handleInitialRoute);
  } finally {
    // إخفاء شاشة البداية حتى لو حدث خطأ أثناء تهيئة أحد الأقسام.
    const hideLoadingScreen = () => {
      const loadingScreen = document.getElementById('loading');
      if (loadingScreen) {
        loadingScreen.style.opacity = '0';
        setTimeout(() => { loadingScreen.style.display = 'none'; }, 400);
      }
    };
    hideLoadingScreen();
    // شبكة الأمان: لا تترك شاشة البداية ظاهرة بسبب أي خطأ غير متوقع.
    setTimeout(hideLoadingScreen, 1800);
  }
}

// ═══════════════════════════════════════════════════════════════
// 3. التخزين المحلي (LocalStorage)
// ═══════════════════════════════════════════════════════════════
function loadPersistedData() {
  try {
    // استرجاع بيانات السبحة والتسبيح اليومي
    const todayStr = new Date().toISOString().slice(0, 10);
    const savedTasbeeh = localStorage.getItem('app_tasbeeh_data');
    if (savedTasbeeh) {
      STATE.tasbeeh = { ...STATE.tasbeeh, ...JSON.parse(savedTasbeeh) };
      if (STATE.tasbeeh.lastDate !== todayStr) {
        STATE.tasbeeh.dailyTotal = 0;
        STATE.tasbeeh.lastDate = todayStr;
      }
    } else {
      STATE.tasbeeh.lastDate = todayStr;
    }

    // استرجاع إعدادات الأذان لكل صلاة
    const savedAdhan = localStorage.getItem('app_adhan_settings');
    if (savedAdhan) {
      STATE.adhanMuteSettings = { ...STATE.adhanMuteSettings, ...JSON.parse(savedAdhan) };
    }

    // استرجاع زر الأذان الرئيسي وسجل الصلوات التي أُذّن لها اليوم
    STATE.adhanSettings.enabled = localStorage.getItem('app_adhan_master_enabled') === 'true';
    const playedToday = localStorage.getItem('app_adhan_played_today');
    if (playedToday) STATE.adhanSettings.playedToday = JSON.parse(playedToday);

    // استرجاع علامة الختمة وآخر موضع قراءة
    const savedBookmark = localStorage.getItem('quran_bookmark');
    if (savedBookmark) STATE.bookmark = JSON.parse(savedBookmark);
    const savedLastRead = localStorage.getItem('quran_last_read');
    if (savedLastRead) STATE.lastRead = JSON.parse(savedLastRead);
  } catch (e) {
    console.warn('LocalStorage load error:', e);
  }
}

function savePersistedData(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn('LocalStorage save error:', e);
  }
}

// ═══════════════════════════════════════════════════════════════
// 4. نظام التنقل السلس بين الأقسام
// ═══════════════════════════════════════════════════════════════
function navigateTo(pageId) {
  if (!pageId) return;

  // توجيه تلقائي للأقسام القديمة إلى قسم النوادر والابتهالات الموحد
  if (pageId === 'rare-quran' || pageId === 'ibtehalat') {
    pageId = 'rare-ibtehalat';
  }

  const targetPage = document.getElementById(`page-${pageId}`);
  if (!targetPage) return;

  STATE.currentPage = pageId;

  if (pageId === 'library' && typeof renderPersonalLibraryPage === 'function') renderPersonalLibraryPage();
  if (pageId === 'reciter-profile' && typeof renderReciterProfile === 'function') renderReciterProfile();

  // تحديث محتوى اليوم عند العودة للرئيسية أو حصن المسلم، حتى لو ظل التطبيق مفتوحاً بعد منتصف الليل.
  if (pageId === 'home' && typeof initDailyRenewalSystem === 'function') initDailyRenewalSystem();
  if ((pageId === 'home' || pageId === 'azkar') && typeof updateDailyDhikrUI === 'function') updateDailyDhikrUI();

  // إخفاء كافة الصفحات وتفعيل الصفحة المطلوبة
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  targetPage.classList.add('active');

  // تحديث شريط التنقل السفلي
  const navPageId = pageId === 'reciter-profile' ? 'reciters' : pageId;
  document.querySelectorAll('.nav-tab-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.page === navPageId);
  });

  // التمرير لأعلى بسلاسة
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // تحديث الرابط في المتصفح
  if (window.location.hash.replace('#', '') !== pageId) {
    window.location.hash = pageId;
  }
}

function handleInitialRoute() {
  const hash = window.location.hash.replace('#', '');
  if (hash && document.getElementById(`page-${hash}`)) {
    navigateTo(hash);
  } else {
    navigateTo('home');
  }

  window.addEventListener('popstate', () => {
    const page = window.location.hash.replace('#', '') || 'home';
    if (document.getElementById(`page-${page}`)) {
      navigateTo(page);
    }
  });
}

// ═══════════════════════════════════════════════════════════════
// 5. تهيئة عناصر الصوت والمشغلات
// ═══════════════════════════════════════════════════════════════
function initAudioElements() {
  STATE.globalAudio = document.getElementById('main-audio-element');
  STATE.quranAudio = new Audio();
  STATE.quranAudio.preload = 'metadata';

  // أحداث مشغل صوت المصحف
  STATE.quranAudio.addEventListener('timeupdate', onQuranAudioTimeUpdate);
  STATE.quranAudio.addEventListener('loadedmetadata', onQuranAudioLoadedMetadata);
  STATE.quranAudio.addEventListener('durationchange', onQuranAudioLoadedMetadata);
  STATE.quranAudio.addEventListener('ended', () => {
    stopQuranSyncLoop();
    onQuranAyahEnded();
  });
  STATE.quranAudio.addEventListener('play', () => {
    updateHudPlayBtn(true);
    startQuranSyncLoop();
  });
  STATE.quranAudio.addEventListener('pause', () => {
    updateHudPlayBtn(false);
    stopQuranSyncLoop();
  });
  STATE.quranAudio.addEventListener('error', (e) => {
    console.warn('[Smart Fallback] Audio error on:', STATE.quranAudio.src);
    if (STATE.audioFallbackChain && STATE.audioFallbackIndex < STATE.audioFallbackChain.length - 1) {
      STATE.audioFallbackIndex++;
      const nextSource = STATE.audioFallbackChain[STATE.audioFallbackIndex];
      showToast('⚠️ جاري التبديل التلقائي إلى خادم بديل مباشر...');
      STATE.quranAudio.src = nextSource;
      STATE.quranAudio.load();
      STATE.quranAudio.play().catch(() => {});
    } else {
      updateHudPlayBtn(false);
      showToast('تعذر تشغيل هذا المقطع حالياً ⚠️');
    }
  });

  // تهيئة عنصر صوت الأذان المستقل
  STATE.adhanAudio = document.getElementById('adhan-audio-element');
  if (STATE.adhanAudio) {
    STATE.adhanAudio.addEventListener('ended', () => { STATE.isAdhanActive = false; });
    STATE.adhanAudio.addEventListener('error', () => {
      STATE.isAdhanActive = false;
      console.warn('Adhan audio file could not be loaded:', STATE.adhanAudio.currentSrc || STATE.adhanAudio.src);
    });
  }

  // أحداث المشغل الصوتي التفاعلي الموحد (الإذاعة والابتهالات والنوادر)
  if (STATE.globalAudio) {
    STATE.globalAudio.preload = 'metadata';
    STATE.globalAudio.addEventListener('play', () => {
      updateModernPlayBtn(true);
    });
    STATE.globalAudio.addEventListener('playing', () => {
      updateModernPlayBtn(true);
      if (STATE.isCairoRadioPlaying) {
        updateCairoRadioUI(true);
      }
    });
    STATE.globalAudio.addEventListener('pause', () => {
      updateModernPlayBtn(false);
      if (STATE.isCairoRadioPlaying) {
        updateCairoRadioUI(false);
      }
    });
    STATE.globalAudio.addEventListener('ended', () => {
      // إذا كان التسجيل ضمن قائمة الاستماع، انتقل تلقائياً للتسجيل التالي.
      if (playNextQueuedTrackOnEnd()) return;
      // انتهى الملف: أعد كل مؤشرات التشغيل إلى ▶ ولا تترك بطاقة عالقة على إيقاف مؤقت.
      updateModernPlayBtn(false);
      document.querySelectorAll('.audio-item-card.is-playing, .media-audio-card.is-playing').forEach(card => {
        card.classList.remove('is-playing');
        const button = card.querySelector('.audio-card-play-btn');
        if (button) button.textContent = '▶';
      });
      if (STATE.isCairoRadioPlaying) {
        updateCairoRadioUI(false);
        STATE.isCairoRadioPlaying = false;
      }
      if ('mediaSession' in navigator) {
        try { navigator.mediaSession.playbackState = 'none'; } catch (_) {}
      }
    });
    STATE.globalAudio.addEventListener('timeupdate', onModernAudioTimeUpdate);
    STATE.globalAudio.addEventListener('loadedmetadata', onModernAudioLoadedMetadata);
    STATE.globalAudio.addEventListener('error', (e) => {
      // تجنب إظهار رسالة الخطأ إذا كان الصوت متوقفاً أو المصدر فارغاً
      if (!STATE.globalAudio.src || STATE.globalAudio.src === '' || STATE.globalAudio.src === window.location.href) return;

      if (STATE.isCairoRadioPlaying) {
        cairoRadioFallbackIndex++;
        if (cairoRadioFallbackIndex < CAIRO_RADIO_URLS.length) {
          const nextUrl = CAIRO_RADIO_URLS[cairoRadioFallbackIndex];
          console.warn(`[Cairo Radio Fallback] Switching to mirror #${cairoRadioFallbackIndex}: ${nextUrl}`);
          STATE.globalAudio.src = nextUrl;
          STATE.globalAudio.play().catch(err => console.warn('Mirror play error:', err));
          return;
        }
      }
      console.warn('Audio playback error on source:', STATE.globalAudio.src);
      updateModernPlayBtn(false);
      if (!STATE.isCairoRadioPlaying && STATE.modernPlayer.track &&
          markIbtehalTrackUnavailable(STATE.modernPlayer.track, STATE.globalAudio.error && STATE.globalAudio.error.code)) return;
      if (!STATE.isCairoRadioPlaying) showToast('تعذر تشغيل التسجيل الآن. اختر تسجيلاً آخر.');
      if (STATE.isCairoRadioPlaying) {
        updateCairoRadioUI(false);
        STATE.isCairoRadioPlaying = false;
      }
    });
  }
}

function onQuranAudioLoadedMetadata() {
  if (!STATE.quranAudio || isNaN(STATE.quranAudio.duration)) return;
  const totEl = document.getElementById('hud-time-total');
  if (totEl && STATE.quranAudio.duration > 0 && STATE.quranAudio.duration !== Infinity) {
    totEl.textContent = formatAudioTime(STATE.quranAudio.duration);
  }
}

// ═══════════════════════════════════════════════════════════════
// 6. مواقيت الصلاة والعد التنازلي في صدارة الصفحة الرئيسية
// ═══════════════════════════════════════════════════════════════
// رقم الطلب يمنع استجابة القاهرة القديمة من استبدال نتيجة الموقع الأدق.
let prayerFetchSequence = 0;

const PRAYER_CITIES = {
  cairo: { name: 'القاهرة، مصر', lat: 30.0444, lng: 31.2357 },
  giza: { name: 'الجيزة، مصر', lat: 30.0131, lng: 31.2089 },
  alexandria: { name: 'الإسكندرية، مصر', lat: 31.2001, lng: 29.9187 },
  mansoura: { name: 'المنصورة، مصر', lat: 31.0409, lng: 31.3785 },
  tanta: { name: 'طنطا، مصر', lat: 30.7865, lng: 31.0004 },
  ismailia: { name: 'الإسماعيلية، مصر', lat: 30.5965, lng: 32.2715 },
  suez: { name: 'السويس، مصر', lat: 29.9668, lng: 32.5498 },
  'port-said': { name: 'بورسعيد، مصر', lat: 31.2653, lng: 32.3019 },
  fayoum: { name: 'الفيوم، مصر', lat: 29.3084, lng: 30.8428 },
  minya: { name: 'المنيا، مصر', lat: 28.1099, lng: 30.7503 },
  assiut: { name: 'أسيوط، مصر', lat: 27.1809, lng: 31.1837 },
  sohag: { name: 'سوهاج، مصر', lat: 26.5591, lng: 31.6957 },
  qena: { name: 'قنا، مصر', lat: 26.1551, lng: 32.7160 },
  luxor: { name: 'الأقصر، مصر', lat: 25.6872, lng: 32.6396 },
  aswan: { name: 'أسوان، مصر', lat: 24.0889, lng: 32.8998 }
};

async function initPrayerSystem() {
  updateHomeDates();
  const citySelect = document.getElementById('prayer-city-select');
  let savedCity = null;
  try { savedCity = localStorage.getItem('majlis_prayer_city_v1'); } catch (_) {}
  const hasManualCity = Object.prototype.hasOwnProperty.call(PRAYER_CITIES, savedCity);
  const initialCity = hasManualCity ? savedCity : 'cairo';
  const city = PRAYER_CITIES[initialCity];
  if (citySelect) {
    citySelect.value = initialCity;
    citySelect.addEventListener('change', () => {
      const selected = PRAYER_CITIES[citySelect.value] || PRAYER_CITIES.cairo;
      try { localStorage.setItem('majlis_prayer_city_v1', citySelect.value); } catch (_) {}
      fetchPrayerTimings(selected.lat, selected.lng, selected.name);
    });
  }

  const heroLoc = document.getElementById('hero-location-text');
  const fullLoc = document.getElementById('full-prayer-location');
  const label = city.name + (hasManualCity ? '' : ' (افتراضي)');
  if (heroLoc) heroLoc.textContent = label;
  if (fullLoc) fullLoc.textContent = label;

  // المدينة الافتراضية أو المحفوظة تظهر فوراً ولا تنتظر إذن الموقع.
  fetchPrayerTimings(city.lat, city.lng, city.name);

  // لا نستبدل اختياراً يدوياً محفوظاً بإحداثيات GPS.
  if (!hasManualCity && navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        if (citySelect && citySelect.value !== 'cairo') return;
        fetchPrayerTimings(pos.coords.latitude, pos.coords.longitude, 'موقعك الحالي');
      },
      (error) => console.info('Using Cairo prayer-time fallback:', error && error.code),
      { enableHighAccuracy: false, timeout: 7000, maximumAge: 600000 }
    );
  }
}

async function fetchPrayerTimings(lat, lng, fallbackLocation = null) {
  const requestId = ++prayerFetchSequence;
  const today = new Date();
  const dateStr = `${today.getDate()}-${today.getMonth() + 1}-${today.getFullYear()}`;
  const cacheKey = `majlis_prayer_times_${dateStr}_${lat.toFixed(2)}_${lng.toFixed(2)}`;
  const url = `https://api.aladhan.com/v1/timings/${dateStr}?latitude=${lat}&longitude=${lng}&method=5`;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);
    let res;
    try {
      res = await fetch(url, { signal: controller.signal, cache: 'no-store' });
    } finally {
      clearTimeout(timeoutId);
    }
    if (!res.ok) throw new Error(`Prayer API HTTP ${res.status}`);
    const data = await res.json();
    if (data.code !== 200 || !data.data || !data.data.timings) {
      throw new Error('Prayer API returned an invalid payload');
    }
    if (requestId !== prayerFetchSequence) return;

    const payload = data.data;
    const timings = payload.timings;
    STATE.prayerTimes = timings;
    try {
      localStorage.setItem(cacheKey, JSON.stringify({
        timings,
        date: payload.date || null,
        location: fallbackLocation || (payload.meta && payload.meta.timezone) || 'موقعك الحالي'
      }));
    } catch (storageError) {
      console.info('Prayer times cache unavailable:', storageError);
    }

    const locText = fallbackLocation || (payload.meta && payload.meta.timezone) || 'موقعك الحالي';
    const heroLoc = document.getElementById('hero-location-text');
    if (heroLoc) heroLoc.textContent = locText;
    const fullLoc = document.getElementById('full-prayer-location');
    if (fullLoc) fullLoc.textContent = locText;

    if (payload.date && payload.date.hijri) {
      const h = payload.date.hijri;
      const hijriStr = `${h.day} ${h.month.ar} ${h.year} هـ`;
      const heroHijri = document.getElementById('home-hijri-date');
      if (heroHijri) heroHijri.textContent = hijriStr;
      const fullDate = document.getElementById('full-prayer-date');
      if (fullDate) fullDate.textContent = `${hijriStr} | ${payload.date.gregorian.day} ${payload.date.gregorian.month.en} ${payload.date.gregorian.year}`;
    }

    renderHeroPrayers(timings);
    renderFullPrayersPage(timings);
    startPrayerCountdownLoop();
    updateAdhanMasterUI();
  } catch (error) {
    if (requestId !== prayerFetchSequence) return;
    console.warn('Error fetching prayer times:', error);
    try {
      const cached = JSON.parse(localStorage.getItem(cacheKey) || 'null');
      if (cached && cached.timings) {
        STATE.prayerTimes = cached.timings;
        const label = `${cached.location || fallbackLocation || 'القاهرة، مصر'} (آخر تحديث اليوم)`;
        const heroLoc = document.getElementById('hero-location-text');
        if (heroLoc) heroLoc.textContent = label;
        const fullLoc = document.getElementById('full-prayer-location');
        if (fullLoc) fullLoc.textContent = label;
        renderHeroPrayers(cached.timings);
        renderFullPrayersPage(cached.timings);
        startPrayerCountdownLoop();
        updateAdhanMasterUI();
        return;
      }
    } catch (cacheError) {
      console.info('No cached prayer times available:', cacheError);
    }
    const cityName = fallbackLocation || 'القاهرة، مصر';
    const message = 'المواقيت غير متاحة حاليًا — ستظهر عند عودة الاتصال';
    const heroLoc = document.getElementById('hero-location-text');
    if (heroLoc) heroLoc.textContent = cityName;
    const fullLoc = document.getElementById('full-prayer-location');
    if (fullLoc) fullLoc.textContent = cityName;
    ['fajr','sunrise','dhuhr','asr','maghrib','isha'].forEach(key => {
      const node = document.querySelector('#mini-p-' + key + ' .mini-p-time');
      if (node) node.textContent = '—';
    });
    const container = document.getElementById('full-prayer-times-list');
    if (container) container.innerHTML = '<div class="card prayer-unavailable" role="status">' + message + '</div>';
    const nextName = document.getElementById('hero-next-prayer-name');
    const nextTime = document.getElementById('hero-next-prayer-time');
    if (nextName) nextName.textContent = 'الصلاة القادمة';
    if (nextTime) nextTime.textContent = '—';
  }
}

function updateHomeDates() {
  const now = new Date();
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const gStr = now.toLocaleDateString('ar-EG', options);
  const el = document.getElementById('home-gregorian-date');
  if (el) el.textContent = gStr;
}

function renderHeroPrayers(timings) {
  const prayers = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
  prayers.forEach(p => {
    const raw = timings[p];
    if (raw) {
      const clean = raw.split(' ')[0];
      const target = document.querySelector(`#mini-p-${p.toLowerCase()} .mini-p-time`);
      if (target) target.textContent = clean;
    }
  });

  updateActivePrayerHero();
}

function updateActivePrayerHero() {
  if (!STATE.prayerTimes) return;

  const now = new Date();
  const prayerKeys = [
    { id: 'Fajr', name: 'صلاة الفجر' },
    { id: 'Sunrise', name: 'الشروق' },
    { id: 'Dhuhr', name: 'صلاة الظهر' },
    { id: 'Asr', name: 'صلاة العصر' },
    { id: 'Maghrib', name: 'صلاة المغرب' },
    { id: 'Isha', name: 'صلاة العشاء' }
  ];

  let nextP = null;
  let nextDate = null;

  for (const p of prayerKeys) {
    if (p.id === 'Sunrise') continue;
    const raw = STATE.prayerTimes[p.id];
    if (!raw) continue;

    const [h, m] = raw.split(' ')[0].split(':').map(Number);
    const pDate = new Date(now);
    pDate.setHours(h, m, 0, 0);

    if (pDate > now) {
      nextP = p;
      nextDate = pDate;
      break;
    }
  }

  if (!nextP) {
    nextP = prayerKeys[0];
    const rawFajr = STATE.prayerTimes['Fajr'];
    const [fh, fm] = rawFajr ? rawFajr.split(' ')[0].split(':').map(Number) : [5, 0];
    nextDate = new Date(now);
    nextDate.setDate(now.getDate() + 1);
    nextDate.setHours(fh, fm, 0, 0);
  }

  STATE.nextPrayer = { ...nextP, date: nextDate };

  const nameEl = document.getElementById('hero-next-prayer-name');
  if (nameEl) nameEl.textContent = nextP.name;

  const timeEl = document.getElementById('hero-next-prayer-time');
  const rawTime = STATE.prayerTimes[nextP.id];
  if (timeEl && rawTime) timeEl.textContent = rawTime.split(' ')[0];

  document.querySelectorAll('.mini-prayer-item').forEach(item => item.classList.remove('active'));
  const activeMini = document.getElementById(`mini-p-${nextP.id.toLowerCase()}`);
  if (activeMini) activeMini.classList.add('active');
}

function startPrayerCountdownLoop() {
  if (STATE.countdownInterval) clearInterval(STATE.countdownInterval);

  STATE.countdownInterval = setInterval(() => {
    if (!STATE.nextPrayer || !STATE.nextPrayer.date) return;

    const now = new Date();
    const diff = STATE.nextPrayer.date - now;

    if (diff <= 0) {
      const prayerKey = `${now.toDateString()}_${STATE.nextPrayer.id}`;
      if (!STATE.adhanSettings.playedToday[prayerKey]) {
        STATE.adhanSettings.playedToday[prayerKey] = true;
        savePersistedData('app_adhan_played_today', STATE.adhanSettings.playedToday);
        if (STATE.nextPrayer.id !== 'Sunrise') {
          playAdhanAudio(STATE.nextPrayer.name, STATE.nextPrayer.id);
        }
      }
      updateActivePrayerHero();
      return;
    }

    const hrs = Math.floor(diff / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);

    const cdEl = document.getElementById('hero-prayer-countdown');
    if (cdEl) {
      cdEl.textContent = `متبقي: ${hrs > 0 ? hrs + ' س و ' : ''}${mins} د و ${secs} ث`;
    }
  }, 1000);
}

function toggleMasterAdhan() {
  STATE.adhanSettings.enabled = !STATE.adhanSettings.enabled;
  savePersistedData('app_adhan_master_enabled', STATE.adhanSettings.enabled);
  updateAdhanMasterUI();
  if (!STATE.adhanAudio) STATE.adhanAudio = document.getElementById('adhan-audio-element');
  if (STATE.adhanSettings.enabled) {
    if (!STATE.adhanAudio) {
      showToast('تعذر العثور على ملف صوت الأذان. حدّث الصفحة وحاول مرة أخرى.');
      return;
    }
    pauseCompetingMedia('adhan');
    STATE.adhanAudio.pause();
    STATE.adhanAudio.currentTime = 0;
    STATE.adhanAudio.volume = 1;
    const playPromise = STATE.adhanAudio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.then(() => {
        STATE.isAdhanActive = true;
        showToast('🔊 بدأ تشغيل الأذان التجريبي. اضغط الزر مرة أخرى لإيقافه.');
      }).catch(err => {
        STATE.isAdhanActive = false;
        console.warn('Adhan preview error:', err);
        showToast('لم يعمل الصوت. تأكد من الإنترنت وارفع صوت الوسائط ثم جرّب مرة أخرى.');
      });
    }
  } else {
    if (STATE.adhanAudio) {
      STATE.adhanAudio.pause();
      STATE.adhanAudio.currentTime = 0;
    }
    STATE.isAdhanActive = false;
    showToast('تم إيقاف الأذان التلقائي 🔕');
  }
}
function updateAdhanMasterUI() {
  const isEn = STATE.adhanSettings.enabled;
  const btnHero = document.getElementById('adhan-master-toggle-btn');
  const btnPage = document.getElementById('adhan-master-toggle-btn-page');

  if (btnHero) {
    btnHero.classList.toggle('muted', !isEn);
    const icon = document.getElementById('adhan-toggle-icon');
    const text = document.getElementById('adhan-toggle-text');
    if (icon) icon.textContent = isEn ? '🔊' : '🔕';
    if (text) text.textContent = isEn ? 'الأذان التلقائي: مفعّل (انقر للتجربة / كتم)' : 'الأذان التلقائي: مكتوم (انقر للتفعيل)';
  }

  if (btnPage) {
    btnPage.classList.toggle('muted', !isEn);
    const icon = btnPage.querySelector('.adhan-page-toggle-icon');
    const text = btnPage.querySelector('.adhan-page-toggle-text');
    if (icon) icon.textContent = isEn ? '🔊' : '🔕';
    if (text) text.textContent = isEn ? 'الأذان التلقائي: مفعّل (انقر للتجربة / كتم)' : 'الأذان التلقائي: مكتوم (انقر للتفعيل)';
  }
}

function playAdhanAudio(prayerName, prayerId) {
  if (!STATE.adhanSettings.enabled) return;
  if (prayerId && STATE.adhanMuteSettings[prayerId] === false) return;
  if (!STATE.adhanAudio) {
    STATE.adhanAudio = document.getElementById('adhan-audio-element');
  }
  if (!STATE.adhanAudio) return;

  pauseCompetingMedia('adhan');
  STATE.isAdhanActive = true;
  STATE.adhanAudio.currentTime = 0;
  STATE.adhanAudio.volume = 1.0;

  // إيقاف أي مشغل آخر يعمل حالياً لرفع الأذان بوضوح
  if (STATE.globalAudio) {
    try { STATE.globalAudio.pause(); } catch(e){}
  }
  if (STATE.quranAudio) {
    try { STATE.quranAudio.pause(); } catch(e){}
  }

  STATE.adhanAudio.play().then(() => {
    STATE.isAdhanActive = true;
    showToast(`🕌 حان الآن موعد ${prayerName} حسب مواقيت موقعك 🇪🇬`, 6000);
  }).catch(err => {
    STATE.isAdhanActive = false;
    console.warn('Adhan autoplay blocked by browser:', err);
    showToast(`🕌 حان موعد ${prayerName}، لكن المتصفح منع التشغيل التلقائي. افتح التطبيق واضغط زر الأذان.`, 8000);
  });
}

function triggerAdhanAlert(prayerName, prayerId) {
  playAdhanAudio(prayerName, prayerId);
}

function renderFullPrayersPage(timings) {
  const container = document.getElementById('full-prayer-times-list');
  if (!container) return;

  const prayerNames = [
    { id: 'Fajr', name: 'الفجر', icon: '🌌' },
    { id: 'Sunrise', name: 'الشروق', icon: '🌅' },
    { id: 'Dhuhr', name: 'الظهر', icon: '☀️' },
    { id: 'Asr', name: 'العصر', icon: '🌤️' },
    { id: 'Maghrib', name: 'المغرب', icon: '🌇' },
    { id: 'Isha', name: 'العشاء', icon: '🌙' }
  ];

  container.innerHTML = prayerNames.map(p => {
    const raw = timings[p.id];
    if (!raw) return '';
    const clean = raw.split(' ')[0];
    const isEnabled = STATE.adhanMuteSettings[p.id] !== false;

    const isNext = STATE.nextPrayer && STATE.nextPrayer.id === p.id;
    return `
      <div class="card prayer-time-row ${isNext ? 'is-next-prayer' : ''}" id="full-prayer-${p.id.toLowerCase()}" data-prayer-id="${p.id}" style="display:flex;align-items:center;justify-content:space-between;padding:14px 16px;">
        <div style="display:flex;align-items:center;gap:12px;">
          <span style="font-size:1.6rem;">${p.icon}</span>
          <span style="font-weight:700;font-size:1.05rem;">صلاة ${p.name}${isNext ? ' · القادمة' : ''}</span>
        </div>
        <div style="display:flex;align-items:center;gap:16px;">
          <span style="font-size:1.25rem;font-weight:800;color:var(--gold-light);">${clean}</span>
          ${p.id !== 'Sunrise' ? `
            <button class="action-btn action-btn-secondary" style="padding:6px 10px;font-size:.85rem;" onclick="toggleAdhanMute('${p.id}')">
              ${isEnabled ? '🔔 مفعّل' : '🔕 مكتوم'}
            </button>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');
}

function toggleAdhanMute(prayerId) {
  STATE.adhanMuteSettings[prayerId] = !STATE.adhanMuteSettings[prayerId];
  savePersistedData('app_adhan_settings', STATE.adhanMuteSettings);
  if (STATE.prayerTimes) renderFullPrayersPage(STATE.prayerTimes);
  showToast(STATE.adhanMuteSettings[prayerId] ? `تم تفعيل تنبيه ${prayerId} 🔔` : `تم كتم تنبيه ${prayerId} 🔕`);
}

function getLocalDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
function getDailyAdhkarItem(date = new Date()) {
  if (typeof DAILY_ROTATING_ADHKAR === 'undefined' || !DAILY_ROTATING_ADHKAR.length) return null;
  const start = new Date(date.getFullYear(), 0, 1);
  const today = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const dayNumber = Math.floor((Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) - Date.UTC(start.getFullYear(), start.getMonth(), start.getDate())) / 86400000);
  return DAILY_ROTATING_ADHKAR[dayNumber % DAILY_ROTATING_ADHKAR.length];
}

// ═══════════════════════════════════════════════════════════════
// 7. نظام التجدد التلقائي اليومي (دعاء وورد اليوم)
// ═══════════════════════════════════════════════════════════════
function initDailyRenewalSystem() {
  const today = new Date();
  const dailyItem = getDailyAdhkarItem(today);
  const dayOfMonth = dailyItem ? dailyItem.day : today.getDate();
  const badgeEl = document.getElementById('daily-renewal-day-badge');
  const duaEl = document.getElementById('daily-dua-text');
  const wirdEl = document.getElementById('daily-wird-text');

  if (badgeEl) {
    badgeEl.textContent = `اليوم ${toArabicDigits(dayOfMonth)} من الشهر`;
  }
  if (typeof updateDailyDhikrUI === 'function') updateDailyDhikrUI();

  // التجديد التلقائي لذكر ودعاء اليوم من مصفوفة الـ 31 يوماً الشاملة
  if (typeof DAILY_ROTATING_ADHKAR !== 'undefined' && DAILY_ROTATING_ADHKAR.length > 0) {
    const item = dailyItem || DAILY_ROTATING_ADHKAR[(dayOfMonth - 1) % DAILY_ROTATING_ADHKAR.length];
    if (duaEl && item.text) {
      duaEl.textContent = item.text;
    }
  } else if (typeof DAILY_RENEWAL_DATA !== 'undefined' && DAILY_RENEWAL_DATA.length > 0) {
    const itemIndex = (dayOfMonth - 1) % DAILY_RENEWAL_DATA.length;
    const item = DAILY_RENEWAL_DATA[itemIndex];
    if (duaEl && item.dua) {
      duaEl.textContent = item.dua;
    }
  }

  // ورد اليوم القرآني
  if (typeof DAILY_RENEWAL_DATA !== 'undefined' && DAILY_RENEWAL_DATA.length > 0) {
    const itemIndex = (dayOfMonth - 1) % DAILY_RENEWAL_DATA.length;
    const item = DAILY_RENEWAL_DATA[itemIndex];
    if (wirdEl && item.wird) {
      wirdEl.textContent = item.wird;
    }
  }
}

// تنزيل نسخة نصية كاملة مرة واحدة وتخزينها عبر Service Worker لقراءة جميع السور دون اتصال.
function scheduleQuranOfflineWarmup() {
  const key = 'majlis_quran_offline_ready_v1';
  try { if (localStorage.getItem(key) === 'yes') return; } catch (_) {}
  const warm = async () => {
    if (navigator.onLine === false) return;
    try {
      const response = await fetch('https://api.alquran.cloud/v1/quran/quran-uthmani', { cache: 'no-store' });
      if (!response.ok) throw new Error('Quran offline corpus HTTP ' + response.status);
      const payload = await response.json();
      if (!payload.data || !Array.isArray(payload.data.surahs) || payload.data.surahs.length !== 114) {
        throw new Error('Quran offline corpus is incomplete');
      }
      try { localStorage.setItem(key, 'yes'); } catch (_) {}
      console.info('[المجلس] تم تجهيز نص المصحف للاستخدام دون اتصال.');
    } catch (error) {
      console.info('[المجلس] سيُعاد تجهيز نسخة المصحف دون اتصال لاحقًا:', error);
    }
  };
  if ('requestIdleCallback' in window) window.requestIdleCallback(warm, { timeout: 12000 });
  else window.setTimeout(warm, 5000);
}

// ═══════════════════════════════════════════════════════════════
// 8. المصحف التفاعلي المتقدم وتزامن الكلمات (Word-by-Word Sync)
// ═══════════════════════════════════════════════════════════════

/* قوائم اختيار مخصصة للمصحف: سور وقراء بهوية المجلس */
let READER_PICKER_STATE = { type: null, selectId: null, query: '' };

function ensureReaderPickerButton(selectId) {
  const select = document.getElementById(selectId);
  if (!select) return;
  let button = document.getElementById(selectId + '-custom-trigger');
  if (!button) {
    button = document.createElement('button');
    button.type = 'button';
    button.id = selectId + '-custom-trigger';
    button.className = 'reader-custom-picker-trigger';
    button.setAttribute('aria-haspopup', 'dialog');
    button.addEventListener('click', () => openReaderPicker(selectId));
    select.insertAdjacentElement('afterend', button);
    select.classList.add('reader-native-select-source');
  }
  syncReaderPickerButton(selectId);
}

function syncReaderPickerButton(selectId) {
  const select = document.getElementById(selectId);
  const button = document.getElementById(selectId + '-custom-trigger');
  if (!select || !button) return;
  const option = select.options[select.selectedIndex];
  const label = option ? option.textContent.trim() : 'اختر';
  button.innerHTML = '';
  const text = document.createElement('span');
  text.className = 'reader-custom-picker-value';
  text.textContent = label;
  const arrow = document.createElement('span');
  arrow.className = 'reader-custom-picker-arrow';
  arrow.textContent = '⌄';
  button.append(text, arrow);
}

function openReaderPicker(selectId) {
  const select = document.getElementById(selectId);
  if (!select) return;
  ensureReaderPickerButton(selectId);
  READER_PICKER_STATE = {
    type: selectId === 'reader-surah-select' ? 'surah' : 'reciter',
    selectId,
    query: ''
  };
  renderReaderPickerDialog();
}

function closeReaderPicker() {
  const overlay = document.getElementById('reader-custom-picker-overlay');
  if (overlay) overlay.remove();
  READER_PICKER_STATE = { type: null, selectId: null, query: '' };
}

function renderReaderPickerDialog() {
  const select = document.getElementById(READER_PICKER_STATE.selectId);
  if (!select) return closeReaderPicker();
  let overlay = document.getElementById('reader-custom-picker-overlay');
  if (overlay) overlay.remove();

  overlay = document.createElement('div');
  overlay.id = 'reader-custom-picker-overlay';
  overlay.className = 'reader-custom-picker-overlay';
  overlay.innerHTML = `
    <section class="reader-custom-picker-dialog" role="dialog" aria-modal="true" aria-labelledby="reader-custom-picker-title">
      <div class="reader-custom-picker-handle"></div>
      <header class="reader-custom-picker-header">
        <div><span class="reader-custom-picker-kicker">المجلس • المصحف الشريف</span>
        <h2 id="reader-custom-picker-title">${READER_PICKER_STATE.type === 'surah' ? 'اختيار السورة' : 'اختيار القارئ'}</h2></div>
        <button type="button" class="reader-custom-picker-close" aria-label="إغلاق">×</button>
      </header>
      <label class="reader-custom-picker-search-wrap">
        <span aria-hidden="true">⌕</span>
        <input class="reader-custom-picker-search" type="search" placeholder="${READER_PICKER_STATE.type === 'surah' ? 'ابحث عن اسم السورة أو رقمها...' : 'ابحث عن اسم الشيخ...'}" autocomplete="off">
      </label>
      <div class="reader-custom-picker-count"></div>
      <div class="reader-custom-picker-list" role="listbox"></div>
    </section>`;
  overlay.addEventListener('click', event => { if (event.target === overlay) closeReaderPicker(); });
  overlay.querySelector('.reader-custom-picker-close').addEventListener('click', closeReaderPicker);
  const search = overlay.querySelector('.reader-custom-picker-search');
  search.addEventListener('input', () => {
    READER_PICKER_STATE.query = search.value.trim().toLocaleLowerCase('ar');
    paintReaderPickerOptions(select, overlay);
  });
  document.body.appendChild(overlay);
  paintReaderPickerOptions(select, overlay);
  requestAnimationFrame(() => search.focus());
}

function paintReaderPickerOptions(select, overlay) {
  const list = overlay.querySelector('.reader-custom-picker-list');
  const count = overlay.querySelector('.reader-custom-picker-count');
  const query = READER_PICKER_STATE.query;
  const options = Array.from(select.options).filter(option => {
    const label = option.textContent.trim().toLocaleLowerCase('ar');
    return !query || label.includes(query) || String(option.value).includes(query);
  });
  count.textContent = `${options.length} اختيار متاح`;
  list.innerHTML = '';
  if (!options.length) {
    const empty = document.createElement('div');
    empty.className = 'reader-custom-picker-empty';
    empty.textContent = 'مفيش نتائج مطابقة.. جرّب كلمة تانية';
    list.appendChild(empty);
    return;
  }
  options.forEach(option => {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'reader-custom-picker-option' + (option.value === select.value ? ' is-selected' : '');
    item.setAttribute('role', 'option');
    item.setAttribute('aria-selected', option.value === select.value ? 'true' : 'false');
    const name = document.createElement('span');
    name.className = 'reader-custom-picker-option-name';
    name.textContent = option.textContent.trim();
    const marker = document.createElement('span');
    marker.className = 'reader-custom-picker-radio';
    marker.textContent = option.value === select.value ? '✓' : '';
    item.append(name, marker);
    item.addEventListener('click', () => {
      select.value = option.value;
      select.dispatchEvent(new Event('change', { bubbles: true }));
      syncReaderPickerButton(select.id);
      closeReaderPicker();
    });
    list.appendChild(item);
  });
}

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && document.getElementById('reader-custom-picker-overlay')) closeReaderPicker();
});

function initQuranReader() {
  // ملء قائمة السور الـ 114
  const surahSelect = document.getElementById('reader-surah-select');
  if (surahSelect && typeof SURAHS_LIST !== 'undefined') {
    surahSelect.innerHTML = SURAHS_LIST.map(s =>
      `<option value="${s.number}">سورة ${s.name} (${s.ayahCount} آية)</option>`
    ).join('');
    ensureReaderPickerButton('reader-surah-select');
  }

  // تعيين القارئ الافتراضي وتحديث قائمة القراء حسب وضع المرتل / المجود
  populateReaderReciters();

  // استعادة آخر موضع قراءة، وإلا تبدأ الفاتحة كالمعتاد
  const resume = STATE.lastRead;
  const startSurah = resume && Number.isInteger(resume.surahNumber) && resume.surahNumber >= 1 && resume.surahNumber <= 114 ? resume.surahNumber : 1;
  loadSurah(startSurah).then(() => {
    if (startSurah !== 1 && resume && Number.isInteger(resume.ayahNumber) && resume.ayahNumber > 1) {
      setTimeout(() => highlightActiveAyah(resume.ayahNumber, false), 250);
    }
  });
  updateLastReadDisplay();
}

function switchQuranMode(mode) {
  if (mode !== 'mojawwad' && mode !== 'murattal') mode = 'murattal';
  if (STATE.currentMode === mode) return;
  STATE.currentMode = mode;

  const btnMurattal = document.getElementById('btn-mode-murattal');
  const btnMojawwad = document.getElementById('btn-mode-mojawwad');

  if (btnMurattal) btnMurattal.classList.toggle('active', mode === 'murattal');
  if (btnMojawwad) btnMojawwad.classList.toggle('active', mode === 'mojawwad');

  populateReaderReciters();
  loadSurahAudio(STATE.currentSurahNumber);

  const modeMsg = (mode === 'mojawwad') ? 'تم التبديل إلى [المصحف المجود]' : 'تم التبديل إلى [المصحف المرتل]';
  showToast(modeMsg);
}

function populateReaderReciters() {
  const reciterSelect = document.getElementById('reader-reciter-select');
  if (!reciterSelect || typeof ALL_RECITERS_DATA === 'undefined') return;

  const currentMode = STATE.currentMode;
  let filtered = [];

  if (currentMode === 'mojawwad') {
    // كبار قراء المصحف المجود حصراً (7 قراء معتمدين)
    filtered = ALL_RECITERS_DATA.filter(r => r.supportsMojawwad === true);
  } else {
    // المصحف المرتل حصراً (22 قارئاً معتمداً)
    filtered = ALL_RECITERS_DATA.filter(r => r.supportsMurattal === true);
  }

  if (filtered.length === 0) filtered = ALL_RECITERS_DATA;

  reciterSelect.innerHTML = filtered.map(r =>
    `<option value="${r.id}">${r.name}</option>`
  ).join('');

  // الحفاظ على القارئ الحالي إن كان مدعوماً في هذا النمط، أو اختيار الافتراضي
  const isCurrentValid = filtered.some(r => r.id === STATE.currentReciter?.id);
  let selectedReciter = null;

  if (isCurrentValid) {
    selectedReciter = STATE.currentReciter;
  } else {
    const defaultReciterId = (currentMode === 'mojawwad') ? 'abdulbasit' : 'hussary';
    selectedReciter = filtered.find(r => r.id === defaultReciterId) || filtered[0];
    STATE.currentReciter = selectedReciter;
  }

  reciterSelect.value = selectedReciter.id;
  ensureReaderPickerButton('reader-reciter-select');
  updateReaderHudReciterDisplay();
}

function updateReaderHudReciterDisplay() {
  const hudReciter = document.getElementById('hud-reciter-display');
  if (!hudReciter || !STATE.currentReciter) return;

  const modeLabel = (STATE.currentMode === 'mojawwad') ? 'المصحف المجود' : 'المصحف المرتل';
  hudReciter.textContent = `${STATE.currentReciter.name} (${modeLabel})`;
}

function onReaderReciterChange(reciterId) {
  const reciter = ALL_RECITERS_DATA.find(r => r.id === reciterId);
  if (!reciter) return;

  STATE.currentReciter = reciter;

  if (reciter.supportsMurattal === false && STATE.currentMode === 'murattal') {
    STATE.currentMode = 'mojawwad';
    const btnMurattal = document.getElementById('btn-mode-murattal');
    const btnMojawwad = document.getElementById('btn-mode-mojawwad');
    if (btnMurattal) btnMurattal.classList.remove('active');
    if (btnMojawwad) btnMojawwad.classList.add('active');
    showToast(`تم توجيه التلاوة إلى [المجود] بصوت الشيخ ${reciter.name}`);
  } else if (reciter.supportsMojawwad === false && STATE.currentMode === 'mojawwad') {
    STATE.currentMode = 'murattal';
    const btnMurattal = document.getElementById('btn-mode-murattal');
    const btnMojawwad = document.getElementById('btn-mode-mojawwad');
    if (btnMurattal) btnMurattal.classList.add('active');
    if (btnMojawwad) btnMojawwad.classList.remove('active');
    showToast(`تم توجيه التلاوة إلى [المرتل] بصوت الشيخ ${reciter.name}`);
  }

  updateReaderHudReciterDisplay();
  loadSurahAudio(STATE.currentSurahNumber);
}

async function loadSurah(surahNumber) {
  STATE.currentSurahNumber = surahNumber;
  STATE.currentAyahIndex = 0;
  const selectedSurah = SURAHS_LIST.find(s => s.number === surahNumber);
  STATE.lastRead = { ...(STATE.lastRead || {}), surahNumber, surahName: selectedSurah ? selectedSurah.name : '', ayahNumber: 1, updatedAt: new Date().toISOString() };
  savePersistedData('quran_last_read', STATE.lastRead);
  updateLastReadDisplay();
  STATE.activeWordIndex = -1;

  const surah = SURAHS_LIST.find(s => s.number === surahNumber);
  const surahName = surah ? surah.name : surahNumber;

  const headerTitle = document.getElementById('reader-header-surah-title');
  if (headerTitle) headerTitle.textContent = `سورة ${surahName}`;

  const hudSurah = document.getElementById('hud-surah-name');
  if (hudSurah) hudSurah.textContent = `سورة ${surahName}`;

  const surahSelect = document.getElementById('reader-surah-select');
  if (surahSelect) {
    surahSelect.value = surahNumber;
    syncReaderPickerButton('reader-surah-select');
  }

  const bismillahBanner = document.getElementById('reader-bismillah-banner');
  if (bismillahBanner) {
    bismillahBanner.style.display = (surahNumber !== 1 && surahNumber !== 9) ? 'block' : 'none';
  }

  const container = document.getElementById('reader-verses-container');
  if (container) {
    container.innerHTML = `
      <div style="text-align: center; padding: 40px 0; color: var(--gold-light);">
        <div class="gold-spinner" style="margin: 0 auto 16px;"></div>
        <p>جاري تحميل آيات سورة ${surahName} بالخط العثماني...</p>
      </div>
    `;
  }

  try {
    const quranDotComUrl = `https://api.quran.com/api/v4/verses/by_chapter/${surahNumber}?language=ar&words=true&word_fields=text_uthmani,location&per_page=300`;
    const res = await fetch(quranDotComUrl);
    const data = await res.json();

    if (data.verses && data.verses.length > 0) {
      renderVersesWithWords(data.verses, surahNumber);
    } else {
      throw new Error('Fallback needed');
    }
  } catch (err) {
    // انتظر اكتمال المصدر الاحتياطي قبل إعلان انتهاء تحميل السورة؛
    // هذا ضروري لاستعادة موضع القراءة والمفضلة بدقة.
    await fallbackLoadSurahVerses(surahNumber);
  }

  // تحميل الصوت بنظام الترقيم الثلاثي (001.mp3 إلى 114.mp3)
  loadSurahAudio(surahNumber);
}

function renderVersesWithWords(verses, surahNumber) {
  const container = document.getElementById('reader-verses-container');
  if (!container) return;

  resetQuranSyncState();

  container.innerHTML = verses.map(v => {
    const ayahNum = v.verse_number;
    const wordsHtml = v.words.map((w, wIdx) => {
      if (w.char_type_name === 'end') return '';
      const pos = w.position || (wIdx + 1);
      const cleanWord = w.text_uthmani || w.text;
      return `<span class="quran-word" id="word-${ayahNum}-${pos}" data-ayah="${ayahNum}" data-pos="${pos}" onclick="onWordClicked(${ayahNum}, ${pos})">${cleanWord}</span>`;
    }).join(' ');

    return `
      <div class="verse" id="verse-${ayahNum}" data-verse="${ayahNum}" onclick="playAyahByNumber(${ayahNum})">
        <span class="verse-text">${wordsHtml}</span>
        <span class="verse-number-badge">﴿${toArabicDigits(ayahNum)}﴾</span>
      </div>
    `;
  }).join('');
}

async function fallbackLoadSurahVerses(surahNumber) {
  const container = document.getElementById('reader-verses-container');
  let ayahs = null;

  // المصدر الأول: بيانات السورة المعتادة، وتُحفظ تلقائيًا بواسطة Service Worker.
  try {
    const response = await fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}`);
    if (!response.ok) throw new Error('Surah endpoint HTTP ' + response.status);
    const payload = await response.json();
    if (payload.code === 200 && payload.data && Array.isArray(payload.data.ayahs)) {
      ayahs = payload.data.ayahs;
    }
  } catch (error) {
    console.info('[المجلس] تعذر مصدر السورة المباشر، نجرب النسخة الكاملة المخزنة:', error);
  }

  // المصدر الثاني: النسخة الكاملة المخزنة مسبقًا؛ تتيح فتح أي سورة بعد انقطاع الشبكة.
  if (!ayahs) {
    try {
      const response = await fetch('https://api.alquran.cloud/v1/quran/quran-uthmani');
      if (!response.ok) throw new Error('Offline Quran corpus HTTP ' + response.status);
      const payload = await response.json();
      const surah = payload.data && payload.data.surahs && payload.data.surahs[surahNumber - 1];
      if (surah && Array.isArray(surah.ayahs)) ayahs = surah.ayahs;
    } catch (error) {
      console.warn('[المجلس] تعذر الوصول إلى النسخة الكاملة من نص المصحف:', error);
    }
  }

  if (!ayahs || !ayahs.length) {
    if (container) container.innerHTML = `<div class="card" style="text-align:center;color:var(--danger);">تعذر تحميل الآيات. افتح السورة مرة أثناء الاتصال أو أعد الاتصال بالإنترنت.</div>`;
    return;
  }

  resetQuranSyncState();
  container.innerHTML = ayahs.map((a, idx) => {
    let text = a.text;
    if (surahNumber !== 1 && surahNumber !== 9 && idx === 0) {
      text = text.replace(/^بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ\\s*/, '')
                 .replace(/^بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\\s*/, '')
                 .trim();
    }
    const ayahNumber = a.numberInSurah || idx + 1;
    const words = text.split(/\\s+/);
    const wordsHtml = words.map((word, wordIndex) => {
      const pos = wordIndex + 1;
      return `<span class="quran-word" id="word-${ayahNumber}-${pos}" data-ayah="${ayahNumber}" data-pos="${pos}" onclick="onWordClicked(${ayahNumber}, ${pos})">${word}</span>`;
    }).join(' ');
    return `
      <div class="verse" id="verse-${ayahNumber}" data-verse="${ayahNumber}" onclick="playAyahByNumber(${ayahNumber})">
        <span class="verse-text">${wordsHtml}</span>
        <span class="verse-number-badge">﴿${toArabicDigits(ayahNumber)}﴾</span>
      </div>
    `;
  }).join('');
}

// ═══════════════════════════════════════════════════════════════
// 9. تشغيل صوت السور بنظام الترقيم الثلاثي وحل مشكلة 0:00
// ═══════════════════════════════════════════════════════════════
function loadSurahAudio(surahNumber) {
  if (!STATE.quranAudio) {
    initAudioElements();
  } else {
    STATE.quranAudio.pause();
  }

  const reciter = STATE.currentReciter || ALL_RECITERS_DATA[0];

  // بيانات الوسائط الخاصة بتلاوات المصحف على شاشة القفل وأجهزة أندرويد
  if ('mediaSession' in navigator && typeof MediaMetadata !== 'undefined') {
    try {
      const surah = (typeof SURAHS_LIST !== 'undefined')
        ? SURAHS_LIST.find(item => item.number === surahNumber)
        : null;
      const artwork = new URL('icons/icon-512x512.png', window.location.href).href;
      navigator.mediaSession.metadata = new MediaMetadata({
        title: surah ? ('سورة ' + surah.name) : ('تلاوة القرآن - سورة ' + surahNumber),
        artist: reciter.name || reciter.title || 'تلاوة من المجلس',
        album: 'المجلس - القرآن الكريم',
        artwork: [{ src: artwork, sizes: '512x512', type: 'image/png' }]
      });
      navigator.mediaSession.setActionHandler('play', () => toggleHudPlay());
      navigator.mediaSession.setActionHandler('pause', () => toggleHudPlay());
      navigator.mediaSession.setActionHandler('seekbackward', details => {
        if (STATE.quranAudio) STATE.quranAudio.currentTime = Math.max(0, STATE.quranAudio.currentTime - (details.seekOffset || 10));
      });
      navigator.mediaSession.setActionHandler('seekforward', details => {
        if (STATE.quranAudio && Number.isFinite(STATE.quranAudio.duration)) {
          STATE.quranAudio.currentTime = Math.min(STATE.quranAudio.duration, STATE.quranAudio.currentTime + (details.seekOffset || 10));
        }
      });
    } catch (error) {
      console.warn('Quran media metadata unavailable:', error);
    }
  }
  // الترقيم الثلاثي الصارم: 001.mp3 إلى 114.mp3
  const paddedNum = surahNumber.toString().padStart(3, '0');
  const mode = STATE.currentMode;

  // إعادة ضبط مؤشرات وقت المشغل فوراً لتفادي التوقف الوهمي عند 0:00
  const curEl = document.getElementById('hud-time-current');
  if (curEl) curEl.textContent = '0:00';
  const totEl = document.getElementById('hud-time-total');
  if (totEl) totEl.textContent = '--:--';
  const progEl = document.getElementById('hud-progress');
  if (progEl) progEl.value = 0;

  const chain = [];

  if (mode === 'mojawwad') {
    // الشيخ محمد رفعت له مجلد مستقل؛ لا نستخدم أي رابط بديل قد يسبب خلطاً في الصوت.
    if (reciter.id === 'rifaat') {
      chain.push(`https://server14.mp3quran.net/refat/${paddedNum}.mp3?reciter=rifaat`);
    } else if (reciter.serverMojawwad) {
      chain.push(`${reciter.serverMojawwad}${paddedNum}.mp3`);
    }

    if (reciter.id === 'abdulbasit') {
      chain.push(`https://server7.mp3quran.net/basit_mjwd/${paddedNum}.mp3`);
      chain.push(`https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r1/${paddedNum}.mp3`);
    } else if (reciter.id === 'minshawi') {
      chain.push(`https://server10.mp3quran.net/minsh_mjwd/${paddedNum}.mp3`);
      chain.push(`https://cdn.mp3quran.net/audio/muhammad-minshawi/r2/${paddedNum}.mp3`);
    } else if (reciter.id === 'hussary') {
      chain.push(`https://server13.mp3quran.net/husr_mjwd/${paddedNum}.mp3`);
      chain.push(`https://cdn.mp3quran.net/audio/mahmoud-husary/r2/${paddedNum}.mp3`);
    } else if (reciter.id === 'mustafa') {
      chain.push(`https://server8.mp3quran.net/mustafa/${paddedNum}.mp3`);
    } else if (reciter.id === 'bahtimi') {
      chain.push(`https://server10.mp3quran.net/bahtimi/${paddedNum}.mp3`);
    } else if (reciter.id === 'banna') {
      chain.push(`https://server8.mp3quran.net/bna_mjwd/${paddedNum}.mp3`);
    } else if (reciter.id === 'tablawi') {
      chain.push(`https://server12.mp3quran.net/tblawi/${paddedNum}.mp3`);
    }

    // لا ننتقل إلى قارئ آخر عند تعطل رابط القارئ المختار.
  } else {
    // ─── سيرفرات المرتل الرسمية المباشرة ───
    if (reciter.id === 'rifaat') {
      chain.push(`https://server14.mp3quran.net/refat/${paddedNum}.mp3?reciter=rifaat`);
    } else if (reciter.serverMurattal) {
      chain.push(`${reciter.serverMurattal}${paddedNum}.mp3`);
    }

    // روابط احتياطية لنفس القارئ فقط، ولا نخلط أصوات القراء.
  }

  STATE.audioFallbackChain = [...new Set(chain.filter(Boolean))];
  STATE.audioFallbackIndex = 0;

  STATE.quranAudio.preload = 'metadata';
  if (!STATE.audioFallbackChain.length) {
    STATE.quranAudio.removeAttribute('src');
    STATE.quranAudio.load();
    updateHudPlayBtn(false);
    showToast('لا يوجد رابط صوتي مضبوط لهذا القارئ في هذا النمط حاليًا.');
    return;
  }
  STATE.quranAudio.src = STATE.audioFallbackChain[0];
  STATE.quranAudio.load();

  fetchWordTimings(surahNumber, reciter);
}

function getQdcReciterId(reciterId, mode) {
  const map = {
    hussary: 6,
    minshawi: mode === 'mojawwad' ? 8 : 9,
    abdulbasit: mode === 'mojawwad' ? 1 : 2,
    sudais: 3,
    shatri: 4,
    alafasy: 7,
    shuraim: 10,
    tablawi: 11
  };
  return map[reciterId] || 7;
}

// مؤشرات التخزين المؤقت لتحقيق O(1) في التزامن ومنع التقطيع تماماً
let currentActiveAyahNumber = -1;
let currentActiveAyahEl = null;
let currentActiveWordId = null;
let currentActiveWordEl = null;
let quranRafId = null;

function resetQuranSyncState() {
  currentActiveAyahNumber = -1;
  currentActiveAyahEl = null;
  currentActiveWordId = null;
  currentActiveWordEl = null;
}

function startQuranSyncLoop() {
  if (quranRafId) cancelAnimationFrame(quranRafId);
  function syncLoop() {
    if (STATE.quranAudio && !STATE.quranAudio.paused) {
      const curr = STATE.quranAudio.currentTime;
      const dur = STATE.quranAudio.duration;
      if (!isNaN(dur) && dur > 0) {
        syncActiveWordAtTime(curr, dur);
      }
      quranRafId = requestAnimationFrame(syncLoop);
    } else {
      quranRafId = null;
    }
  }
  quranRafId = requestAnimationFrame(syncLoop);
}

function stopQuranSyncLoop() {
  if (quranRafId) {
    cancelAnimationFrame(quranRafId);
    quranRafId = null;
  }
}

async function fetchWordTimings(surahNumber, reciter) {
  STATE.wordSegments = [];
  try {
    const qdcReciterId = getQdcReciterId(reciter ? reciter.id : '', STATE.currentMode);
    const res = await fetch(`https://api.quran.com/api/v4/chapter_recitations/${qdcReciterId}/${surahNumber}?segments=true`);
    const data = await res.json();
    if (data.audio_file && data.audio_file.timestamps) {
      STATE.wordSegments = data.audio_file.timestamps;
    }
  } catch (e) {
    console.warn('Word timings fetch notice (fallback mode active):', e);
  }
}

function toggleHudPlay() {
  if (!STATE.quranAudio) return;
  if (!STATE.quranAudio.src || STATE.quranAudio.src === window.location.href) {
    loadSurahAudio(STATE.currentSurahNumber || 1);
  }

  if (STATE.quranAudio.paused) {
    if (STATE.globalAudio && !STATE.globalAudio.paused) STATE.globalAudio.pause();
    pauseCompetingMedia('quran');
    STATE.quranAudio.play().then(() => {
      if (STATE.quranAudio.duration && !isNaN(STATE.quranAudio.duration) && STATE.quranAudio.duration !== Infinity) {
        const totEl = document.getElementById('hud-time-total');
        if (totEl) totEl.textContent = formatAudioTime(STATE.quranAudio.duration);
      }
    }).catch(err => {
      console.warn('Quran playback failed:', err, STATE.quranAudio?.src);
      updateHudPlayBtn(false);
      showToast('تعذر تشغيل تلاوة هذا القارئ. جرّب إعادة المحاولة أو اختر قارئًا آخر.');
    });
  } else {
    STATE.quranAudio.pause();
  }
}

function updateHudPlayBtn(isPlaying) {
  const btn = document.getElementById('hud-main-play-btn');
  if (btn) btn.innerHTML = isPlaying ? '⏸' : '▶';
}

function onQuranAudioTimeUpdate() {
  if (!STATE.quranAudio || isNaN(STATE.quranAudio.duration)) return;

  const curr = STATE.quranAudio.currentTime;
  const dur = STATE.quranAudio.duration;

  const curEl = document.getElementById('hud-time-current');
  if (curEl) curEl.textContent = formatAudioTime(curr);

  const totEl = document.getElementById('hud-time-total');
  if (totEl) totEl.textContent = formatAudioTime(dur);

  const progEl = document.getElementById('hud-progress');
  if (progEl && dur > 0) {
    progEl.value = (curr / dur) * 100;
  }

  // في حال توقف حلقة RAF أو عدم تفعيلها، نضمن استمرار التزامن
  if (!quranRafId) {
    syncActiveWordAtTime(curr, dur);
  }
}

function syncActiveWordAtTime(currentTimeSec, totalDurationSec) {
  // إضافة إزاحة استباقية ذكية (50 مللي ثانية) لتعويض تأخر فك التشفير وإدراك الأذن البشرية
  const currentMs = (currentTimeSec * 1000) + 50;

  if (STATE.wordSegments && STATE.wordSegments.length > 0) {
    for (let i = 0; i < STATE.wordSegments.length; i++) {
      const seg = STATE.wordSegments[i];
      if (currentMs >= seg.timestamp_from && currentMs <= seg.timestamp_to) {
        const ayahNum = parseInt(seg.verse_key.split(':')[1]);
        highlightActiveAyah(ayahNum);

        if (seg.segments && seg.segments.length > 0) {
          for (let j = 0; j < seg.segments.length; j++) {
            const s = seg.segments[j];
            const wPos = s[0];
            const wStart = s[1];
            const wEnd = s[2];
            if (currentMs >= wStart && currentMs <= wEnd) {
              highlightActiveWord(ayahNum, wPos);
              return;
            }
          }
        }
        return;
      }
    }
  }

  // التزامن التقديري السلس والآمن بدون ثقل على المتصفح
  const verses = document.querySelectorAll('.verse');
  if (verses.length === 0 || totalDurationSec <= 0) return;

  const progressRatio = Math.max(0, Math.min(1, currentTimeSec / totalDurationSec));
  const estimatedAyahIdx = Math.min(verses.length - 1, Math.floor(progressRatio * verses.length));
  const activeAyahEl = verses[estimatedAyahIdx];

  if (activeAyahEl) {
    const ayahNum = parseInt(activeAyahEl.dataset.verse);
    highlightActiveAyah(ayahNum);

    const wordsInAyah = activeAyahEl.querySelectorAll('.quran-word');
    if (wordsInAyah.length > 0) {
      const ayahRatio = (progressRatio * verses.length) - estimatedAyahIdx;
      const wordIdx = Math.min(wordsInAyah.length - 1, Math.floor(ayahRatio * wordsInAyah.length));
      highlightActiveWord(ayahNum, wordIdx + 1);
    }
  }
}

function highlightActiveWord(ayahNum, wordPos) {
  const wordId = `word-${ayahNum}-${wordPos}`;
  if (currentActiveWordId === wordId) return;

  if (currentActiveWordEl) {
    currentActiveWordEl.classList.remove('active-word');
  }

  currentActiveWordId = wordId;
  currentActiveWordEl = document.getElementById(wordId);
  if (currentActiveWordEl) {
    currentActiveWordEl.classList.add('active-word');
  }
}

function highlightActiveAyah(ayahNum, autoScroll = true) {
  if (currentActiveAyahNumber === ayahNum) return;

  if (currentActiveAyahEl) {
    currentActiveAyahEl.classList.remove('active');
  }

  currentActiveAyahNumber = ayahNum;
  currentActiveAyahEl = document.getElementById(`verse-${ayahNum}`);
  if (currentActiveAyahEl) {
    currentActiveAyahEl.classList.add('active');
    STATE.lastRead = { ...(STATE.lastRead || {}), surahNumber: STATE.currentSurahNumber, surahName: SURAHS_LIST.find(s => s.number === STATE.currentSurahNumber)?.name || '', ayahNumber: ayahNum, updatedAt: new Date().toISOString() };
    savePersistedData('quran_last_read', STATE.lastRead);
    updateLastReadDisplay();
    if (autoScroll) {
      currentActiveAyahEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
}

function onWordClicked(ayahNum, wordPos) {
  highlightActiveAyah(ayahNum, true);
  highlightActiveWord(ayahNum, wordPos);
  playAyahByNumber(ayahNum, wordPos);
}

function playAyahByNumber(ayahNum, targetWordPos = null) {
  highlightActiveAyah(ayahNum, true);

  if (STATE.wordSegments && STATE.wordSegments.length > 0) {
    const seg = STATE.wordSegments.find(s => s.verse_key === `${STATE.currentSurahNumber}:${ayahNum}`);
    if (seg && STATE.quranAudio) {
      if (targetWordPos && seg.segments && seg.segments.length > 0) {
        const wordSeg = seg.segments.find(s => s[0] === targetWordPos);
        if (wordSeg) {
          STATE.quranAudio.currentTime = wordSeg[1] / 1000;
          if (STATE.quranAudio.paused) toggleHudPlay();
          return;
        }
      }
      STATE.quranAudio.currentTime = seg.timestamp_from / 1000;
      if (STATE.quranAudio.paused) toggleHudPlay();
      return;
    }
  }

  const surah = SURAHS_LIST.find(s => s.number === STATE.currentSurahNumber);
  if (surah && STATE.quranAudio && STATE.quranAudio.duration) {
    const ratio = (ayahNum - 1) / surah.ayahCount;
    STATE.quranAudio.currentTime = ratio * STATE.quranAudio.duration;
    if (STATE.quranAudio.paused) toggleHudPlay();
  }
}

function onQuranAyahEnded() {
  updateHudPlayBtn(false);
  if (STATE.currentSurahNumber < 114) {
    loadSurah(STATE.currentSurahNumber + 1);
  }
}

function onHudSeek(val) {
  if (STATE.quranAudio && STATE.quranAudio.duration) {
    STATE.quranAudio.currentTime = (val / 100) * STATE.quranAudio.duration;
  }
}

function seekAudioRelative(seconds) {
  if (STATE.quranAudio) {
    STATE.quranAudio.currentTime = Math.max(0, Math.min(STATE.quranAudio.duration || 0, STATE.quranAudio.currentTime + seconds));
  }
}

function playPrevAyah() {
  const currentActive = document.querySelector('.verse.active');
  const curNum = currentActive ? parseInt(currentActive.dataset.verse) : 1;
  if (curNum > 1) {
    playAyahByNumber(curNum - 1);
  }
}

function playNextAyah() {
  const currentActive = document.querySelector('.verse.active');
  const curNum = currentActive ? parseInt(currentActive.dataset.verse) : 1;
  const surah = SURAHS_LIST.find(s => s.number === STATE.currentSurahNumber);
  if (surah && curNum < surah.ayahCount) {
    playAyahByNumber(curNum + 1);
  }
}

// ═══════════════════════════════════════════════════════════════
// 10. نظام علامة الختمة (Bookmark System)
// ═══════════════════════════════════════════════════════════════
function initBookmarkSystem() {
  updateBookmarkDisplay();
  updateLastReadDisplay();
}

function updateLastReadDisplay() {
  const status = document.getElementById('last-read-status');
  const button = document.getElementById('btn-resume-last-read');
  if (!status || !button) return;
  const last = STATE.lastRead;
  if (!last || !last.surahNumber) {
    status.textContent = 'آخر قراءة: لم تبدأ بعد';
    button.disabled = true;
    button.style.opacity = '0.55';
    return;
  }
  status.textContent = `آخر قراءة: سورة ${last.surahName || last.surahNumber} • الآية ${toArabicDigits(last.ayahNumber || 1)}`;
  button.disabled = false;
  button.style.opacity = '1';
}

function resumeLastRead() {
  const last = STATE.lastRead;
  if (!last || !last.surahNumber) {
    showToast('ابدأ القراءة أولًا وسيتم حفظ موضعك تلقائيًا.');
    return;
  }
  if (STATE.currentPage !== 'reader') navigateTo('reader');
  loadSurah(last.surahNumber).then(() => {
    setTimeout(() => {
      highlightActiveAyah(last.ayahNumber || 1, true);
      showToast(`رجعناك لآخر موضع قراءة: سورة ${last.surahName || last.surahNumber}`);
    }, 250);
  });
}

function updateBookmarkDisplay() {
  const badge = document.getElementById('bookmark-status-text');
  if (!badge) return;

  if (STATE.bookmark && STATE.bookmark.surahNumber) {
    const surah = SURAHS_LIST.find(s => s.number === STATE.bookmark.surahNumber);
    const surahName = surah ? surah.name : STATE.bookmark.surahNumber;
    badge.textContent = `سورة ${surahName} • الآية ${toArabicDigits(STATE.bookmark.ayahNumber || 1)}`;
  } else {
    badge.textContent = 'لا توجد علامة محفوظة بعد';
  }
}

function saveCurrentBookmark() {
  const currentActive = document.querySelector('.verse.active');
  const ayahNum = currentActive ? parseInt(currentActive.dataset.verse) : 1;
  const surah = SURAHS_LIST.find(s => s.number === STATE.currentSurahNumber);
  const surahName = surah ? surah.name : STATE.currentSurahNumber;

  STATE.bookmark = {
    surahNumber: STATE.currentSurahNumber,
    surahName: surahName,
    ayahNumber: ayahNum,
    mode: STATE.currentMode,
    reciterId: STATE.currentReciter?.id || 'hussary',
    savedAt: new Date().toISOString()
  };

  savePersistedData('quran_bookmark', STATE.bookmark);
  updateBookmarkDisplay();

  if (navigator.vibrate) navigator.vibrate(40);
  showToast(`تم حفظ علامة التوقف: سورة ${surahName} - الآية ${toArabicDigits(ayahNum)} 🔖`);
}

function jumpToSavedBookmark() {
  if (!STATE.bookmark || !STATE.bookmark.surahNumber) {
    showToast('لا توجد علامة ختمة محفوظة بعد 🔖');
    return;
  }

  const { surahNumber, ayahNumber, surahName, mode, reciterId } = STATE.bookmark;

  if (STATE.currentPage !== 'reader') {
    navigateTo('reader');
  }

  if (mode && mode !== STATE.currentMode) {
    switchQuranMode(mode);
  }

  if (reciterId && ALL_RECITERS_DATA.some(r => r.id === reciterId)) {
    const reciter = ALL_RECITERS_DATA.find(r => r.id === reciterId);
    if (reciter) STATE.currentReciter = reciter;
  }

  loadSurah(surahNumber).then(() => {
    setTimeout(() => {
      playAyahByNumber(ayahNumber || 1);
      showToast(`تم الانتقال إلى علامة الختمة: سورة ${surahName} - الآية ${toArabicDigits(ayahNumber || 1)} 📖`);
    }, 600);
  });
}

// ═══════════════════════════════════════════════════════════════
// 11. مؤقت النوم والإيقاف التلقائي (Sleep Timer)
// ═══════════════════════════════════════════════════════════════
function setSleepTimer(minutes) {
  if (STATE.sleepTimer.intervalId) {
    clearInterval(STATE.sleepTimer.intervalId);
    STATE.sleepTimer.intervalId = null;
  }

  // مزامنة القوائم المنسدلة في المصحف والإذاعة
  const readerSelect = document.getElementById('reader-sleep-timer-select');
  if (readerSelect) readerSelect.value = minutes;
  const radioSelect = document.getElementById('radio-sleep-timer-select');
  if (radioSelect) radioSelect.value = minutes;

  const readerBadge = document.getElementById('reader-sleep-timer-badge');
  const radioCountdown = document.getElementById('radio-timer-countdown-text');

  if (minutes <= 0) {
    STATE.sleepTimer.minutes = 0;
    STATE.sleepTimer.targetTimestamp = null;
    if (readerBadge) readerBadge.textContent = 'متوقف';
    if (radioCountdown) radioCountdown.textContent = '';
    showToast('تم إلغاء مؤقت النوم ⏱️');
    return;
  }

  STATE.sleepTimer.minutes = minutes;
  STATE.sleepTimer.targetTimestamp = Date.now() + (minutes * 60 * 1000);

  updateSleepTimerBadges();

  STATE.sleepTimer.intervalId = setInterval(() => {
    const diff = STATE.sleepTimer.targetTimestamp - Date.now();

    if (diff <= 0) {
      clearInterval(STATE.sleepTimer.intervalId);
      STATE.sleepTimer.intervalId = null;
      STATE.sleepTimer.minutes = 0;

      // إيقاف كافة الأصوات فوراً
      if (STATE.quranAudio && !STATE.quranAudio.paused) {
        STATE.quranAudio.pause();
      }
      if (STATE.globalAudio && !STATE.globalAudio.paused) {
        STATE.globalAudio.pause();
      }
      updateCairoRadioUI(false);
      updateHudPlayBtn(false);
      updateFloatPlayBtn(false);

      if (readerBadge) readerBadge.textContent = 'متوقف';
      if (radioCountdown) radioCountdown.textContent = '';
      if (readerSelect) readerSelect.value = 0;
      if (radioSelect) radioSelect.value = 0;

      showToast('🌙 تم إيقاف الصوت تلقائياً بواسطة مؤقت النوم');
      return;
    }

    updateSleepTimerBadges();
  }, 1000);

  showToast(`تم تفعيل مؤقت النوم: إيقاف بعد ${minutes} دقيقة ⏱️`);
}

function updateSleepTimerBadges() {
  if (!STATE.sleepTimer.targetTimestamp) return;

  const diff = Math.max(0, STATE.sleepTimer.targetTimestamp - Date.now());
  const mins = Math.floor(diff / (1000 * 60));
  const secs = Math.floor((diff % (1000 * 60)) / 1000);
  const timeText = `${mins}:${secs.toString().padStart(2, '0')}`;

  const readerBadge = document.getElementById('reader-sleep-timer-badge');
  if (readerBadge) readerBadge.textContent = timeText;

  const radioCountdown = document.getElementById('radio-timer-countdown-text');
  if (radioCountdown) radioCountdown.textContent = `(متبقي: ${timeText})`;
}

// ═══════════════════════════════════════════════════════════════
// 12. إذاعة القرآن الكريم من القاهرة (بث مباشر رسمي وحصري)
// ═══════════════════════════════════════════════════════════════
const CAIRO_RADIO_URLS = [
  // روابط HTTPS فقط؛ متصفحات الهواتف تمنع بث HTTP المختلط داخل التطبيق الآمن.
  "https://stream.radiojar.com/8s5u5tpdtwzuv",
  "https://n08.radiojar.com/8s5u5tpdtwzuv",
  "https://n06.radiojar.com/8s5u5tpdtwzuv",
  "https://n0c.radiojar.com/8s5u5tpdtwzuv"
];
let cairoRadioFallbackIndex = 0;

function initRadioSection() {
  updateCairoRadioUI(false);
}

function toggleCairoRadio() {
  if (!STATE.globalAudio) initAudioElements();

  if (STATE.isCairoRadioPlaying && !STATE.globalAudio.paused) {
    // إيقاف الإذاعة
    STATE.globalAudio.pause();
    STATE.isCairoRadioPlaying = false;
    updateCairoRadioUI(false);
    showToast('تم إيقاف إذاعة القرآن الكريم 📻');
  } else {
    // إيقاف المصحف والأذان وأي فيديو قبل تشغيل الإذاعة.
    pauseCompetingMedia('main');

    cairoRadioFallbackIndex = 0;
    STATE.isCairoRadioPlaying = true;
    showFloatingPlayerForRadio();

    // إظهار حالة جاري الاتصال على الزر
    const label = document.getElementById('cairo-play-label');
    const icon = document.getElementById('cairo-play-icon');
    if (label) label.textContent = 'جاري الاتصال بالبث...';
    if (icon) icon.textContent = '⏳';

    const startRadio = (idx) => {
      if (idx >= CAIRO_RADIO_URLS.length) {
        showToast('تعذر الاتصال بسيرفر إذاعة القرآن الكريم حالياً ⚠️');
        updateCairoRadioUI(false);
        STATE.isCairoRadioPlaying = false;
        return;
      }
      cairoRadioFallbackIndex = idx;
      STATE.globalAudio.src = CAIRO_RADIO_URLS[idx];
      if (STATE.modernPlayer.track) STATE.modernPlayer.track.url = CAIRO_RADIO_URLS[idx];
      STATE.globalAudio.load();
      STATE.globalAudio.play().then(() => {
        updateCairoRadioUI(true);
        showToast('📻 البث المباشر لإذاعة القرآن الكريم من القاهرة يعمل الآن');
      }).catch(err => {
        console.warn(`Radio play failed on URL #${idx}, trying backup:`, err);
        startRadio(idx + 1);
      });
    };

    startRadio(0);
  }
}

function updateCairoRadioUI(isPlaying) {
  const icon = document.getElementById('cairo-play-icon');
  const label = document.getElementById('cairo-play-label');
  const eq = document.getElementById('cairo-equalizer');

  if (icon) icon.textContent = isPlaying ? '⏸' : '▶';
  if (label) label.textContent = isPlaying ? 'إيقاف البث الحي' : 'تشغيل البث الحي';
  if (eq) eq.style.display = isPlaying ? 'flex' : 'none';
}

// ═══════════════════════════════════════════════════════════════
// 13. المشغل الصوتي التفاعلي الموحد (Unified Modern Interactive Player)
// ═══════════════════════════════════════════════════════════════

function getSheikhAvatarSvg(name, isIbtehal = false) {
  const cleanName = String(name || 'المجلس').replace('الشيخ', '').trim().split(' ').slice(0, 2).join(' ') || 'المجلس';
  const safeName = cleanName.replace(/[&<>]/g, '');
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><defs><linearGradient id="portraitBg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#315e4d"/><stop offset="100%" stop-color="#10281f"/></linearGradient><linearGradient id="portraitGold" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#f5df9a"/><stop offset="100%" stop-color="#c59a2e"/></linearGradient></defs><circle cx="50" cy="50" r="48" fill="url(#portraitBg)" stroke="url(#portraitGold)" stroke-width="3"/><circle cx="50" cy="35" r="15" fill="#d7c9a7"/><path d="M22 84c2-19 13-30 28-30s26 11 28 30" fill="#d7c9a7"/><path d="M34 25c3-10 28-12 33 1-10-5-23-5-33-1" fill="#f0e9d8"/><text x="50" y="95" font-size="8" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="#fff8e5">' + safeName + '</text></svg>';
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}
// Authentic archival portraits for the reciters and munshids in the library.
const SHEIKH_PORTRAITS = [
  // صور إضافية موثقة؛ ملفات Commons مباشرة لتقليل أعطال روابط الصور.
  { keys: ['ماهر المعيقلي','ماهر'], url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Maher_Al_Mueaqly.jpg' },
  { keys: ['ناصر القطامي'], url: 'https://commons.wikimedia.org/wiki/Special:FilePath/%D8%B5%D9%88%D8%B1%D8%A9_%D8%B4%D8%AE%D8%B5%D9%8A%D8%A9_%D9%86%D8%A7%D8%B5%D8%B1_%D8%A7%D9%84%D9%82%D8%B7%D8%A7%D9%85%D9%8A.jpg' },
  { keys: ['ياسر الدوسري'], url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Yasser_Al-Dosari.png' },
  { keys: ['سعود الشريم'], url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Saud_Shuraim_doing_the_Khutbah.png' },
  { keys: ['مشاري راشد العفاسي','مشاري العفاسي'], url: 'https://commons.wikimedia.org/wiki/Special:FilePath/%D0%9C%D0%B8%D1%88%D0%B0%D1%80%D0%B8_%D0%A0%D0%B0%D1%88%D0%B8%D0%B4.jpg' },
  { keys: ['علي بن عبد الرحمن الحذيفي','علي الحذيفي'], url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ali_al-Hudhayfi.jpg' },
  { keys: ['رعد محمد الكردي','رعد الكردي'], url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Raad_al_Kurdi.jpg' },
  { keys: ['سعد الغامدي'], url: 'https://www.thehandbook.com/cdn-cgi/image/width%3D600%2Cheight%3D600%2Cfit%3Dcover%2Cq%3D80%2Cformat%3Dwebp/https%3A/files.thehandbook.com/uploads/2021/04/aauvwnggxg4g1xf522bqarncicuhroiaqrrqczjju2xiwas800-c-k-c0x00ffffff-no-rj.jpg' },

  { keys: ['الحصري','محمود خليل الحصري'], url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hussary.jpg' },
  { keys: ['صديق السيد المنشاوي','صديق المنشاوي','المنشاوي الكبير'], url: 'https://quoranmediastg.blob.core.windows.net/quraanradio/RadioPionnerMainImage/ad83ca6f-cc65-4067-b629-ea75d0c98685/ad83ca6f-cc65-4067-b629-ea75d0c98685-%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B5%D8%AF%D9%8A%D9%82%20%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D8%A7%D9%84%D9%85%D9%86%D8%B4%D8%A7%D9%88%D9%8A2.webp' },
  { keys: ['محمود صديق المنشاوي'], url: 'https://quoranmediastg.blob.core.windows.net/quraanradio/RadioPionnerMainImage/29a11fd6-1575-4210-a61f-797f7451e195/29a11fd6-1575-4210-a61f-797f7451e195-%D8%A7%D9%84%D9%82%D8%A7%D8%B1%D9%8A%D8%A1%20%D9%85%D8%AD%D9%85%D9%88%D8%AF%20%D8%B5%D8%AF%D9%8A%D9%82%20%D8%A7%D9%84%D9%85%D9%86%D8%B4%D8%A7%D9%88%D9%8A1.jpg' },
  { keys: ['محمد صديق المنشاوي'], url: 'https://www.livedhere.gov.eg/Upload/PhotoGallery/5203/11889/1.jpg' },
  { keys: ['عبد الباسط','عبدالباسط','عبد الباسط عبد الصمد'], url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Abdel_Basit_Abdel_Samad_1955.png' },
  { keys: ['رفعت','محمد رفعت'], url: 'https://static.majalla.com/styles/1200xauto/public/2019/05/31/177296-156158711.jpg?VersionId=PgXroftKa0gq9xnglH._i_VP6OkooAkt' },
  { keys: ['مصطفى إسماعيل','مصطفى اسماعيل'], url: 'https://mediaaws-live.almasryalyoum.com/AMAYLivePictures/portalimages/news/original/2023/03/29/2069055_0.jpg' },
  { keys: ['طه الفشني','طه الفشنى'], url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Taha_al-Fashni01.jpg' },
  { keys: ['النقشبندي','النقشبندى','سيد النقشبندي'], url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Syed_Naqshbandi.jpg' },
  { keys: ['نصر الدين طوبار','نصرالدين طوبار'], url: 'https://commons.wikimedia.org/wiki/Special:FilePath/%D8%B7%D9%88%D8%A8%D8%A7%D8%B1.jpg' },
  { keys: ['كامل يوسف البهتيمي','البهتيمي'], url: 'https://mediaaws-live.almasryalyoum.com/AMAYLivePictures/portalimages/news/original/2023/04/01/2071566_0.jpeg' },
  { keys: ['محمود علي البنا','محمود على البنا'], url: 'https://gate.ahram.org.eg/Media/News/2025/7/20/2025-638886459547910043-791.jpeg' },
  { keys: ['السديس','عبد الرحمن السديس'], url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Abdul_Rahman_Al-Sudais_-_Cropped.png' },
  { keys: ['علي عبد الله جابر','علي جابر'], url: 'https://i0.wp.com/ahmalassaf.com/wp-content/uploads/2022/05/jaber.jpg?fit=784%2C578&ssl=1' },
  { keys: ['محمد الفيومي'], url: 'https://media.elbalad.news/2024/10/large/814/9/335.jpg' },
  { keys: ['محمد الطوخي'], url: 'https://mediaaws.almasryalyoum.com/news/large/2015/06/22/341737_0.jpg' },
  { keys: ['سعيد حافظ'], url: 'https://media.arabicradio.net/original/2021/10/17/637700580751789892.jpg' },
  { keys: ['محمد عمران','محمد أحمد عمران'], url: 'https://commons.wikimedia.org/wiki/Special:FilePath/%D9%85%D8%AD%D9%85%D8%AF_%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2_%D8%AD%D8%B5%D8%A7%D9%86_%D9%88_%D9%85%D8%AD%D9%85%D8%AF_%D8%B9%D9%85%D8%B1%D8%A7%D9%86.jpg' },
  { keys: ['أبو العينين شعيشع','ابو العينين شعيشع'], url: 'https://www.vetogate.com/Upload/libfiles/550/1/995.jpg' },
  { keys: ['محمد أيوب','محمد ايوب'], url: 'https://mediaaws-live.almasryalyoum.com/AMAYLivePictures/portalimages/news/original/2016/04/16/448289_0.jpeg' },
{ keys: ['أحمد كاسب','احمد كاسب'], url: 'https://media.way2quran.com/imgs/ahmed-kaseb.jpg?v=1780521102318' },
  { keys: ['محمد الليثي','محمد الليثى'], url: 'https://www.alwafd.news/Upload/libfiles/359/8/455.jpg' },
  { keys: ['محمد أحمد شبيب','محمد احمد شبيب','محمد شبيب'], url: 'https://i1.sndcdn.com/artworks-000348983526-9g44mw-t500x500.jpg' },

  { keys: ['السيد متولي','السيد متولي عبد العال'], url: 'https://gate.ahram.org.eg/Media/News/2024/7/16/2024-638567265781727837-172.jpg' },
  { keys: ['محمد سلامة','محمد سلامه'], url: 'https://i1.sndcdn.com/artworks-000521364414-jkwft2-t500x500.jpg' },
  { keys: ['عبد العزيز محمود','عبدالعزيز محمود'], url: 'https://mediaaws-live.almasryalyoum.com/almasryalyoum/uploads/images/2026/08/26/1961122.webp' },
  { keys: ['محمد الهلباوي','محمد عبد الهادي الهلباوي','الهلباوي'], url: 'https://img.youm7.com/xlarge/s620131831648.jpg' },
];
function getSheikhAvatarImage(name, isIbtehal = false) {
  const normalize = value => String(value || '')
    .replace(/الشيخ\s*/g, '')
    .replace(/[ًٌٍَُِّْـ]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();
  const n = normalize(name);
  const reciter = typeof ALL_RECITERS_DATA !== 'undefined'
    ? ALL_RECITERS_DATA.find(item => normalize(item.name) === n && item.portraitUrl)
    : null;
  if (reciter) return reciter.portraitUrl;
  // أطول اسم مطابق أولاً حتى لا تتداخل أسماء أفراد عائلة المنشاوي.
  const matches = SHEIKH_PORTRAITS
    .flatMap(item => item.keys.map(key => ({ item, key: normalize(key) })))
    .filter(entry => n.includes(entry.key))
    .sort((a, b) => b.key.length - a.key.length);
  if (matches.length) return matches[0].item.url;
  if (n.includes('عمران')) return 'https://i1.sndcdn.com/artworks-000443025276-sni8sp-t500x500.jpg';
  return getSheikhAvatarSvg(name, isIbtehal);
}
function showFloatingPlayerForRadio() {
  STATE.modernPlayer.track = {
    id: 'cairo_live_stream',
    title: 'إذاعة القرآن الكريم من القاهرة',
    reciter: 'بث مباشر من القاهرة',
    url: CAIRO_RADIO_URLS[cairoRadioFallbackIndex] || CAIRO_RADIO_URLS[0],
    category: 'radio',
    sourceTag: 'إذاعة القرآن الكريم من القاهرة',
    versionTag: 'بث مباشر 24 ساعة'
  };
  updateReferencePlayerDetails(STATE.modernPlayer.track);
  updateCouncilMediaSession(STATE.modernPlayer.track);
  const sleek = document.getElementById('sleek-bottom-player');
  if (sleek) {
    sleek.style.display = 'flex';
    const titleEl = document.getElementById('sleek-player-title');
    if (titleEl) titleEl.textContent = 'إذاعة القرآن الكريم من القاهرة';
    const sheikhEl = document.getElementById('sleek-player-sheikh');
    if (sheikhEl) sheikhEl.textContent = 'بث مباشر 24 ساعة';
    const timeEl = document.getElementById('sleek-player-time');
    if (timeEl) timeEl.textContent = 'مباشر 🔴';
    const avatar = document.getElementById('sleek-player-avatar');
    if (avatar) avatar.src = getSheikhAvatarSvg('إذاعة القاهرة', true);
  }

  // دعم العناصر القديمة إن وُجدت
  const minBar = document.getElementById('minimized-floating-bar');
  if (minBar) minBar.style.display = 'none';
  const fullPlayer = document.getElementById('unified-modern-player');
  if (fullPlayer) fullPlayer.style.display = 'none';

  updateModernPlayBtn(true);
}

function updateCouncilMediaSession(track) {
  if (!('mediaSession' in navigator) || !track) return;
  try {
    const artwork = new URL('icons/icon-512x512.png', window.location.href).href;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: track.title || 'المجلس',
      artist: track.reciter || track.sheikh || 'الموسوعة القرآنية والابتهالات',
      album: 'المجلس',
      artwork: [
        { src: artwork, sizes: '512x512', type: 'image/png' }
      ]
    });
    navigator.mediaSession.setActionHandler('play', () => toggleModernPlayPause());
    navigator.mediaSession.setActionHandler('pause', () => toggleModernPlayPause());
    navigator.mediaSession.setActionHandler('seekbackward', (details) => {
      if (STATE.globalAudio) STATE.globalAudio.currentTime = Math.max(0, STATE.globalAudio.currentTime - (details.seekOffset || 10));
    });
    navigator.mediaSession.setActionHandler('seekforward', (details) => {
      if (STATE.globalAudio && Number.isFinite(STATE.globalAudio.duration)) {
        STATE.globalAudio.currentTime = Math.min(STATE.globalAudio.duration, STATE.globalAudio.currentTime + (details.seekOffset || 10));
      }
    });
    navigator.mediaSession.setActionHandler('nexttrack', () => playAdjacentAudioTrack(1));
    navigator.mediaSession.setActionHandler('previoustrack', () => playAdjacentAudioTrack(-1));
    navigator.mediaSession.setActionHandler('stop', () => {
      if (STATE.globalAudio) STATE.globalAudio.pause();
      updateModernPlayBtn(false);
    });
  } catch (error) {
    console.warn('Media Session metadata unavailable:', error);
  }
}


function updateReferencePlayerDetails(track) {
  if (!track) return;
  const put=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=value||'';};
  put('reference-track-title',track.title||'تلاوة مباركة');
  put('reference-track-reciter',track.reciter||track.sheikh||'إذاعة القرآن الكريم');
  const sourceEl=document.getElementById('reference-track-source');
  if(sourceEl){
    sourceEl.textContent=track.category==='radio'?'إذاعة القرآن الكريم من القاهرة':(track.sourceTag||'المجلس');
    if(track.credit&&track.credit.url){
      const creditLink=document.createElement('a');
      creditLink.href=track.credit.url;creditLink.target='_blank';creditLink.rel='noopener noreferrer';
      creditLink.textContent=track.credit.text||'مصدر التلاوة';
      creditLink.style.cssText='color:inherit;text-decoration:underline;margin-inline-start:6px;';
      sourceEl.append(' · ',creditLink);
    }
  }
  put('reference-track-duration',track.versionTag||track.duration||'تسجيل صوتي');
  const avatar=document.getElementById('reference-player-avatar');
  if(avatar) avatar.src=track.avatar||getSheikhAvatarImage(track.reciter||track.sheikh||'المجلس',!!track.lyricsQuote);
  updateReferenceVerseDisplay(track, 0);
}

function updateReferenceVerseDisplay(track, currentTime) {
  const panel=document.getElementById('reference-verse-panel');
  const textEl=document.getElementById('reference-verse-text');
  const labelEl=document.getElementById('reference-verse-label');
  const refEl=document.getElementById('reference-verse-reference');
  const syncEl=document.getElementById('reference-verse-sync-state');
  if(!panel||!textEl) return;
  if(!track) { panel.hidden=true; return; }
  panel.hidden=false;
  const segments=Array.isArray(track.verseTimings)?track.verseTimings.filter(x=>x&&Number.isFinite(Number(x.start))&&Number.isFinite(Number(x.end))&&x.text):[];
  if(segments.length) {
    const active=segments.find(x=>currentTime>=Number(x.start)&&currentTime<Number(x.end))||segments[0];
    textEl.textContent=active.text;
    if(labelEl) labelEl.textContent='الآية الحالية';
    if(refEl) refEl.textContent=[active.surahName||track.surahName,active.ayahNumber?('الآية '+active.ayahNumber):''].filter(Boolean).join(' • ')||track.title||'التلاوة الحالية';
    if(syncEl) syncEl.textContent='متزامن مع التسجيل';
    panel.classList.add('is-synced');
    return;
  }
  const quote=(typeof track.lyricsQuote==='string'&&track.lyricsQuote.trim())?track.lyricsQuote.trim():'';
  textEl.textContent=quote||'استمع بتدبر وخشوع';
  if(labelEl) labelEl.textContent=quote?'مقتطف من الآيات':'رفيق التلاوة';
  if(refEl) refEl.textContent=track.surahName||track.title||'تلاوة مباركة';
  if(syncEl) syncEl.textContent=quote?'نص مختار • التوقيت غير متاح':'لا تتوفر بيانات آيات لهذا التسجيل';
  panel.classList.remove('is-synced');
}
function onReferencePlayerSeek(value) {
  const audio=STATE.globalAudio, cur=document.getElementById('reference-player-current');
  if(audio&&audio.duration&&cur) cur.textContent=formatAudioTime((Number(value)/100)*audio.duration);
}
function commitReferencePlayerSeek(value) {
  if(STATE.globalAudio&&Number.isFinite(STATE.globalAudio.duration)&&STATE.globalAudio.duration>0){
    STATE.globalAudio.currentTime=(Number(value)/100)*STATE.globalAudio.duration;
    onModernAudioTimeUpdate();
  }
}
async function downloadCurrentTrack() {
  const track=STATE.modernPlayer.track;
  if(!track||!track.url){showToast('لا يوجد تسجيل لتحميله');return;}
  if(track.credit&&track.credit.url&&new URL(track.credit.url).hostname.endsWith('way2quran.com')){showToast('مصدر Way2Quran يتيح الاستماع المباشر فقط ولا يسمح بتنزيل الملف أو إعادة استضافته.');return;}
  showToast('جاري تجهيز ملف التحميل…');
  try {
    const response=await fetch(track.url,{mode:'cors'});
    if(!response.ok) throw new Error('HTTP '+response.status);
    const blob=await response.blob();
    if(!blob.size) throw new Error('empty audio');
    const objectUrl=URL.createObjectURL(blob);
    const a=document.createElement('a');
    a.href=objectUrl;
    a.download=(track.title||'تسجيل من المجلس')+'.mp3';
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(objectUrl),30000);
    showToast('بدأ تحميل التسجيل');
  } catch(error) {
    const opened=window.open(track.url,'_blank','noopener');
    showToast(opened?'المصدر لا يسمح بالتنزيل المباشر؛ فتحنا ملف الصوت للاستماع أو الحفظ':'تعذر فتح رابط الصوت. جرّب من مصدر التسجيل');
  }
}
function readSavedTracks() {
  try { return JSON.parse(localStorage.getItem('el-magles-saved-tracks') || '[]').filter(x => x && x.id && x.url); }
  catch (_) { return []; }
}
function toggleReferenceAutoSave() {
  const track=STATE.modernPlayer.track;if(!track)return;
  try{
    const list=readSavedTracks();
    const exists=list.some(x=>x.id===track.id);
    const keep=['id','title','reciter','url','category','sourceTag','way2quran','youtubeId','duration','avatar','sheikh','lyricsQuote','credit'];
    const saved=keep.reduce((o,k)=>{if(track[k]!==undefined)o[k]=track[k];return o;},{});
    const next=exists?list.filter(x=>x.id!==track.id):[...list,saved];
    localStorage.setItem('el-magles-saved-tracks',JSON.stringify(next));
    const label=document.getElementById('reference-auto-save-label');if(label)label.textContent=exists?'حفظ':'تم الحفظ';
    showToast(exists?'تمت إزالة التسجيل من مكتبتي':'تم حفظ التسجيل في مكتبتي');
  }catch(e){showToast('تعذر الحفظ على هذا الجهاز');}
}
function showSavedTracksLibrary() {
  let panel=document.getElementById('council-saved-library-panel');
  if(!panel){
    panel=document.createElement('div');panel.id='council-saved-library-panel';
    panel.className='council-saved-library-backdrop';
    panel.innerHTML='<section class="council-saved-library" role="dialog" aria-modal="true" aria-labelledby="council-saved-library-title"><header><div><span>مكتبتك الشخصية</span><h2 id="council-saved-library-title">التسجيلات المحفوظة</h2></div><button type="button" data-saved-close aria-label="إغلاق">×</button></header><p class="council-saved-library-count" data-saved-count></p><div class="council-saved-library-list" data-saved-items></div></section>';
    document.body.appendChild(panel);
    panel.addEventListener('click',e=>{if(e.target===panel||e.target.closest('[data-saved-close]'))panel.remove();});
    document.addEventListener('keydown',function closeSavedLibrary(e){if(e.key==='Escape'&&document.getElementById('council-saved-library-panel')){document.getElementById('council-saved-library-panel').remove();document.removeEventListener('keydown',closeSavedLibrary);}});
  }
  const saved=readSavedTracks(),list=panel.querySelector('[data-saved-items]');
  panel.querySelector('[data-saved-count]').textContent=saved.length+' تسجيل محفوظ على هذا الجهاز';
  list.replaceChildren();
  if(!saved.length){const empty=document.createElement('div');empty.className='council-saved-empty';empty.textContent='مكتبتك لسه فاضية. أثناء تشغيل أي تلاوة اضغط على زر «حفظ» علشان تضيفها هنا.';list.appendChild(empty);return;}
  saved.forEach(track=>{
    const row=document.createElement('article');row.className='council-saved-track';
    const avatar=document.createElement('img');avatar.alt='';avatar.loading='lazy';avatar.src=track.avatar||getSheikhAvatarImage(track.reciter||track.sheikh,false);avatar.onerror=()=>{avatar.onerror=null;avatar.src=getSheikhAvatarSvg(track.reciter||track.sheikh,false);};
    const copy=document.createElement('div');copy.className='council-saved-copy';
    const title=document.createElement('strong');title.textContent=track.title||'تسجيل صوتي';
    const reciter=document.createElement('small');reciter.textContent=track.reciter||track.sheikh||'قارئ';
    copy.append(title,reciter);
    const play=document.createElement('button');play.type='button';play.className='council-saved-play';play.textContent='▶';play.setAttribute('aria-label','تشغيل '+(track.title||'التسجيل'));
    play.addEventListener('click',()=>{if(track.way2quran)playWay2QuranAudio(track);else playModernTrack(track);panel.remove();});
    const remove=document.createElement('button');remove.type='button';remove.className='council-saved-remove';remove.textContent='إزالة';remove.addEventListener('click',()=>{localStorage.setItem('el-magles-saved-tracks',JSON.stringify(readSavedTracks().filter(x=>x.id!==track.id)));showSavedTracksLibrary();});
    row.append(avatar,copy,play,remove);list.appendChild(row);
  });
}
function addCurrentTrackToQueue() {
  const track=STATE.modernPlayer.track;if(!track)return;
  try{const q=JSON.parse(localStorage.getItem('el-magles-audio-queue')||'[]');if(!q.some(x=>x.id===track.id)){q.push({id:track.id,title:track.title,reciter:track.reciter,url:track.url});localStorage.setItem('el-magles-audio-queue',JSON.stringify(q));showToast('اتضافت لقائمة الاستماع');}else showToast('التسجيل موجود بالفعل في القائمة');}catch(e){showToast('تعذر إضافة التسجيل للقائمة');}
}

function readAudioQueue() {
  try { return JSON.parse(localStorage.getItem('el-magles-audio-queue') || '[]').filter(x=>x&&x.id&&x.url); }
  catch(e) { return []; }
}
function writeAudioQueue(queue) {
  try { localStorage.setItem('el-magles-audio-queue',JSON.stringify(queue)); return true; }
  catch(e) { showToast('تعذر حفظ قائمة الاستماع على الجهاز'); return false; }
}

function playQueuedAdjacentTrack(direction, ended = false) {
  const current = STATE.modernPlayer.track;
  if (!current) return false;
  const queue = readAudioQueue();
  if (!queue.length) return false;
  const index = queue.findIndex(item => item.id === current.id);
  if (index < 0) return false;
  if (queue.length === 1) {
    if (ended) return false;
    playModernTrack(queue[0]);
    return true;
  }
  const nextIndex = index + direction;
  if (ended && nextIndex >= queue.length) return false;
  const wrappedIndex = (nextIndex + queue.length) % queue.length;
  playModernTrack(queue[wrappedIndex]);
  return true;
}

function playNextQueuedTrackOnEnd() {
  return playQueuedAdjacentTrack(1, true);
}
function showAudioQueue() {
  const queue=readAudioQueue();
  let panel=document.getElementById('council-audio-queue-panel');
  if(!panel) {
    panel=document.createElement('div');
    panel.id='council-audio-queue-panel';
    panel.style.cssText='position:fixed;inset:0;z-index:1500;background:rgba(0,0,0,.72);display:flex;align-items:flex-end;justify-content:center;direction:rtl';
    panel.innerHTML='<section style="width:min(100%,620px);max-height:72dvh;overflow:auto;background:#14130f;color:#f6e5ae;border:1px solid #b89437;border-radius:22px 22px 0 0;padding:18px 16px calc(22px + env(safe-area-inset-bottom));box-shadow:0 -12px 40px #000"><div style="display:flex;align-items:center;justify-content:space-between;gap:10px"><strong style="font-size:1.1rem">قائمة الاستماع</strong><button type="button" data-queue-close style="border:1px solid #b89437;border-radius:10px;background:#211d12;color:#f6e5ae;padding:7px 12px">إغلاق ✕</button></div><p data-queue-count style="color:#bcae87;font-size:.85rem;margin:8px 0 12px"></p><div data-queue-items></div><button type="button" data-queue-clear style="margin-top:12px;width:100%;padding:10px;border:1px solid #765e27;border-radius:10px;background:#211d12;color:#e8ce7d">مسح القائمة</button></section>';
    document.body.appendChild(panel);
    panel.addEventListener('click',e=>{if(e.target===panel||e.target.closest('[data-queue-close]'))panel.remove();});
    panel.querySelector('[data-queue-clear]').addEventListener('click',()=>{writeAudioQueue([]);showAudioQueue();});
  }
  const count=panel.querySelector('[data-queue-count]');
  const list=panel.querySelector('[data-queue-items]');
  count.textContent='عدد التسجيلات: '+queue.length;
  list.replaceChildren();
  if(!queue.length) {
    const empty=document.createElement('p');empty.textContent='قائمة الاستماع فارغة. أضف إليها أي تلاوة من المشغل.';empty.style.cssText='padding:22px 8px;text-align:center;color:#bcae87';list.appendChild(empty);return;
  }
  queue.forEach((track,index)=>{
    const row=document.createElement('div');
    row.style.cssText='display:flex;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid rgba(212,175,55,.16)';
    const play=document.createElement('button');play.type='button';play.textContent='▶';
    play.style.cssText='border:1px solid #b89437;border-radius:50%;width:38px;height:38px;background:#211d12;color:#f6e5ae;flex:0 0 38px';
    play.addEventListener('click',()=>{playModernTrack(track);panel.remove();});
    const info=document.createElement('div');info.style.cssText='flex:1;min-width:0';
    const title=document.createElement('div');title.textContent=track.title||'تسجيل صوتي';title.style.cssText='font-weight:800;white-space:normal';
    const reciter=document.createElement('small');reciter.textContent=track.reciter||'قارئ';reciter.style.color='#bcae87';
    info.append(title,reciter);
    const remove=document.createElement('button');remove.type='button';remove.textContent='حذف';remove.style.cssText='border:1px solid #765e27;border-radius:9px;background:transparent;color:#e8ce7d;padding:7px 9px';
    remove.addEventListener('click',()=>{const next=readAudioQueue();next.splice(index,1);writeAudioQueue(next);showAudioQueue();});
    row.append(play,info,remove);list.appendChild(row);
  });
}
function setReferenceSleepTimer() {
  let modal=document.getElementById('council-sleep-modal');
  if(!modal) {
    modal=document.createElement('div');
    modal.id='council-sleep-modal';
    modal.className='council-sleep-backdrop';
    modal.innerHTML='<section class="council-sleep-dialog" role="dialog" aria-modal="true" aria-labelledby="council-sleep-title"><div class="council-sleep-handle"></div><button type="button" class="council-sleep-close" aria-label="إغلاق">×</button><div class="council-sleep-icon">☾</div><h3 id="council-sleep-title">مؤقت النوم</h3><p>حدد المدة وبعدها المجلس هيوقف التلاوة تلقائيًا</p><div class="council-sleep-presets"><button type="button" data-mins="15">15 دقيقة</button><button type="button" data-mins="30" class="active">30 دقيقة</button><button type="button" data-mins="60">60 دقيقة</button></div><label for="council-sleep-minutes">أو اكتب المدة بالدقائق</label><div class="council-sleep-input-wrap"><input id="council-sleep-minutes" type="number" inputmode="numeric" min="1" max="600" value="30"><span>دقيقة</span></div><div class="council-sleep-actions"><button type="button" class="council-sleep-cancel">إلغاء</button><button type="button" class="council-sleep-confirm">تفعيل المؤقت</button></div><button type="button" class="council-sleep-clear">إلغاء المؤقت الحالي</button></section>';
    document.body.appendChild(modal);
    const close=()=>modal.classList.remove('show');
    modal.addEventListener('click',e=>{if(e.target===modal||e.target.closest('.council-sleep-close,.council-sleep-cancel'))close();});
    const input=modal.querySelector('#council-sleep-minutes');
    modal.querySelectorAll('[data-mins]').forEach(btn=>btn.addEventListener('click',()=>{input.value=btn.dataset.mins;modal.querySelectorAll('[data-mins]').forEach(b=>b.classList.toggle('active',b===btn));}));
    input.addEventListener('input',()=>modal.querySelectorAll('[data-mins]').forEach(b=>b.classList.toggle('active',Number(b.dataset.mins)===Number(input.value))));
    modal.querySelector('.council-sleep-confirm').addEventListener('click',()=>{
      const mins=Number(input.value);
      if(!Number.isInteger(mins)||mins<1||mins>600){showToast('اختار مدة من دقيقة إلى 600 دقيقة');input.focus();return;}
      if(window.referenceSleepTimer)clearTimeout(window.referenceSleepTimer);
      window.referenceSleepTimer=setTimeout(()=>{
        if(STATE.globalAudio){STATE.globalAudio.pause();STATE.globalAudio.currentTime=0;}
        updateModernPlayBtn(false);
        if(typeof updateSleekPlayerUI==='function')updateSleekPlayerUI();
        showToast('انتهى مؤقت النوم، تم إيقاف التلاوة');
        window.referenceSleepTimer=null;
      },mins*60000);
      close();showToast('تم ضبط مؤقت النوم على '+mins+' دقيقة');
    });
    modal.querySelector('.council-sleep-clear').addEventListener('click',()=>{
      if(window.referenceSleepTimer){clearTimeout(window.referenceSleepTimer);window.referenceSleepTimer=null;showToast('تم إلغاء مؤقت النوم');}
      else showToast('لا يوجد مؤقت نشط');
      close();
    });
  }
  const input=modal.querySelector('#council-sleep-minutes');
  input.value='30';
  modal.classList.add('show');
  setTimeout(()=>input.focus(),80);
}
async function shareCurrentTrack() {
  const track=STATE.modernPlayer.track;if(!track)return;
  const data={title:track.title||'المجلس',text:(track.reciter||'')+' - من تطبيق المجلس',url:location.href};
  try{if(navigator.share)await navigator.share(data);else if(navigator.clipboard){await navigator.clipboard.writeText(data.text+' '+data.url);showToast('تم نسخ رابط المشاركة');}}
  catch(e){if(e.name!=='AbortError')showToast('تعذرت المشاركة حالياً');}
}
function showReferencePlayerSettings() {
  if(!STATE.globalAudio)return;
  const rates=[1,1.25,1.5,2];const current=STATE.globalAudio.playbackRate||1;
  const next=rates[(rates.indexOf(current)+1)%rates.length];STATE.globalAudio.playbackRate=next;
  showToast('سرعة التشغيل: '+next+'x');
}
function showReferenceTadabbur() {
  const track=STATE.modernPlayer.track;
  showToast(track&&track.title?'استمع بتدبر وخشوع، وراجع معنى الآيات من المصحف':'افتح تلاوة للاستماع والتدبر');
}

function pauseCompetingMedia(except) {
  if (except !== 'quran' && STATE.quranAudio && !STATE.quranAudio.paused) { STATE.quranAudio.pause(); updateHudPlayBtn(false); }
  if (except !== 'main' && STATE.globalAudio && !STATE.globalAudio.paused) {
    STATE.globalAudio.pause(); STATE.isGlobalPlaying = false;
    if (STATE.isCairoRadioPlaying) { STATE.isCairoRadioPlaying = false; updateCairoRadioUI(false); }
    updateModernPlayBtn(false);
  }
  if (except !== 'adhan' && STATE.adhanAudio && !STATE.adhanAudio.paused) { STATE.adhanAudio.pause(); STATE.isAdhanActive = false; }
  if (window.speechSynthesis && window.speechSynthesis.speaking) window.speechSynthesis.cancel();
  const embedded = document.getElementById('council-youtube-audio-overlay');
  if (embedded && except !== 'video') embedded.remove();
}

async function playWay2QuranAudio(track) {
  if (!track || !track.way2quran) return;
  try {
    showToast('جاري تجهيز التلاوة داخل المجلس…');
    pauseCompetingMedia('main');
    const cfg = track.way2quran;
    const styleQuery = cfg.style ? '?style=' + encodeURIComponent(cfg.style) : '';
    const endpoint = 'https://way2quran.com/api/public/v1/audio/' + encodeURIComponent(cfg.reciterSlug) + '/' + encodeURIComponent(cfg.recitationSlug) + '/' + encodeURIComponent(cfg.surah) + styleQuery;
    const response = await fetch(endpoint, { headers: { Accept: 'application/json' }, cache: 'default' });
    const payload = await response.json();
    if (!response.ok || payload.status !== 'success' || !payload.data || !payload.data.url) throw new Error(payload.message || 'Audio source unavailable');
    playModernTrack({ ...track, url: payload.data.url, credit: payload.data.credit || null, sourceTag: payload.data.credit && payload.data.credit.text ? payload.data.credit.text : 'Way2Quran' });
  } catch (error) {
    console.warn('Way2Quran audio resolution failed:', error);
    showToast('تعذر جلب رابط التلاوة الآن. جرّب مرة أخرى بعد قليل.');
  }
}

function playModernTrack(track) {
  if (!track || !track.url) return;
  if (!STATE.globalAudio) initAudioElements();

  // إيقاف أي مصدر آخر قبل تشغيل التسجيل الحالي.
  pauseCompetingMedia('main');

  // إيقاف بث إذاعة القاهرة إذا لم يكن المسار هو الإذاعة
  if (track.category !== 'radio' && track.id !== 'cairo_live_stream') {
    STATE.isCairoRadioPlaying = false;
    updateCairoRadioUI(false);
  }

  STATE.modernPlayer.track = track;
  updateReferencePlayerDetails(track);
  updateCouncilMediaSession(track);

  // تهيئة عنصر الصوت الرئيسي
  STATE.globalAudio.preload = 'metadata';
  STATE.globalAudio.src = track.url;
  STATE.globalAudio.loop = !!STATE.modernPlayer.isLooping;
  STATE.globalAudio.load();
  STATE.globalAudio.play().then(() => {
    updateModernPlayBtn(true);
  }).catch(err => {
    console.warn('Modern audio playback failed:', err, track.url);
    updateModernPlayBtn(false);
    showToast('تعذر تشغيل التسجيل من هذا الرابط. جرّب تسجيلًا آخر.');
  });

  // تحديث وإظهار شريط الصوت النحيف المدمج للأندرويد والآيفون
  const sleek = document.getElementById('sleek-bottom-player');
  if (sleek) {
    sleek.style.display = 'flex';

    const titleEl = document.getElementById('sleek-player-title');
    if (titleEl) titleEl.textContent = track.title || 'مقطع مبارك';

    const sheikhEl = document.getElementById('sleek-player-sheikh');
    if (sheikhEl) sheikhEl.textContent = track.reciter || track.sheikh || '';

    const timeEl = document.getElementById('sleek-player-time');
    if (timeEl) timeEl.textContent = `00:00 / ${track.duration || '--:--'}`;

    const avatarImage = track.avatar || getSheikhAvatarImage(track.reciter || track.sheikh, !!track.lyricsQuote);
    const avatarEl = document.getElementById('sleek-player-avatar');
    if (avatarEl) {
      avatarEl.onerror = () => { avatarEl.onerror = null; avatarEl.src = getSheikhAvatarSvg(track.reciter || track.sheikh, !!track.lyricsQuote); };
      avatarEl.src = avatarImage;
    }

    const fillEl = document.getElementById('sleek-player-progress-fill');
    if (fillEl) fillEl.style.width = '0%';
  }

  // إخفاء أي نوافذ عائمة قديمة
  const fullPlayer = document.getElementById('unified-modern-player');
  if (fullPlayer) fullPlayer.style.display = 'none';
  const minBar = document.getElementById('minimized-floating-bar');
  if (minBar) minBar.style.display = 'none';

  // تتولى أحداث play/playing تحديث حالة الزر بعد بدء التشغيل الفعلي.

  // تحديث تمييز الكارت النشط في القوائم
  document.querySelectorAll('.audio-item-card, .media-audio-card').forEach(c => {
    c.classList.remove('is-playing');
    const b = c.querySelector('.audio-card-play-btn');
    if (b) b.textContent = '▶';
  });

  if (track.id) {
    const activeCard = document.getElementById(`track-card-${track.id}`);
    if (activeCard) {
      activeCard.classList.add('is-playing');
      const b = activeCard.querySelector('.audio-card-play-btn');
      if (b) b.textContent = '⏸';
    }
  }
}

function playMediaTrack(url, title, subtitle) {
  playModernTrack({
    id: 'generic_' + Date.now(),
    title: title || 'تسجيل صوتي',
    reciter: subtitle || 'الإذاعة',
    url: url,
    sourceTag: 'تسجيل مبارك',
    versionTag: 'تسجيل عالي الجودة'
  });
}

function toggleModernPlayPause() {
  if (!STATE.globalAudio || !STATE.globalAudio.src) {
    if (STATE.modernPlayer.track) {
      playModernTrack(STATE.modernPlayer.track);
    }
    return;
  }

  if (STATE.globalAudio.paused) {
    STATE.globalAudio.play().then(() => {
      updateModernPlayBtn(true);
      if (STATE.isCairoRadioPlaying) updateCairoRadioUI(true);
    }).catch(console.warn);
  } else {
    STATE.globalAudio.pause();
    updateModernPlayBtn(false);
    if (STATE.isCairoRadioPlaying) updateCairoRadioUI(false);
  }
}

function toggleGlobalAudioPlay() {
  toggleModernPlayPause();
}

function updateModernPlayBtn(isPlaying) {
  STATE.isGlobalPlaying = isPlaying;
  if ('mediaSession' in navigator) {
    try { navigator.mediaSession.playbackState = isPlaying ? 'playing' : 'paused'; } catch (_) {}
  }

  const fullIcon=document.getElementById('reference-main-play-icon');
  if(fullIcon)fullIcon.textContent=isPlaying?'Ⅱ':'▶';
  const repeatBtn=document.getElementById('reference-repeat-btn');
  if(repeatBtn){
    repeatBtn.classList.toggle('active', !!STATE.modernPlayer.isLooping);
    repeatBtn.setAttribute('aria-pressed', String(!!STATE.modernPlayer.isLooping));
    repeatBtn.style.color=STATE.modernPlayer.isLooping?'#f0d98f':'';
  }
  const vinyl=document.querySelector('.reference-vinyl');
  if(vinyl) vinyl.classList.toggle('is-spinning', !!isPlaying);
    // شريط الصوت النحيف
  const sleekPlayIcon = document.getElementById('sleek-play-icon');
  if (sleekPlayIcon) sleekPlayIcon.textContent = isPlaying ? '⏸' : '▶';

  // عناصر المشغل القديمة إن وُجدت
  const mainBtnIcon = document.getElementById('player-play-icon');
  if (mainBtnIcon) mainBtnIcon.textContent = isPlaying ? '⏸' : '▶';

  const minBtn = document.getElementById('min-play-btn');
  if (minBtn) minBtn.textContent = isPlaying ? '⏸' : '▶';

  const badge = document.getElementById('player-status-badge');
  if (badge) badge.textContent = isPlaying ? 'قيد التشغيل الآن' : 'متوقف مؤقتاً';

  // تحديث زر التشغيل في الكارت الحالي بالقائمة
  if (STATE.modernPlayer.track && STATE.modernPlayer.track.id) {
    const card = document.getElementById(`track-card-${STATE.modernPlayer.track.id}`);
    if (card) {
      card.classList.toggle('is-playing', isPlaying);
      const playBtn = card.querySelector('.audio-card-play-btn');
      if (playBtn) playBtn.textContent = isPlaying ? '⏸' : '▶';
    }
  }
}

function updateFloatPlayBtn(isPlaying) {
  updateModernPlayBtn(isPlaying);
}

function seekModernRelative(seconds) {
  if (!STATE.globalAudio || !STATE.globalAudio.src) return;
  const cur = STATE.globalAudio.currentTime || 0;
  const dur = STATE.globalAudio.duration;
  if (STATE.modernPlayer && STATE.modernPlayer.track) updateReferenceVerseDisplay(STATE.modernPlayer.track, cur);
  let target = cur + seconds;
  if (target < 0) target = 0;
  if (dur && target > dur) target = dur;
  STATE.globalAudio.currentTime = target;
  onModernAudioTimeUpdate();
}

function onSleekProgressClick(e) {
  if (!STATE.globalAudio || !STATE.globalAudio.duration) return;
  const bar = document.getElementById('sleek-player-progress-bar');
  if (!bar) return;
  const rect = bar.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const pct = Math.max(0, Math.min(1, clickX / rect.width));
  STATE.globalAudio.currentTime = pct * STATE.globalAudio.duration;
  onModernAudioTimeUpdate();
}

function toggleModernRepeat() {
  if (!STATE.globalAudio) return;
  STATE.modernPlayer.isLooping = !STATE.modernPlayer.isLooping;
  STATE.globalAudio.loop = STATE.modernPlayer.isLooping;

  const repeatBtn = document.getElementById('reference-repeat-btn');
  if (repeatBtn) {
    repeatBtn.classList.toggle('active', STATE.modernPlayer.isLooping);
    repeatBtn.setAttribute('aria-pressed', String(STATE.modernPlayer.isLooping));
    repeatBtn.style.color = STATE.modernPlayer.isLooping ? '#f0d98f' : '';
  }
  showToast(STATE.modernPlayer.isLooping ? 'تم تفعيل تكرار المقطع 🔁' : 'تم إلغاء التكرار');
}

function togglePlayerLyrics() {
  STATE.modernPlayer.isLyricsVisible = !STATE.modernPlayer.isLyricsVisible;
  const lyricsCard = document.getElementById('player-lyrics-card');
  const toggleBtnText = document.getElementById('player-lyrics-toggle-text');
  const toggleBtnIcon = document.getElementById('player-lyrics-toggle-icon');

  if (lyricsCard) {
    lyricsCard.classList.toggle('collapsed', !STATE.modernPlayer.isLyricsVisible);
  }
  if (toggleBtnText) {
    toggleBtnText.textContent = STATE.modernPlayer.isLyricsVisible ? 'إخفاء الكلمات' : 'إظهار الكلمات';
  }
  if (toggleBtnIcon) {
    toggleBtnIcon.textContent = STATE.modernPlayer.isLyricsVisible ? '👁️' : '📝';
  }
}

function onModernSeekInput(val) {
  const fillEl = document.getElementById('player-progress-fill');
  if (fillEl) fillEl.style.width = val + '%';
  if (STATE.globalAudio && STATE.globalAudio.duration) {
    const cur = (val / 100) * STATE.globalAudio.duration;
    const curTimeEl = document.getElementById('player-current-time');
    if (curTimeEl) curTimeEl.textContent = formatAudioTime(cur);
    const remTimeEl = document.getElementById('player-remaining-time');
    if (remTimeEl) remTimeEl.textContent = '-' + formatAudioTime(Math.max(0, STATE.globalAudio.duration - cur));
  }
}

function onModernSeekChange(val) {
  if (STATE.globalAudio && STATE.globalAudio.duration) {
    STATE.globalAudio.currentTime = (val / 100) * STATE.globalAudio.duration;
  }
}

function onModernAudioTimeUpdate() {
  if (!STATE.globalAudio) return;
  const cur = STATE.globalAudio.currentTime || 0;
  const dur = STATE.globalAudio.duration;

  // تحديث شريط الصوت النحيف (الأندرويد والآيفون)
  const sleekTimeEl = document.getElementById('sleek-player-time');
  if (sleekTimeEl) {
    const curStr = formatAudioTime(cur);
    const durStr = (dur && !isNaN(dur) && isFinite(dur)) ? formatAudioTime(dur) : (STATE.modernPlayer.track?.duration || '--:--');
    sleekTimeEl.textContent = `${curStr} / ${durStr}`;
  }

  const sleekFill = document.getElementById('sleek-player-progress-fill');
  if (sleekFill && dur && !isNaN(dur) && isFinite(dur) && dur > 0) {
    const pct = Math.min(100, Math.max(0, (cur / dur) * 100));
    sleekFill.style.width = `${pct}%`;
  }

  const refSeek=document.getElementById('reference-player-seek');
  const refCurrent=document.getElementById('reference-player-current');
  const refRemaining=document.getElementById('reference-player-remaining');
  if(refCurrent)refCurrent.textContent=formatAudioTime(cur);
  if(refRemaining)refRemaining.textContent=dur&&Number.isFinite(dur)?'-'+formatAudioTime(Math.max(0,dur-cur)):'-00:00';
  if(refSeek&&dur&&Number.isFinite(dur)&&!refSeek.matches(':active'))refSeek.value=(cur/dur)*100;

  // دعم المشغل القديم إن وجد
  const curTimeEl = document.getElementById('player-current-time');
  if (curTimeEl) curTimeEl.textContent = formatAudioTime(cur);

  const remTimeEl = document.getElementById('player-remaining-time');
  if (remTimeEl) {
    if (dur && !isNaN(dur) && isFinite(dur)) {
      const rem = Math.max(0, dur - cur);
      remTimeEl.textContent = '-' + formatAudioTime(rem);
    } else {
      remTimeEl.textContent = '-00:00';
    }
  }

  const rangeEl = document.getElementById('player-seek-range');
  const fillEl = document.getElementById('player-progress-fill');
  if (dur && !isNaN(dur) && isFinite(dur) && dur > 0) {
    const pct = (cur / dur) * 100;
    if (rangeEl && !rangeEl.matches(':active')) rangeEl.value = pct;
    if (fillEl) fillEl.style.width = pct + '%';
  }
}

function onModernAudioLoadedMetadata() {
  const dur = STATE.globalAudio.duration;
  const remTimeEl = document.getElementById('player-remaining-time');
  if (remTimeEl && dur && !isNaN(dur) && isFinite(dur)) {
    remTimeEl.textContent = '-' + formatAudioTime(dur);
  }
  onModernAudioTimeUpdate();
}

function playAdjacentAudioTrack(direction) {
  const current = STATE.modernPlayer.track;
  if (!current || current.category === 'radio' || current.id === 'cairo_live_stream') {
    showToast('التنقل بين التسجيلات متاح من قائمة النوادر والابتهالات');
    return;
  }
  // أولوية التنقل لقائمة الاستماع الشخصية إن كان المقطع الحالي ضمنها.
  if (playQueuedAdjacentTrack(direction, false)) return;
  const items = getAllAudioItems();
  const index = items.findIndex(item => item.id === current.id);
  if (index < 0 || !items.length) {
    showToast('لم يتم العثور على التسجيل في القائمة');
    return;
  }
  const nextIndex = (index + direction + items.length) % items.length;
  playModernTrack(items[nextIndex]);
  updateReferencePlayerDetails(items[nextIndex]);
}

function minimizeModernPlayer() {
  const overlay = document.getElementById('reference-player-overlay');
  if (overlay) { overlay.style.display = 'none'; overlay.setAttribute('aria-hidden', 'true'); }
  const sleek = document.getElementById('sleek-bottom-player');
  if (sleek) sleek.style.display = 'flex';
}
function expandModernPlayer() {
  if (!STATE.modernPlayer.track) return;
  const overlay = document.getElementById('reference-player-overlay');
  if (overlay) { overlay.style.display = 'flex'; overlay.setAttribute('aria-hidden', 'false'); }
  const sleek = document.getElementById('sleek-bottom-player');
  if (sleek) sleek.style.display = 'none';
  updateReferencePlayerDetails(STATE.modernPlayer.track);
}

function closeModernPlayer() {
  // X stops playback and closes the player, but never deletes the library recording.
  const track = STATE.modernPlayer.track;
  const audio = STATE.globalAudio;

  if (audio) {
    try { audio.pause(); } catch (_) {}
    try { audio.currentTime = 0; } catch (_) {}
    try { audio.removeAttribute('src'); } catch (_) {}
    try { audio.load(); } catch (_) {}
  }

  // Reset the exact source card explicitly before clearing the active track.
  if (track && track.id) {
    const card = document.getElementById('track-card-' + track.id);
    if (card) {
      card.classList.remove('is-playing');
      const button = card.querySelector('.audio-card-play-btn');
      if (button) button.textContent = '▶';
    }
  }
  document.querySelectorAll('.audio-item-card.is-playing, .media-audio-card.is-playing').forEach(card => {
    card.classList.remove('is-playing');
    const button = card.querySelector('.audio-card-play-btn');
    if (button) button.textContent = '▶';
  });

  STATE.isGlobalPlaying = false;
  if (typeof updateModernPlayBtn === 'function') updateModernPlayBtn(false);
  STATE.modernPlayer.track = null;
  if (typeof updateSleekPlayerUI === 'function') updateSleekPlayerUI();

  const ids = ['reference-player-overlay', 'sleek-bottom-player', 'unified-modern-player', 'minimized-floating-bar'];
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.style.display = 'none';
    if (id === 'reference-player-overlay') el.setAttribute('aria-hidden', 'true');
  });

  if ('mediaSession' in navigator) {
    try {
      navigator.mediaSession.playbackState = 'none';
      navigator.mediaSession.metadata = null;
    } catch (_) {}
  }
}

function closeGlobalAudioPlayer() {
  closeModernPlayer();
}

function shareCurrentModernTrack() {
  const track = STATE.modernPlayer.track;
  if (!track) return;
  const shareData = {
    title: track.title,
    text: `استمع إلى: ${track.title} بصوت ${track.reciter || ''} عبر تطبيق المجلس - الموسوعة القرآنية والابتهالات`,
    url: track.url || window.location.href
  };

  if (navigator.share) {
    navigator.share(shareData).catch(() => {});
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(track.url).then(() => {
      showToast('تم نسخ رابط التسجيل إلى الحافظة 📋');
    }).catch(() => {
      showToast('تم نسخ العنوان للمشاركة 📋');
    });
  } else {
    showToast('رابط التسجيل جاهز للمشاركة 📋');
  }
}

// ═══════════════════════════════════════════════════════════════
// 14. قسم النوادر والابتهالات الدينية الشاملة (قسم موحد متكامل)
// ═══════════════════════════════════════════════════════════════

let currentRareIbtehalFilter = 'all';
let currentRareIbtehalSearchQuery = '';

// حفظ الابتهالات التي ثبت فشل تشغيلها على هذا الجهاز حتى لا تظهر مجدداً.
const UNAVAILABLE_IBTEHAL_STORAGE_KEY = 'elmagles_unavailable_ibtehalat_v1';
function getUnavailableIbtehalIds() {
  try {
    const saved = JSON.parse(localStorage.getItem(UNAVAILABLE_IBTEHAL_STORAGE_KEY) || '[]');
    return new Set(Array.isArray(saved) ? saved : []);
  } catch (_) { return new Set(); }
}
function markIbtehalTrackUnavailable(track, reason) {
  if (!track || typeof IBTEHALAT_DATA === 'undefined' ||
      !IBTEHALAT_DATA.some(item => item.id === track.id)) return false;
  const unavailable = getUnavailableIbtehalIds();
  if (unavailable.has(track.id)) return true;
  unavailable.add(track.id);
  try { localStorage.setItem(UNAVAILABLE_IBTEHAL_STORAGE_KEY, JSON.stringify([...unavailable])); } catch (_) {}
  console.warn('[المجلس] تم إخفاء ابتهال تعذر تشغيله:', track.title, reason || '');
  renderRareAndIbtehalatList(currentRareIbtehalFilter, currentRareIbtehalSearchQuery);
  showToast('تم إخفاء الابتهال لأن رابط الصوت لا يعمل. جرّب مقطعاً آخر.');
  return true;
}

function getAllAudioItems() {
  const rare = (typeof RARE_RECITATIONS_DATA !== 'undefined') ? RARE_RECITATIONS_DATA : [];
  const unavailable = getUnavailableIbtehalIds();
  const ibtehalat = (typeof IBTEHALAT_DATA !== 'undefined')
    ? IBTEHALAT_DATA.filter(item => !unavailable.has(item.id))
    : [];
  return [...rare, ...ibtehalat];
}


let rareLibraryState={view:'all',reciter:'',group:'all',track:'',search:'',filter:'all'};
function normalizeRareLibraryName(v){return String(v||'').replace(/الشيخ\s*/g,'').replace(/[ًٌٍَُِّْـ]/g,'').replace(/[أإآء]/g,'ا').replace(/ى/g,'ي').replace(/\s+/g,' ').trim();}
function isValidReciterDisplayName(value){
 const normalized=normalizeArabicSearchText(value).split(' ').join('');
 const invalid=new Set(['اخيلعبدالحيروا','استاذزامري','غيرمحدد','غيرمعروف','']);
 const hasArabic=Array.from(String(value||'')).some(ch=>ch>='ء'&&ch<='ي');
 return !invalid.has(normalized) && hasArabic && String(value||'').trim().length>=4;
}
function escapeRareLibraryText(v){return String(v==null?'':v).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
function getRareLibraryItems(){
 // اعرض كل تلاوة أو ابتهال كعنصر مستقل قابل للتشغيل داخل المجلس.
 // لا نعرض صفحات الفهارس والقوائم الخارجية كأنها تسجيلات منفردة.
 return getAllAudioItems().filter(x=>{
  if(!x||!x.id||!x.title||!isValidReciterDisplayName(x.reciter))return false;
  if(x.way2quran||x.youtubeId)return true;
  const url=String(x.url||x.audioUrl||'').trim().toLowerCase();
  return /\.(mp3|m4a|aac|ogg|opus|wav)(?:[?#]|$)/.test(url) ||
   url.includes('/download?original=1') ||
   url.includes('archive.org/download/') ||
   url.includes('cdn.mp3quran.net') ||
   /server\d+\.mp3quran\.net/.test(url);
 });
}
function getRareLibraryGroups(items){
 const text=x=>[x.sourceTag,x.badge,x.desc,x.title,x.versionTag].filter(Boolean).join(' ');
 const mushaf=items.filter(x=>/المصحف|مصحف|مرتل|مجود/.test(text(x)));
 const mushafIds=new Set(mushaf.map(x=>x.id));
 const radio=items.filter(x=>!mushafIds.has(x.id)&&/إذاع|اذاع|راديو|قرآن الفجر|تسجيل فجر|إذاعة/.test(text(x)));
 const radioIds=new Set(radio.map(x=>x.id));
 const concert=items.filter(x=>!mushafIds.has(x.id)&&!radioIds.has(x.id)&&/محفل|خارجي|حفلة|حفل|الكويت|الحسين|الإسكندرية|ليبيا|الأقصى|الأزهر|مسجد/.test(text(x)));
 const used=new Set([...mushaf,...radio,...concert].map(x=>x.id));
 const other=items.filter(x=>!used.has(x.id));
 return [
  {id:'mushaf',title:'المصحف المرتل',icon:'📖',items:mushaf},
  {id:'radio',title:'التلاوات الإذاعية المتفرقة',icon:'📻',items:radio},
  {id:'concert',title:'محافل خارجية وحفلات',icon:'🎙️',items:concert},
  {id:'other',title:'نوادر وتسجيلات متنوعة',icon:'✨',items:other}
 ].filter(g=>g.items.length);
}
function initRareAndIbtehalatSection(){rareLibraryState={view:'all',reciter:'',group:'all',track:'',search:'',filter:'all'};renderRareLibrary();}
function openRareLibraryHome(){rareLibraryState={view:'all',reciter:'',group:'all',track:'',search:'',filter:'all'};renderRareLibrary();}
function rareLibraryBack(){
 if(rareLibraryState.view==='verses')rareLibraryState.view='all';
 else if(rareLibraryState.view==='tracks'&&rareLibraryState.group==='all')rareLibraryState.view='all';
 else if(rareLibraryState.view==='tracks')rareLibraryState.view='groups';
 else if(rareLibraryState.view==='groups')rareLibraryState.view='sheikhs';
 else{navigateTo('home');return;}
 rareLibraryState.search='';renderRareLibrary();
}
function rareLibrarySearch(v){
 rareLibraryState.search=normalizeRareLibraryName(v).toLowerCase();
 const cursor=rareLibraryState.view;
 renderRareLibrary();
 const input=document.getElementById('rare-library-search');
 if(input){input.focus();input.setSelectionRange(input.value.length,input.value.length);}
}
function openRareLibraryReciter(k){rareLibraryState.reciter=k;rareLibraryState.view='tracks';rareLibraryState.group='all';rareLibraryState.track='';rareLibraryState.search='';renderRareLibrary();}
function openRareLibraryGroup(k){rareLibraryState.group=k;rareLibraryState.view='tracks';rareLibraryState.track='';rareLibraryState.search='';renderRareLibrary();}
function openRareLibraryTrack(id){rareLibraryState.track=id;rareLibraryState.view='verses';rareLibraryState.search='';renderRareLibrary();}
function getRareTrackTextSegments(track){
 if(!track)return [];
 const timed=Array.isArray(track.verseTimings)?track.verseTimings.filter(x=>x&&x.text&&Number.isFinite(Number(x.start))&&Number.isFinite(Number(x.end))).map((x,i)=>({text:String(x.text),start:Number(x.start),end:Number(x.end),label:x.ayahNumber?'الآية '+x.ayahNumber:'مقطع '+(i+1),reference:[x.surahName||track.surahName,x.ayahNumber?'الآية '+x.ayahNumber:''].filter(Boolean).join(' • ')})):[];
 if(timed.length)return timed;
 const quote=typeof track.lyricsQuote==='string'?track.lyricsQuote.trim():'';
 if(!quote)return [];
 const parts=quote.split(/\s*۝\s*/).map(x=>x.trim()).filter(Boolean);
 return parts.map((text,i)=>({text,label:parts.length>1?'مقتطف '+(i+1):'المقتطف النصي المتاح',reference:track.surahName||track.title}));
}
function playRareVerse(trackId,index){
 const track=getRareLibraryItems().find(x=>x.id===trackId);if(!track)return;
 const segments=getRareTrackTextSegments(track),segment=segments[index];
 playAudioItem(trackId);
 if(segment&&Number.isFinite(segment.start)&&STATE.globalAudio){
  const audio=STATE.globalAudio;
  const seek=()=>{try{audio.currentTime=Math.max(0,segment.start);audio.play().catch(()=>{});}catch(_){}};
  if(audio.readyState>=1)seek();else audio.addEventListener('loadedmetadata',seek,{once:true});
  showToast('بدأ التشغيل من توقيت المقطع المتاح');
 }else{
  showToast('بدأ التسجيل الكامل؛ توقيت هذا المقتطف غير متوفر');
 }
}
function onRareIbtehalatSearch(v){rareLibrarySearch(v);}
function setRareLibraryFilter(filter){
 if(!['all','rare','devotional','ramadan_eid'].includes(filter))return;
 rareLibraryState.filter=filter;
 renderRareLibrary();
}
function filterRareAndIbtehalat(cat){
 if(['all','rare_all','ibtehal_all'].includes(cat)){openRareLibraryHome();return;}
 const x=getRareLibraryItems().find(i=>i.category===cat||normalizeRareLibraryName(i.reciter).includes(normalizeRareLibraryName(cat)));
 if(x)openRareLibraryReciter(normalizeRareLibraryName(x.reciter));else openRareLibraryHome();
}
function renderRareTrackActions(track, isPlaying) {
 const watchButton = track && track.youtubeId
  ? '<button class="rare-track-video" type="button" aria-label="مشاهدة الفيديو داخل المجلس" onclick="playYouTubeAudioItemById(\''+escapeRareLibraryText(track.id)+'\')">مشاهدة</button>'
  : '';
 return '<span class="rare-track-actions">' + watchButton + '<button class="rare-track-play" type="button" aria-label="تشغيل التسجيل صوتيًا داخل المجلس" onclick="playAudioItem(\''+escapeRareLibraryText(track.id)+'\')">'+(isPlaying?'Ⅱ':'▶')+'</button></span>';
}
function playYouTubeAudioItemById(trackId) {
 const track = getAllAudioItems().find(item => item.id === trackId);
 if (!track || !track.youtubeId) { showToast('الفيديو غير متاح لهذا التسجيل.'); return; }
 playYouTubeAudioItem(track);
}

function renderRareLibrary(){
 const page=document.getElementById('page-rare-ibtehalat');if(!page)return;
 let root=document.getElementById('rare-library-app');if(!root){root=document.createElement('div');root.id='rare-library-app';page.appendChild(root);}
 const all=getRareLibraryItems(),map=new Map();
 all.forEach(x=>{const k=normalizeRareLibraryName(x.reciter);if(!map.has(k))map.set(k,{key:k,name:k,items:[]});map.get(k).items.push(x);});
 const reciters=[...map.values()].sort((a,b)=>a.name.localeCompare(b.name,'ar'));
 const selected=map.get(rareLibraryState.reciter) || (rareLibraryState.directoryId ? (() => {
  const reciter = ALL_RECITERS_DATA.find(x => x.id === rareLibraryState.directoryId);
  const matches = all.filter(x =>
    x.category === rareLibraryState.directoryId ||
    normalizeRareLibraryName(x.reciter) === normalizeRareLibraryName(reciter && reciter.name)
  );
  return matches.length ? { key: rareLibraryState.reciter, name: reciter ? reciter.name : rareLibraryState.reciter, items: matches } : null;
 })() : null);
 const groups=selected?getRareLibraryGroups(selected.items):[];
 const group=groups.find(x=>x.id===rareLibraryState.group);
 const track=selected&&selected.items.find(x=>x.id===rareLibraryState.track);
 const q=rareLibraryState.search;
 const filter=rareLibraryState.filter||'all';
 const ibtehalatIds=new Set(typeof IBTEHALAT_DATA==='undefined'?[]:IBTEHALAT_DATA.map(item=>item.id));
 const getFilterCategory=item=>{
  const category=String(item.category||'').toLowerCase();
  const text=[item.title,item.desc,item.badge,item.sourceTag].filter(Boolean).join(' ');
  if(category==='ramadan'||/رمضان|العيد|تكبيرات/.test(text))return 'ramadan_eid';
  if(ibtehalatIds.has(item.id)||['tobour','naqshbandi','sayed_naqsbandi','fashni','omran_fayoumi','helbaoui','toukhi','saeed_hafez','samkari','hassan_qassem'].includes(category)||/ابتهال|تواشيح|مناجاة|مديح نبوي/.test(text))return 'devotional';
  return 'rare';
 };
 const filterLabels={all:'الكل',rare:'تلاوات نادرة',devotional:'ابتهالات وتواشيح',ramadan_eid:'رمضان والعيد'};
 const matchesFilter=item=>filter==='all'||getFilterCategory(item)===filter;
 const searchMatches=item=>normalizeRareLibraryName([item.title,item.reciter,item.desc,item.badge].filter(Boolean).join(' ')).toLowerCase().includes(q);
 const filterPills=rareLibraryState.view==='all'
  ?'<div class="rare-library-filters" role="group" aria-label="تصفية التسجيلات">'+Object.entries(filterLabels).map(([key,label])=>'<button type="button" class="rare-library-filter '+(filter===key?'active':'')+'" aria-pressed="'+(filter===key)+'" onclick="setRareLibraryFilter(\''+key+'\')">'+label+'</button>').join('')+'</div>'
  :'';
 let summary='0 تسجيل متاح';
 let heading='مكتبة التلاوات والنوادر والابتهالات',subtitle='تلاوات مختارة وتسجيلات أرشيفية من تراث كبار القراء والمبتهلين',body='';
 const back=rareLibraryState.view==='sheikhs'
  ?'<button class="rare-library-back" onclick="navigateTo(\'home\')" aria-label="العودة للرئيسية">×</button>'
  :'<button class="rare-library-back" onclick="rareLibraryBack()" aria-label="رجوع">‹</button>';
 if(rareLibraryState.view==='all'){
  heading='مكتبة التلاوات والنوادر والابتهالات';subtitle='تلاوات مختارة، ومحافل إذاعية، وابتهالات من مصادرها المتاحة';
  const list=all.filter(x=>matchesFilter(x)&&searchMatches(x));
  summary=list.length+' تسجيل متاح';
  body='<div class="rare-library-tracks">'+list.map(x=>{
   const playing=STATE.modernPlayer.track&&STATE.modernPlayer.track.id===x.id&&STATE.isGlobalPlaying;
   const avatar=escapeRareLibraryText(getSheikhAvatarImage(x.reciter,false));
   const fallback=escapeRareLibraryText(getSheikhAvatarSvg(x.reciter,false));
   return '<article class="rare-library-track rare-library-track-classic '+(playing?'is-playing':'')+'"><span class="rare-track-avatar"><img src="'+avatar+'" alt="'+escapeRareLibraryText(x.reciter)+'" loading="lazy" onerror="this.onerror=null;this.src=\''+fallback+'\'"></span><div class="rare-track-copy"><strong>'+escapeRareLibraryText(x.title)+'</strong><span>'+escapeRareLibraryText(x.reciter)+'</span><div class="rare-track-meta"><span>'+escapeRareLibraryText(x.badge||x.sourceTag||'تسجيل نادر')+'</span>'+(x.duration && !/غير محدد|غير محددة|غير معروف/.test(String(x.duration)) ? '<small>'+escapeRareLibraryText(x.duration)+'</small>' : '')+'</div></div>'+renderRareTrackActions(x,playing)+'</article>';
  }).join('')+'</div>';
  if(!list.length)body='<div class="rare-library-empty">لا توجد تسجيلات مطابقة للبحث.</div>';
 }else if(rareLibraryState.view==='sheikhs'){
  const list=reciters.filter(x=>!q||x.name.toLowerCase().includes(q));
  summary=list.length+' قارئ متاح';
  body='<div class="rare-library-grid">'+list.map(r=>{
   const img=escapeRareLibraryText(getSheikhAvatarImage(r.name,false));
   const fallback=escapeRareLibraryText(getSheikhAvatarSvg(r.name,false));
   return '<button class="rare-sheikh-card" onclick="openRareLibraryReciter(\''+escapeRareLibraryText(r.key)+'\')"><span class="rare-sheikh-photo"><img src="'+img+'" alt="'+escapeRareLibraryText(r.name)+'" loading="lazy" onerror="this.onerror=null;this.src=\''+fallback+'\'"></span><span class="rare-sheikh-name">'+escapeRareLibraryText(r.name)+'</span><span class="rare-sheikh-count">'+r.items.length+' تسجيل</span></button>';
  }).join('')+'</div>';
 }else if(rareLibraryState.view==='groups'&&selected){
  heading=selected.name;subtitle='اختر القسم لعرض التسجيلات المتاحة';
  const list=groups.filter(x=>!q||x.title.toLowerCase().includes(q));
  summary=list.length+' قسم متاح';
  body='<div class="rare-library-groups">'+list.map(g=>'<button class="rare-library-group" onclick="openRareLibraryGroup(\''+g.id+'\')"><span class="rare-group-icon">'+g.icon+'</span><span class="rare-group-copy"><strong>'+g.title+'</strong><small>'+g.items.length+' تسجيل</small></span><span class="rare-group-arrow">‹</span></button>').join('')+'</div>';
  if(!list.length)body='<div class="rare-library-empty">لا توجد أقسام مسجلة لهذا الشيخ حتى الآن.</div>';
 }else if(rareLibraryState.view==='tracks'&&(rareLibraryState.group==='all'||group)){
  heading=selected? (rareLibraryState.group==='all'?selected.name:group.title) : (rareLibraryState.reciter||'مكتبة القارئ');
  subtitle='التسجيلات المتاحة لهذا الشيخ فقط';
  if(!selected){
   body='<div class="rare-library-empty"><strong>مكتبة القارئ قيد التجهيز داخل المجلس</strong><br>لا تتوفر تسجيلات مباشرة لهذا القارئ داخل المجلس حاليًا. يمكن إضافة تسجيلات جديدة بعد التحقق من روابطها ومصدرها.</div>';
  } else {
  const sourceItems=rareLibraryState.group==='all'?selected.items:group.items;
  const list=sourceItems.filter(x=>!q||(x.title+' '+(x.desc||'')+' '+(x.badge||'')).toLowerCase().includes(q));
  summary=list.length+' تسجيل متاح';
  const avatar=escapeRareLibraryText(getSheikhAvatarImage(selected.name,false));
  const fallback=escapeRareLibraryText(getSheikhAvatarSvg(selected.name,false));
  body='<div class="rare-library-tracks">'+list.map(x=>{
   const playing=STATE.modernPlayer.track&&STATE.modernPlayer.track.id===x.id&&STATE.isGlobalPlaying;
   return '<article class="rare-library-track rare-library-track-classic '+(playing?'is-playing':'')+'"><span class="rare-track-avatar"><img src="'+avatar+'" alt="'+escapeRareLibraryText(selected.name)+'" loading="lazy" onerror="this.onerror=null;this.src=\''+fallback+'\'"></span><div class="rare-track-copy"><strong>'+escapeRareLibraryText(x.title)+'</strong><span>'+escapeRareLibraryText(selected.name)+'</span><div class="rare-track-meta"><span>'+escapeRareLibraryText(x.badge||x.sourceTag||'تسجيل نادر')+'</span><small>'+escapeRareLibraryText(x.duration||'المدة غير محددة')+'</small></div></div>'+renderRareTrackActions(x,playing)+'</article>';
  }).join('')+'</div>';
  if(!list.length)body='<div class="rare-library-empty">لا توجد تسجيلات متاحة لهذا الشيخ.</div>';
  }
 }else if(rareLibraryState.view==='verses'&&selected&&track){
  heading=track.title;subtitle=selected.name;
  const segments=getRareTrackTextSegments(track);
  const visibleSegments=segments.filter(x=>!q||(x.text+' '+x.label+' '+x.reference).toLowerCase().includes(q));
  summary=visibleSegments.length+' مقتطف متاح';
  const source='<div class="rare-verse-source"><span>'+escapeRareLibraryText(track.badge||track.sourceTag||'تسجيل أرشيفي')+'</span><span>'+escapeRareLibraryText(track.duration||'المدة غير محددة')+'</span></div>';
  const play='<button class="rare-verse-full-play" onclick="playAudioItem(\''+escapeRareLibraryText(track.id)+'\')">▶ تشغيل التسجيل الكامل</button>';
  if(segments.length){
   const list=visibleSegments;
   body=source+'<div class="rare-verses-list">'+list.map((v,i)=>'<article class="rare-verse-card"><span class="rare-verse-label">'+escapeRareLibraryText(v.label)+'</span><p>'+escapeRareLibraryText(v.text)+'</p>'+(v.reference?'<small>'+escapeRareLibraryText(v.reference)+'</small>':'')+'<button onclick="playRareVerse(\''+escapeRareLibraryText(track.id)+'\','+segments.indexOf(v)+')">▶ '+(Number.isFinite(v.start)?'استمع من هنا':'استمع للتسجيل')+'</button></article>').join('')+'</div>';
   if(!list.length)body=source+'<div class="rare-library-empty">لا توجد مقتطفات مطابقة للبحث.</div>'+play;
  }else{
   body=source+'<div class="rare-library-empty"><strong>النص القرآني غير متاح لهذا التسجيل حاليًا.</strong><br>نقدر نشغّل التسجيل كاملًا، ولن نعرض آيات غير موثقة.</div>'+play;
  }
 }
 const placeholder=(rareLibraryState.view==='tracks'||rareLibraryState.view==='all')?'ابحث في التسجيلات...':rareLibraryState.view==='verses'?'ابحث في النص المتاح...':'ابحث عن شيخ...';
 root.innerHTML='<div class="rare-library-heading">'+back+'<div><h2>'+heading+'</h2><p>'+subtitle+'</p></div><span class="rare-library-mark">المجلس</span></div><label class="rare-library-search-wrap"><span>⌕</span><input id="rare-library-search" type="search" value="'+escapeRareLibraryText(q)+'" placeholder="'+placeholder+'" oninput="rareLibrarySearch(this.value)"></label>'+filterPills+'<div class="rare-library-summary">'+summary+'</div>'+body;
}
function renderRareAndIbtehalatList(){renderRareLibrary();}
function playRareQuranTrack(id){playAudioItem(id);}
function playIbtehalTrack(id){playAudioItem(id);}
function playYouTubeAudioItem(track) {
  if (!track || !/^[A-Za-z0-9_-]{11}$/.test(String(track.youtubeId || ''))) {
    showToast('رابط YouTube غير صالح لهذا التسجيل.');
    return;
  }
  pauseCompetingMedia('video');
   const old = document.getElementById('council-youtube-audio-overlay');
  if (old) old.remove();
  const overlay = document.createElement('div');
  overlay.id = 'council-youtube-audio-overlay';
  overlay.style.cssText = 'position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.94);display:flex;align-items:center;justify-content:center;padding:18px;direction:rtl;';
  const audioButton = track.way2quran ? '<button id="council-video-audio-only" type="button" style="width:100%;margin-top:12px;padding:13px;border:1px solid #b99a42;border-radius:12px;background:linear-gradient(135deg,#d8b84f,#a98525);color:#171611;font-weight:800;font-size:14px;">🎧 استمع صوت فقط داخل المجلس</button>' : '';
  overlay.innerHTML = '<div style="width:min(100%,560px);background:#171611;border:1px solid #b99a42;border-radius:20px;padding:15px;color:#f6df91;box-shadow:0 18px 60px #000;">' +
    '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px;"><div><small style="display:block;color:#cbb66d;margin-bottom:4px;">المجلس • مشغل التلاوات المرئية</small><strong style="font-size:16px;line-height:1.6;">'+String(track.title||'تلاوة قرآنية').replace(/[<>]/g,'')+'</strong></div><button id="council-youtube-close" aria-label="إغلاق" style="background:#211f18;border:1px solid #b99a42;color:#f6df91;border-radius:50%;width:42px;height:42px;font-size:22px;flex-shrink:0;">×</button></div>' +
    '<div style="position:relative;padding-top:56.25%;overflow:hidden;border-radius:14px;background:#000;box-shadow:0 8px 24px #0008;"><iframe title="مشغل التلاوة المرئية داخل المجلس" src="https://www.youtube-nocookie.com/embed/'+track.youtubeId+'?autoplay=1&rel=0&playsinline=1&modestbranding=1&controls=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0;"></iframe></div>' +
    audioButton + '<p style="color:#c9c1a8;font-size:11px;line-height:1.7;margin:10px 2px 0;">الفيديو يعمل داخل نافذة المجلس، وقد تظهر علامة المصدر التي يفرضها مزوّد الفيديو.</p></div>';
  document.body.appendChild(overlay);
  document.getElementById('council-youtube-close').onclick = () => overlay.remove();
   const audioOnlyButton=document.getElementById('council-video-audio-only');
   if(audioOnlyButton)audioOnlyButton.onclick=()=>{overlay.remove();playWay2QuranAudio(track);};
  overlay.addEventListener('click', event => { if (event.target === overlay) overlay.remove(); });
}
function playArchiveSourceItem(track) {
 if(!track || !track.externalUrl){showToast('مصدر التسجيل غير متاح');return;}
 const old=document.getElementById('council-youtube-audio-overlay');if(old)old.remove();
 const overlay=document.createElement('div');
 overlay.id='council-youtube-audio-overlay';
 overlay.style.cssText='position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.96);display:flex;align-items:center;justify-content:center;padding:12px;direction:rtl;';
 const safeTitle=String(track.title||'تسجيل أرشيفي').replace(/[<>]/g,'');
 overlay.innerHTML='<div style="width:min(100%,760px);height:min(88vh,850px);display:flex;flex-direction:column;background:#171611;border:1px solid #b99a42;border-radius:18px;padding:12px;color:#f6df91;box-shadow:0 12px 50px #000;">'+
 '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px;flex-shrink:0;"><strong style="font-size:15px;line-height:1.6;">'+safeTitle+'</strong><button id="council-youtube-close" style="background:transparent;border:1px solid #b99a42;color:#f6df91;border-radius:50%;width:38px;height:38px;font-size:22px;flex-shrink:0;">×</button></div>'+
 '<iframe title="مصدر التسجيل الصوتي" src="'+String(track.externalUrl).replace(/"/g,'&quot;')+'" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen style="width:100%;flex:1;min-height:0;border:0;border-radius:12px;background:#000;"></iframe>'+
 '<p style="color:#c9c1a8;font-size:11px;margin:8px 2px 0;flex-shrink:0;">المصدر يعرض داخل المجلس. إذا منع الموقع التضمين، قد لا يعمل هذا التسجيل من داخل التطبيق.</p></div>';
 document.body.appendChild(overlay);
 document.getElementById('council-youtube-close').onclick=()=>overlay.remove();
 overlay.addEventListener('click',event=>{if(event.target===overlay)overlay.remove();});
}
function playAudioItem(itemId) {
 const allItems=getAllAudioItems();
 const track=allItems.find(t=>t.id===itemId);
 if(!track)return;

 // Prefer an actual in-app audio stream over any video/embed or archive page.
 if(track.way2quran){playWay2QuranAudio(track);return;}

 const directUrl=String(track.url||'').trim();
 const lowerUrl=directUrl.toLowerCase();
 const isDirectAudio =
   ['.mp3','.m4a','.aac','.ogg','.opus','.wav'].some(ext=>lowerUrl.includes(ext)) ||
   lowerUrl.includes('/download?original=1') ||
   lowerUrl.includes('archive.org/download/') ||
   lowerUrl.includes('cdn.mp3quran.net') ||
   /server\d+\.mp3quran\.net/.test(lowerUrl);
 if(directUrl && isDirectAudio && !track.youtubeId){
   if(STATE.modernPlayer.track&&STATE.modernPlayer.track.id===itemId&&STATE.globalAudio&&STATE.globalAudio.src){toggleModernPlayPause();}
   else{playModernTrack({...track,url:directUrl});}
   return;
 }

 showToast('التسجيل ده لسه ملوش رابط صوت مباشر. بنضيف له مصدر MP3 موثوق.');
}

function initRareQuranSection(){initRareAndIbtehalatSection();}
function initIbtehalatSection(){initRareAndIbtehalatSection();}
function initRareAndIbtehalat(){initRareAndIbtehalatSection();}
function filterRareQuran(cat){navigateTo('rare-ibtehalat');filterRareAndIbtehalat(cat==='all'?'rare_all':cat);}
function filterIbtehalat(cat){navigateTo('rare-ibtehalat');filterRareAndIbtehalat(cat==='all'?'ibtehal_all':cat);}
function playRareQuranTrack(trackId){playAudioItem(trackId);}
function playIbtehalTrack(trackId){playAudioItem(trackId);}


// ═══════════════════════════════════════════════════════════════
// 15. موسوعة كبار القراء ومحرك البحث الفوري
// ═══════════════════════════════════════════════════════════════
const RECITER_DIRECTORY_STATE = { filter: 'all' };

function getFavoriteReciterIds() {
  try {
    const saved = JSON.parse(localStorage.getItem('el_magles_favorite_reciters') || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

function toggleFavoriteReciter(reciterId, event) {
  if (event) event.stopPropagation();
  const favorites = getFavoriteReciterIds();
  const isFavorite = favorites.includes(reciterId);
  const next = isFavorite ? favorites.filter(id => id !== reciterId) : [...favorites, reciterId];
  try {
    localStorage.setItem('el_magles_favorite_reciters', JSON.stringify(next));
  } catch (error) {
    showToast('تعذر حفظ المفضلة على هذا الجهاز');
    return;
  }
  renderRecitersGrid(getFilteredReciters());
  showToast(isFavorite ? 'تمت إزالة القارئ من المفضلة' : 'تمت إضافة القارئ إلى المفضلة ♥');
}

// توحيد الحروف العربية لتحسين البحث بأسماء القراء دون التأثر بالتشكيل أو اختلاف الهمزات.
function normalizeArabicSearchText(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/\s+/g, ' ')
    .trim();
}


// فهرس القراء الرسمي من MP3Quran v4.
const MP3QURAN_V4_CACHE_KEY = 'el-magles-mp3quran-v4-catalog-v2';
const MP3QURAN_V4_CACHE_TTL = 24 * 60 * 60 * 1000;

async function loadMp3QuranV4Catalog() {
  let catalogue = null;
  try {
    const cached = JSON.parse(localStorage.getItem(MP3QURAN_V4_CACHE_KEY) || 'null');
    if (cached && cached.expiresAt > Date.now() && Array.isArray(cached.data)) catalogue = cached.data;
  } catch (_) {}
  if (!catalogue) {
    const response = await fetch('https://api.mp3quran.net/v4/reciters?all=true&locale=ar', {
      headers: { Accept: 'application/json' }, cache: 'no-store'
    });
    if (!response.ok) throw new Error('MP3Quran reciters unavailable: ' + response.status);
    const payload = await response.json();
    catalogue = payload && payload.data;
    if (!Array.isArray(catalogue)) throw new Error('Unexpected MP3Quran reciters response');
    try {
      localStorage.setItem(MP3QURAN_V4_CACHE_KEY, JSON.stringify({
        expiresAt: Date.now() + MP3QURAN_V4_CACHE_TTL, data: catalogue
      }));
    } catch (_) {}
  }
  const normalize = value => normalizeArabicSearchText(value).replace(/\s/g, '');
  let added = 0, linked = 0;
  catalogue.forEach(sourceReciter => {
    if (!sourceReciter || !sourceReciter.name || !sourceReciter.code) return;
    let existing = ALL_RECITERS_DATA.find(item => normalize(item.name) === normalize(sourceReciter.name));
    if (existing) {
      if (existing.mp3quranCode !== sourceReciter.code) { existing.mp3quranCode = sourceReciter.code; linked++; }
      existing.mp3quranRecitationCount = Number(sourceReciter.recitation_count || existing.mp3quranRecitationCount || 0);
      return;
    }
    ALL_RECITERS_DATA.push({
      id: 'mp3quran_v4_' + sourceReciter.code.replace(/[^a-z0-9_-]/gi, '_'),
      name: sourceReciter.name, category: 'golden',
      supportsMurattal: false, supportsMojawwad: false,
      serverMurattal: '', serverMojawwad: '',
      mp3quranCode: sourceReciter.code,
      mp3quranRecitationCount: Number(sourceReciter.recitation_count || 0),
      info: 'قارئ من المكتبة الرسمية • ' + Number(sourceReciter.recitation_count || 0) + ' تلاوة متاحة'
    });
    added++;
  });
  renderRecitersGrid(getFilteredReciters());
  populateReaderReciters();
  console.info('[المجلس] فهرس MP3Quran v4:', { total: catalogue.length, added, linked, displayed: ALL_RECITERS_DATA.length });
  return { total: catalogue.length, added, linked };
}

function getFilteredReciters() {
  const query = normalizeArabicSearchText(document.getElementById('reciters-search-input')?.value || '');
  const filter = RECITER_DIRECTORY_STATE.filter;
  const favorites = getFavoriteReciterIds();
  return ALL_RECITERS_DATA.filter(reciter => {
    const hasFullQuran = !!(reciter.supportsMurattal || reciter.supportsMojawwad);
    const matchesFilter =
      filter === 'all' ||
      filter === 'archives' && !hasFullQuran ||
      filter === 'available' && hasFullQuran ||
      filter === 'favorites' && favorites.includes(reciter.id) ||
      reciter.category === filter;
    const searchable = normalizeArabicSearchText(reciter.name + ' ' + (reciter.info || ''));
    return isValidReciterDisplayName(reciter.name) && matchesFilter && (!query || searchable.includes(query));
  });
}

function initRecitersEncyclopedia() {
  RECITER_DIRECTORY_STATE.filter = 'all';
  renderRecitersGrid(getFilteredReciters());
  renderHomeReadersCarousel();
}

function renderHomeReadersCarousel() {
  const track = document.getElementById('home-readers-track');
  if (!track || typeof ALL_RECITERS_DATA === 'undefined') return;

  const preferredIds = [
    'hussary', 'minshawi', 'abdulbasit', 'sudais', 'rifaat',
    'mustafa', 'banna', 'maher', 'yasser', 'saud'
  ];
  const preferred = preferredIds
    .map(id => ALL_RECITERS_DATA.find(reciter => reciter.id === id))
    .filter(Boolean);
  const readers = preferred.length ? preferred : ALL_RECITERS_DATA.slice(0, 10);

  track.replaceChildren();
  readers.forEach(reciter => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'home-reader-chip';
    button.setAttribute('aria-label', `فتح صفحة القارئ ${reciter.name}`);
    button.onclick = () => openReciterProfile(reciter.id);

    const image = document.createElement('img');
    image.src = getSheikhAvatarImage(reciter.name, false);
    image.alt = reciter.name;
    image.loading = 'lazy';
    image.onerror = () => {
      image.onerror = null;
      image.src = getSheikhAvatarSvg(reciter.name, false);
    };

    const name = document.createElement('span');
    name.textContent = reciter.name.replace(/^الشيخ\s*/, '');
    button.append(image, name);
    track.appendChild(button);
  });
}

function openReciterInReader(reciterId, requestedMode) {
  const reciter = ALL_RECITERS_DATA.find(item => item.id === reciterId);
  if (!reciter) {
    showToast('القارئ غير موجود في قائمة المصحف');
    return;
  }
  const preferredMode = requestedMode === 'mojawwad' && reciter.supportsMojawwad ? 'mojawwad' : requestedMode === 'murattal' && reciter.supportsMurattal ? 'murattal' : reciter.supportsMojawwad ? 'mojawwad' : 'murattal';
  STATE.currentMode = preferredMode;
  const murattalBtn = document.getElementById('btn-mode-murattal');
  const mojawwadBtn = document.getElementById('btn-mode-mojawwad');
  if (murattalBtn) murattalBtn.classList.toggle('active', preferredMode === 'murattal');
  if (mojawwadBtn) mojawwadBtn.classList.toggle('active', preferredMode === 'mojawwad');
  populateReaderReciters();
  const select = document.getElementById('reader-reciter-select');
  if (select) {
    select.value = reciter.id;
    onReaderReciterChange(reciter.id);
  } else {
    STATE.currentReciter = reciter;
    updateReaderHudReciterDisplay();
  }
  navigateTo('reader');
  if (typeof loadSurahAudio === 'function') loadSurahAudio(STATE.currentSurahNumber || 1);
}

function openReciterDirectoryItem(id, category) {
  const reciter = ALL_RECITERS_DATA.find(item => item.id === id);
  if (!reciter) return;
  openReciterProfile(id);
}

const RECITER_PROFILE_STATE = { id: '' };

function openReciterProfile(id) {
  const reciter = ALL_RECITERS_DATA.find(item => item.id === id);
  if (!reciter) return;
  RECITER_PROFILE_STATE.id = id;
  navigateTo('reciter-profile');
  renderReciterProfile();
}

function renderReciterProfile() {
  const root = document.getElementById('reciter-profile-content');
  const reciter = ALL_RECITERS_DATA.find(item => item.id === RECITER_PROFILE_STATE.id);
  if (!root || !reciter) return;
  const allTracks = getRareLibraryItems();
  const reciterName = normalizeRareLibraryName(reciter.name);
  const tracks = allTracks.filter(track =>
    track.category === reciter.id ||
    normalizeRareLibraryName(track.reciter) === reciterName ||
    normalizeRareLibraryName(track.reciter).replace(/^الشيخ\s*/, '') === reciterName.replace(/^الشيخ\s*/, '')
  );
  const favorite = getFavoriteReciterIds().includes(reciter.id);
  const hasMurattal = !!reciter.supportsMurattal;
  const hasMojawwad = !!reciter.supportsMojawwad;
  const modes = [];
  if (hasMurattal) modes.push('<button type="button" class="reciter-profile-mode" onclick="openReciterInReader(\'' + reciter.id + '\', \'murattal\')"><span>📖</span><strong>المصحف المرتل</strong><small>استمع إلى سور القرآن الكريم</small></button>');
  if (hasMojawwad) modes.push('<button type="button" class="reciter-profile-mode" onclick="openReciterInReader(\'' + reciter.id + '\', \'mojawwad\')"><span>🎙️</span><strong>المصحف المجود</strong><small>استمع إلى التلاوات المجودة</small></button>');
  const trackMarkup = tracks.length ? tracks.map(track => {
    const playing = STATE.modernPlayer.track && STATE.modernPlayer.track.id === track.id && STATE.isGlobalPlaying;
    return '<article class="reciter-profile-track"><div class="reciter-profile-track-copy"><strong>' + escapeRareLibraryText(track.title) + '</strong><small>' + escapeRareLibraryText(track.badge || track.sourceTag || 'تسجيل صوتي') + ' • ' + escapeRareLibraryText(track.duration || 'المدة غير محددة') + '</small></div><button type="button" aria-label="تشغيل ' + escapeRareLibraryText(track.title) + '" onclick="playAudioItem(\'' + escapeRareLibraryText(track.id) + '\')">' + (playing ? 'Ⅱ' : '▶') + '</button></article>';
  }).join('') : '<div class="reciter-profile-empty">لا توجد تسجيلات مستقلة موثقة لهذا القارئ في المكتبة حاليًا. لن نعرض تسجيلات منسوبة إليه دون مصدر.</div>';
  root.innerHTML =
    '<div class="reciter-profile-hero"><img src="' + escapeRareLibraryText(getSheikhAvatarImage(reciter.name, false)) + '" alt="' + escapeRareLibraryText(reciter.name) + '" onerror="this.onerror=null;this.src=\'' + escapeRareLibraryText(getSheikhAvatarSvg(reciter.name, false)) + '\'"><div><span>موسوعة قراء المجلس</span><h2>' + escapeRareLibraryText(reciter.name) + '</h2><p>' + escapeRareLibraryText(reciter.info || 'من أعلام التلاوة') + '</p></div></div>' +
    '<button type="button" class="reciter-profile-favorite ' + (favorite ? 'is-favorite' : '') + '" onclick="toggleFavoriteReciterFromProfile(\'' + reciter.id + '\')">' + (favorite ? '♥ إزالة من المفضلين' : '♡ أضف إلى القراء المفضلين') + '</button>' +
    (modes.length ? '<h3 class="reciter-profile-section-title">المصحف الشريف</h3><div class="reciter-profile-modes">' + modes.join('') + '</div>' : '') +
    '<div class="reciter-profile-section-heading"><h3 class="reciter-profile-section-title">التلاوات والتسجيلات</h3><span>' + tracks.length + ' تسجيل</span></div>' +
    '<div class="reciter-profile-tracks">' + trackMarkup + '</div>' +
     '<section class="way2quran-profile-section"><div class="reciter-profile-section-heading"><h3 class="reciter-profile-section-title">مكتبة MP3Quran الرسمية</h3><span>تلاوات موثقة</span></div><div id="mp3quran-profile-catalog" class="way2quran-profile-catalog"><div class="reciter-profile-empty">جاري تحميل المصاحف والتلاوات المتاحة…</div></div></section>';
  if (reciter.mp3quranCode) loadMp3QuranProfileCatalog(reciter); else loadWay2QuranProfileCatalog(reciter);
}

const WAY2QURAN_API_BASE = 'https://way2quran.com/api/public/v1';
const WAY2QURAN_PROFILE_CACHE_TTL = 7 * 24 * 60 * 60 * 1000;

async function fetchWay2QuranCached(path, cacheKey) {
  const key = 'el-magles-way2quran-' + cacheKey;
  try {
    const cached = JSON.parse(localStorage.getItem(key) || 'null');
    if (cached && cached.expiresAt > Date.now() && cached.data) return cached.data;
  } catch (_) {}
  const response = await fetch(WAY2QURAN_API_BASE + path, {
    headers: { Accept: 'application/json' },
    cache: 'default'
  });
  const payload = await response.json();
  if (!response.ok || payload.status !== 'success' || !payload.data) {
    throw new Error(payload.message || 'Way2Quran catalogue unavailable');
  }
  try {
    localStorage.setItem(key, JSON.stringify({
      expiresAt: Date.now() + WAY2QURAN_PROFILE_CACHE_TTL,
      data: payload.data
    }));
  } catch (_) {}
  return payload.data;
}

async function loadMp3QuranProfileCatalog(reciter) {
  const mount = document.getElementById('mp3quran-profile-catalog');
  if (!mount || !reciter || !reciter.mp3quranCode) return;
  try {
    const response = await fetch('https://api.mp3quran.net/v4/recitations?reciter=' + encodeURIComponent(reciter.mp3quranCode) + '&all=true&locale=ar', {
      headers: { Accept: 'application/json' }, cache: 'no-store'
    });
    if (!response.ok) throw new Error('Recitations unavailable: ' + response.status);
    const payload = await response.json();
    const recitations = payload && Array.isArray(payload.data) ? payload.data : [];
    if (!recitations.length) {
      mount.innerHTML = '<div class="reciter-profile-empty">لا توجد تلاوات متاحة لهذا القارئ في المصدر الرسمي حاليًا.</div>';
      return;
    }
    mount.replaceChildren();
    recitations.forEach(recitation => {
      if (!recitation.code) return;
      const coverage = recitation.coverage || {};
      const surahs = Array.isArray(coverage.surahs) ? coverage.surahs : [];
      const group = document.createElement('details');
      group.className = 'way2quran-recitation-group';
      const summary = document.createElement('summary');
      const style = recitation.style || 'archival';
      const styleName = style === 'mujawwad' ? 'مجود' : style === 'murattal' ? 'مرتل' : style === 'muallim' ? 'معلم' : style === 'archival' ? 'أرشيفية' : 'تلاوة';
      const riwayah = Array.isArray(recitation.riwayahs) && recitation.riwayahs[0] ? recitation.riwayahs[0].code : '';
      summary.textContent = styleName + (riwayah ? ' • ' + riwayah : '') + ' • ' + (coverage.complete ? 'مصحف كامل' : surahs.length + ' سورة');
      group.appendChild(summary);
      const list = document.createElement('div');
      list.className = 'way2quran-surah-list';
      surahs.forEach(number => {
        const surah = SURAHS_LIST.find(item => Number(item.number) === Number(number));
        if (!surah) return;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'way2quran-surah-button';
        button.textContent = '▶ سورة ' + surah.name;
        button.addEventListener('click', () => playMp3QuranV4Track({
          recitationCode: recitation.code, reciterName: reciter.name,
          surahNumber: Number(number), surahName: 'سورة ' + surah.name, styleName
        }));
        list.appendChild(button);
      });
      group.appendChild(list);
      mount.appendChild(group);
    });
    if (!mount.children.length) mount.innerHTML = '<div class="reciter-profile-empty">لا توجد ملفات صوتية متاحة للعرض حاليًا.</div>';
  } catch (error) {
    console.warn('[المجلس] تعذر تحميل تلاوات MP3Quran:', error);
    if (mount.isConnected) mount.innerHTML = '<div class="reciter-profile-empty">تعذر الاتصال بمكتبة MP3Quran الآن. <button type="button" class="way2quran-surah-button" onclick="loadMp3QuranProfileCatalog(ALL_RECITERS_DATA.find(item => item.id === RECITER_PROFILE_STATE.id))">إعادة المحاولة</button></div>';
  }
}

async function playMp3QuranV4Track(cfg) {
  if (!cfg || !cfg.recitationCode || !cfg.surahNumber) return;
  try {
    showToast('جاري تجهيز التلاوة من MP3Quran…');
    const recitationPath = String(cfg.recitationCode).split('/').map(part => encodeURIComponent(part)).join('/');
    const endpoint = 'https://api.mp3quran.net/v4/recitations/' + recitationPath + '/surahs/' + Number(cfg.surahNumber);
    const response = await fetch(endpoint, { headers: { Accept: 'application/json' }, cache: 'default' });
    if (!response.ok) throw new Error('Audio URL unavailable: ' + response.status);
    const payload = await response.json();
    const audioUrl = payload && payload.data && payload.data.files && payload.data.files.original && payload.data.files.original.url;
    if (!audioUrl) throw new Error('No original audio URL returned');
    playModernTrack({
      id: 'mp3quran_v4_' + cfg.recitationCode.replace(/[^a-z0-9_-]/gi, '_') + '_' + cfg.surahNumber,
      title: cfg.surahName + ' • ' + cfg.styleName, reciter: cfg.reciterName,
      url: audioUrl, sourceTag: 'MP3Quran API v4',
      versionTag: 'المكتبة الرسمية', badge: 'MP3Quran'
    });
  } catch (error) {
    console.warn('[المجلس] تعذر تشغيل ملف MP3Quran:', error);
    showToast('التلاوة غير متاحة من المصدر حاليًا. جرّب سورة أخرى.');
  }
}

async function loadWay2QuranProfileCatalog(reciter) {
  const mount = document.getElementById('mp3quran-profile-catalog');
  if (!mount || !reciter) return;
  const queryName = normalizeRareLibraryName(reciter.name);
  try {
    const results = await fetchWay2QuranCached(
      '/reciters?q=' + encodeURIComponent(queryName) + '&page=1&pageSize=30',
      'search-' + queryName
    );
    const matches = Array.isArray(results) ? results : [];
    const exact = matches.find(item =>
      normalizeRareLibraryName(item.nameAr) === queryName
    );
    if (!exact || !exact.slug) {
      mount.innerHTML = '<div class="reciter-profile-empty">لم نعثر على تسجيلات مطابقة لهذا القارئ في مكتبة الطريق إلى القرآن. التسجيلات الموجودة في المجلس تظل كما هي.</div>';
      return;
    }
    const detail = await fetchWay2QuranCached(
      '/reciters/' + encodeURIComponent(exact.slug),
      'reciter-' + exact.slug
    );
    const recitations = Array.isArray(detail.recitations) ? detail.recitations : [];
    if (!recitations.length) {
      mount.innerHTML = '<div class="reciter-profile-empty">القارئ موجود في الفهرس، لكن لا توجد تسجيلات متاحة له حاليًا.</div>';
      return;
    }
    mount.replaceChildren();
    recitations.forEach(recitation => {
      const surahs = Array.isArray(recitation.surahs) ? recitation.surahs : [];
      if (!surahs.length) return;
      const group = document.createElement('details');
      group.className = 'way2quran-recitation-group';
      const summary = document.createElement('summary');
      const styleName = recitation.style === 'mujawwad' ? 'مجود' : recitation.style === 'murattal' ? 'مرتل' : 'تلاوة';
      summary.textContent = (recitation.nameAr || 'حفص عن عاصم') + ' • ' + styleName + ' • ' + surahs.length + ' سورة';
      group.appendChild(summary);
      const list = document.createElement('div');
      list.className = 'way2quran-surah-list';
      surahs.forEach(number => {
        const surah = SURAHS_LIST.find(item => Number(item.number) === Number(number));
        if (!surah) return;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'way2quran-surah-button';
        button.textContent = '▶  سورة ' + surah.name;
        button.addEventListener('click', () => playWay2QuranProfileTrack({
          reciterSlug: detail.slug,
          recitationSlug: recitation.slug,
          surah: Number(number),
          style: recitation.style || 'none',
          reciterName: reciter.name,
          surahName: 'سورة ' + surah.name
        }));
        list.appendChild(button);
      });
      group.appendChild(list);
      mount.appendChild(group);
    });
    if (!mount.children.length) {
      mount.innerHTML = '<div class="reciter-profile-empty">لا توجد سور متاحة للتشغيل لهذا القارئ حاليًا.</div>';
    }
  } catch (error) {
    console.warn('[المجلس] تعذر تحميل فهرس Way2Quran:', error);
    if (mount.isConnected) mount.innerHTML = '<div class="reciter-profile-empty">تعذر الاتصال بمكتبة الطريق إلى القرآن الآن. جرّب لاحقًا، والتسجيلات الموجودة عندنا لم تتأثر.</div>';
  }
}

async function playWay2QuranProfileTrack(cfg) {
  if (!cfg || !cfg.reciterSlug || !cfg.recitationSlug || !cfg.surah) return;
  const styleName = cfg.style === 'mujawwad' ? 'مجود' : cfg.style === 'murattal' ? 'مرتل' : 'تلاوة';
  const track = {
    id: 'way2quran_' + cfg.reciterSlug + '_' + cfg.recitationSlug + '_' + cfg.style + '_' + cfg.surah,
    title: cfg.surahName + ' • ' + styleName,
    reciter: cfg.reciterName,
    badge: 'مكتبة صوتية خارجية',
    sourceTag: 'Way2Quran',
    versionTag: 'بث مباشر من المصدر',
    way2quran: cfg
  };
  await playWay2QuranAudio(track);
}

function toggleFavoriteReciterFromProfile(id) {
  const favorites = getFavoriteReciterIds();
  const next = favorites.includes(id) ? favorites.filter(x => x !== id) : [...favorites, id];
  try {
    localStorage.setItem('el_magles_favorite_reciters', JSON.stringify(next));
    renderReciterProfile();
    showToast(next.includes(id) ? 'تمت إضافة القارئ إلى المفضلة ♥' : 'تمت إزالة القارئ من المفضلة');
  } catch (error) {
    showToast('تعذر حفظ المفضلة على هذا الجهاز');
  }
}

function renderRecitersGrid(list) {
  const container = document.getElementById('reciters-list-container');
  if (!container) return;
  const count = document.getElementById('reciters-directory-count');
  if (count) count.textContent = `يعرض ${list.length} من ${ALL_RECITERS_DATA.length} قارئاً • ${getFavoriteReciterIds().length} في المفضلة`;

  if (list.length === 0) {
    const filter = RECITER_DIRECTORY_STATE.filter;
    const message = filter === 'favorites'
      ? 'لم تضف قراء إلى المفضلة بعد — اضغط ♥ على بطاقة أي قارئ.'
      : 'لم يتم العثور على نتائج مطابقة. جرّب اسماً آخر أو غيّر التصنيف.';
    container.innerHTML = `<div class="card reciters-empty-state">${message}</div>`;
    return;
  }

  container.innerHTML = list.map(r => {
    const favorite = getFavoriteReciterIds().includes(r.id);
    const hasFullQuran = !!(r.supportsMurattal || r.supportsMojawwad);
    const modes = [r.supportsMurattal ? 'مرتل' : '', r.supportsMojawwad ? 'مجود' : ''].filter(Boolean).join(' • ');
    return `
      <div class="card reciter-card" onclick="openReciterDirectoryItem('${r.id}', '${r.category}')">
        <img class="reciter-list-avatar" src="${getSheikhAvatarImage(r.name)}" alt="${r.name}" loading="lazy" onerror="this.onerror=null;this.src=getSheikhAvatarSvg('${r.name}')">
        <div class="reciter-list-copy">
          <div class="reciter-name-bold">${r.name}</div>
          <div class="reciter-subtitle">${r.info}</div>
          <span class="reciter-capability-tag">${hasFullQuran ? 'مصحف كامل • ' + modes : 'تسجيلات تراثية / نوادر'}</span>
        </div>
        <button class="reciter-favorite-btn ${favorite ? 'is-favorite' : ''}" type="button" aria-label="${favorite ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}" onclick="toggleFavoriteReciter('${r.id}', event)">${favorite ? '♥' : '♡'}</button>
        <button class="action-btn action-btn-primary reciter-open-btn" type="button" onclick="event.stopPropagation();openReciterDirectoryItem('${r.id}', '${r.category}')">${hasFullQuran ? 'استماع 📖' : 'استكشف 🎙️'}</button>
      </div>`;
  }).join('');
}

function filterRecitersCategory(category) {
  RECITER_DIRECTORY_STATE.filter = category;
  document.querySelectorAll('#page-reciters [data-reciter-filter]').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-reciter-filter') === category);
  });
  renderRecitersGrid(getFilteredReciters());
}

function searchReciters() {
  renderRecitersGrid(getFilteredReciters());
}



// ═══════════════════════════════════════════════════════════════
// مكتبتي — التسجيلات المحفوظة وقائمة الاستماع والقراء المفضلون
// البيانات محلية على الجهاز ولا تتطلب حساباً.
const PERSONAL_LIBRARY_STATE = { tab: 'saved' };

function renderPersonalLibraryPage(tab) {
  if (tab) PERSONAL_LIBRARY_STATE.tab = tab;
  const root = document.getElementById('personal-library-content');
  if (!root) return;
  const saved = readSavedTracks();
  const queue = readAudioQueue();
  const favoriteIds = getFavoriteReciterIds();
  const favorites = ALL_RECITERS_DATA.filter(r => favoriteIds.includes(r.id));
  const counts = {
    saved: saved.length,
    queue: queue.length,
    favorites: favorites.length
  };
  root.innerHTML = `
    <div class="personal-library-summary">
      <div class="personal-library-summary-card"><strong>${counts.saved}</strong><span>تسجيل محفوظ</span></div>
      <div class="personal-library-summary-card"><strong>${counts.queue}</strong><span>في قائمة الاستماع</span></div>
      <div class="personal-library-summary-card"><strong>${counts.favorites}</strong><span>قارئ مفضل</span></div>
    </div>
    <div class="personal-library-tabs" role="tablist" aria-label="أقسام مكتبتي">
      <button type="button" role="tab" aria-selected="${PERSONAL_LIBRARY_STATE.tab === 'saved'}" class="${PERSONAL_LIBRARY_STATE.tab === 'saved' ? 'active' : ''}" onclick="renderPersonalLibraryPage('saved')">المحفوظات</button>
      <button type="button" role="tab" aria-selected="${PERSONAL_LIBRARY_STATE.tab === 'queue'}" class="${PERSONAL_LIBRARY_STATE.tab === 'queue' ? 'active' : ''}" onclick="renderPersonalLibraryPage('queue')">قائمة الاستماع</button>
      <button type="button" role="tab" aria-selected="${PERSONAL_LIBRARY_STATE.tab === 'favorites'}" class="${PERSONAL_LIBRARY_STATE.tab === 'favorites' ? 'active' : ''}" onclick="renderPersonalLibraryPage('favorites')">القراء المفضلون</button>
    </div>
    <div class="personal-library-list" id="personal-library-list"></div>`;
  const list = root.querySelector('#personal-library-list');
  const items = PERSONAL_LIBRARY_STATE.tab === 'saved' ? saved : PERSONAL_LIBRARY_STATE.tab === 'queue' ? queue : favorites;
  if (!items.length) {
    const empty = document.createElement('div');
    empty.className = 'personal-library-empty';
    empty.textContent = PERSONAL_LIBRARY_STATE.tab === 'saved'
      ? 'لسه مفيش تسجيلات محفوظة. احفظ أي تلاوة من المشغل وهتظهر هنا.'
      : PERSONAL_LIBRARY_STATE.tab === 'queue'
        ? 'قائمة الاستماع فاضية. أضف التلاوات إليها من زر «القائمة» في المشغل.'
        : 'لسه مفيش قراء في المفضلة. اضغط على علامة القلب في بطاقة القارئ.';
    list.appendChild(empty);
    return;
  }
  items.forEach((item, index) => {
    const row = document.createElement('article');
    row.className = 'personal-library-item';
    const avatar = document.createElement('img');
    avatar.loading = 'lazy';
    avatar.alt = '';
    const isReciter = PERSONAL_LIBRARY_STATE.tab === 'favorites';
    const personName = isReciter ? item.name : (item.reciter || item.sheikh || 'قارئ');
    avatar.src = isReciter ? getSheikhAvatarImage(personName) : (item.avatar || getSheikhAvatarImage(personName));
    avatar.onerror = () => { avatar.onerror = null; avatar.src = getSheikhAvatarSvg(personName); };
    const copy = document.createElement('div');
    copy.className = 'personal-library-item-copy';
    const title = document.createElement('strong');
    title.textContent = isReciter ? item.name : (item.title || 'تسجيل صوتي');
    const subtitle = document.createElement('small');
    subtitle.textContent = isReciter ? (item.info || 'قارئ من موسوعة المجلس') : personName;
    copy.append(title, subtitle);
    const action = document.createElement('button');
    action.type = 'button';
    action.className = 'personal-library-item-play';
    action.textContent = isReciter ? 'استكشف' : '▶';
    action.setAttribute('aria-label', isReciter ? 'فتح صفحة القارئ ' + personName : 'تشغيل ' + (item.title || 'التسجيل'));
    action.addEventListener('click', () => {
      if (isReciter) {
        openReciterDirectoryItem(item.id, item.category);
      } else {
        if (item.way2quran) playWay2QuranAudio(item);
        else playModernTrack(item);
      }
    });
    row.append(avatar, copy, action);
    if (!isReciter) {
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'personal-library-item-remove';
      remove.textContent = 'إزالة';
      remove.addEventListener('click', () => {
        const key = PERSONAL_LIBRARY_STATE.tab === 'saved' ? 'el-magles-saved-tracks' : 'el-magles-audio-queue';
        const current = PERSONAL_LIBRARY_STATE.tab === 'saved' ? readSavedTracks() : readAudioQueue();
        current.splice(index, 1);
        if (PERSONAL_LIBRARY_STATE.tab === 'saved') localStorage.setItem(key, JSON.stringify(current));
        else writeAudioQueue(current);
        renderPersonalLibraryPage();
      });
      row.appendChild(remove);
    }
    list.appendChild(row);
  });
  if (PERSONAL_LIBRARY_STATE.tab === 'queue' && queue.length) {
    const clear = document.createElement('button');
    clear.type = 'button';
    clear.className = 'personal-library-clear';
    clear.textContent = 'مسح قائمة الاستماع';
    clear.addEventListener('click', () => { writeAudioQueue([]); renderPersonalLibraryPage(); showToast('تم مسح قائمة الاستماع'); });
    list.appendChild(clear);
  }
}

// ═══════════════════════════════════════════════════════════════
// 16. حصن المسلم: الأذكار والعدادات التفاعلية المتقدمة
// ═══════════════════════════════════════════════════════════════
// اختيار ذكر ثابت طوال اليوم، ويتغير تلقائياً مع بداية كل يوم جديد.
function initAzkarSection() {
  updateDailyDhikrUI();
  initAzkarFontControls();
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) updateDailyDhikrUI();
  });
}

function initAzkarFontControls() {
  const key = 'majlis_azkar_font_size_v1';
  let size = 1.25;
  try {
    const saved = Number(localStorage.getItem(key));
    if (Number.isFinite(saved) && saved >= 1 && saved <= 2.2) size = saved;
  } catch (_) {}
  const apply = () => {
    document.documentElement.style.setProperty('--azkar-font-size', size.toFixed(2) + 'rem');
    document.querySelectorAll('.azkar-font-value').forEach(node => { node.textContent = size.toFixed(2) + 'rem'; });
    try { localStorage.setItem(key, String(size)); } catch (_) {}
  };
  document.querySelectorAll('.azkar-font-up').forEach(button => button.addEventListener('click', () => {
    size = Math.min(2.2, Math.round((size + 0.1) * 100) / 100);
    apply();
  }));
  document.querySelectorAll('.azkar-font-down').forEach(button => button.addEventListener('click', () => {
    size = Math.max(1, Math.round((size - 0.1) * 100) / 100);
    apply();
  }));
  apply();
}

function getLocalCalendarKey(date = new Date()) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}

function getDailyDhikrEntry(date = new Date()) {
  const list = typeof DAILY_ROTATING_ADHKAR !== 'undefined' ? DAILY_ROTATING_ADHKAR : [];
  if (!list.length) return null;
  const localMidnight = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const dayNumber = Math.floor(Date.UTC(localMidnight.getFullYear(), localMidnight.getMonth(), localMidnight.getDate()) / 86400000);
  return list[((dayNumber % list.length) + list.length) % list.length];
}

function updateDailyDhikrUI() {
  const item = getDailyDhikrEntry();
  if (!item) return;
  const today = getLocalCalendarKey();
  const key = 'el-magles-daily-dhikr-progress';
  let progress = { date: today, count: 0 };
  try {
    const saved = JSON.parse(localStorage.getItem(key) || 'null');
    if (saved && saved.date === today) progress = saved;
    else localStorage.setItem(key, JSON.stringify(progress));
  } catch (_) {}
  document.querySelectorAll('.daily-dhikr-card').forEach(card => {
    const set = (selector, value) => { const el = card.querySelector(selector); if (el) el.textContent = value; };
    set('[data-daily-dhikr-date]', 'اليوم ' + toArabicDigits(new Date().getDate()));
    set('[data-daily-dhikr-title]', item.title || 'ذكر اليوم');
    set('[data-daily-dhikr-text]', item.text);
    set('[data-daily-dhikr-target]', 'العدد المقترح: ' + toArabicDigits(item.count || 1));
    set('[data-daily-dhikr-progress]', toArabicDigits(progress.count || 0) + ' / ' + toArabicDigits(item.count || 1));
  });
}

function tapDailyDhikrCounter() {
  const item = getDailyDhikrEntry();
  if (!item) return;
  const today = getLocalCalendarKey();
  const key = 'el-magles-daily-dhikr-progress';
  let progress = { date: today, count: 0 };
  try {
    const saved = JSON.parse(localStorage.getItem(key) || 'null');
    if (saved && saved.date === today) progress = saved;
  } catch (_) {}
  const target = Math.max(1, Number(item.count) || 1);
  progress.count = Math.min(target, (Number(progress.count) || 0) + 1);
  progress.date = today;
  try { localStorage.setItem(key, JSON.stringify(progress)); } catch (_) {}
  updateDailyDhikrUI();
  if (progress.count >= target) {
    if (navigator.vibrate) navigator.vibrate([50, 35, 70]);
    showToast('ما شاء الله، أتممت ورد ذكر اليوم 🤲');
  } else if (navigator.vibrate) navigator.vibrate(25);
}

function openAzkarCategory(catKey) {
  if (catKey === 'sleep') catKey = 'sleep_wake';
  if (catKey === 'afterPrayer') catKey = 'post_prayer';
  if (catKey === 'general') catKey = 'quranic_duas';
  if (catKey === 'prophetic') catKey = 'prophetic_duas';
  if (catKey === 'mosque_wudhu') catKey = 'masjid_wudhu';

  const cat = (typeof AZKAR_DATA !== 'undefined') ? AZKAR_DATA[catKey] : null;
  if (!cat || !cat.items) return;

  navigateTo('azkar-detail');

  const titleEl = document.getElementById('azkar-detail-title');
  if (titleEl) titleEl.textContent = cat.title;

  const iconEl = document.getElementById('azkar-detail-icon');
  if (iconEl) iconEl.textContent = cat.icon || '📿';

  const container = document.getElementById('azkar-items-container');
  if (!container) return;

  const saved = JSON.parse(localStorage.getItem(`zikr_progress_${catKey}`) || '{}');

  container.innerHTML = cat.items.map((item, idx) => {
    const current = saved[idx] || 0;
    const remaining = Math.max(0, item.count - current);
    const isDone = remaining === 0;
    const virtue = item.fadl || item.reward;

    return `
      <div class="azkar-item-card ${isDone ? 'is-completed' : ''}" id="zikr-card-${catKey}-${idx}">
        <div class="azkar-text-arabic">${item.text}</div>
        ${virtue ? `<div class="azkar-virtue-box">⭐ ${virtue}</div>` : ''}
        <div class="azkar-actions-footer">
          <span class="azkar-target-badge">العدد المطلوب: ${toArabicDigits(item.count)} ${item.count === 1 ? 'مرة' : 'مرات'}</span>
          <button class="azkar-counter-btn ${isDone ? 'done' : ''}" id="zikr-btn-${catKey}-${idx}" onclick="tapZikrItem('${catKey}', ${idx}, ${item.count})" ${isDone ? 'disabled' : ''}>
            ${isDone ? '✓ تَمّ بحمد الله' : toArabicDigits(remaining)}
          </button>
        </div>
      </div>
    `;
  }).join('') + `
    <div style="text-align: center; margin: 24px 0 40px;">
      <button class="action-btn action-btn-secondary" onclick="resetZikrCategory('${catKey}')">🔄 إعادة تعيين عدادات هذا القسم</button>
    </div>
  `;
}

function tapZikrItem(catKey, idx, target) {
  const saved = JSON.parse(localStorage.getItem(`zikr_progress_${catKey}`) || '{}');
  const current = (saved[idx] || 0) + 1;
  saved[idx] = current;
  localStorage.setItem(`zikr_progress_${catKey}`, JSON.stringify(saved));

  const remaining = Math.max(0, target - current);
  const btn = document.getElementById(`zikr-btn-${catKey}-${idx}`);
  const card = document.getElementById(`zikr-card-${catKey}-${idx}`);

  if (remaining === 0) {
    if (btn) {
      btn.textContent = '✓ تَمّ بحمد الله';
      btn.classList.add('done');
      btn.disabled = true;
    }
    if (card) card.classList.add('is-completed');

    if (navigator.vibrate) navigator.vibrate([40, 30, 40]);
    showToast('تقبل الله طاعتكم وجزاكم خيراً 🤲');
  } else {
    if (btn) btn.textContent = toArabicDigits(remaining);
    if (navigator.vibrate) navigator.vibrate(35);
  }
}

function resetZikrCategory(catKey) {
  localStorage.removeItem(`zikr_progress_${catKey}`);
  openAzkarCategory(catKey);
  showToast('تمت إعادة ضبط العدادات لهذا القسم 🔄');
}

// ═══════════════════════════════════════════════════════════════
// 17. قصص الأنبياء وقصص الأطفال وقارئ الصوت الآلي (Speech Synthesis)
// ═══════════════════════════════════════════════════════════════
function initStoriesSection() {
  renderStoriesList('prophets');
}

function switchStoriesTab(tab) {
  document.getElementById('tab-btn-prophets').classList.toggle('active', tab === 'prophets');
  document.getElementById('tab-btn-children').classList.toggle('active', tab === 'children');
  renderStoriesList(tab);
}

function renderStoriesList(type) {
  const container = document.getElementById('stories-list-container');
  if (!container || typeof STORIES_DATA === 'undefined') return;
  const list = STORIES_DATA[type] || [];
  container.innerHTML = list.map((story, index) => `
    <article class="story-library-card">
      <div class="story-card-index">${toArabicDigits(index + 1)}</div>
      <div class="story-card-copy">
        <span class="story-card-kicker">${type === 'prophets' ? 'من قصص الوحي' : 'قصة تربوية'}</span>
        <h3>${story.title}</h3><p>${story.summary}</p>
        <button type="button" class="story-open-btn" onclick="openStoryDetail('${type}', '${story.id}')">اقرأ القصة <span>←</span></button>
      </div><span class="story-card-ornament" aria-hidden="true">۞</span>
    </article>
  `).join('');
}

function openStoryDetail(type, storyId) {
  const list = STORIES_DATA[type] || [];
  const story = list.find(s => s.id === storyId);
  if (!story) return;

  stopStorySpeech();
  navigateTo('story-detail');

  const heading = document.getElementById('story-detail-heading');
  if (heading) heading.textContent = story.title;

  const textEl = document.getElementById('story-detail-text');
  if (textEl) {
    textEl.replaceChildren();
    story.content.split('\n\n').filter(Boolean).forEach((paragraph, index) => {
      const p = document.createElement('p');
      p.className = 'story-reading-paragraph';
      p.textContent = paragraph;
      if (index === 0) p.classList.add('story-reading-lead');
      textEl.appendChild(p);
    });
  }

  window._currentStoryContent = story.content;
}

function toggleStorySpeech() {
  if (!window._currentStoryContent) return;

  if (STATE.isSpeechPlaying) {
    stopStorySpeech();
    return;
  }

  if (!('speechSynthesis' in window)) {
    showToast('خاصية القراءة الصوتية غير مدعومة في متصفحك');
    return;
  }

  window.speechSynthesis.cancel();

  if (STATE.quranAudio) STATE.quranAudio.pause();
  if (STATE.globalAudio) STATE.globalAudio.pause();

  const utterance = new SpeechSynthesisUtterance(window._currentStoryContent);
  utterance.lang = 'ar-SA';
  utterance.rate = 0.86;
  utterance.pitch = 0.9;

  const voices = window.speechSynthesis.getVoices();
  const arabicVoice = voices.find(v => v.lang.startsWith('ar'));
  if (arabicVoice) utterance.voice = arabicVoice;

  utterance.onstart = () => {
    STATE.isSpeechPlaying = true;
    const lbl = document.getElementById('speech-btn-label');
    if (lbl) lbl.textContent = 'إيقاف مؤقت';
    showToast('جاري قراءة القصة بصوت واضح 🎙️');
  };

  utterance.onend = () => {
    STATE.isSpeechPlaying = false;
    const lbl = document.getElementById('speech-btn-label');
    if (lbl) lbl.textContent = 'استماع';
  };

  utterance.onerror = () => {
    STATE.isSpeechPlaying = false;
    const lbl = document.getElementById('speech-btn-label');
    if (lbl) lbl.textContent = 'استماع';
  };

  STATE.speechUtterance = utterance;
  window.speechSynthesis.speak(utterance);
}

function stopStorySpeech() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  STATE.isSpeechPlaying = false;
  const lbl = document.getElementById('speech-btn-label');
  if (lbl) lbl.textContent = 'استماع';
}

// ═══════════════════════════════════════════════════════════════
// 18. السبحة الإلكترونية الذكية التفاعلية مع الاهتزاز والعداد اليومي
// ═══════════════════════════════════════════════════════════════
function initTasbeehSection() {
  const select = document.getElementById('tasbeeh-dhikr-select');
  if (select && typeof DHIKR_TYPES !== 'undefined') {
    select.innerHTML = DHIKR_TYPES.map(d =>
      `<option value="${d.id}" ${d.id === STATE.tasbeeh.dhikrId ? 'selected' : ''}>${d.text} (${d.target})</option>`
    ).join('');
  }

  updateTasbeehUI();
}

function onTasbeehDhikrChange(dhikrId) {
  STATE.tasbeeh.dhikrId = dhikrId;
  STATE.tasbeeh.count = 0;
  savePersistedData('app_tasbeeh_data', STATE.tasbeeh);
  updateTasbeehUI();
}

function tapTasbeehRing() {
  const dhikr = DHIKR_TYPES.find(d => d.id === STATE.tasbeeh.dhikrId);
  const target = dhikr ? dhikr.target : 33;

  STATE.tasbeeh.count++;
  STATE.tasbeeh.total++;
  STATE.tasbeeh.dailyTotal = (STATE.tasbeeh.dailyTotal || 0) + 1;
  STATE.tasbeeh.lastDate = new Date().toISOString().slice(0, 10);

  if (STATE.tasbeeh.count >= target) {
    if (navigator.vibrate) navigator.vibrate([80, 50, 80]);
    showToast(`ما شاء الله! أتممت ورد ${dhikr.text} (${target}) 🤲`);
    STATE.tasbeeh.count = 0;
  } else {
    if (navigator.vibrate) navigator.vibrate(30);
  }

  savePersistedData('app_tasbeeh_data', STATE.tasbeeh);
  updateTasbeehUI();
}

function resetTasbeehCounter() {
  STATE.tasbeeh.count = 0;
  savePersistedData('app_tasbeeh_data', STATE.tasbeeh);
  updateTasbeehUI();
  showToast('تم تصفير عداد الدورة الحالية 🔄');
}

function resetTasbeehDailyTotal() {
  STATE.tasbeeh.dailyTotal = 0;
  savePersistedData('app_tasbeeh_data', STATE.tasbeeh);
  updateTasbeehUI();
  showToast('تم تصفير مجموع التسبيحات اليومية 🔄');
}

function updateTasbeehUI() {
  const countEl = document.getElementById('tasbeeh-count-display');
  if (countEl) countEl.textContent = toArabicDigits(STATE.tasbeeh.count);

  const dailyEl = document.getElementById('tasbeeh-daily-display');
  if (dailyEl) dailyEl.textContent = toArabicDigits(STATE.tasbeeh.dailyTotal || 0);

  const dhikr = DHIKR_TYPES.find(d => d.id === STATE.tasbeeh.dhikrId);
  const targetEl = document.getElementById('tasbeeh-target-hint');
  if (targetEl && dhikr) targetEl.textContent = `الهدف: ${toArabicDigits(dhikr.target)}`;
}

// ═══════════════════════════════════════════════════════════════
// 19. نظام التذكير بالصلاة على النبي ﷺ كل ساعتين
// ═══════════════════════════════════════════════════════════════
function setupSalawatReminder() {
  if ('Notification' in window && Notification.permission === 'default') {
    setTimeout(() => {
      Notification.requestPermission().catch(() => {});
    }, 6000);
  }

  setInterval(() => {
    const title = "صلّ على النبي ﷺ";
    const body = "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ ﷺ";

    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, {
        body: body,
        icon: 'icons/icon-192x192.png',
        badge: 'icons/icon-96x96.png'
      });
    } else {
      showToast(`ﷺ ${body}`);
    }
  }, 2 * 60 * 60 * 1000);
}

// ═══════════════════════════════════════════════════════════════
// 20. دوال مساعدة عامة (Utilities)
// ═══════════════════════════════════════════════════════════════
function toArabicDigits(num) {
  if (num === null || num === undefined) return '';
  const digits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return num.toString().replace(/\d/g, d => digits[d]);
}

function formatAudioTime(seconds) {
  if (isNaN(seconds) || seconds === Infinity) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function showToast(msg, duration = 3000) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = msg;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, duration);
}
