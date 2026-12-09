/* المجلس الأصلي: أدوات قراءة إضافية - تضاف دون استبدال المشغل الحالي */
(() => {
  const KEY = 'majlis_reader_preferences_v1';
  const read = () => {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}'); }
    catch { return {}; }
  };
  const save = value => {
    try { localStorage.setItem(KEY, JSON.stringify({ ...read(), ...value })); }
    catch (error) { console.warn('[المجلس] تعذر حفظ تفضيلات القراءة:', error); }
  };

  function init() {
    const page = document.getElementById('page-reader');
    const verses = document.getElementById('reader-verses-container');
    if (!page || !verses || document.getElementById('majlis-reader-tools')) return;

    const tools = document.createElement('section');
    tools.id = 'majlis-reader-tools';
    tools.className = 'majlis-reader-tools';
    tools.innerHTML = `
      <div class="majlis-reader-tools-head"><strong>أدوات القراءة</strong><span>تجربة قراءة أريح</span></div>
      <div class="majlis-reader-tools-row">
        <input id="majlis-verse-search" type="search" placeholder="ابحث في آيات السورة الحالية…" aria-label="البحث في الآيات">
        <button type="button" id="majlis-clear-search">مسح</button>
      </div>
      <div class="majlis-reader-tools-row">
        <button type="button" id="majlis-font-down" aria-label="تصغير الخط">A−</button>
        <span id="majlis-font-value">حجم الخط</span>
        <button type="button" id="majlis-font-up" aria-label="تكبير الخط">A+</button>
        <button type="button" id="majlis-reader-theme">وضع القراءة</button>
      </div>
      <div class="majlis-reader-tools-row">
        <button type="button" id="majlis-save-progress">حفظ تقدمي</button>
        <button type="button" id="majlis-resume-progress">متابعة القراءة</button>
        <button type="button" id="majlis-show-favorites">آياتي المحفوظة</button>
      </div>
      <div id="majlis-reader-feedback" role="status" aria-live="polite"></div>
      <div id="majlis-reader-favorites" hidden></div>`;
    verses.parentNode.insertBefore(tools, verses);

    const prefs = read();
    let font = Number(prefs.fontSize) || 1.45;
    const fontLabel = tools.querySelector('#majlis-font-value');
    const feedback = tools.querySelector('#majlis-reader-feedback');
    const setFont = () => {
      verses.style.setProperty('--majlis-verse-size', font + 'rem');
      fontLabel.textContent = font.toFixed(2) + 'rem';
      save({ fontSize: font });
    };

    setFont();
    tools.querySelector('#majlis-font-up').onclick = () => { font = Math.min(2.4, font + 0.1); setFont(); };
    tools.querySelector('#majlis-font-down').onclick = () => { font = Math.max(1, font - 0.1); setFont(); };
    tools.querySelector('#majlis-reader-theme').onclick = () => {
      page.classList.toggle('majlis-reading-focus');
      save({ focus: page.classList.contains('majlis-reading-focus') });
    };
    if (prefs.focus) page.classList.add('majlis-reading-focus');

    const search = tools.querySelector('#majlis-verse-search');
    const filter = () => {
      const query = search.value.trim();
      const nodes = verses.querySelectorAll('.verse');
      let shown = 0;
      nodes.forEach(node => {
        const matches = !query || node.textContent.includes(query);
        node.hidden = !matches;
        if (matches) shown++;
      });
      feedback.textContent = query ? 'الآيات المطابقة: ' + shown : '';
    };
    search.addEventListener('input', filter);
    tools.querySelector('#majlis-clear-search').onclick = () => { search.value = ''; filter(); };

    const position = () => ({
      surah: Number(STATE.currentSurahNumber) || 1,
      ayah: Number(STATE.currentAyahIndex) || 0,
      at: Date.now()
    });
    tools.querySelector('#majlis-save-progress').onclick = () => {
      save({ progress: position() });
      feedback.textContent = 'تم حفظ موضع القراءة على هذا الجهاز.';
    };
    tools.querySelector('#majlis-resume-progress').onclick = () => {
      const saved = read().progress;
      if (!saved) { feedback.textContent = 'لا يوجد موضع محفوظ بعد.'; return; }
      Promise.resolve(loadSurah(saved.surah)).then(() => {
        const target = verses.querySelectorAll('.verse')[saved.ayah];
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
          target.classList.add('majlis-resume-highlight');
          setTimeout(() => target.classList.remove('majlis-resume-highlight'), 2200);
          feedback.textContent = 'تم الرجوع إلى موضع القراءة المحفوظ.';
        } else {
          feedback.textContent = 'تم فتح السورة، لكن موضع الآية لم يعد متاحًا.';
        }
      }).catch(() => { feedback.textContent = 'تعذر استعادة الموضع؛ حاول مرة أخرى.'; });
    };

    const favoritesBox = tools.querySelector('#majlis-reader-favorites');
    const favoriteIds = () => read().favorites || [];
    const renderFavorites = () => {
      const ids = favoriteIds();
      favoritesBox.innerHTML = ids.length
        ? ids.map(id => {
            const parts = id.split(':');
            return '<button type="button" data-fav="' + id + '">سورة ' + parts[0] + ' – آية ' + parts[1] + ' ×</button>';
          }).join(' ')
        : 'لا توجد آيات محفوظة بعد.';
    };

    tools.querySelector('#majlis-show-favorites').onclick = () => {
      favoritesBox.hidden = !favoritesBox.hidden;
      if (!favoritesBox.hidden) renderFavorites();
    };

    favoritesBox.addEventListener('click', event => {
      const button = event.target.closest('[data-fav]');
      if (!button) return;
      const [surah, ayah] = button.dataset.fav.split(':').map(Number);
      Promise.resolve(loadSurah(surah)).then(() => {
        const target = document.getElementById('verse-' + ayah);
        if (!target) { feedback.textContent = 'تعذر العثور على الآية المحفوظة.'; return; }
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target.classList.add('majlis-resume-highlight');
        setTimeout(() => target.classList.remove('majlis-resume-highlight'), 2200);
        feedback.textContent = 'تم فتح الآية المحفوظة.';
      }).catch(() => { feedback.textContent = 'تعذر فتح الآية المحفوظة.'; });
    });

    // أزرار المفضلة مستقلة عن الضغط على الآية حتى لا يبدأ التشغيل أو الحفظ بالخطأ.
    const addFavoriteButtons = () => {
      verses.querySelectorAll('.verse').forEach((verse, index) => {
        if (verse.querySelector('.majlis-verse-favorite')) return;
        const ayah = Number(verse.dataset.verse) || index + 1;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'majlis-verse-favorite';
        button.dataset.ayah = String(ayah);
        button.setAttribute('aria-label', 'حفظ الآية في المفضلة');
        button.textContent = favoriteIds().includes((Number(STATE.currentSurahNumber) || 1) + ':' + ayah) ? '★' : '☆';
        button.addEventListener('click', event => {
          event.preventDefault();
          event.stopPropagation();
          const id = (Number(STATE.currentSurahNumber) || 1) + ':' + ayah;
          const ids = favoriteIds();
          const exists = ids.includes(id);
          save({ favorites: exists ? ids.filter(item => item !== id) : [...ids, id] });
          button.textContent = exists ? '☆' : '★';
          button.setAttribute('aria-label', exists ? 'حفظ الآية في المفضلة' : 'إزالة الآية من المفضلة');
          feedback.textContent = exists ? 'تمت إزالة الآية من المفضلة.' : 'تم حفظ الآية في المفضلة.';
          if (!favoritesBox.hidden) renderFavorites();
        });
        verse.appendChild(button);
      });
    };

    addFavoriteButtons();
    const observer = new MutationObserver(() => {
      addFavoriteButtons();
      if (search.value.trim()) filter();
    });
    observer.observe(verses, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  window.addEventListener('pageshow', init);
})();