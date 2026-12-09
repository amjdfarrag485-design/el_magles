/* المجلس الأصلي: أدوات قراءة إضافية - تضاف دون استبدال المشغل الحالي */
(() => {
  const KEY='majlis_reader_preferences_v1';
  const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch{return {}}};
  const save=v=>localStorage.setItem(KEY,JSON.stringify({...read(),...v}));
  function init(){
    const page=document.getElementById('page-reader');
    const verses=document.getElementById('reader-verses-container');
    if(!page||!verses||document.getElementById('majlis-reader-tools')) return;
    const tools=document.createElement('section');
    tools.id='majlis-reader-tools'; tools.className='majlis-reader-tools';
    tools.innerHTML=`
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
    verses.parentNode.insertBefore(tools,verses);
    let prefs=read(), font=Number(prefs.fontSize)||1.45;
    const fontLabel=tools.querySelector('#majlis-font-value'), feedback=tools.querySelector('#majlis-reader-feedback');
    const setFont=()=>{verses.style.setProperty('--majlis-verse-size',font+'rem');fontLabel.textContent=font.toFixed(2)+'rem';save({fontSize:font});};
    setFont();
    tools.querySelector('#majlis-font-up').onclick=()=>{font=Math.min(2.4,font+.1);setFont();};
    tools.querySelector('#majlis-font-down').onclick=()=>{font=Math.max(1,font-.1);setFont();};
    tools.querySelector('#majlis-reader-theme').onclick=()=>{page.classList.toggle('majlis-reading-focus');save({focus:page.classList.contains('majlis-reading-focus')});};
    if(prefs.focus) page.classList.add('majlis-reading-focus');
    const search=tools.querySelector('#majlis-verse-search');
    const filter=()=>{const q=search.value.trim();const nodes=verses.querySelectorAll('.reader-verse');let shown=0;nodes.forEach(n=>{const yes=!q||n.textContent.includes(q);n.hidden=!yes;if(yes)shown++;});feedback.textContent=q?'الآيات المطابقة: '+shown:'';};
    search.addEventListener('input',filter);
    tools.querySelector('#majlis-clear-search').onclick=()=>{search.value='';filter();};
    const position=()=>({surah:Number(window.STATE?.currentSurahNumber)||1,ayah:Number(window.STATE?.currentAyahIndex)||0,at:Date.now()});
    tools.querySelector('#majlis-save-progress').onclick=()=>{save({progress:position()});feedback.textContent='تم حفظ موضع القراءة على هذا الجهاز.';};
    tools.querySelector('#majlis-resume-progress').onclick=()=>{const p=read().progress;if(!p){feedback.textContent='لا يوجد موضع محفوظ بعد.';return;}if(typeof window.loadSurah==='function')window.loadSurah(p.surah);setTimeout(()=>{const target=verses.querySelectorAll('.reader-verse')[p.ayah];if(target){target.scrollIntoView({behavior:'smooth',block:'center'});target.classList.add('majlis-resume-highlight');setTimeout(()=>target.classList.remove('majlis-resume-highlight'),2200);}feedback.textContent='تمت محاولة العودة إلى آخر موضع محفوظ.';},250);};
    tools.querySelector('#majlis-show-favorites').onclick=()=>{const box=tools.querySelector('#majlis-reader-favorites');const ids=read().favorites||[];box.hidden=!box.hidden;if(!box.hidden)box.innerHTML=ids.length?ids.map(x=>'<button type="button" data-fav="'+x+'">سورة '+x.split(':')[0]+' – آية '+x.split(':')[1]+'</button>').join(' '):'لا توجد آيات محفوظة بعد.';};
    verses.addEventListener('click',e=>{const verse=e.target.closest('.reader-verse');if(!verse)return;const nodes=[...verses.querySelectorAll('.reader-verse')],idx=nodes.indexOf(verse);if(idx<0)return;const p=position(),id=p.surah+':'+(idx+1),favs=read().favorites||[];if(!favs.includes(id)){save({favorites:[...favs,id]});feedback.textContent='تم حفظ الآية في المفضلة.';}else{save({favorites:favs.filter(x=>x!==id)});feedback.textContent='تمت إزالة الآية من المفضلة.';}});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
  window.addEventListener('pageshow',init);
})();