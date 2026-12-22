/**
 * =============================================================================
 * تطبيق «المجلس: الموسوعة القرآنية والابتهالات»
 * ملف البيانات والروابط الرسمية المعتمدة (js/data.js)
 * الإصدار: 2.1 - ترميز UTF-8 صريح ونقي 100% بدون أي تشويه
 * =============================================================================
 */

// ═══════════════════════════════════════════════════════════════
// 1. فهرس السور القرآنية الـ 114 الشريفة
// ═══════════════════════════════════════════════════════════════
const SURAHS_LIST = [
  { number: 1, name: "الفاتحة", englishName: "Al-Fatihah", revelationType: "مكية", ayahCount: 7 },
  { number: 2, name: "البقرة", englishName: "Al-Baqarah", revelationType: "مدنية", ayahCount: 286 },
  { number: 3, name: "آل عمران", englishName: "Ali 'Imran", revelationType: "مدنية", ayahCount: 200 },
  { number: 4, name: "النساء", englishName: "An-Nisa", revelationType: "مدنية", ayahCount: 176 },
  { number: 5, name: "المائدة", englishName: "Al-Ma'idah", revelationType: "مدنية", ayahCount: 120 },
  { number: 6, name: "الأنعام", englishName: "Al-An'am", revelationType: "مكية", ayahCount: 165 },
  { number: 7, name: "الأعراف", englishName: "Al-A'raf", revelationType: "مكية", ayahCount: 206 },
  { number: 8, name: "الأنفال", englishName: "Al-Anfal", revelationType: "مدنية", ayahCount: 75 },
  { number: 9, name: "التوبة", englishName: "At-Tawbah", revelationType: "مدنية", ayahCount: 129 },
  { number: 10, name: "يونس", englishName: "Yunus", revelationType: "مكية", ayahCount: 109 },
  { number: 11, name: "هود", englishName: "Hud", revelationType: "مكية", ayahCount: 123 },
  { number: 12, name: "يوسف", englishName: "Yusuf", revelationType: "مكية", ayahCount: 111 },
  { number: 13, name: "الرعد", englishName: "Ar-Ra'd", revelationType: "مدنية", ayahCount: 43 },
  { number: 14, name: "إبراهيم", englishName: "Ibrahim", revelationType: "مكية", ayahCount: 52 },
  { number: 15, name: "الحجر", englishName: "Al-Hijr", revelationType: "مكية", ayahCount: 99 },
  { number: 16, name: "النحل", englishName: "An-Nahl", revelationType: "مكية", ayahCount: 128 },
  { number: 17, name: "الإسراء", englishName: "Al-Isra", revelationType: "مكية", ayahCount: 111 },
  { number: 18, name: "الكهف", englishName: "Al-Kahf", revelationType: "مكية", ayahCount: 110 },
  { number: 19, name: "مريم", englishName: "Maryam", revelationType: "مكية", ayahCount: 98 },
  { number: 20, name: "طه", englishName: "Taha", revelationType: "مكية", ayahCount: 135 },
  { number: 21, name: "الأنبياء", englishName: "Al-Anbiya", revelationType: "مكية", ayahCount: 112 },
  { number: 22, name: "الحج", englishName: "Al-Hajj", revelationType: "مدنية", ayahCount: 78 },
  { number: 23, name: "المؤمنون", englishName: "Al-Mu'minun", revelationType: "مكية", ayahCount: 118 },
  { number: 24, name: "النور", englishName: "An-Nur", revelationType: "مدنية", ayahCount: 64 },
  { number: 25, name: "الفرقان", englishName: "Al-Furqan", revelationType: "مكية", ayahCount: 77 },
  { number: 26, name: "الشعراء", englishName: "Ash-Shu'ara", revelationType: "مكية", ayahCount: 227 },
  { number: 27, name: "النمل", englishName: "An-Naml", revelationType: "مكية", ayahCount: 93 },
  { number: 28, name: "القصص", englishName: "Al-Qasas", revelationType: "مكية", ayahCount: 88 },
  { number: 29, name: "العنكبوت", englishName: "Al-'Ankabut", revelationType: "مكية", ayahCount: 69 },
  { number: 30, name: "الروم", englishName: "Ar-Rum", revelationType: "مكية", ayahCount: 60 },
  { number: 31, name: "لقمان", englishName: "Luqman", revelationType: "مكية", ayahCount: 34 },
  { number: 32, name: "السجدة", englishName: "As-Sajdah", revelationType: "مكية", ayahCount: 30 },
  { number: 33, name: "الأحزاب", englishName: "Al-Ahzab", revelationType: "مدنية", ayahCount: 73 },
  { number: 34, name: "سبأ", englishName: "Saba", revelationType: "مكية", ayahCount: 54 },
  { number: 35, name: "فاطر", englishName: "Fatir", revelationType: "مكية", ayahCount: 45 },
  { number: 36, name: "يس", englishName: "Ya-Sin", revelationType: "مكية", ayahCount: 83 },
  { number: 37, name: "الصافات", englishName: "As-Saffat", revelationType: "مكية", ayahCount: 182 },
  { number: 38, name: "ص", englishName: "Sad", revelationType: "مكية", ayahCount: 88 },
  { number: 39, name: "الزمر", englishName: "Az-Zumar", revelationType: "مكية", ayahCount: 75 },
  { number: 40, name: "غافر", englishName: "Ghafir", revelationType: "مكية", ayahCount: 85 },
  { number: 41, name: "فصلت", englishName: "Fussilat", revelationType: "مكية", ayahCount: 54 },
  { number: 42, name: "الشورى", englishName: "Ash-Shura", revelationType: "مكية", ayahCount: 53 },
  { number: 43, name: "الزخرف", englishName: "Az-Zukhruf", revelationType: "مكية", ayahCount: 89 },
  { number: 44, name: "الدخان", englishName: "Ad-Dukhan", revelationType: "مكية", ayahCount: 59 },
  { number: 45, name: "الجاثية", englishName: "Al-Jathiyah", revelationType: "مكية", ayahCount: 37 },
  { number: 46, name: "الأحقاف", englishName: "Al-Ahqaf", revelationType: "مكية", ayahCount: 35 },
  { number: 47, name: "محمد", englishName: "Muhammad", revelationType: "مدنية", ayahCount: 38 },
  { number: 48, name: "الفتح", englishName: "Al-Fath", revelationType: "مدنية", ayahCount: 29 },
  { number: 49, name: "الحجرات", englishName: "Al-Hujurat", revelationType: "مدنية", ayahCount: 18 },
  { number: 50, name: "ق", englishName: "Qaf", revelationType: "مكية", ayahCount: 45 },
  { number: 51, name: "الذاريات", englishName: "Adh-Dhariyat", revelationType: "مكية", ayahCount: 60 },
  { number: 52, name: "الطور", englishName: "At-Tur", revelationType: "مكية", ayahCount: 49 },
  { number: 53, name: "النجم", englishName: "An-Najm", revelationType: "مكية", ayahCount: 62 },
  { number: 54, name: "القمر", englishName: "Al-Qamar", revelationType: "مكية", ayahCount: 55 },
  { number: 55, name: "الرحمن", englishName: "Ar-Rahman", revelationType: "مدنية", ayahCount: 78 },
  { number: 56, name: "الواقعة", englishName: "Al-Waqi'ah", revelationType: "مكية", ayahCount: 96 },
  { number: 57, name: "الحديد", englishName: "Al-Hadid", revelationType: "مدنية", ayahCount: 29 },
  { number: 58, name: "المجادلة", englishName: "Al-Mujadilah", revelationType: "مدنية", ayahCount: 22 },
  { number: 59, name: "الحشر", englishName: "Al-Hashr", revelationType: "مدنية", ayahCount: 24 },
  { number: 60, name: "الممتحنة", englishName: "Al-Mumtahanah", revelationType: "مدنية", ayahCount: 13 },
  { number: 61, name: "الصف", englishName: "As-Saff", revelationType: "مدنية", ayahCount: 14 },
  { number: 62, name: "الجمعة", englishName: "Al-Jumu'ah", revelationType: "مدنية", ayahCount: 11 },
  { number: 63, name: "المنافقون", englishName: "Al-Munafiqun", revelationType: "مدنية", ayahCount: 11 },
  { number: 64, name: "التغابن", englishName: "At-Taghabun", revelationType: "مدنية", ayahCount: 18 },
  { number: 65, name: "الطلاق", englishName: "At-Talaq", revelationType: "مدنية", ayahCount: 12 },
  { number: 66, name: "التحريم", englishName: "At-Tahrim", revelationType: "مدنية", ayahCount: 12 },
  { number: 67, name: "الملك", englishName: "Al-Mulk", revelationType: "مكية", ayahCount: 30 },
  { number: 68, name: "القلم", englishName: "Al-Qalam", revelationType: "مكية", ayahCount: 52 },
  { number: 69, name: "الحاقة", englishName: "Al-Haqqah", revelationType: "مكية", ayahCount: 52 },
  { number: 70, name: "المعارج", englishName: "Al-Ma'arij", revelationType: "مكية", ayahCount: 44 },
  { number: 71, name: "نوح", englishName: "Nuh", revelationType: "مكية", ayahCount: 28 },
  { number: 72, name: "الجن", englishName: "Al-Jinn", revelationType: "مكية", ayahCount: 28 },
  { number: 73, name: "المزمل", englishName: "Al-Muzzammil", revelationType: "مكية", ayahCount: 20 },
  { number: 74, name: "المدثر", englishName: "Al-Muddaththir", revelationType: "مكية", ayahCount: 56 },
  { number: 75, name: "القيامة", englishName: "Al-Qiyamah", revelationType: "مكية", ayahCount: 40 },
  { number: 76, name: "الإنسان", englishName: "Al-Insan", revelationType: "مدنية", ayahCount: 31 },
  { number: 77, name: "المرسلات", englishName: "Al-Mursalat", revelationType: "مكية", ayahCount: 50 },
  { number: 78, name: "النبأ", englishName: "An-Naba", revelationType: "مكية", ayahCount: 40 },
  { number: 79, name: "النازعات", englishName: "An-Nazi'at", revelationType: "مكية", ayahCount: 46 },
  { number: 80, name: "عبس", englishName: "'Abasa", revelationType: "مكية", ayahCount: 42 },
  { number: 81, name: "التكوير", englishName: "At-Takwir", revelationType: "مكية", ayahCount: 29 },
  { number: 82, name: "الانفطار", englishName: "Al-Infitar", revelationType: "مكية", ayahCount: 19 },
  { number: 83, name: "المطففين", englishName: "Al-Mutaffifin", revelationType: "مكية", ayahCount: 36 },
  { number: 84, name: "الانشقاق", englishName: "Al-Inshiqaq", revelationType: "مكية", ayahCount: 25 },
  { number: 85, name: "البروج", englishName: "Al-Buruj", revelationType: "مكية", ayahCount: 22 },
  { number: 86, name: "الطارق", englishName: "At-Tariq", revelationType: "مكية", ayahCount: 17 },
  { number: 87, name: "الأعلى", englishName: "Al-A'la", revelationType: "مكية", ayahCount: 19 },
  { number: 88, name: "الغاشية", englishName: "Al-Ghashiyah", revelationType: "مكية", ayahCount: 26 },
  { number: 89, name: "الفجر", englishName: "Al-Fajr", revelationType: "مكية", ayahCount: 30 },
  { number: 90, name: "البلد", englishName: "Al-Balad", revelationType: "مكية", ayahCount: 20 },
  { number: 91, name: "الشمس", englishName: "Ash-Shams", revelationType: "مكية", ayahCount: 15 },
  { number: 92, name: "الليل", englishName: "Al-Layl", revelationType: "مكية", ayahCount: 21 },
  { number: 93, name: "الضحى", englishName: "Ad-Duha", revelationType: "مكية", ayahCount: 11 },
  { number: 94, name: "الشرح", englishName: "Ash-Sharh", revelationType: "مكية", ayahCount: 8 },
  { number: 95, name: "التين", englishName: "At-Tin", revelationType: "مكية", ayahCount: 8 },
  { number: 96, name: "العلق", englishName: "Al-'Alaq", revelationType: "مكية", ayahCount: 19 },
  { number: 97, name: "القدر", englishName: "Al-Qadr", revelationType: "مكية", ayahCount: 5 },
  { number: 98, name: "البينة", englishName: "Al-Bayyinah", revelationType: "مدنية", ayahCount: 8 },
  { number: 99, name: "الزلزلة", englishName: "Az-Zalzalah", revelationType: "مدنية", ayahCount: 8 },
  { number: 100, name: "العاديات", englishName: "Al-'Adiyat", revelationType: "مكية", ayahCount: 11 },
  { number: 101, name: "القارعة", englishName: "Al-Qari'ah", revelationType: "مكية", ayahCount: 11 },
  { number: 102, name: "التكاثر", englishName: "At-Takathur", revelationType: "مكية", ayahCount: 8 },
  { number: 103, name: "العصر", englishName: "Al-'Asr", revelationType: "مكية", ayahCount: 3 },
  { number: 104, name: "الهمزة", englishName: "Al-Humazah", revelationType: "مكية", ayahCount: 9 },
  { number: 105, name: "الفيل", englishName: "Al-Fil", revelationType: "مكية", ayahCount: 5 },
  { number: 106, name: "قريش", englishName: "Quraysh", revelationType: "مكية", ayahCount: 4 },
  { number: 107, name: "الماعون", englishName: "Al-Ma'un", revelationType: "مكية", ayahCount: 7 },
  { number: 108, name: "الكوثر", englishName: "Al-Kawthar", revelationType: "مكية", ayahCount: 3 },
  { number: 109, name: "الكافرون", englishName: "Al-Kafirun", revelationType: "مكية", ayahCount: 6 },
  { number: 110, name: "النصر", englishName: "An-Nasr", revelationType: "مدنية", ayahCount: 3 },
  { number: 111, name: "المسد", englishName: "Al-Masad", revelationType: "مكية", ayahCount: 5 },
  { number: 112, name: "الإخلاص", englishName: "Al-Ikhlas", revelationType: "مكية", ayahCount: 4 },
  { number: 113, name: "الفلق", englishName: "Al-Falaq", revelationType: "مكية", ayahCount: 5 },
  { number: 114, name: "الناس", englishName: "An-Nas", revelationType: "مكية", ayahCount: 6 }
];

// ═══════════════════════════════════════════════════════════════
// 2. موسوعة كبار القراء المعتمدين (22 مرتل + 7 مجود حصراً)
// ═══════════════════════════════════════════════════════════════
const ALL_RECITERS_DATA = [
  {
    id: "abu_alainain_shishaa",
    name: "أبو العينين شعيشع",
    category: "golden",
    supportsMurattal: false,
    supportsMojawwad: false,
    serverMurattal: "",
    serverMojawwad: "",
    info: "من أعلام الرعيل الأول ونقيب قراء مصر الأسبق"
  },
  {
    id: "mohamed_ayyoub_archive",
    name: "محمد أيوب",
    category: "harameen",
    supportsMurattal: true,
    supportsMojawwad: false,
    serverMurattal: "https://cdn.mp3quran.net/download/audio/muhammad-ayyub/r1/",
    serverMojawwad: "",
    info: "إمام المسجد النبوي وصاحب المدرسة الحجازية الخاشعة"
  },

  {
    id: "mohamed_el_halbaoui",
    name: "محمد الهلباوي",
    category: "golden",
    supportsMurattal: true,
    supportsMojawwad: false,
    serverMurattal: "https://media.way2quran.com/mohamed-el-halbaoui/hafs-an-asim/",
    serverMojawwad: "",
    info: "قارئ ومبتهل مصري؛ المصحف المرتل برواية حفص عن عاصم"
  },
  {
    id: "siddeeq_minshawi",
    name: "صديق السيد المنشاوي",
    category: "golden",
    supportsMurattal: false,
    supportsMojawwad: false,
    serverMurattal: "",
    serverMojawwad: "",
    info: "المنشاوي الكبير ووالد الشيخ محمد والشيخ محمود صديق المنشاوي"
  },
  {
    id: "mahmoud_siddeeq_minshawi",
    name: "محمود صديق المنشاوي",
    category: "golden",
    supportsMurattal: false,
    supportsMojawwad: false,
    serverMurattal: "",
    serverMojawwad: "",
    info: "من أبناء المدرسة المنشاوية"
  },
  {
    id: "sayed_metwally",
    name: "السيد متولي",
    category: "golden",
    supportsMurattal: false,
    supportsMojawwad: false,
    serverMurattal: "",
    serverMojawwad: "",
    info: "من أصحاب الأصوات المميزة في التلاوة المجودة"
  },

  // ─── عمالقة المصحف المجود والمرتل (الرعيل الأول) ───
  {
    id: "hussary",
    name: "محمود خليل الحصري",
    category: "golden",
    supportsMurattal: true,
    supportsMojawwad: true,
    serverMurattal: "https://server13.mp3quran.net/husr/",
    serverMojawwad: "https://server13.mp3quran.net/husr_mjwd/",
    info: "شيخ عموم المقارئ المصرية وإمام التجويد والإتقان المتقن"
  },
  {
    id: "minshawi",
    name: "محمد صديق المنشاوي",
    category: "golden",
    supportsMurattal: true,
    supportsMojawwad: true,
    serverMurattal: "https://server10.mp3quran.net/minsh/",
    serverMojawwad: "https://server10.mp3quran.net/minsh_mjwd/",
    portraitUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Al-Minshawi_1954.jpg",
    info: "الصوت الباكي العذب الخاشع رائد مدرسة الترتيل الحزينة"
  },
  {
    id: "abdulbasit",
    name: "عبد الباسط عبد الصمد",
    category: "golden",
    supportsMurattal: true,
    supportsMojawwad: true,
    serverMurattal: "https://server7.mp3quran.net/basit/",
    serverMojawwad: "https://server7.mp3quran.net/basit_mjwd/",
    portraitUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Abdel_Basit_Abdel_Samad_1955.png",
    info: "صوت مكة والأسطورة القرآنية الخالدة صاحب الحنجرة الذهبية"
  },
  {
    id: "mustafa",
    name: "مصطفى إسماعيل",
    category: "golden",
    supportsMurattal: true,
    supportsMojawwad: true,
    serverMurattal: "https://server8.mp3quran.net/mustafa/",
    serverMojawwad: "https://server8.mp3quran.net/mustafa/",
    portraitUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/%D8%A7%D9%84%D8%B4%D9%8A%D8%AE_%D9%85%D8%B5%D8%B7%D9%81%D9%89_%D8%A5%D8%B3%D9%85%D8%A7%D8%B9%D9%8A%D9%84_(02)_(cropped).jpg",
    info: "قارئ الملوك والرؤساء ومبدع المقامات وتفسير القرآن بالنغم"
  },
  {
    id: "rifaat",
    name: "الشيخ محمد رفعت",
    category: "golden",
    supportsMurattal: true,
    supportsMojawwad: true,
    serverMurattal: "https://server14.mp3quran.net/refat/",
    serverMojawwad: "https://server14.mp3quran.net/refat/",
    portraitUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Muhammad_Rif%27at.jpg",
    info: "قيثارة السماء والصوت الملائكي الخاشع ورمز التلاوة التاريخي في مصر والعالم الإسلامي"
  },
  {
    id: "bahtimi",
    name: "كامل يوسف البهتيمي",
    category: "golden",
    supportsMurattal: false,
    supportsMojawwad: false,
    serverMurattal: "",
    serverMojawwad: "",
    portraitUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Kamil_Yusuf_Al-Bahtimi.jpg",
    info: "سلطان التلاوة القرآنية وإمام روائع المحافل المجودة الخالدة"
  },
  {
    id: "banna",
    name: "محمود علي البنا",
    category: "golden",
    supportsMurattal: true,
    supportsMojawwad: true,
    serverMurattal: "https://server8.mp3quran.net/bna/",
    serverMojawwad: "https://server8.mp3quran.net/bna_mjwd/",
    portraitUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/President_Sadat_welcomes_Sheikh_Mahmoud_Ali_al-Banna_at_a_religious_celebration.jpg",
    info: "صاحب الصوت الرخيم الوقور المشرق وإمام المسجد الأحمدي بطنطا"
  },
  {
    id: "tablawi",
    name: "محمد محمود الطبلاوي",
    category: "golden",
    supportsMurattal: true,
    supportsMojawwad: true,
    serverMurattal: "https://server12.mp3quran.net/tblawi/",
    serverMojawwad: "https://server12.mp3quran.net/tblawi/",
    info: "نقيب قراء مصر الراحل وصاحب النبرة الشعبية المحبوبة المهيبة"
  },

  {
    id: "fashni_archive",
    name: "طه الفشني",
    category: "fashni",
    supportsMurattal: false,
    supportsMojawwad: false,
    serverMurattal: "",
    serverMojawwad: "",
    info: "من كبار أعلام التواشيح والابتهالات المصرية، وتتوفر مختاراته في قسم النوادر"
  },
  {
    id: "omran_archive",
    name: "محمد عمران",
    category: "omran_fayoumi",
    supportsMurattal: false,
    supportsMojawwad: false,
    serverMurattal: "",
    serverMojawwad: "",
    info: "من أعلام الابتهال والإنشاد الديني، وتتوفر مختاراته في قسم النوادر"
  },
  {
    id: "fayoumi_archive",
    name: "محمد الفيومي",
    category: "omran_fayoumi",
    supportsMurattal: false,
    supportsMojawwad: false,
    serverMurattal: "",
    serverMojawwad: "",
    info: "من كبار أعلام الإنشاد والتواشيح والابتهال بالإذاعة المصرية"
  },

  {
    id: "toukhi_archive",
    name: "محمد الطوخي",
    category: "toukhi",
    supportsMurattal: false,
    supportsMojawwad: false,
    serverMurattal: "",
    serverMojawwad: "",
    info: "من أعلام التواشيح والابتهالات بالإذاعة المصرية"
  },
  {
    id: "ismail_samkari_archive",
    name: "إسماعيل السمكري",
    category: "samkari",
    supportsMurattal: false,
    supportsMojawwad: false,
    serverMurattal: "",
    serverMojawwad: "",
    info: "من أصحاب التسجيلات التراثية في الابتهال والتواشيح"
  },
  {
    id: "hassan_qassem_archive",
    name: "حسن قاسم",
    category: "hassan_qassem",
    supportsMurattal: false,
    supportsMojawwad: false,
    serverMurattal: "",
    serverMojawwad: "",
    info: "من أصوات الابتهال والتواشيح التراثية"
  },
  {
    id: "saeed_hafez_archive",
    name: "سعيد حافظ",
    category: "saeed_hafez",
    supportsMurattal: false,
    supportsMojawwad: false,
    serverMurattal: "",
    serverMojawwad: "",
    info: "من أعلام ابتهالات الفجر والتسجيلات الإذاعية"
  },
  // ─── كوكبة أئمة المصحف المرتل المعتمدة ───
  {
    id: "sudais",
    name: "عبد الرحمن السديس",
    category: "harameen",
    supportsMurattal: true,
    supportsMojawwad: false,
    serverMurattal: "https://server11.mp3quran.net/sds/",
    serverMojawwad: "",
    info: "إمام وخطيب المسجد الحرام ورئيس الشؤون الدينية بالحرمين"
  },
  {
    id: "shuraim",
    name: "سعود الشريم",
    category: "harameen",
    supportsMurattal: true,
    supportsMojawwad: false,
    serverMurattal: "https://server7.mp3quran.net/shur/",
    serverMojawwad: "",
    info: "إمام المسجد الحرام السابق صاحب الصوت الشجي العذب المهيب"
  },
  {
    id: "maher",
    name: "ماهر المعيقلي",
    category: "harameen",
    supportsMurattal: true,
    supportsMojawwad: false,
    serverMurattal: "https://server12.mp3quran.net/maher/",
    serverMojawwad: "",
    info: "إمام المسجد الحرام صاحب التلاوة الخاشعة المؤثرة في القلوب"
  },
  {
    id: "alafasy",
    name: "مشاري راشد العفاسي",
    category: "harameen",
    supportsMurattal: true,
    supportsMojawwad: false,
    serverMurattal: "https://server8.mp3quran.net/afs/",
    serverMojawwad: "",
    info: "المصحف المرتل العذب كاملاً بصوت نقي برواية حفص عن عاصم"
  },
  {
    id: "ajmy",
    name: "أحمد بن علي العجمي",
    category: "contemporary",
    supportsMurattal: true,
    supportsMojawwad: false,
    serverMurattal: "https://server10.mp3quran.net/ajm/",
    serverMojawwad: "",
    info: "صاحب التلاوة الحزينة الخاشعة ذات التأثير البالغ والانتشار"
  },
  {
    id: "dosari",
    name: "ياسر الدوسري",
    category: "harameen",
    supportsMurattal: true,
    supportsMojawwad: false,
    serverMurattal: "https://server11.mp3quran.net/yasser/",
    serverMojawwad: "",
    info: "إمام وخطيب المسجد الحرام صاحب الصوت الجهوري الآسر البديع"
  },
  {
    id: "ghamdi",
    name: "سعد الغامدي",
    category: "contemporary",
    supportsMurattal: true,
    supportsMojawwad: false,
    serverMurattal: "https://server7.mp3quran.net/s_gmd/",
    serverMojawwad: "",
    info: "المصحف المرتل المتقن الشهير بأدائه الهادئ المؤثر السلس"
  },
  {
    id: "hudhaify",
    name: "علي بن عبد الرحمن الحذيفي",
    category: "harameen",
    supportsMurattal: true,
    supportsMojawwad: false,
    serverMurattal: "https://server9.mp3quran.net/hthfi/",
    serverMojawwad: "",
    info: "إمام وخطيب المسجد النبوي الشريف وأستاذ القراءات والتحقيق"
  },
  {
    id: "jaber",
    name: "علي عبد الله جابر",
    category: "harameen",
    supportsMurattal: true,
    supportsMojawwad: false,
    serverMurattal: "https://server11.mp3quran.net/a_jbr/",
    serverMojawwad: "",
    info: "إمام الحرم المكي الشريف الراحل صاحب التلاوة الخاشعة الأسطورية"
  },
  {
    id: "shatri",
    name: "أبو بكر الشاطري",
    category: "contemporary",
    supportsMurattal: true,
    supportsMojawwad: false,
    serverMurattal: "https://server11.mp3quran.net/shatri/",
    serverMojawwad: "",
    info: "الترتيل الحجازي العذب الرقيق ذو النبرة المؤثرة الباكية"
  },
  {
    id: "qatami",
    name: "ناصر القطامي",
    category: "contemporary",
    supportsMurattal: true,
    supportsMojawwad: false,
    serverMurattal: "https://server6.mp3quran.net/qtm/",
    serverMojawwad: "",
    info: "صاحب التلاوة العاطفية الخاشعة وإمام جامع الملك عبد الله بالرياض"
  },
  {
    id: "abkar",
    name: "إدريس أبكر",
    category: "contemporary",
    supportsMurattal: true,
    supportsMojawwad: false,
    serverMurattal: "https://server6.mp3quran.net/abkr/",
    serverMojawwad: "",
    info: "إمام جامع الشيخ زايد الكبير بأبوظبي صاحب التلاوة الآسرة"
  },
  {
    id: "soufi",
    name: "عبد الرشيد صوفي",
    category: "unique",
    supportsMurattal: true,
    supportsMojawwad: false,
    serverMurattal: "https://cdn.mp3quran.net/audio/abdulrasheed-sufi/r3/",
    serverMojawwad: "",
    info: "شيخ القراءات ومتقن الروايات القرآنية بدقة إسناد عالية"
  },
  {
    id: "nourin",
    name: "نورين محمد صديق",
    category: "unique",
    supportsMurattal: true,
    supportsMojawwad: false,
    serverMurattal: "https://cdn.mp3quran.net/audio/noreen-siddiq/r1/",
    serverMojawwad: "",
    info: "القارئ السوداني الراحل صاحب التلاوة الدورية الإفريقية الخاشعة"
  },
  {
    id: "kurdi",
    name: "رعد محمد الكردي",
    category: "contemporary",
    supportsMurattal: true,
    supportsMojawwad: false,
    serverMurattal: "https://server6.mp3quran.net/kurdi/",
    serverMojawwad: "",
    info: "صوت عراقي شاب شجي نال محبة الملايين في العالم الإسلامي"
  },
  {
    id: "subhi",
    name: "إسلام صبحي",
    category: "contemporary",
    supportsMurattal: true,
    supportsMojawwad: false,
    serverMurattal: "https://cdn.mp3quran.net/audio/islam-sobhi/r1/",
    serverMojawwad: "",
    info: "تلاوات هادئة مطمئنة للقلوب بأداء عصري خاشع"
  }

 ];

// ─── قراء إضافيون: تُحمّل روابط المصحف المرتل مباشرة من API الرسمي ───
// نضيف فقط القراء المختارين الذين لديهم مصحف حفص مرتل كامل (114 سورة).
(async function loadAdditionalMurattalReciters() {
  const preferredNames = [
    "محمد جبريل",
    "خالد الجليل",
    "بندر بليله",
    "صلاح البدير",
    "عبدالله بصفر",
    "هاني الرفاعي",
    "فارس عباد",
    "أحمد نعينع",
    "توفيق الصايغ",
    "أحمد النفيس",
    "عبدالله عواد الجهني",
    "إبراهيم الأخضر",
    "عبدالله خياط",
    "وليد الدليمي",
    "هزاع البلوشي",
    "صلاح الهاشم",
    "عبدالفتاح الشعشاعي",
    "محمد المحيسني",
    "ياسر المزروعي",
    "عادل الكلباني"
  ];

  try {
    const response = await fetch("https://mp3quran.net/api/v3/reciters?language=ar", {
      headers: { "Accept": "application/json" }
    });
    if (!response.ok) throw new Error("MP3Quran API unavailable");
    const payload = await response.json();
    const normalize = value => String(value || "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/[\sـ]/g, "").toLowerCase();
    const existing = new Set(ALL_RECITERS_DATA.map(r => normalize(r.name)));

    preferredNames.forEach(preferredName => {
      const wanted = normalize(preferredName);
      const match = (payload.reciters || []).find(item => normalize(item.name).includes(wanted));
      if (!match || existing.has(normalize(match.name))) return;

      const moshaf = (match.moshaf || []).find(item =>
        Number(item.surah_total) === 114 &&
        /مرتل|حفص.*عاصم/i.test(item.name || "") &&
        !/مجود/i.test(item.name || "") &&
        /^https:\/\//i.test(item.server || "")
      );
      if (!moshaf) return;

      ALL_RECITERS_DATA.push({
        id: `mp3quran_${match.id}_${moshaf.id}`,
        name: match.name,
        category: "contemporary",
        supportsMurattal: true,
        supportsMojawwad: false,
        serverMurattal: moshaf.server.endsWith("/") ? moshaf.server : moshaf.server + "/",
        serverMojawwad: "",
        info: "المصحف المرتل الكامل برواية حفص عن عاصم من مكتبة MP3Quran الرسمية"
      });
      existing.add(normalize(match.name));
    });

    if (typeof populateReaderReciters === "function") populateReaderReciters();
    if (typeof renderRecitersGrid === "function") renderRecitersGrid(ALL_RECITERS_DATA);
  } catch (error) {
    console.warn("تعذر تحميل القراء الإضافيين حالياً:", error);
  }
})();


// ─── توسيع قائمة المصحف المجود من مكتبة MP3Quran الرسمية ───
// لا نعرض إلا المصاحف المجودة الكاملة (114 سورة) ذات الروابط المباشرة.
(async function loadAdditionalMojawwadReciters() {
  try {
    const response = await fetch("https://mp3quran.net/api/v3/reciters?language=ar", {
      headers: { "Accept": "application/json" }
    });
    if (!response.ok) throw new Error("MP3Quran API unavailable");
    const payload = await response.json();
    const normalize = value => String(value || "")
      .replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/[\sـ]/g, "").toLowerCase();

    (payload.reciters || []).forEach(reciter => {
      const moshaf = (reciter.moshaf || []).find(item =>
        Number(item.surah_total) === 114 &&
        (Number(item.moshaf_type) === 12 || /المصحف المجود|mojawwad/i.test(item.name || "")) &&
        /^https:\/\//i.test(item.server || "")
      );
      if (!moshaf) return;

      const existing = ALL_RECITERS_DATA.find(item => normalize(item.name) === normalize(reciter.name));
      const server = moshaf.server.endsWith("/") ? moshaf.server : moshaf.server + "/";

      if (existing) {
        if (existing.supportsMojawwad !== true) {
          existing.supportsMojawwad = true;
          existing.serverMojawwad = server;
          existing.info = (existing.info || "") + " • المصحف المجود الكامل";
        } else if (!existing.serverMojawwad) {
          existing.serverMojawwad = server;
        }
        return;
      }

      ALL_RECITERS_DATA.push({
        id: `mp3quran_mjwd_${reciter.id}_${moshaf.id}`,
        name: reciter.name,
        category: "golden",
        supportsMurattal: false,
        supportsMojawwad: true,
        serverMurattal: "",
        serverMojawwad: server,
        info: "المصحف المجود الكامل برواية حفص عن عاصم من مكتبة MP3Quran الرسمية"
      });
    });

    if (typeof populateReaderReciters === "function") populateReaderReciters();
    if (typeof renderRecitersGrid === "function") renderRecitersGrid(ALL_RECITERS_DATA);
  } catch (error) {
    console.warn("تعذر تحميل القراء الإضافيين للمصحف المجود حالياً:", error);
  }
})();
// ═══════════════════════════════════════════════════════════════
// 3. البث المباشر لإذاعة القرآن الكريم من القاهرة حصرياً
// ═══════════════════════════════════════════════════════════════
const RADIO_STATIONS = [
  {
    id: "cairo",
    name: "إذاعة القرآن الكريم من القاهرة - البث المباشر الرسمي",
    description: "البث الحي المباشر الرسمي على مدار 24 ساعة بدون انقطاع من القاهرة - مصر",
    streamUrl: "https://stream.radiojar.com/8s5u5tpdtwzuv",
    fallbackUrl: "https://n08.radiojar.com/8s5u5tpdtwzuv",
    fallbackUrls: [
      "https://stream.radiojar.com/8s5u5tpdtwzuv",
      "https://n08.radiojar.com/8s5u5tpdtwzuv",
      "https://n06.radiojar.com/8s5u5tpdtwzuv",
      "https://n0c.radiojar.com/8s5u5tpdtwzuv",
      "http://stream.radiojar.com/8s5u5tpdtwzuv",
      "http://n08.radiojar.com/8s5u5tpdtwzuv"
    ],
    icon: "📻",
    badge: "بث حي مستمر"
  }
];

// ═══════════════════════════════════════════════════════════════
// 4.1. نوادر التلاوات والتسجيلات القرآنية التاريخية الخالدة لكبار القراء
// ═══════════════════════════════════════════════════════════════
const RARE_RECITATIONS_DATA = [
  // ─── إضافات موثقة من مكتبة MP3Quran ───
  {
    id: "rare_ayyub_fatiha",
    category: "ayyub",
    title: "سورة الفاتحة (تلاوة الشيخ محمد أيوب)",
    reciter: "الشيخ محمد أيوب",
    desc: "تلاوة مرتلة من المصحف المنشور على MP3Quran",
    url: "https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/001.mp3",
    badge: "تلاوة مرتلة",
    sourceTag: "تلاوات نادرة",
    versionTag: "MP3Quran",
    duration: "00:45"
  },

  // ─── الشيخ السيد متولي عبد العال: تسجيلات MP3 مباشرة ───
  {
    id: "rare_sayed_metwally_fatiha",
    category: "sayed_metwally",
    title: "سورة الفاتحة",
    reciter: "الشيخ السيد متولي عبد العال",
    desc: "تلاوة برواية حفص عن عاصم بجودة MP3",
    url: "https://archive.org/download/20231106_20231106_1654/001%20s%201%20%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%85%D8%AA%D9%88%D9%84%D9%89%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%A7%D9%84%D8%8C%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%81%D8%A7%D8%AA%D8%AD%D8%A9.mp3",
    badge: "تلاوة نادرة",
    sourceTag: "أرشيف صوتي",
    versionTag: "Archive.org",
    duration: "غير محدد"
  },
  {
    id: "rare_sayed_metwally_yusuf",
    category: "sayed_metwally",
    title: "سورة يوسف",
    reciter: "الشيخ السيد متولي عبد العال",
    desc: "تلاوة برواية حفص عن عاصم بجودة MP3",
    url: "https://archive.org/download/20231106_20231106_1654/012%20s%2012%20%D8%A7%D9%84%D8%AA%D9%84%D8%A7%D9%88%D8%A9%20%D8%A7%D9%84%D8%B4%D9%87%D9%8A%D8%B1%D8%A9%20%20%D8%A7%D9%84%D9%85%D9%86%D8%AA%D8%B8%D8%B1%D8%A9%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D9%8A%D9%88%D8%B3%D9%81%20%20%D9%84%D9%84%D8%B5%D9%88%D8%AA%20%D8%A7%D9%84%D8%B1%D8%A8%D8%A7%D9%86%D9%8A%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%85%D8%AA%D9%88%D9%84%D9%8A%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%A7%D9%84%20%20%D9%86%D8%B3%D8%AE%D8%A9%20%D9%86%D9%82%D9%8A%D8%A9%20%D8%AC%D8%AF%D8%A7%F0%9F%91%8C.mp3",
    badge: "تلاوة نادرة",
    sourceTag: "Archive.org",
    versionTag: "أرشيف صوتي مباشر",
    duration: "غير محدد"
  },
  {
    id: "rare_sayed_metwally_baqara_hussein",
    category: "sayed_metwally",
    title: "سورة البقرة – قرآن الفجر من مسجد الإمام الحسين (2014)",
    reciter: "الشيخ السيد متولي عبد العال",
    desc: "تسجيل فجر من مسجد الإمام الحسين رضي الله عنه، 2 يوليو 2014",
    url: "https://archive.org/download/20231106_20231106_1654/002%20s%202%20%20%D8%A7%D9%84%D8%A8%D9%82%D8%B1%D8%A9%20%20%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%85%D8%AA%D9%88%D9%84%D9%8A%20%D9%82%D8%B1%D8%A2%D9%86%20%D8%A7%D9%84%D9%81%D8%AC%D8%B1%20%D9%85%D9%86%20%D9%85%D8%B3%D8%AC%D8%AF%20%D8%A7%D9%84%D8%A7%D9%85%D8%A7%D9%85%20%D8%A7%D9%84%D8%AD%D8%B3%D9%8A%D9%86%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87%202%3D7%3D2014.mp3",
    badge: "تسجيل فجر",
    sourceTag: "أرشيف أبو تيام على Archive.org",
    versionTag: "Archive.org",
    duration: "غير محدد"
  },


  // ─── 1. الشيخ محمد صديق المنشاوي (تسجيلات ونوادر خارجية خاشعة) ───
  {
    id: "rare_minshawi_hashr",
    category: "minshawi",
    title: "سورة الحشر",
    reciter: "الشيخ محمد صديق المنشاوي",
    desc: "تلاوة من المصحف المجود للشيخ محمد صديق المنشاوي.",
    url: "https://server10.mp3quran.net/minsh_mjwd/059.mp3",
    badge: "مختارات من المصحف المجود",
    sourceTag: "مكتبة التلاوات",
    versionTag: "رابط صوتي مباشر",
    lyricsQuote: "لَوْ أَنزَلْنَا هَٰذَا الْقُرْآنَ عَلَىٰ جَبَلٍ لَّرَأَيْتَهُ خَاشِعًا مُّتَصَدِّعًا مِّنْ خَشْيَةِ اللَّهِ ۚ وَتِلْكَ الْأَمْثَالُ نَضْرِبُهَا لِلنَّاسِ لَعَلَّهُمْ يَتَفَكَّرُونَ"
  },
  {
    id: "rare_minshawi_yusuf",
    category: "minshawi",
    title: "سورة يوسف",
    reciter: "الشيخ محمد صديق المنشاوي",
    desc: "تلاوة مجودة للشيخ محمد صديق المنشاوي من المصحف المجود.",
    url: "https://server10.mp3quran.net/minsh_mjwd/012.mp3",
    badge: "مختارات من المصحف المجود",
    sourceTag: "مكتبة التلاوات",
    versionTag: "رابط صوتي مباشر",
    lyricsQuote: "نَحْنُ نَقُصُّ عَلَيْكَ أَحْسَنَ الْقَصَصِ بِمَا أَوْحَيْنَا إِلَيْكَ هَٰذَا الْقُرْآنَ وَإِن كُنتَ مِن قَبْلِهِ لَمِنَ الْغَافِلِينَ"
  },
  {
    id: "rare_minshawi_shuara",
    category: "minshawi",
    title: "سورة الشعراء",
    reciter: "الشيخ محمد صديق المنشاوي",
    desc: "تلاوة مجودة للشيخ محمد صديق المنشاوي من المصحف المجود.",
    url: "https://server10.mp3quran.net/minsh_mjwd/026.mp3",
    badge: "مختارات من المصحف المجود",
    sourceTag: "مكتبة التلاوات",
    versionTag: "رابط صوتي مباشر",
    lyricsQuote: "وَإِنَّهُ لَتَنزِيلُ رَبِّ الْعَالَمِينَ ۝ نَزَلَ بِهِ الرُّوحُ الْأَمِينُ ۝ عَلَىٰ قَلْبِكَ لِتَكُونَ مِنَ الْمُنذِرِينَ ۝ بِلِسَانٍ عَرَبِيٍّ مُّبِينٍ"
  },
  {
    id: "rare_minshawi_rahman",
    category: "minshawi",
    title: "سورة الرحمن",
    reciter: "الشيخ محمد صديق المنشاوي",
    desc: "تلاوة مجودة للشيخ محمد صديق المنشاوي من المصحف المجود.",
    url: "https://server10.mp3quran.net/minsh_mjwd/055.mp3",
    badge: "مختارات من المصحف المجود",
    sourceTag: "مكتبة التلاوات",
    versionTag: "رابط صوتي مباشر",
    lyricsQuote: "الرَّحْمَٰنُ ۝ عَلَّمَ الْقُرْآنَ ۝ خَلَقَ الْإِنسَانَ ۝ عَلَّمَهُ الْبَيَانَ ۝ الشَّمْسُ وَالْقَمَرُ بِحُسْبَانٍ"
  },

  // ─── 2. الشيخ كامل يوسف البهتيمي (نوادر التلاوات والمحافل) ───
  {
    id: "rare_bahtimi_maryam",
    category: "bahtimi",
    title: "سورة مريم (محفل الجامع الأزهر الشريف كامل 1963)",
    reciter: "الشيخ كامل يوسف البهتيمي",
    desc: "سلطان التلاوة القرآنية في أروع تجلياته الصوتية والمقامية برحاب الجامع الأزهر",
    url: "https://dn711107.ca.archive.org/0/items/way2sona_20160405_2216/030-_2.mp3",
    badge: "محفل الجامع الأزهر",
    sourceTag: "نوادر التلاوات",
    versionTag: "تسجيل أصلي نادر",
    duration: "45:30",
    lyricsQuote: "كهيعص ۝ ذِكْرُ رَحْمَتِ رَبِّكَ عَبْدَهُ زَكَرِيَّا ۝ إِذْ نَادَىٰ رَبَّهُ نِدَاءً خَفِيًّا"
  },
  {
    id: "rare_bahtimi_isra",
    category: "bahtimi",
    title: "سورة الإسراء (محفل الجامع الأزهر النادر)",
    reciter: "الشيخ كامل يوسف البهتيمي",
    desc: "وقضى ربك ألا تعبدوا إلا إياه.. تلاوة شجية من نفحات الرعيل الأول المخلص بالجامع الأزهر",
    url: "https://dn711107.ca.archive.org/0/items/way2sona_20160405_2216/006-_2.mp3",
    badge: "محفل الجامع الأزهر",
    sourceTag: "نوادر التلاوات",
    versionTag: "تسجيل أصلي نادر",
    duration: "41:15",
    lyricsQuote: "وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا ۚ إِمَّا يَبْلُغَنَّ عِندَكَ الْكِبَرَ أَحَدُهُمَا أَوْ كِلَاهُمَا فَلَا تَقُل لَّهُمَا أُفٍّ وَلَا تَنْهَرْهُمَا"
  },

  // ─── 3. الشيخ عبد الباسط عبد الصمد (نوادر المقامات والمحافل الخارجية) ───
  {
    id: "rare_basit_aqsa_isra",
    category: "basit",
    title: "سورة الإسراء (محفل المسجد الأقصى المبارك 1964)",
    reciter: "الشيخ عبد الباسط عبد الصمد",
    desc: "سبحان الذي أسرى بعبده ليلاً من المسجد الحرام إلى المسجد الأقصى.. أعظم محفل تاريخي للشيخ بالأقصى",
    url: "https://dn710704.ca.archive.org/0/items/khaled_alridwany_201707/%D8%A7%D9%84%D8%A7%D8%B3%D8%B1%D8%A7%D8%A1%20%D8%AA%D9%84%D8%A7%D9%88%D8%A9%202%20%D8%A7%D9%84%D9%85%D8%B3%D8%AC%D8%AF%20%D8%A7%D9%84%D8%A7%D9%82%D8%B5%D9%89%201964.mp3",
    badge: "نوادر المسجد الأقصى",
    sourceTag: "نوادر التلاوات",
    versionTag: "تسجيل أصلي نادر",
    duration: "34:20",
    lyricsQuote: "سُبْحَانَ الَّذِي أَسْرَىٰ بِعَبْدِهِ لَيْلًا مِّنَ الْمَسْجِدِ الْحَرَامِ إِلَى الْمَسْجِدِ الْأَقْصَى الَّذِي بَارَكْنَا حَوْلَهُ لِنُرِيَهُ مِنْ آيَاتِنَا"
  },
  {
    id: "rare_basit_aqsa_yusuf",
    category: "basit",
    title: "سورة يوسف وقصار السور (محفل المسجد الأقصى)",
    reciter: "الشيخ عبد الباسط عبد الصمد",
    desc: "تسجيل تاريخي مهيب من رحاب القدس الشريف بأعلى درجات السلطنة والتجويد",
    url: "https://ia800803.us.archive.org/27/items/khaled_alridwany_201707/%D9%8A%D9%88%D8%B3%D9%81%20-%20%D8%A7%D9%84%D9%85%D8%B3%D8%AC%D8%AF%20%D8%A7%D9%84%D8%A3%D9%82%D8%B5%D9%89.mp3",
    badge: "نوادر المسجد الأقصى",
    sourceTag: "نوادر التلاوات",
    versionTag: "تسجيل أصلي نادر",
    duration: "42:15",
    lyricsQuote: "إِذْ قَالَ يُوسُفُ لِأَبِيهِ يَا أَبَتِ إِنِّي رَأَيْتُ أَحَدَ عَشَرَ كَوْكَبًا وَالشَّمْسَ وَالْقَمَرَ رَأَيْتُهُمْ لِي سَاجِدِينَ"
  },
  {
    id: "rare_basit_aqsa_qamar",
    category: "basit",
    title: "سورة القمر والرحمن وقصار السور (المسجد الأقصى)",
    reciter: "الشيخ عبد الباسط عبد الصمد",
    desc: "اقتربت الساعة وانشق القمر.. من أندر تسجيلات الشيخ التاريخية بالقدس الشريف",
    url: "https://dn710704.ca.archive.org/0/items/khaled_alridwany_201707/%D8%A7%D9%84%D9%82%D9%85%D8%B1%20%D9%88%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D9%88%D8%A7%D9%84%D8%A8%D9%84%D8%AF%20%D9%88%D8%A7%D9%84%D8%B4%D9%85%D8%B3%20%D9%88%D8%A7%D9%84%D8%AA%D9%8A%D9%86%20%D9%88%D8%A7%D9%84%D9%86%D8%B5%D8%B1%20-%20%D8%A7%D9%84%D9%85%D8%B3%D8%AC%D8%AF%20%D8%A7%D9%84%D8%A3%D9%82%D8%B5%D9%89.mp3",
    badge: "نوادر المسجد الأقصى",
    sourceTag: "نوادر التلاوات",
    versionTag: "تسجيل أصلي نادر",
    duration: "38:40",
    lyricsQuote: "اقْتَرَبَتِ السَّاعَةُ وَانشَقَّ الْقَمَرُ ۝ وَإِن يَرَوْا آيَةً يُعْرِضُوا وَيَقُولُوا سِحْرٌ مُّسْتَمِرٌّ"
  },
  {
    id: "rare_basit_umayyad_maryam",
    category: "basit",
    title: "سورة مريم",
    reciter: "الشيخ عبد الباسط عبد الصمد",
    desc: "تلاوة مجودة للشيخ عبد الباسط عبد الصمد.",
    url: "https://server7.mp3quran.net/basit_mjwd/019.mp3",
    badge: "مختارات من المصحف المجود",
    sourceTag: "مكتبة التلاوات",
    versionTag: "رابط صوتي مباشر",
    lyricsQuote: "قَالَ كَذَٰلِكِ قَالَ رَبُّكِ هُوَ عَلَيَّ هَيِّنٌ ۖ وَلِنَجْعَلَهُ آيَةً لِّلنَّاسِ وَرَحْمَةً مِّنَّا ۚ وَكَانَ أَمْرًا مَّقْضِيًّا"
  },
  {
    id: "rare_basit_hajj",
    category: "basit",
    title: "سورة الحج",
    reciter: "الشيخ عبد الباسط عبد الصمد",
    desc: "تلاوة مجودة للشيخ عبد الباسط عبد الصمد.",
    url: "https://server7.mp3quran.net/basit_mjwd/022.mp3",
    badge: "مختارات من المصحف المجود",
    sourceTag: "مكتبة التلاوات",
    versionTag: "رابط صوتي مباشر",
    lyricsQuote: "يَا أَيُّهَا النَّاسُ اتَّقُوا رَبَّكُمْ ۚ إِنَّ زَلْزَلَةَ السَّاعَةِ شَيْءٌ عَظِيمٌ"
  },

  // ─── 4. الشيخ مصطفى إسماعيل (محافل قصر عابدين والجامع الأزهر) ───
  {
    id: "rare_mustafa_abdeen_hajj",
    category: "mustafa",
    title: "سورة الحج",
    reciter: "الشيخ مصطفى إسماعيل",
    desc: "تلاوة للشيخ مصطفى إسماعيل من المصحف المرتل المنشور.",
    url: "https://cdn.mp3quran.net/audio/mustafa-ismail/r1/022.mp3",
    badge: "تلاوة مرتلة",
    sourceTag: "مكتبة التلاوات",
    versionTag: "رابط صوتي مباشر",
    lyricsQuote: "وَأَذِّن فِي النَّاسِ بِالْحَجِّ يَأْتُوكَ رِجَالًا وَعَلَىٰ كُلِّ ضَامِرٍ يَأْتِينَ مِن كُلِّ فَجٍّ عَمِيقٍ"
  },
  {
    id: "rare_mustafa_maryam",
    category: "mustafa",
    title: "سورة مريم",
    reciter: "الشيخ مصطفى إسماعيل",
    desc: "تلاوة للشيخ مصطفى إسماعيل من المصحف المرتل المنشور.",
    url: "https://cdn.mp3quran.net/audio/mustafa-ismail/r1/019.mp3",
    badge: "تلاوة مرتلة",
    sourceTag: "مكتبة التلاوات",
    versionTag: "رابط صوتي مباشر",
    lyricsQuote: "فَأَتَتْ بِهِ قَوْمَهَا تَحْمِلُهُ ۖ قَالُوا يَا مَرْيَمُ لَقَدْ جِئْتِ شَيْئًا فَرِيًّا"
  },
  {
    id: "rare_mustafa_fatir",
    category: "mustafa",
    title: "سورة فاطر",
    reciter: "الشيخ مصطفى إسماعيل",
    desc: "تلاوة للشيخ مصطفى إسماعيل من المصحف المرتل المنشور.",
    url: "https://server8.mp3quran.net/mustafa/035.mp3",
    badge: "تلاوة مرتلة",
    sourceTag: "مكتبة التلاوات",
    versionTag: "رابط صوتي مباشر",
    lyricsQuote: "الْحَمْدُ لِلَّهِ فَاطِرِ السَّمَاوَاتِ وَالْأَرْضِ جَاعِلِ الْمَلَائِكَةِ رُسُلًا أُولِي أَجْنِحَةٍ مَّثْنَىٰ وَثُلَاثَ وَرُبَاعَ"
  },

  // ─── 5. الشيخ محمد رفعت (قيثارة السماء الخالدة) ───
  {
    id: "rare_refat_kahf",
    category: "refat",
    title: "سورة الكهف",
    reciter: "الشيخ محمد رفعت",
    desc: "تلاوة للشيخ محمد رفعت من المكتبة الصوتية المتاحة.",
    url: "https://cdn.mp3quran.net/audio/muhammad-refaat/r1/018.mp3",
    badge: "تلاوة قرآنية",
    sourceTag: "مكتبة التلاوات",
    versionTag: "رابط صوتي مباشر",
    lyricsQuote: "الْحَمْدُ لِلَّهِ الَّذِي أَنزَلَ عَلَىٰ عَبْدِهِ الْكِتَابَ وَلَمْ يَجْعَل لَّهُ عِوَجًا ۜ قَيِّمًا لِّيُنذِرَ بَأْسًا شَدِيدًا مِّن لَّدُنْهُ"
  },
  {
    id: "rare_refat_maryam",
    category: "refat",
    title: "سورة مريم",
    reciter: "الشيخ محمد رفعت",
    desc: "تلاوة للشيخ محمد رفعت من المكتبة الصوتية المتاحة.",
    url: "https://cdn.mp3quran.net/audio/muhammad-refaat/r1/019.mp3",
    badge: "تلاوة قرآنية",
    sourceTag: "مكتبة التلاوات",
    versionTag: "رابط صوتي مباشر",
    lyricsQuote: "كهيعص ۝ ذِكْرُ رَحْمَتِ رَبِّكَ عَبْدَهُ زَكَرِيَّا ۝ إِذْ نَادَىٰ رَبَّهُ نِدَاءً خَفِيًّا ۝ قَالَ رَبِّ إِنِّي وَهَنَ الْعَظْمُ مِنِّي"
  },
  {
    id: "rare_refat_yusuf",
    category: "refat",
    title: "سورة يوسف",
    reciter: "الشيخ محمد رفعت",
    desc: "تلاوة للشيخ محمد رفعت من المكتبة الصوتية المتاحة.",
    url: "https://cdn.mp3quran.net/audio/muhammad-refaat/r1/012.mp3",
    badge: "تلاوة قرآنية",
    sourceTag: "مكتبة التلاوات",
    versionTag: "رابط صوتي مباشر",
    lyricsQuote: "إِذْ قَالَ يُوسُفُ لِأَبِيهِ يَا أَبَتِ إِنِّي رَأَيْتُ أَحَدَ عَشَرَ كَوْكَبًا وَالشَّمْسَ وَالْقَمَرَ رَأَيْتُهُمْ لِي سَاجِدِينَ"
  },
  {
    id: "rare_refat_rahman",
    category: "refat",
    title: "سورة الرحمن",
    reciter: "الشيخ محمد رفعت",
    desc: "تلاوة للشيخ محمد رفعت من المكتبة الصوتية المتاحة.",
    url: "https://cdn.mp3quran.net/audio/muhammad-refaat/r1/055.mp3",
    badge: "تلاوة قرآنية",
    sourceTag: "مكتبة التلاوات",
    versionTag: "رابط صوتي مباشر",
    lyricsQuote: "فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ ۝ خَلَقَ الْإِنسَانَ مِن صَلْصَالٍ كَالْفَخَّارِ ۝ وَخَلَقَ الْجَانَّ مِن مَّارِجٍ مِّن نَّارٍ"
  },
  {
    id: "rare_refat_qisar",
    category: "refat",
    title: "سورة الضحى",
    reciter: "الشيخ محمد رفعت",
    desc: "تلاوة للشيخ محمد رفعت من المكتبة الصوتية المتاحة؛ يُرجى مراجعة نطاق المقطع عند التشغيل.",
    url: "https://cdn.mp3quran.net/audio/muhammad-refaat/r1/093.mp3",
    badge: "تلاوة قرآنية",
    sourceTag: "مكتبة التلاوات",
    versionTag: "رابط صوتي مباشر",
    lyricsQuote: "وَالضُّحَىٰ ۝ وَاللَّيْلِ إِذَا سَجَىٰ ۝ مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ ۝ وَلَلْآخِرَةُ خَيْرٌ لَّكَ مِنَ الْأُولَىٰ"
  },

  // ─── 6. الشيخ محمود علي البنا (نوادر محافل القاهرة والإسكندرية) ───
  {
    id: "rare_banna_maryam",
    category: "banna",
    title: "سورة مريم",
    reciter: "الشيخ محمود علي البنا",
    desc: "تلاوة مجودة للشيخ محمود علي البنا.",
    url: "https://server8.mp3quran.net/bna_mjwd/019.mp3",
    badge: "مختارات من المصحف المجود",
    sourceTag: "مكتبة التلاوات",
    versionTag: "رابط صوتي مباشر",
    lyricsQuote: "وَاذْكُرْ فِي الْكِتَابِ مَرْيَمَ إِذِ انتَبَذَتْ مِنْ أَهْلِهَا مَكَانًا شَرْقِيًّا"
  },
  {
    id: "rare_banna_ibrahim",
    category: "banna",
    title: "سورة إبراهيم",
    reciter: "الشيخ محمود علي البنا",
    desc: "تلاوة مجودة للشيخ محمود علي البنا.",
    url: "https://server8.mp3quran.net/bna_mjwd/014.mp3",
    badge: "مختارات من المصحف المجود",
    sourceTag: "مكتبة التلاوات",
    versionTag: "رابط صوتي مباشر",
    lyricsQuote: "أَلَمْ تَرَ كَيْفَ ضَرَبَ اللَّهُ مَثَلًا كَلِمَةً طَيِّبَةً كَشَجَرَةٍ طَيِّبَةٍ أَصْلُهَا ثَابِتٌ وَفَرْعُهَا فِي السَّمَاءِ"
  },

  // ─── 7. الشيخ محمد سلامة (شيخ القراء وأستاذ الأجيال) ───
  {
    id: "rare_salama_nahl",
    category: "salama",
    title: "سورة النحل (محفل خارجي عالي الجودة)",
    reciter: "الشيخ محمد سلامة",
    desc: "شيخ القراء وأستاذ عمالقة التلاوة في تسجيل تاريخي نادر يحفظ عبق الزمان الجميل",
    url: "https://dn710003.ca.archive.org/0/items/20240312_20240312_0307/016%20%20%20%2016%20%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B3%D9%84%D8%A7%D9%85%D8%A9%20_..%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%86%D8%AD%D9%84%20%D9%85%D8%AD%D9%81%D9%84%20%D8%AE%D8%A7%D8%B1%D8%AC%D9%8A%20%D8%AC%D9%88%D8%AF%D8%A9%20%D8%B9%D8%A7%D9%84%D9%8A%D8%A9%20%20%D9%84%D8%A3%D9%88%D9%84%20%D9%85%D8%B1%D8%A9%20HD.mp3",
    badge: "شيخ المقارئ",
    sourceTag: "نوادر التلاوات",
    versionTag: "تسجيل أصلي نادر",
    duration: "1:05:45",
    lyricsQuote: "أَتَىٰ أَمْرُ اللَّهِ فَلَا تَسْتَعْجِلُوهُ ۚ سُبْحَانَهُ وَتَعَالَىٰ عَمَّا يُشْرِكُونَ"
  },
  {
    id: "rare_salama_anbiya",
    category: "salama",
    title: "سورة الأنبياء (محفل 1956 التاريخي الخالد)",
    reciter: "الشيخ محمد سلامة",
    desc: "اقترب للناس حسابهم وهم في غفلة معرضون.. تفاعل مذهل مع الجماهير وأداء أسطوري نادر",
    url: "https://dn710003.ca.archive.org/0/items/20240312_20240312_0307/021%20%20%20%2021%20%20%D9%85%D8%AD%D9%85%D9%80%D8%AF%20%D8%B3%D9%80%D9%84%D8%A7%D9%85%D9%80%D8%A9%20%20%D8%A7%D9%84%D8%A7%D9%86%D8%A8%D9%8A%D9%80%D9%80%D9%80%D8%A7%D8%A1%20%20%D8%AA%D9%80%D9%84%D8%A7%D9%88%D8%A9%20%D9%86%D9%80%D8%A7%D8%AF%D8%B1%D8%A9%20%D9%85%D9%80%D8%B9%20%D8%AA%D9%81%D9%80%D8%A7%D8%B9%D9%80%D9%84%20%D8%A7%D9%84%D8%AC%D9%85%D9%87%D9%80%D9%88%D8%B1%20%D8%B1%D8%A7%D8%A6%D8%B9%D9%80%D9%80%D8%A9%20%D8%B9%D8%A7%D9%85%201956%D9%85%20!!%20%D8%AC%D9%88%D8%AF%D8%A9%20%D8%B9%D8%A7%D9%84%D9%8A%D8%A9%20HD.mp3",
    badge: "محفل 1956",
    sourceTag: "نوادر التلاوات",
    versionTag: "تسجيل أصلي نادر",
    duration: "56:20",
    lyricsQuote: "اقْتَرَبَ لِلنَّاسِ حِسَابُهُمْ وَهُمْ فِي غَفْلَةٍ مُّعْرِضُونَ ۝ مَا يَأْتِيهِم مِّن ذِكْرٍ مِّن رَّبِّهِم مُّحْدَثٍ إِلَّا اسْتَمَعُوهُ وَهُمْ يَلْعَبُونَ"
  },

  // ─── 8. الشيخ علي جابر (تسجيلات الحرم المكي الشريف التاريخية) ───
  {
    id: "rare_jaber_haram_rahman",
    category: "jaber",
    title: "سورة الرحمن",
    reciter: "الشيخ علي جابر",
    desc: "تلاوة للشيخ علي جابر من المكتبة الصوتية المتاحة.",
    url: "https://cdn.mp3quran.net/audio/ali-jaber/r1/055.mp3",
    badge: "تلاوة قرآنية",
    sourceTag: "مكتبة التلاوات",
    versionTag: "رابط صوتي مباشر",
    lyricsQuote: "كُلُّ مَنْ عَلَيْهَا فَانٍ ۝ وَيَبْقَىٰ وَجْهُ رَبِّكَ ذُو الْجَلَالِ وَالْإِكْرَامِ"
  },
  {
    id: "rare_jaber_haram_qiyamah",
    category: "jaber",
    title: "سورة القيامة",
    reciter: "الشيخ علي جابر",
    desc: "تلاوة للشيخ علي جابر من المكتبة الصوتية المتاحة؛ قد يتضمن الملف سورًا إضافية.",
    url: "https://cdn.mp3quran.net/audio/ali-jaber/r1/075.mp3",
    badge: "تلاوة قرآنية",
    sourceTag: "مكتبة التلاوات",
    versionTag: "رابط صوتي مباشر",
    lyricsQuote: "لَا أُقْسِمُ بِيَوْمِ الْقِيَامَةِ ۝ وَلَا أُقْسِمُ بِالنَّفْسِ اللَّوَّامَةِ ۝ أَيَحْسَبُ الْإِنسَانُ أَلَّن نَّجْمَعَ عِظَامَهُ"
  },

  // ─── إضافات أرشيفية موثقة: تسجيلات المنشاوي من إذاعة ليبيا ───
  {
    id: "rare_minshawi_libya_anaam",
    category: "minshawi",
    title: "سورة الأنعام (12–45) – تسجيل إذاعة ليبيا",
    reciter: "الشيخ محمد صديق المنشاوي",
    desc: "تسجيل خارجي من مجموعة تلاوات المنشاوي المسجلة لإذاعة ليبيا للقرآن الكريم",
    url: "https://archive.org/download/AlminshawiLibyaAlAnam1245/alminshawi-libya--al-ana'm-(12-45).mp3",
    badge: "إذاعة ليبيا",
    sourceTag: "نوادر التلاوات",
    versionTag: "تسجيل خارجي أرشيفي"
  },
  {
    id: "rare_minshawi_libya_anfal",
    category: "minshawi",
    title: "سورة الأنفال (1–28) – تسجيل إذاعة ليبيا",
    reciter: "الشيخ محمد صديق المنشاوي",
    desc: "من التسجيلات الخارجية المحفوظة للشيخ بإذاعة ليبيا للقرآن الكريم",
    url: "https://archive.org/download/AlminshawiLibyaAlAnam1245/alminshawi-libya--al-anfal-(1-28).mp3",
    badge: "إذاعة ليبيا",
    sourceTag: "نوادر التلاوات",
    versionTag: "تسجيل خارجي أرشيفي"
  },
  {
    id: "rare_minshawi_libya_imran",
    category: "minshawi",
    title: "سورة آل عمران (169–194) – تسجيل خارجي",
    reciter: "الشيخ محمد صديق المنشاوي",
    desc: "تلاوة من أرشيف التسجيلات الخارجية للمنشاوي من إذاعة ليبيا",
    url: "https://archive.org/download/AlminshawiLibyaAlAnam1245/alminshawi-libya--al-imran-(169-194).mp3",
    badge: "تسجيل خارجي",
    sourceTag: "نوادر التلاوات",
    versionTag: "تسجيل أرشيفي"
  },
  // ─── نوادر الابتهال للشيخ محمد عمران ───
  {
    id: "rare_omran_lotf",
    category: "omran_fayoumi",
    title: "فكم لله من لطف خفي",
    reciter: "الشيخ محمد عمران",
    desc: "ابتهال تراثي من التسجيلات الأرشيفية للشيخ محمد عمران",
    url: "https://dn720700.ca.archive.org/0/items/3emran_20250909/17%20%D9%81%D9%83%D9%85%20%D9%84%D9%84%D9%87%20%D9%85%D9%86%20%D9%84%D8%B7%D9%81%20%D8%AE%D9%81%D9%8A.mp3",
    badge: "نوادر الابتهال",
    sourceTag: "نوادر التلاوات",
    versionTag: "تسجيل أرشيفي",
    duration: "14:10"
  },
  {
    id: "rare_omran_sayed_kawnayn",
    category: "omran_fayoumi",
    title: "يا سيد الكونين يا علم الهدى",
    reciter: "الشيخ محمد عمران",
    desc: "مديح نبوي نادر بصوت الشيخ محمد عمران",
    url: "https://ia600506.us.archive.org/19/items/20230916_20230916_0318/008%20%20%D9%8A%D8%A7%20%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D9%88%D8%A7%D8%AF%D8%B1%20%20%D9%81%D9%8A%D8%AF%D9%8A%D9%88%20%D9%84%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B9%D9%85%D8%B1%D8%A7%D9%86%20%D8%A7%D8%A8%D8%AA%D9%87%D8%A7%D9%84%20%D9%86%D8%A7%D8%AF%D8%B1%20%D9%8A%D8%A7%D8%B3%D9%8A%D8%AF%20%D8%A7%D9%84%D9%83%D9%88%D9%86%D9%8A%D9%86%20%D8%B9%D8%A7%D9%85%201993%20%D8%B1%D9%88%D8%A7%D8%A6%D8%B9%20%D9%88%D9%86%D9%88%D8%A7%D8%AF%D8%B1.mp3",
    badge: "مديح نبوي",
    sourceTag: "نوادر التلاوات",
    versionTag: "تسجيل أرشيفي",
    duration: "10:25"
  },
  {
    id: "rare_omran_adrikna",
    category: "omran_fayoumi",
    title: "قصدت باب الرجا – أدركنا يا رسول الله",
    reciter: "الشيخ محمد عمران",
    desc: "ابتهال في الشوق والرجاء من تراث الشيخ",
    url: "https://dn720700.ca.archive.org/0/items/3emran_20250909/21%20%D9%82%D8%B5%D8%AF%D8%AA%20%D8%A8%D8%A7%D8%A8%20%D8%A7%D9%84%D8%B1%D8%AC%D8%A7.mp3",
    badge: "شوق ورجاء",
    sourceTag: "نوادر التلاوات",
    versionTag: "تسجيل أرشيفي",
    duration: "09:40"
  },

  // استعادة تلاوات السيد متولي والمنشاوي من سجل Git السابق
    {
      id: "rare_sayed_metwally_ya_maryam",
      category: "sayed_metwally",
      title: "قالوا يا مريم لقد جئت شيئًا فريًا – سورة مريم",
      reciter: "الشيخ السيد متولي عبدالعال",
      desc: "تلاوة نادرة برواية حفص عن عاصم، النسخة الأصلية، 3:13",
      url: "https://tilawah.net/audios/alsyd-mtoly-aabdalaaal-kaloa-ymrym-lkd-gyt-shya-frya-42128/download?original=1",
      badge: "تلاوة نادرة",
      sourceTag: "شبكة تلاوة",
      versionTag: "MP3 مباشر",
      duration: "03:13"
    },

  // ─── تسجيلات مرئية نادرة من القناة الرسمية للشيخ عبد الباسط ───
  {
    id: "rare_basit_shafii_1976_video",
    category: "basit",
    title: "القيامة والغاشية والأذان – جامع الإمام الشافعي (1976)",
    reciter: "الشيخ عبد الباسط عبد الصمد",
    desc: "تسجيل تاريخي من جامع الإمام الشافعي؛ تشغيل داخل المجلس عبر YouTube من القناة الرسمية.",
    url: "https://www.youtube.com/watch?v=hyIY5Uk5FmU",
    youtubeId: "hyIY5Uk5FmU",
    badge: "تسجيل تاريخي – 1976",
    sourceTag: "القناة الرسمية على YouTube",
    versionTag: "فيديو موثق",
    duration: "غير محدد"
  },
  {
    id: "rare_basit_1956_mosque_video",
    category: "basit",
    title: "تلاوة نادرة من عام 1956 – القمر والرحمن وقصار السور",
    reciter: "الشيخ عبد الباسط عبد الصمد",
    desc: "تسجيل قديم من أحد المساجد عام 1956، منشور على القناة الرسمية للشيخ.",
    url: "https://www.youtube.com/watch?v=ykc-eMPiDZo",
    youtubeId: "ykc-eMPiDZo",
    badge: "تسجيل نادر – 1956",
    sourceTag: "القناة الرسمية على YouTube",
    versionTag: "فيديو موثق",
    duration: "غير محدد"
  },


  // ─── نوادر المنشاوي من أرشيف الحفلات المصرية على Internet Archive ───
  {
    id: "rare_minshawi_shuara_salama_1956",
    category: "minshawi",
    title: "الشعراء والفجر – مسجد سلامة الراضي (1956)",
    reciter: "الشيخ محمد صديق المنشاوي",
    desc: "تسجيل حفلة للشيخ من مسجد سلامة الراضي، كما ورد في فهرس التسجيلات.",
    url: "https://www.archive.org/download/Menshawy-1/Egypt/Egypt004.mp3",
    badge: "مسجد سلامة الراضي – 1956",
    sourceTag: "أرشيف حفلات المنشاوي – Internet Archive",
    versionTag: "Archive.org",
    duration: "غير محدد"
  },
  {
    id: "rare_minshawi_nahl_hussein_1969",
    category: "minshawi",
    title: "سورة النحل – مسجد الحسين (1969)",
    reciter: "الشيخ محمد صديق المنشاوي",
    desc: "تسجيل كامل من مسجد الحسين عام 1969 وفق عنوان الفهرس.",
    url: "https://www.archive.org/download/Menshawy-1/Egypt/Egypt006.mp3",
    badge: "مسجد الحسين – 1969",
    sourceTag: "أرشيف حفلات المنشاوي – Internet Archive",
    versionTag: "Archive.org",
    duration: "غير محدد"
  },
  {
    id: "rare_minshawi_hashr_asuit",
    category: "minshawi",
    title: "الحشر وقصار السور – أسيوط",
    reciter: "الشيخ محمد صديق المنشاوي",
    desc: "تسجيل أرشيفي مصنف ضمن حفلات الشيخ في أسيوط.",
    url: "https://www.archive.org/download/Menshawy-1/Egypt/Egypt018.mp3",
    badge: "تسجيل أسيوط",
    sourceTag: "أرشيف حفلات المنشاوي – Internet Archive",
    versionTag: "Archive.org",
    duration: "غير محدد"
  },
  {
    id: "rare_minshawi_qasas_zamalek_1967",
    category: "minshawi",
    title: "القصص والرحمن – صلاة الجمعة بالزمالك (1967)",
    reciter: "الشيخ محمد صديق المنشاوي",
    desc: "تسجيل من حي الزمالك بالقاهرة خلال صلاة الجمعة عام 1967.",
    url: "https://www.archive.org/download/Menshawy-1/Egypt/Egypt039.mp3",
    badge: "الزمالك – 1967",
    sourceTag: "أرشيف حفلات المنشاوي – Internet Archive",
    versionTag: "Archive.org",
    duration: "غير محدد"
  },



  // ─── مجموعات أرشيفية موثقة لشعيشع ومصطفى إسماعيل (فتح المصدر الخارجي) ───
  {
    id: "rare_shishaa_archive_collection",
    category: "shishaa",
    title: "حفلات وتلاوات نادرة – مجموعة أرشيفية",
    reciter: "الشيخ أبو العينين شعيشع",
    desc: "مجموعة تضم حفلات مجودة وتسجيلات نادرة؛ صفحة المصدر تعرض الملفات المتاحة للاستماع والتحميل.",
    externalUrl: "https://archive.org/details/aboelenensheashaamahfya",
    badge: "مجموعة حفلات أرشيفية",
    sourceTag: "Internet Archive",
    versionTag: "صفحة مصدر أرشيفية",
    duration: "مجموعة تسجيلات"
  },
  {
    id: "rare_shishaa_radio_227_collection",
    category: "shishaa",
    title: "المصحف المجود الإذاعي – 227 تلاوة",
    reciter: "الشيخ أبو العينين شعيشع",
    desc: "مجموعة أرشيفية تضم 227 تلاوة مجودة إذاعية؛ افتح صفحة المصدر لاختيار الملف المتاح.",
    externalUrl: "https://archive.org/details/SHESHAARADIOM3RAJ",
    badge: "227 تلاوة إذاعية",
    sourceTag: "Internet Archive",
    versionTag: "صفحة مصدر أرشيفية",
    duration: "مجموعة تسجيلات"
  },
  {
    id: "rare_mustafa_archive_collection",
    category: "mustafa",
    title: "50 تسجيلًا نادرًا بجودة عالية – حفلات قرآنية",
    reciter: "الشيخ مصطفى إسماعيل",
    desc: "مجموعة أرشيفية من 50 تسجيلًا؛ صفحة المصدر تتيح فتح قائمة الملفات واختيار التسجيل.",
    externalUrl: "https://archive.org/details/way2sona_20160405_2121",
    badge: "50 تسجيلًا – أرشيف",
    sourceTag: "شبكة الكعبة / Internet Archive",
    versionTag: "صفحة مصدر أرشيفية",
    duration: "مجموعة تسجيلات"
  },

  // ─── فهارس رسمية إضافية للشيخ محمد صديق المنشاوي ───
  {
    id: "rare_minshawi_official_selected_archive",
    category: "minshawi",
    title: "الأرشيف الرسمي – 77 تلاوة مختارة",
    reciter: "الشيخ محمد صديق المنشاوي",
    desc: "مجموعة مختارة من أجمل تلاوات الشيخ، اختارها الشيخ أبو إسحاق الحويني. يفتح المصدر الرسمي لاستعراض التسجيلات والاستماع إليها.",
    url: "",
    externalUrl: "https://www.alminshawi.com/en/selected-recitations",
    badge: "أرشيف رسمي",
    sourceTag: "موقع الشيخ المنشاوي",
    versionTag: "77 تلاوة مختارة"
  },
  {
    id: "rare_minshawi_official_gatherings_archive",
    category: "minshawi",
    title: "محافل المنشاوي القرآنية – أكثر من 300 تسجيل",
    reciter: "الشيخ محمد صديق المنشاوي",
    desc: "أرشيف للمحافل والتلاوات المسجلة من المساجد والمناسبات داخل مصر وخارجها. يفتح المصدر الرسمي لاستعراض التسجيلات.",
    url: "",
    externalUrl: "https://www.alminshawi.com/en/quranic-gatherings",
    badge: "أرشيف رسمي",
    sourceTag: "موقع الشيخ المنشاوي",
    versionTag: "محافل قرآنية"
  },
  {
    id: "rare_minshawi_official_radio_archive",
    category: "minshawi",
    title: "أرشيف التلاوات الإذاعية – 219 تسجيلًا",
    reciter: "الشيخ محمد صديق المنشاوي",
    desc: "تسجيلات إذاعية للشيخ من محطات مصر وسوريا وليبيا والعراق. يفتح المصدر الرسمي لاستعراض التسجيلات المتاحة.",
    url: "",
    externalUrl: "https://www.alminshawi.com/en/radio-recitations",
    badge: "أرشيف رسمي",
    sourceTag: "موقع الشيخ المنشاوي",
    versionTag: "219 تسجيلًا إذاعيًا"
  },
  {
    id: "rare_sadiq_minshawi_1954",
    category: "sadiq_minshawi",
    title: "سهرات إذاعة القرآن – تسجيل 1954",
    reciter: "الشيخ صديق السيد المنشاوي",
    desc: "تسجيل من سهرات الإذاعة المصرية في رمضان 1954، يتضمن مقاطع من سور الحجرات والنازعات والطارق والفجر. صفحة التسجيل تفتح المصدر للاستماع.",
    badge: "تسجيل إذاعي 1954",
    sourceTag: "تراث عائلة المنشاوي",
    versionTag: "مصدر خارجي",
    youtubeId: "Z53_oqcR-jY",
    url: "https://www.youtube.com/watch?v=Z53_oqcR-jY",

  },
  {
    id: "rare_sadiq_minshawi_anfaal_tawbah",
    category: "sadiq_minshawi",
    title: "الأنفال والتوبة – تسجيل إذاعي 1954",
    reciter: "الشيخ صديق السيد المنشاوي",
    desc: "تلاوة نادرة للمنشاوي الكبير سجلت عام 1954 وأعلنت إذاعة القرآن الكريم تقديمها. افتح المصدر للاطلاع على تفاصيل البث والتسجيل.",
    externalUrl: "",
    badge: "أرشيف إذاعي",
    sourceTag: "بوابة الأهرام",
    versionTag: "مصدر توثيقي فقط"
  },
  {
    id: "rare_mahmoud_minshawi_archive",
    category: "mahmoud_minshawi",
    title: "يوم هم بارزون – تلاوة نادرة",
    reciter: "الشيخ محمود صديق المنشاوي",
    desc: "تلاوة للشيخ محمود صديق المنشاوي، مدتها 3:08، من شبكة تلاوة.",
    badge: "145 تلاوة",
    sourceTag: "شبكة تلاوة",
    versionTag: "أرشيف خارجي",
    url: "https://tilawah.net/audios/mhmod-sdyk-almnshaoy-yom-hm-brzon-la-ykhf-aal-llh-mnhm-shaa-42131/download?original=1",

  },
  {
    id: "rare_mahmoud_minshawi_alkabbah",
    category: "mahmoud_minshawi",
    title: "حفلات وتلاوات نادرة – مجموعة أرشيفية",
    reciter: "الشيخ محمود صديق المنشاوي",
    desc: "مجموعة حفلات قرآنية تشمل تسجيلات مؤرخة من درنكة وقنا وسوهاج والأقصر وغيرها. افتح صفحة المجموعة لاختيار التلاوة.",
    externalUrl: "https://alkabbah.com/recitations/playlist/31484/mhmod-sdyk-almnshao-altlaoat-alkhashaa-o-alnadr-mhmod-sdyk-almnshao",
    badge: "محافل ونوادر",
    sourceTag: "شبكة الكعبة",
    versionTag: "مجموعة أرشيفية"
  },
  {
    id: "rare_ahmed_kaseb_official",
    category: "ahmed_kaseb",
    title: "سورة ص – تلاوة مرئية كاملة",
    reciter: "الشيخ أحمد كاسب",
    desc: "تلاوة مرئية منشورة على قناة الشيخ أحمد كاسب الرسمية، تُشغّل داخل المجلس.",
    badge: "القناة الرسمية",
    sourceTag: "الشيخ أحمد كاسب",
    versionTag: "تلاوات ومحافل",
    youtubeId: "Oosw-hW90vk",
    url: "https://www.youtube.com/watch?v=Oosw-hW90vk",
    way2quran: { reciterSlug: "ahmed-kaseb", recitationSlug: "hafs-an-asim", surah: 38 }

  },
  {
    id: "rare_ahmed_kaseb_maryam",
    category: "ahmed_kaseb",
    title: "سورة مريم – تلاوة مختارة",
    reciter: "الشيخ أحمد كاسب",
    desc: "تلاوة صوتية كاملة برواية حفص عن عاصم، تُجلب من مصدر صوتي مباشر وتعمل داخل المجلس.",
    badge: "اختيار المجلس",
    sourceTag: "الطريق إلى القرآن",
    versionTag: "صوت مباشر • حفص عن عاصم",
    url: "https://way2quran.com/api/public/v1/audio/ahmed-kaseb/hafs-an-asim/19",
    way2quran: { reciterSlug: "ahmed-kaseb", recitationSlug: "hafs-an-asim", surah: 19 }
  },
  {
    id: "rare_ahmed_kaseb_furqan",
    category: "ahmed_kaseb",
    title: "سورة الفرقان – عباد الرحمن",
    reciter: "الشيخ أحمد كاسب",
    desc: "تلاوة صوتية كاملة برواية حفص عن عاصم، مختارة لقسم النوادر وتعمل داخل مشغل المجلس.",
    badge: "اختيار المجلس",
    sourceTag: "الطريق إلى القرآن",
    versionTag: "صوت مباشر • حفص عن عاصم",
    url: "https://way2quran.com/api/public/v1/audio/ahmed-kaseb/hafs-an-asim/25",
    way2quran: { reciterSlug: "ahmed-kaseb", recitationSlug: "hafs-an-asim", surah: 25 }
  },
  {
    id: "rare_mohamed_leithi_archive",
    category: "mohamed_leithi",
    title: "أرشيف الحفلات والتلاوات النادرة – محمد الليثي",
    reciter: "الشيخ محمد الليثي",
    desc: "أرشيف يضم تلاوات نادرة وحفلات مجودة للشيخ محمد الليثي؛ يعرض داخل نافذة المجلس.",
    externalUrl: "https://alkabbah.com/scholar/2462/mohmd-allythy/recitations",
    badge: "أرشيف حفلات",
    sourceTag: "شبكة الكعبة",
    versionTag: "قوائم تلاوات خارجية"
  },
  {
    id: "rare_sayed_naqsbandi_quran",
    category: "sayed_naqsbandi",
    title: "خمس تلاوات قرآنية نادرة – سيد النقشبندي",
    reciter: "الشيخ سيد النقشبندي",
    desc: "مجموعة أرشيفية من خمسة تسجيلات قرآنية؛ تُعرض داخل نافذة المجلس.",
    externalUrl: "https://archive.org/embed/way2sona_20160406_1514",
    badge: "5 تلاوات نادرة",
    sourceTag: "شبكة الكعبة",
    versionTag: "أرشيف خارجي"
  },
  {
    id: "rare_sayed_naqsbandi_official",
    category: "sayed_naqsbandi",
    title: "القناة الرسمية – التلاوات والابتهالات النادرة",
    reciter: "الشيخ سيد النقشبندي",
    desc: "القناة الرسمية التي تجمع تلاوات قرآنية وابتهالات وأدعية وأناشيد دينية وتسجيلات مرئية نادرة للشيخ.",
    externalUrl: "https://www.dailymotion.com/user/alnaqshabandi",
    badge: "قناة رسمية",
    sourceTag: "قناة الشيخ سيد النقشبندي",
    versionTag: "أرشيف مرئي وصوتي"
  },
  {
    id: "rare_shubayb_archive",
    category: "mohamed_shubayb",
    title: "18 تسجيلًا نادرًا – حفلات محمد أحمد شبيب",
    reciter: "الشيخ محمد أحمد شبيب",
    desc: "أرشيف يضم 18 تسجيلًا خارجيًا للشيخ محمد أحمد شبيب؛ يعرض داخل نافذة المجلس.",
    externalUrl: "https://alkabbah.com/recitations/media/155823/tsgylat-khargy-ltlaoat-nadr-llkary-alshykh-mhmd-ahmd-shbyb-18-tsgylat-bgod-aaaly-ghyr-mhdd",
    badge: "18 تسجيلًا نادرًا",
    sourceTag: "شبكة الكعبة",
    versionTag: "حفلات قرآنية"
  },
  {
    id: "rare_shubayb_alimran_1988",
    category: "mohamed_shubayb",
    title: "آل عمران – سرادق ميدان الجيزة (1988)",
    reciter: "الشيخ محمد أحمد شبيب",
    desc: "تلاوة نادرة من السرادق السنوي بميدان الجيزة أمام مسجد سيدي علي ذو اليدين، مساء 22 أكتوبر 1988.",
    badge: "محفل 1988",
    sourceTag: "شبكة عباقرة التلاوة",
    versionTag: "تسجيل مرئي",
    youtubeId: "Z3AIBD8iuU0",
    url: "https://www.youtube.com/watch?v=Z3AIBD8iuU0",

  },
  {
    id: "batch3_shahat_baqara",
    category: "shahat",
    title: "ما تيسر من سورة البقرة",
    reciter: "الشيخ الشحات محمد أنور",
    desc: "تلاوة من سورة البقرة بصوت الشيخ الشحات محمد أنور",
    url: "https://archive.org/download/a0-ss-21aaaaaaaaaa/001%20s%202%20الشيخ%20الشحات%20محمد%20انور%20ماتيسر%20من%20سورة%20البقرة2.mp3",
    badge: "تلاوة نادرة",
    sourceTag: "Archive.org",
    versionTag: "MP3 مباشر",
    duration: "غير محدد"
  },
  {
    id: "batch3_shahat_rahman",
    category: "shahat",
    title: "سورة الرحمن (33-78)",
    reciter: "الشيخ الشحات محمد أنور",
    desc: "الآيات 33 إلى 78 من سورة الرحمن",
    url: "https://archive.org/download/a0-ss-21aaaaaaaaaa/016%20s%2055%20تلاوة%20روعة%20الشيخ%20الشحات%20محمد%20أنور%20سورة%20الرحمن%2078-33%20تلاوة%20رائعة%20جداً%20FUll%20HD.mp3",
    badge: "تلاوة نادرة",
    sourceTag: "Archive.org",
    versionTag: "MP3 مباشر",
    duration: "غير محدد"
  },
  {
    id: "batch3_shahat_kahf",
    category: "shahat",
    title: "تلاوة نادرة - سورة الكهف وقصار السور من إيران",
    reciter: "الشيخ الشحات محمد أنور",
    desc: "تلاوة نادرة من سورة الكهف وقصار السور من إيران",
    url: "https://archive.org/download/a0-ss-21aaaaaaaaaa/034%20s%2018%20تلاوة%20نادرة%20الشيخ%20الشحات%20محمد%20أنور%20ما%20تيسر%20من%20سورة%20الكهف%20و%20قصار%20السور%20من%20إيران%20جودة%20صوتية%20عالية.mp3",
    badge: "تلاوة نادرة",
    sourceTag: "Archive.org",
    versionTag: "MP3 مباشر",
    duration: "غير محدد"
  },
  {
    id: "batch3_shahat_saba",
    category: "shahat",
    title: "تلاوة نادرة - سورة سبأ (تسجيلات التلفزيون المصري)",
    reciter: "الشيخ الشحات محمد أنور",
    desc: "تلاوة نادرة من سورة سبأ من تسجيلات التلفزيون المصري",
    url: "https://archive.org/download/026-s-20zzzzzzzzzzz/043%20s%2034%20من%20التسجيلات%20النادرة%20سورة%20سبأ%20بصوت%20الشيخ%20الشحات%20محمد%20أنور%20رحمة%20الله%20(%20تسجيلات%20التلفزيون%20المصري%20).mp3",
    badge: "تلاوة نادرة",
    sourceTag: "Archive.org",
    versionTag: "MP3 مباشر",
    duration: "غير محدد"
  },
  {
    id: "batch3_shahat_baqara_26_43",
    category: "shahat",
    title: "سورة البقرة (الآيات ٢٦-٤٣)",
    reciter: "الشيخ الشحات محمد أنور",
    desc: "الآيات ٢٦ إلى ٤٣ من سورة البقرة",
    url: "https://archive.org/download/zz0316_202203zzzzz/002--الشيخ%20الشحات%20محمد%20أنور%20(%20من%20آية%20٢٦%20الى%20آية%20٤٣%20)%20من%20سورة%20البقرة.mp3",
    badge: "تلاوة نادرة",
    sourceTag: "Archive.org",
    versionTag: "MP3 مباشر",
    duration: "غير محدد"
  },
  {
    id: "batch3_ragheb_baqara_beginning",
    category: "ragheb_ghaloush",
    title: "بداية الختمة (الفاتحة إلى الآية ٢٥ من سورة البقرة)",
    reciter: "الشيخ راغب مصطفى غلوش",
    desc: "بداية الختمة من فاتحة الكتاب إلى الآية ٢٥ من سورة البقرة",
    url: "https://archive.org/download/zz0316_202203zzzzz/001--الشيخ%20راغب%20مصطفى%20غلوش%20بداية%20الختمة%20من%20اول%20فاتحة%20الكتاب%20إلى%20الآية%20٢٥%20من%20سورة%20البقرة.mp3",
    badge: "تلاوة نادرة",
    sourceTag: "Archive.org",
    versionTag: "MP3 مباشر",
    duration: "غير محدد"
  },
  {
    id: "batch3_leithy_anaam",
    category: "mohamed_ellethy",
    title: "سورة الأنعام (الآيات ٥٩-٧٣)",
    reciter: "الشيخ محمد الليثي",
    desc: "الآيات ٥٩ إلى ٧٣ من سورة الأنعام",
    url: "https://archive.org/download/zz0316_202203zzzzz/054--الشيخ%20محمد%20الليثي%20(%20من%20الآية%20٥٩%20الى%20الآية%20٧٣%20)%20من%20سورة%20الأنعام.mp3",
    badge: "تلاوة نادرة",
    sourceTag: "Archive.org",
    versionTag: "MP3 مباشر",
    duration: "غير محدد"
  },
  {
    id: "batch3_basit_baqara_mojawwad",
    category: "basit",
    title: "سورة البقرة مجود (تسجيل إذاعة القاهرة)",
    reciter: "الشيخ عبد الباسط عبد الصمد",
    desc: "تلاوة مجودة من سورة البقرة من تسجيل إذاعة القاهرة",
    url: "https://archive.org/download/abd-albasit--MOGAWWAD---full-quran-high-quality-128kb-mp3-cairo-sound/002.mp3",
    badge: "تلاوة نادرة",
    sourceTag: "Archive.org",
    versionTag: "MP3 مباشر",
    duration: "غير محدد"
  },
  {
    id: "batch3_minshawi_mushaf_part_02",
    category: "minshawi",
    title: "المصحف المرتل (الجزء الثاني)",
    reciter: "الشيخ محمد صديق المنشاوي",
    desc: "الجزء الثاني من المصحف المرتل للشيخ محمد صديق المنشاوي",
    url: "https://archive.org/download/12_202007xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx31/المنشاوي%20مرتل%20مصحف%20مقسم%20أجزاء%20جزء%20رقم%2002.mp3",
    badge: "المصحف المرتل",
    sourceTag: "Archive.org",
    versionTag: "MP3 مباشر",
    duration: "غير محدد"
  },
  {
    id: "batch3_tantawi_noor",
    category: "tantawi",
    title: "رائعة سورة النور (السنبلاوين 2010)",
    reciter: "الشيخ محمد عبد الوهاب الطنطاوي",
    desc: "تلاوة من سورة النور بالسنبلاوين عام 2010",
    url: "https://archive.org/download/z-al-tantawi/020%2024%20رائعة%20سورة%20النور%20الشيخ%20محمد%20عبدالوهاب%20الطنطاوى%20السنبلاوين%208%208%202010.mp3",
    badge: "تلاوة نادرة",
    sourceTag: "Archive.org",
    versionTag: "MP3 مباشر",
    duration: "غير محدد"
  },
  {
    id: "batch3_tantawi_ankabut_room",
    category: "tantawi",
    title: "سورة العنكبوت والروم",
    reciter: "الشيخ محمد عبد الوهاب الطنطاوي",
    desc: "تلاوة سورتي العنكبوت والروم",
    url: "https://archive.org/download/z-al-tantawi/024%2029%20سورة%20العنكبوت%20والروم%20للشيخ%20محمد%20عبد%20الوهاب%20الطنطاوى.mp3",
    badge: "تلاوة نادرة",
    sourceTag: "Archive.org",
    versionTag: "MP3 مباشر",
    duration: "غير محدد"
  },
  {
    id: "batch3_tantawi_hujurat_qaf",
    category: "tantawi",
    title: "سورتا الحجرات وق",
    reciter: "الشيخ محمد عبد الوهاب الطنطاوي",
    desc: "تلاوة سورتي الحجرات وق",
    url: "https://archive.org/download/z-al-tantawi/040%2049%2050%20سورة%20الحجرات%20وق%2024_07.11_الشيخ%20عبد%20الوهاب%20الطنطاوى.mp3",
    badge: "تلاوة نادرة",
    sourceTag: "Archive.org",
    versionTag: "MP3 مباشر",
    duration: "غير محدد"
  },
  {
    id: "batch3_tantawi_qamar",
    category: "tantawi",
    title: "سورة القمر",
    reciter: "الشيخ محمد عبد الوهاب الطنطاوي",
    desc: "تلاوة سورة القمر",
    url: "https://archive.org/download/z-al-tantawi/043%2054%20الشيخ%20محمد%20عبدالوهاب%20الطنطاوي%20سورة%20القمر.mp3",
    badge: "تلاوة نادرة",
    sourceTag: "Archive.org",
    versionTag: "MP3 مباشر",
    duration: "غير محدد"
  },
  {
    id: "batch3_tantawi_talaq",
    category: "tantawi",
    title: "قرآن فجر - سورة الطلاق",
    reciter: "الشيخ محمد عبد الوهاب الطنطاوي",
    desc: "قرآن فجر من سورة الطلاق",
    url: "https://archive.org/download/z-al-tantawi/049%2065%20قرآن%20فجر%20عظمة%20على%20عظمة%20من%20سورة%20الطلاق%20للقاريء%20العالم%20الشيخ%20محمد%20عبد%20الوهاب%20الطنطاوي%20رحمه%20الله.mp3",
    badge: "تلاوة نادرة",
    sourceTag: "Archive.org",
    versionTag: "MP3 مباشر",
    duration: "غير محدد"
  },
  {
    id: "batch3_hassan_insan",
    category: "mohamed_abdelaziz_hassan",
    title: "سورة الإنسان",
    reciter: "الشيخ محمد عبد العزيز حصان",
    desc: "تلاوة سورة الإنسان للشيخ محمد عبد العزيز حصان",
    url: "https://archive.org/download/z240507_2347xxxz/076%2076%20سورة%20الإنسان%20الشيخ%20محمد%20عبد%20العزيز%20حصان.mp3",
    badge: "تلاوة نادرة",
    sourceTag: "Archive.org",
    versionTag: "MP3 مباشر",
    duration: "غير محدد"
  },
  {
    id: "batch3_sayed_metwally_maidah",
    category: "sayed_metwally",
    title: "تلاوة نادرة - سورة المائدة",
    reciter: "الشيخ سيد متولي عبد العال",
    desc: "تلاوة نادرة من سورة المائدة",
    url: "https://archive.org/download/a4-55-21aaaaaaaaaaa/012%20-%20تلاوة%20نادرة%20للشيخ%20سيد%20متولي%20عبد%20العال%20سورة%20المائدة.mp3",
    badge: "تلاوة نادرة",
    sourceTag: "Archive.org",
    versionTag: "MP3 مباشر",
    duration: "غير محدد"
  },

];

// ═══════════════════════════════════════════════════════════════
// 4.2. موسوعة التواشيح والابتهالات الدينية الشاملة (قسم مستقل 100%)
// ═══════════════════════════════════════════════════════════════
const IBTEHALAT_DATA = [
  // ─── 1. نفحات وتواشيح رمضان التراثية ───

  {
    id: "ramadan_nakshbandi_mawlaya",
    category: "ramadan",
    title: "مولاي إني ببابك قد بسطت يدي",
    reciter: "الشيخ سيد النقشبندي",
    desc: "ابتهال مولاي إني ببابك قد بسطت يدي للشيخ سيد النقشبندي",
    url: "https://archive.org/download/20240309_20240309_1714/مولاي%20إني%20ببابك%20قد%20بسطت%20يدي%20للشيخ%20النقشبندى.mp3",
    badge: "ابتهال رمضاني",
    duration: "غير محدد"
  },
  {
    id: "ramadan_nakshbandi_ahlan",
    category: "ramadan",
    title: "رمضان أهلاً",
    reciter: "الشيخ سيد النقشبندي",
    desc: "ابتهال رمضان أهلاً للشيخ سيد النقشبندي",
    url: "https://archive.org/download/54696850/رمضان%20أهلا-614889441.mp3",
    badge: "نفحات رمضان",
    duration: "غير محدد"
  },
  {
    id: "ramadan_tobar_jal_almunadi",
    category: "ramadan",
    title: "جل المنادي",
    reciter: "الشيخ نصر الدين طوبار",
    desc: "ابتهال جل المنادي للشيخ نصر الدين طوبار",
    url: "https://archive.org/download/54696850/الشيخ%20نصر%20الدين%20طوبار%20جل%20المنادي-88607447.mp3",
    badge: "ابتهال رمضاني",
    duration: "غير محدد"
  },
  {
    id: "ramadan_tobar_subhanaka",
    category: "ramadan",
    title: "سبحانك يا من لا شبيه له",
    reciter: "الشيخ نصر الدين طوبار",
    desc: "ابتهال سبحانك يا من لا شبيه له للشيخ نصر الدين طوبار",
    url: "https://archive.org/download/54696850/الشيخ%20نصر%20الدين%20طوبار-%20سبحانك%20يا%20من%20لاشبيه%20له-173943871.mp3",
    badge: "ابتهال رمضاني",
    duration: "غير محدد"
  },
  {
    id: "ramadan_tobar_salikayni",
    category: "ramadan",
    title: "يا سالكين إليه الدرب",
    reciter: "الشيخ نصر الدين طوبار",
    desc: "ابتهال يا سالكين إليه الدرب للشيخ نصر الدين طوبار",
    url: "https://archive.org/download/54696850/الشيخ%20نصر%20الدين%20طوبار%20-%20يا%20سالكين%20إليه%20الدرب-77303389.mp3",
    badge: "ابتهال رمضاني",
    duration: "غير محدد"
  },
  {
    id: "ramadan_fashni_laylat_alqadr",
    category: "ramadan",
    title: "ابتهالات ليلة القدر",
    reciter: "الشيخ طه الفشني",
    desc: "ابتهالات ليلة القدر للشيخ طه الفشني",
    url: "https://archive.org/download/54696850/الشيخ%20طه%20الفشني%20وابتهالات%20(ليلة%20القدر).mp3-269247233.mp3",
    badge: "ليلة القدر",
    duration: "غير محدد"
  },
  {
    id: "ramadan_fashni_ilah_al_arsh",
    category: "ramadan",
    title: "يا إله العرش",
    reciter: "الشيخ طه الفشني",
    desc: "ابتهال يا إله العرش للشيخ طه الفشني",
    url: "https://archive.org/download/20240309_20240309_1715/الشيخ%20طه%20الفشني%20-%20يا%20إله%20العرش.mp3",
    badge: "ابتهال رمضاني",
    duration: "غير محدد"
  },
  {
    id: "ramadan_omran_night_sahar",
    category: "ramadan",
    title: "في الليل يا رب وفي الأسحار",
    reciter: "الشيخ محمد عمران",
    desc: "ابتهال في الليل يا رب وفي الأسحار للشيخ محمد عمران",
    url: "https://archive.org/download/20230916_20230916_0318/001%20-%20فى%20الليل%20يارب%20وفى%20الأسحار%20الشيخ%20محمد%20عمران%20جودة%20عالية%20HD.mp3",
    badge: "ابتهال رمضاني",
    duration: "غير محدد"
  },
  {
    id: "eid_takbeerat_makkah_mohamed_maghribi",
    category: "ramadan",
    title: "تكبيرات العيد - الحرم المكي (الشيخ محمد أحمد المغربي)",
    reciter: "الشيخ محمد أحمد المغربي",
    desc: "تكبيرات العيد من الحرم المكي بصوت الشيخ محمد أحمد المغربي",
    url: "https://archive.org/download/Takbeer2014/Muhammad%20Maghribi.mp3",
    badge: "تكبيرات العيد",
    duration: "غير محدد"
  },
  {
    id: "eid_takbeerat_makkah_saeed_fullatah",
    category: "ramadan",
    title: "تكبيرات العيد - الحرم المكي (الشيخ سعيد عمر فلاته)",
    reciter: "الشيخ سعيد عمر فلاته",
    desc: "تكبيرات العيد من الحرم المكي بصوت الشيخ سعيد عمر فلاته",
    url: "https://archive.org/download/Takbeer2014/Saeed%20Fullatah.mp3",
    badge: "تكبيرات العيد",
    duration: "غير محدد"
  },
  {
    id: "eid_takbeerat_makkah_ahmed_nuhas",
    category: "ramadan",
    title: "تكبيرات العيد - الحرم المكي (الشيخ أحمد نحاس)",
    reciter: "الشيخ أحمد نحاس",
    desc: "تكبيرات العيد من الحرم المكي بصوت الشيخ أحمد نحاس",
    url: "https://archive.org/download/Takbeer2014/Ahmed%20Nuhas.mp3",
    badge: "تكبيرات العيد",
    duration: "غير محدد"
  },
  {
    id: "eid_takbeerat_al_aqsa",
    category: "ramadan",
    title: "تكبيرات العيد - المسجد الأقصى",
    reciter: "المسجد الأقصى",
    desc: "تكبيرات العيد من المسجد الأقصى",
    url: "https://archive.org/download/Takbeer2014/MasjidAlAqsa.mp3",
    badge: "تكبيرات العيد",
    duration: "غير محدد"
  },

  {
    id: "minshawi_salat_alaika",
    category: "minshawi",
    title: "الصلاة والسلام عليك يا سيدي يا رسول الله",
    reciter: "الشيخ محمد صديق المنشاوي",
    desc: "ابتهال نادر موثق بعنوانه من تسجيلات الشيخ محمد صديق المنشاوي",
    youtubeId: "XbYwwfQKpHs",
    badge: "ابتهال نادر",
    sourceTag: "تسجيل مرئي مضمّن داخل المجلس",
    duration: "غير محدد"
  },
  {
    id: "ramadan_tobar_ashraq",
    category: "ramadan",
    title: "أشرق الحق بالهدى",
    reciter: "الشيخ نصر الدين طوبار",
    desc: "ابتهال رمضاني فجري نادر ومؤثر في استقبال ونفحات شهر الصيام",
    url: "https://dn721607.ca.archive.org/0/items/07._20210119/03.%D8%A3%D8%B4%D8%B1%D9%82%20%D8%A7%D9%84%D8%AD%D9%82.mp3",
    badge: "نفحات الصيام",
    duration: "07:22"
  },
  {
    id: "ramadan_laylat_qadr",
    category: "ramadan",
    title: "في ليلة القدر قد طافت ملائكة",
    reciter: "الشيخ سيد النقشبندي",
    desc: "روائع الابتهالات الرمضانية في فضل ليلة القدر المباركة",
    url: "https://dn711002.ca.archive.org/0/items/Naqshabandee/%D9%81%D9%8A%20%D9%84%D9%8A%D9%84%D8%A9%20%D8%A7%D9%84%D9%82%D8%AF%D8%B1%20%D9%82%D8%AF%20%D8%B7%D8%A7%D9%81%D8%AA%20%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%A9.mp3",
    badge: "العشر الأواخر",
    duration: "08:14"
  },
  {
    id: "ramadan_nafs_tashku",
    category: "ramadan",
    title: "النفس تشكو ومن لي أن أداويها",
    reciter: "الشيخ سيد النقشبندي",
    desc: "مناجاة وتوبة خاشعة تهز الوجدان وتلين القلوب في ليالي رمضان",
    url: "https://dn711002.ca.archive.org/0/items/Naqshabandee/%D8%A7%D9%84%D9%86%D9%81%D8%B3%20%D8%AA%D8%B4%D9%83%D9%88.mp3",
    badge: "توبة ومناجاة",
    duration: "06:50"
  },
  {
    id: "ramadan_ahlan_rabia",
    category: "ramadan",
    title: "أهلاً بربيع الهدى (وافى ربيع فمرحباً)",
    reciter: "الشيخ سيد النقشبندي",
    desc: "ابتهال نادر وبديع في مدح الحبيب المصطفى ﷺ وأنوار ميلاده",
    url: "https://dn721800.ca.archive.org/0/items/Sama3almelouk_yahoo_20160525/%D8%A8%D8%B3%D9%85%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%84%D8%AC%D9%86%D8%A7%20%20%D9%88%D8%A7%D9%81%D9%8A%20%D8%B1%D8%A8%D9%8A%D8%B9%20%D9%81%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B.MP3",
    badge: "مديح نبوي",
    duration: "09:30"
  },

  // ─── 2. موسوعة الشيخ نصر الدين طوبار كاملاً ───
  {
    id: "tobar_mojeeb",
    category: "tobour",
    title: "يا مجيب السائلين",
    reciter: "الشيخ نصر الدين طوبار",
    desc: "درة ابتهالات الفجر الخالدة.. يا سالك الدرب لا تركن إلى الدعة",
    url: "https://dn721607.ca.archive.org/0/items/07._20210119/06.%D9%85%D8%AC%D9%8A%D8%A8%20%D8%A7%D9%84%D8%B3%D8%A7%D8%A6%D9%84%D9%8A%D9%86.mp3",
    badge: "أيقونة الفجر",
    duration: "11:15"
  },
  {
    id: "tobar_sobh",
    category: "tobour",
    title: "حين يهدي الصبح إشراق سناه",
    reciter: "الشيخ نصر الدين طوبار",
    desc: "تحفة فجرية بديعة تشرح الصدور وتملأ النفس بالسكينة واليقين",
    url: "https://dn721607.ca.archive.org/0/items/07._20210119/03.%D8%AD%D9%8A%D9%86%20%D9%8A%D9%87%D8%AF%D9%8A%20%D8%A7%D9%84%D8%B5%D8%A8%D8%AD%20%D8%A7%D8%B4%D8%B1%D8%A7%D9%82%20%D8%B3%D9%86%D8%A7%D9%87.mp3",
    badge: "شروق وإيمان",
    duration: "10:40"
  },
  {
    id: "tobar_baree",
    category: "tobour",
    title: "يا بارئ الكون",
    reciter: "الشيخ نصر الدين طوبار",
    desc: "تسبيح عظيم وتأمل خاشع في ملكوت السموات والأرض",
    url: "https://dn721607.ca.archive.org/0/items/07._20210119/10.%D9%8A%D8%A7%20%D8%A8%D8%A7%D8%B1%D8%A6%20%D8%A7%D9%84%D9%83%D9%88%D9%86.mp3",
    badge: "توحيد وتسبيح",
    duration: "09:20"
  },
  {
    id: "tobar_ghareeb",
    category: "tobour",
    title: "إلهي دموعي (غريب يا رب)",
    reciter: "الشيخ نصر الدين طوبار",
    desc: "مناجاة التائب المستجير بباب ربه الكريم الرحيم",
    url: "https://dn721607.ca.archive.org/0/items/07._20210119/01.%D8%A7%D9%84%D9%87%D9%8A%20%D8%AF%D9%85%D9%88%D8%B9%D9%8A.mp3",
    badge: "مناجاة خاشعة",
    duration: "08:50"
  },
  {
    id: "tobar_kol_quloob",
    category: "tobour",
    title: "مولد الرسول ﷺ (كل القلوب إلى الحبيب تميل)",
    reciter: "الشيخ نصر الدين طوبار",
    desc: "ومعي بذلك شاهد ودليل.. أما الدليل إذا ذكرت محمداً",
    url: "https://dn721607.ca.archive.org/0/items/07._20210119/08.%D9%85%D9%88%D9%84%D8%AF%20%D8%A7%D9%84%D8%B1%D8%B3%D9%88%D9%84.mp3",
    badge: "مديح نبوي",
    duration: "07:18"
  },
  {
    id: "tobar_salik_darb",
    category: "tobour",
    title: "يا سالكين الدرب",
    reciter: "الشيخ نصر الدين طوبار",
    desc: "ابتهال نادر من أروع ما أنشد الشيخ في التوكل والثبات واليقين",
    url: "https://dn721607.ca.archive.org/0/items/07._20210119/11.%D9%8A%D8%A7%20%D8%B3%D8%A7%D9%84%D9%83%D9%8A%D9%86%20%D8%A7%D9%84%D8%AF%D8%B1%D8%A8.mp3",
    badge: "هداية واستقامة",
    duration: "08:05"
  },
  {
    id: "tobar_howa_allah",
    category: "tobour",
    title: "هو الله جل جلاله",
    reciter: "الشيخ نصر الدين طوبار",
    desc: "تسبيح جامع في صفات الجلال والجمال والكمال الإلهي",
    url: "https://dn721607.ca.archive.org/0/items/07._20210119/08.%D9%87%D9%80%D9%80%D9%80%D9%80%D9%80%D9%80%D9%88%20%D8%A7%D9%84%D9%84%D9%80%D9%80%D9%80%D9%80%D9%87.mp3",
    badge: "أسماء الله الحسنى",
    duration: "09:45"
  },
  {
    id: "tobar_qabas",
    category: "tobour",
    title: "قبس من الرحمن (ضياؤك مشكاة)",
    reciter: "الشيخ نصر الدين طوبار",
    desc: "وفيضك منبعي.. من أندر ابتهالات الشيخ طوبار التاريخية النورانية",
    url: "https://dn721607.ca.archive.org/0/items/07._20210119/05.%D8%B6%D9%8A%D8%A7%D8%A4%D9%83%20%D9%85%D8%B4%D9%83%D8%A7%D8%A9%20%D9%88%D9%81%D9%8A%D8%B6%D9%83%20%D9%85%D9%86%D8%A8%D8%B9%D9%8A.mp3",
    badge: "تسجيل نادر",
    duration: "12:30"
  },
  {
    id: "tobar_taer_rooh",
    category: "tobour",
    title: "طائر الروح (الطير سبحه)",
    reciter: "الشيخ نصر الدين طوبار",
    desc: "الطير سبحه والوحش مجده.. والموج كبره والحوت ناجاه",
    url: "https://dn721607.ca.archive.org/0/items/07._20210119/07.%D9%85%D9%86%D8%A7%D8%AC%D8%A7%D8%A9%20%D8%A7%D9%84%D8%B7%D9%8A%D8%B1%20%D8%B3%D8%A8%D9%91%D8%AD%D9%87.mp3",
    badge: "تسبيح الكائنات",
    duration: "10:15"
  },

  // ─── 3. موسوعة الشيخ سيد النقشبندي كاملاً ───

  {
    id: "naqsh_aqool_ommati",
    category: "naqshbandi",
    title: "محمد سيد الكونين (أقول أمتي)",
    reciter: "الشيخ سيد النقشبندي",
    desc: "شفاعة النبي الأكرم ﷺ يوم القيامة بأداء يبكي العيون والقلوب",
    url: "https://dn711002.ca.archive.org/0/items/Naqshabandee/%D9%85%D8%AD%D9%85%D8%AF%20%D8%B3%D9%8A%D8%AF%20%D8%A7%D9%84%D9%83%D9%88%D9%86%D9%8A%D9%86.mp3",
    badge: "شفاعة الحبيب",
    duration: "06:18"
  },
  {
    id: "naqsh_aal_bayt",
    category: "naqshbandi",
    title: "مولاي حبك زادي (يا آل طه)",
    reciter: "الشيخ سيد النقشبندي",
    desc: "محبة آل البيت الأطهار والصلاة على الحبيب المصطفى ﷺ",
    url: "https://dn711002.ca.archive.org/0/items/Naqshabandee/%D9%85%D9%88%D9%84%D8%A7%D9%8A%20%D8%AD%D8%A8%D9%83%20%D8%B2%D8%A7%D8%AF%D9%8A.mp3",
    badge: "محبة آل البيت",
    duration: "07:35"
  },
  {
    id: "naqsh_ashraq_masoom",
    category: "naqshbandi",
    title: "كبّر المصطفى ولاح الضياء (أشرق المعصوم)",
    reciter: "الشيخ سيد النقشبندي",
    desc: "نور النبوة وإشراق الرسالة المحمدية بأنوار الهدى والإيمان",
    url: "https://dn711002.ca.archive.org/0/items/Naqshabandee/%D9%83%D8%A8%D8%B1%20%D8%A7%D9%84%D9%85%D8%B5%D8%B7%D9%81%D9%89%20%D9%88%D9%84%D8%A7%D8%AD%20%D8%A7%D9%84%D8%B6%D9%8A%D8%A7%D8%A1.mp3",
    badge: "أنوار المولد",
    duration: "08:12"
  },
  {
    id: "naqsh_mashi_benoor",
    category: "naqshbandi",
    title: "أغيب وذو اللطائف لا يغيب (ماشي بنور الله)",
    reciter: "الشيخ سيد النقشبندي",
    desc: "ماشي بنور الله أدعي وأقول يا رب.. من أرق ما شدى به قيثارة السماء",
    url: "https://dn711002.ca.archive.org/0/items/Naqshabandee/%D8%A3%D8%BA%D9%8A%D8%A8%20%D9%88%D8%B0%D9%88%20%D8%A7%D9%84%D9%84%D8%B7%D8%A7%D8%A6%D9%81%20%D9%84%D8%A7%D9%8A%D8%BA%D9%8A%D8%A8.mp3",
    badge: "نور وسكينة",
    duration: "04:55"
  },
  {
    id: "naqsh_in_azomat",
    category: "naqshbandi",
    title: "يا رب إن عظمت ذنوبي كثرة",
    reciter: "الشيخ سيد النقشبندي",
    desc: "فلقد علمت بأن عفوك أعظم.. أبيات الإمام الشافعي بأداء باهر",
    url: "https://dn711002.ca.archive.org/0/items/Naqshabandee/%D9%8A%D8%A7%D8%B1%D8%A8%20%D8%A5%D9%86%20%D8%B9%D8%B8%D9%85%D8%AA%20%D8%B0%D9%86%D9%88%D8%A8%D9%8A%20%D9%83%D8%AB%D8%B1%D8%A9.mp3",
    badge: "استغفار ورجاء",
    duration: "08:45"
  },
  {
    id: "naqsh_ayoha_sahir",
    category: "naqshbandi",
    title: "أسماء الله الحسنى",
    reciter: "الشيخ سيد النقشبندي",
    desc: "التسجيل الكامل لأسماء الله الحسنى بصوت قيثارة السماء الشيخ سيد النقشبندي",
    url: "https://dn711002.ca.archive.org/0/items/Naqshabandee/%D8%A3%D8%B3%D9%85%D8%A7%D8%A1%20%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D9%84%D8%AD%D8%B3%D9%86%D9%89%20%D8%A8%D8%B5%D9%88%D8%AA%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B3%D9%8A%D8%AF%20%D8%A7%D9%84%D9%86%D9%82%D8%B4%D8%A8%D9%86%D8%AF%D9%8A.mp3",
    badge: "أسماء الجلال",
    duration: "07:50"
  },

  // ─── 4. روائع الشيخ طه الفشني ───
  {
    id: "fashni_mokhtar",
    category: "fashni",
    title: "يا أيها المختار من خير الورى",
    reciter: "الشيخ طه الفشني",
    desc: "تاج التواشيح الصوفية الخالدة وإمام المنشدين في مدح خير البرية",
    url: "https://dn721901.ca.archive.org/0/items/20230916_20230916_1609/009%20%20%D9%8A%D8%A7%20%D8%A3%D9%8A%D9%87%D8%A7%20%D8%A7%D9%84%D9%85%D8%AE%D8%AA%D8%A7%D8%B1%20%D8%AB%D9%85%20%D8%AD%D8%A8%20%D8%A7%D9%84%D8%AD%D8%B3%D9%8A%D9%86%20%20%D8%B7%D9%87%20%D8%A7%D9%84%D9%81%D8%B4%D9%86%D9%8A%20%20%D8%A7%D8%A8%D8%AA%D9%87%D8%A7%D9%84%D8%A7%D8%AA.mp3",
    badge: "سيد التواشيح",
    duration: "13:20"
  },
  {
    id: "fashni_hob_hussein",
    category: "fashni",
    title: "يا آل بيت النبي (محفل نادر بحمص 1959)",
    reciter: "الشيخ طه الفشني",
    desc: "توشيح خالد من أندر وأرق ما أنشد الفشني في محبة السبط الشهيد وآل البيت الأطهار",
    url: "https://dn721901.ca.archive.org/0/items/20230916_20230916_1609/008%20%20%D9%83%D9%86%D8%B2%20%D8%AB%D9%85%D9%8A%D9%86%20!%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B7%D9%87%20%D8%A7%D9%84%D9%81%D8%B4%D9%86%D9%89%20%D8%A7%D8%A8%D8%AA%D9%87%D8%A7%D9%84%20%D9%8A%D8%A7%20%D8%A2%D9%84%20%D8%A8%D9%8A%D8%AA%20%D8%A7%D9%84%D9%86%D8%A8%D9%89%20%D8%A8%D9%85%D8%B3%D8%AC%D8%AF%20%D8%AE%D8%A7%D9%84%D8%AF%20%D8%A8%D9%86%20%D8%A7%D9%84%D9%88%D9%84%D9%8A%D8%AF%20%D8%A8%D8%AD%D9%85%D8%B5%201959%20%20%D8%AD%D8%B5%D8%B1%D9%8A%D9%91%D8%A7%D8%AA.mp3",
    badge: "شوق ومحبة",
    duration: "09:15"
  },
  {
    id: "fashni_meelad_taha",
    category: "fashni",
    title: "ميلاد طه أشرقت أنواره",
    reciter: "الشيخ طه الفشني",
    desc: "بشارة ميلاد المصطفى ﷺ بأداء فخم ومقامات صوتية بديعة نادرة",
    url: "https://dn720905.ca.archive.org/0/items/Sheikh-Taha-Al-Fashni-Ibtihalat/%D9%85%D9%8A%D9%84%D8%A7%D8%AF%20%D8%B7%D9%87%20%20%20%D8%B7%D9%87%20%D8%A7%D9%84%D9%81%D8%B4%D9%86%D9%8A%20%20%20%D8%A7%D8%A8%D8%AA%D9%87%D8%A7%D9%84%D8%A7%D8%AA.mp3",
    badge: "المولد النبوي",
    duration: "11:40"
  },
  {
    id: "fashni_ilahi_lazimtu",
    category: "fashni",
    title: "إلهي إن يكن ذنبي عظيماً (لزمت باب الرجا)",
    reciter: "الشيخ طه الفشني",
    desc: "تضرع واستغاثة خاشعة بالله العلي القدير في جوف الليل البهيم",
    url: "https://dn721901.ca.archive.org/0/items/20230916_20230916_1609/002%20%20%D8%A7%D8%A8%D8%AA%D9%87%D8%A7%D9%84%D8%A7%D8%AA%20%D8%A7%D9%84%D9%82%D8%A7%D8%B1%D8%A6%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B7%D9%87%20%D8%A7%D9%84%D9%81%D8%B4%D9%86%D9%8A%20-%20%D8%A5%D9%84%D9%87%D9%8A%20%D8%A5%D9%86%20%D9%8A%D9%83%D9%86%20%D8%B0%D9%86%D8%A8%D9%8A%20%D8%B9%D8%B8%D9%8A%D9%85%D9%8B%D8%A7.mp3",
    badge: "تضرع ورجاء",
    duration: "08:30"
  },

  // ─── 5. عباقرة الإنشاد: الشيخ محمد عمران والشيخ محمد الفيومي ───
  {
    id: "omran_lotf",
    category: "omran_fayoumi",
    title: "فكم لله من لطف خفي",
    reciter: "الشيخ محمد عمران",
    desc: "يدق خفاه عن فهم الذكي.. قمة الإبداع الصوتي والنغمي الفريد",
    url: "https://dn720700.ca.archive.org/0/items/3emran_20250909/17%20%D9%81%D9%83%D9%85%20%D9%84%D9%84%D9%87%20%D9%85%D9%86%20%D9%84%D8%B7%D9%81%20%D8%AE%D9%81%D9%8A.mp3",
    badge: "قمة المقامات",
    duration: "14:10"
  },
  {
    id: "omran_sayed_kawnayn",
    category: "omran_fayoumi",
    title: "يا سيد الكونين يا علم الهدى",
    reciter: "الشيخ محمد عمران",
    desc: "مديح نبوي فائق الروعة يحلق بالسامعين في آفاق المحبة والجمال",
    url: "https://ia600506.us.archive.org/19/items/20230916_20230916_0318/008%20%20%D9%8A%D8%A7%20%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%86%D9%88%D8%A7%D8%AF%D8%B1%20%20%D9%81%D9%8A%D8%AF%D9%8A%D9%88%20%D9%84%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B9%D9%85%D8%B1%D8%A7%D9%86%20%D8%A7%D8%A8%D8%AA%D9%87%D8%A7%D9%84%20%D9%86%D8%A7%D8%AF%D8%B1%20%D9%8A%D8%A7%D8%B3%D9%8A%D8%AF%20%D8%A7%D9%84%D9%83%D9%88%D9%86%D9%8A%D9%86%20%D8%B9%D8%A7%D9%85%201993%20%D8%B1%D9%88%D8%A7%D8%A6%D8%B9%20%D9%88%D9%86%D9%88%D8%A7%D8%AF%D8%B1.mp3",
    badge: "مديح شريف",
    duration: "10:25"
  },
  {
    id: "omran_adrikna",
    category: "omran_fayoumi",
    title: "قصدت باب الرجا (أدركنا يا رسول الله)",
    reciter: "الشيخ محمد عمران",
    desc: "استغاثة ومديح خاشع بصوت قيثارة الإنشاد الشيخ محمد عمران",
    url: "https://dn720700.ca.archive.org/0/items/3emran_20250909/21%20%D9%82%D8%B5%D8%AF%D8%AA%20%D8%A8%D8%A7%D8%A8%20%D8%A7%D9%84%D8%B1%D8%AC%D8%A7.mp3",
    badge: "شوق ورجاء",
    duration: "09:40"
  },
  {
    id: "omran_asmaa_allah",
    category: "omran_fayoumi",
    title: "سبحان من عنت الوجوه لوجهه",
    reciter: "الشيخ محمد عمران",
    desc: "إنشاد جليل وتسبيح عظيم لصفات الجلال والكمال الإلهي",
    url: "https://dn720700.ca.archive.org/0/items/3emran_20250909/15%20%D8%B3%D8%A8%D8%AD%D8%A7%D9%86%20%D9%85%D9%86%20%D8%B9%D9%86%D8%AA%20%D8%A7%D9%84%D9%88%D8%AC%D9%88%D9%87%20%D9%84%D9%88%D8%AC%D9%87%D9%87.mp3",
    badge: "أسماء الجلال",
    duration: "12:50"
  },
  {
    id: "fayoumi_amana_khawf",
    category: "omran_fayoumi",
    title: "أنت الحمى وأنت الأمان (أماناً أيها الخوف)",
    reciter: "الشيخ محمد الفيومي وسيد النقشبندي",
    desc: "تسجيل مشترك نادر وتاريخي يجمع بين عملاقين من عمالقة الابتهال",
    url: "https://dn711002.ca.archive.org/0/items/Naqshabandee/%D8%A3%D9%86%D8%AA%20%D8%A3%D9%86%D8%AA%20%D8%A7%D9%84%D8%AD%D9%85%D9%89%20%D9%88%D8%A3%D9%86%D8%AA%20%D8%A7%D9%84%D8%A3%D9%85%D8%A7%D9%86.mp3",
    badge: "لقاء العمالقة",
    duration: "08:10"
  },
  {
    id: "fayoumi_sameea_baseer",
    category: "omran_fayoumi",
    title: "إلهي يا سميع ويا بصير",
    reciter: "الشيخ محمد الفيومي",
    desc: "شيخ المنشدين وإمام جامع الإمام الحسين عليه السلام في تضرع فجر باهر",
    url: "https://dn710807.ca.archive.org/0/items/Sama3almelouk_yahoo_20160527/%D8%A7%D9%84%D9%87%D9%89%20%D9%8A%D8%A7%D8%B3%D9%85%D9%8A%D8%B9%20%D9%88%D9%8A%D8%A7%D8%A8%D8%B5%D9%8A%D8%B1.mp3",
    badge: "تراث الحسين",
    duration: "07:45"
  },

  // مجموعة أرشيفية من 49 ابتهالاً نادراً للشيخ محمد عمران

















































  {
    day: 2,
    dua: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    wird: "قراءة سورة البقرة (الآيات 151 إلى 163) والتدبر في الصبر والشكر وذكر الله"
  },
  {
    day: 3,
    dua: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ، وَارْزُقْنِي قَلْبًا سَلِيمًا خَاشِعًا",
    wird: "قراءة سورة البقرة (آية الكرسي وخواتيم البقرة: الآيتان 285 و286)"
  },
  {
    day: 4,
    dua: "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً إِنَّكَ أَنتَ الْوَهَّابُ",
    wird: "قراءة أوائل سورة آل عمران (الآيات 1 إلى 18) مع استشعار عظمة التوحيد"
  },
  {
    day: 5,
    dua: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي",
    wird: "قراءة سورة آل عمران (الآيات 190 إلى 200) وتأمل خلق السموات والأرض"
  },
  {
    day: 6,
    dua: "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي يَفْقَهُوا قَوْلِي",
    wird: "قراءة سورة طه (الآيات 1 إلى 40) والتدبر في قصة كليم الله موسى عليه السلام"
  },
  {
    day: 7,
    dua: "اللَّهُمَّ اجْعَلْ فِي قَلْبِي نُورًا، وَفِي بَصَرِي نُورًا، وَفِي سَمْعِي نُورًا، وَاجْعَلْ لِي نُورًا",
    wird: "قراءة آية النور في سورة النور (الآية 35) مع التدبر في أنوار الإيمان"
  },
  {
    day: 8,
    dua: "لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ، فَاسْتَجَبْنَا لَهُ وَنَجَّيْنَاهُ مِنَ الْغَمِّ",
    wird: "قراءة سورة الأنبياء (الآيات 83 إلى 90) وأدعية الأنبياء في الشدائد"
  },
  {
    day: 9,
    dua: "اللَّهُمَّ اغْفِرْ لِي ذَنْبِي كُلَّهُ، دِقَّهُ وَجِلَّهُ، وَأَوَّلَهُ وَآخِرَهُ، وَعَلَانِيَتَهُ وَسِرَّهُ",
    wird: "قراءة سورة الفرقان (الآيات 63 إلى 77) في صفات عباد الرحمن الأبرار"
  },
  {
    day: 10,
    dua: "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
    wird: "قراءة سورة الإسراء (الآيات 23 إلى 39) والوصايا الربانية الجليلة"
  },
  {
    day: 11,
    dua: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا مَبْرُورًا",
    wird: "قراءة سورة الكهف (الآيات 1 إلى 20) قصة أصحاب الكهف والاعتصام بالحق"
  },
  {
    day: 12,
    dua: "رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ",
    wird: "قراءة سورة النمل (الآيات 15 إلى 30) في تسخير النعم وشكر المنعم سبحانه"
  },
  {
    day: 13,
    dua: "اللَّهُمَّ اكْفِنَا بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنَا بِفَضْلِكَ عَمَّنْ سِوَاكَ يَا أَكْرَمَ الأَكْرَمِينَ",
    wird: "قراءة سورة مريم (الآيات 1 إلى 25) وقدرة الله المطلقة في استجابة الدعاء"
  },
  {
    day: 14,
    dua: "رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ",
    wird: "قراءة سورة الأعراف (الآيات 11 إلى 25) وعبرة خلق آدم وتوبة الأبوين"
  },
  {
    day: 15,
    dua: "اللَّهُمَّ يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ، وَيَا مُصَرِّفَ الْقُلُوبِ صَرِّفْ قَلْبِي عَلَى طَاعَتِكَ",
    wird: "قراءة سورة يس كاملة ونيل بركة قلب القرآن الكريم في طمأنينة النفس"
  },
  {
    day: 16,
    dua: "اللَّهُمَّ إِنَّكَ عَفُوٌّ كَرِيمٌ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي وَعَنْ وَالِدَيَّ وَالْمُسْلِمِينَ",
    wird: "قراءة سورة الصافات (الآيات 83 إلى 113) وفداء الخليل إبراهيم عليه السلام"
  },
  {
    day: 17,
    dua: "رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ، فَفَرِّجْ هَمِّي وَيَسِّرْ أَمْرِي",
    wird: "قراءة سورة القصص (الآيات 20 إلى 28) والتوسل إلى الله عند الافتقار إليه"
  },
  {
    day: 18,
    dua: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْجُبْنِ وَالْبُخْلِ، وَغَلَبَةِ الدَّيْنِ",
    wird: "قراءة سورة الحشر (الآيات 18 إلى 24) وتأمل أسماء الله الحسنى العليا"
  },
  {
    day: 19,
    dua: "رَبَّنَا عَلَيْكَ تَوَكَّلْنَا وَإِلَيْكَ أَنَبْنَا وَإِلَيْكَ الْمَصِيرُ، لَا تَجْعَلْنَا فِتْنَةً لِّلَّذِينَ كَفَرُوا",
    wird: "قراءة سورة الممتحنة (الآيات 4 إلى 9) في كمال التوكل والتبرؤ من الشرك"
  },
  {
    day: 20,
    dua: "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ، عَدَدَ خَلْقِكَ وَرِضَا نَفْسِكَ وَزِنَةَ عَرْشِكَ",
    wird: "قراءة سورة الأحزاب (الآيات 40 إلى 56) والأمر الإلهي بالصلاة على النبي ﷺ"
  },
  {
    day: 21,
    dua: "رَبِّ زِدْنِي عِلْمًا وَأَلْحِقْنِي بِالصَّالِحِينَ، وَاجْعَل لِّي لِسَانَ صِدْقٍ فِي الآخِرِينَ",
    wird: "قراءة سورة الشعراء (الآيات 69 إلى 89) ودعاء إبراهيم بقلب سليم"
  },
  {
    day: 22,
    dua: "اللَّهُمَّ أَصْلِحْ لِي دِينِي الَّذِي هُوَ عِصْمَةُ أَمْرِي، وَأَصْلِحْ لِي دُنْيَايَ الَّتِي فِيهَا مَعَاشِي",
    wird: "قراءة سورة الروم (الآيات 17 إلى 27) في آيات الله المبثوثة في الآفاق"
  },
  {
    day: 23,
    dua: "حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ",
    wird: "قراءة أواخر سورة التوبة (الآيتان 128 و129) في محبة النبي ﷺ والتوكل"
  },
  {
    day: 24,
    dua: "اللَّهُمَّ بَارِكْ لَنَا فِي أَوْقَاتِنَا وَأَعْمَالِنَا وَأَهْلِينَا، وَاجْعَلْنَا مُبَارَكِينَ أَيْنَمَا كُنَّا",
    wird: "قراءة سورة لقمان (الآيات 12 إلى 19) ووصايا الحكمة للأبناء والبر"
  },
  {
    day: 25,
    dua: "رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي رَبَّنَا وَتَقَبَّلْ دُعَاءِ",
    wird: "قراءة سورة إبراهيم (الآيات 35 إلى 41) ودعوات البيت الحرام والبركة"
  },
  {
    day: 26,
    dua: "اللَّهُمَّ إِنِّي أَسْأَلُكَ حُسْنَ الْخَاتِمَةِ، وَالْفَوْزَ بِالْجَنَّةِ وَالنَّجَاةَ مِنَ النَّارِ",
    wird: "قراءة سورة الملك (الآيات 1 إلى 30) كاملة المنجية من عذاب القبر"
  },
  {
    day: 27,
    dua: "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنَّا، وَاغْفِرْ لَنَا وَارْحَمْنَا أَنْتَ مَوْلَانَا",
    wird: "قراءة سورة القدر وسورة الشرح وتأمل مواسم الرحمة ومضاعفة الأجور"
  },
  {
    day: 28,
    dua: "اللَّهُمَّ رَبَّنَا تَقَبَّلْ مِنَّا صَلَاتَنَا وَصِيَامَنَا وَقِيَامَنَا وَرُكُوعَنَا وَسُجُودَنَا",
    wird: "قراءة سورة الواقعة كاملة والتدبر في أحوال السابقين وأصحاب اليمين"
  },
  {
    day: 29,
    dua: "اللَّهُمَّ اجْعَلْ آخِرَ كَلَامِنَا مِنَ الدُّنْيَا لَا إِلَٰهَ إِلَّا اللَّهُ مُحَمَّدٌ رَسُولُ اللَّهِ",
    wird: "قراءة سورة الرحمن كاملة وتعداد آلاء الله الباهرة (فبأي آلاء ربكما تكذبان)"
  },
  {
    day: 30,
    dua: "اللَّهُمَّ لَكَ الْحَمْدُ كُلُّهُ، وَلَكَ الشُّكْرُ كُلُّهُ، وَإِلَيْكَ يُرْجَعُ الأَمْرُ كُلُّهُ عَلَانِيَتُهُ وَسِرُّهُ",
    wird: "قراءة قصار السور من سورة الضحى إلى سورة الناس مع التدبر في ختم القرآن"
  },
  {
    day: 31,
    dua: "اللَّهُمَّ اخْتِمْ لَنَا بِالْبَاقِيَاتِ الصَّالِحَاتِ أَعْمَالَنَا، وَاجْعَلْ خَيْرَ أَيَّامِنَا يَوْمَ نَلْقَاكَ",
    wird: "قراءة المعوذتين والإخلاص ثلاث مرات مع استشعار الحفظ والتحصين التام"
  },

  // مجموعة أرشيفية من 49 ابتهالاً نادراً للشيخ محمد عمران
  {
    id: "omran_archive_01",
    category: "omran_fayoumi",
    title: "نستغفر الله العظيم",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://d.top4top.io/m_2271ljk1m1.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_02",
    category: "omran_fayoumi",
    title: "يا ربنا التيسير واليسر في رضاك",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://h.top4top.io/m_22712chfw1.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_03",
    category: "omran_fayoumi",
    title: "إلهي إن دينك ما رضينا",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://c.top4top.io/m_22719htoe1.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_04",
    category: "omran_fayoumi",
    title: "إلهي عبدك الجاني أتاك",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://i.top4top.io/m_22719pmby1.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_05",
    category: "omran_fayoumi",
    title: "إلهي وميزانك العدل والاعتدال",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://b.top4top.io/m_2271jy49p1.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_06",
    category: "omran_fayoumi",
    title: "في الليل يا ربي وفي الأسحار",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://a.top4top.io/m_2271fd2aq1.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_07",
    category: "omran_fayoumi",
    title: "أسلمت وجهي للذي أحياني",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://l.top4top.io/m_2271ggvk91.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_08",
    category: "omran_fayoumi",
    title: "الحلم في القلب الكبير ترفع",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://k.top4top.io/m_2271vdh141.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_09",
    category: "omran_fayoumi",
    title: "صلوا على خير الأنام شفيعنا يوم الزحام",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://i.top4top.io/m_2271qxqqe1.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_10",
    category: "omran_fayoumi",
    title: "فكم لله من لطف خفي",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://h.top4top.io/m_2271pyih51.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_11",
    category: "omran_fayoumi",
    title: "الله وفقنا لنيل هباته",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://g.top4top.io/m_22719dedu1.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_12",
    category: "omran_fayoumi",
    title: "أنا يا إلهي ما عبدت سواك",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://e.top4top.io/m_2271t3jha1.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_13",
    category: "omran_fayoumi",
    title: "يا رب عفوك أرتجيه ورحمة",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://d.top4top.io/m_2271ama831.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_14",
    category: "omran_fayoumi",
    title: "في ليلة هزت الدنيا عجائبها",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://c.top4top.io/m_2271cn01u1.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_15",
    category: "omran_fayoumi",
    title: "قد حل حبك في قلبي بمنزلة",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://b.top4top.io/m_2271kngr21.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_16",
    category: "omran_fayoumi",
    title: "كلنا أحفاد من من طينة الأرض تخلق",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://a.top4top.io/m_2271emw9a1.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_17",
    category: "omran_fayoumi",
    title: "تسبح لله كل الخلائق",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://k.top4top.io/m_2271zsy691.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_18",
    category: "omran_fayoumi",
    title: "الخير في الأعمال دوما",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://j.top4top.io/m_2271jq4lq1.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_19",
    category: "omran_fayoumi",
    title: "قيوم يا رب الورى",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://i.top4top.io/m_2271rp5fy1.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_20",
    category: "omran_fayoumi",
    title: "إله الكون أنت لنا معين",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://g.top4top.io/m_2271wxe1p1.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_21",
    category: "omran_fayoumi",
    title: "إلهي أعنا نجاهد أنفسنا",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://f.top4top.io/m_2271mjv251.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_22",
    category: "omran_fayoumi",
    title: "في خوفنا ورجائنا نحيا بالأمل",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://e.top4top.io/m_2271ru03z1.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_23",
    category: "omran_fayoumi",
    title: "بالرحمة المهداة يا رب تولنا",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://c.top4top.io/m_2271fuhd91.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_24",
    category: "omran_fayoumi",
    title: "النور أشرق في الوجود جميل",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://b.top4top.io/m_2271clrkd1.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_25",
    category: "omran_fayoumi",
    title: "آمنت بالله ربي خالق الأكوان",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://a.top4top.io/m_2271tx0fi1.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_26",
    category: "omran_fayoumi",
    title: "يا رب أنت رجاء من لاذوا ببابك خائفين",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://l.top4top.io/m_2271av9w81.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_27",
    category: "omran_fayoumi",
    title: "الليل أقبل والوجود سكون",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://j.top4top.io/m_22719ep581.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_28",
    category: "omran_fayoumi",
    title: "سمعنا للهدى صوت المنادي (تسجيل مختلف)",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://i.top4top.io/m_2271rg63h1.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_29",
    category: "omran_fayoumi",
    title: "العزم مفتاح التقرب للذي يبغي الوصول",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://h.top4top.io/m_2271nwxjm1.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_30",
    category: "omran_fayoumi",
    title: "إلهي إن يكن ذنبي عظيما",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://g.top4top.io/m_2271jiuib1.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_31",
    category: "omran_fayoumi",
    title: "سبحان من في لوحه المحفوظ قد خط القلم",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://e.top4top.io/m_2271ud5fs1.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_32",
    category: "omran_fayoumi",
    title: "من للعصاة يردهم لرشادهم",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://d.top4top.io/m_22713p3i01.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_33",
    category: "omran_fayoumi",
    title: "الله ربي للهدى يهديني",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://b.top4top.io/m_227153xqu1.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_34",
    category: "omran_fayoumi",
    title: "سبحان من عنت الوجوه لوجهه فهو الكريم",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://a.top4top.io/m_22714royq1.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_35",
    category: "omran_fayoumi",
    title: "يا مؤمنون تسابقوا",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://l.top4top.io/m_227186kv71.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_36",
    category: "omran_fayoumi",
    title: "سمعنا للهدى صوت المنادي",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://i.top4top.io/m_227100ryx1.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_37",
    category: "omran_fayoumi",
    title: "إله الكون يأمركم بعدل",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://h.top4top.io/m_2271ytp1j1.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_38",
    category: "omran_fayoumi",
    title: "من ذا سواك أيا إلهي رجاء",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://g.top4top.io/m_2271xp6x41.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_39",
    category: "omran_fayoumi",
    title: "لك لا لغيرك يا إلهي أخشع",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://f.top4top.io/m_22712ckvp1.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_40",
    category: "omran_fayoumi",
    title: "يا رب فيض من ثنائك",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://e.top4top.io/m_2271ecgg91.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_41",
    category: "omran_fayoumi",
    title: "كونوا على الله الكريم حياتكم متوكلين",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://d.top4top.io/m_2271y2fj51.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_42",
    category: "omran_fayoumi",
    title: "عباد الله في الدنيا كرام",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://c.top4top.io/m_227146thn1.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_43",
    category: "omran_fayoumi",
    title: "من يكشف الضر غير الواحد الأحد",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://a.top4top.io/m_2271dux6u1.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_44",
    category: "omran_fayoumi",
    title: "يا رحيما يا كريما",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://l.top4top.io/m_22717nlro1.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_45",
    category: "omran_fayoumi",
    title: "من ذا الذي يحيي العباد سواه",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://k.top4top.io/m_22716exbo1.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_46",
    category: "omran_fayoumi",
    title: "يا مؤمنون تفكروا",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://j.top4top.io/m_2271adm661.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_47",
    category: "omran_fayoumi",
    title: "يا رب القدرة أدركنا",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://g.top4top.io/m_227166x201.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_48",
    category: "omran_fayoumi",
    title: "الخير في الأعمال دوما (تسجيل مختلف)",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://f.top4top.io/m_2271rfyni1.mp3",
    badge: "ابتهال نادر"
  },
  {
    id: "omran_archive_49",
    category: "omran_fayoumi",
    title: "يا إلهي على الوفاء أعنا",
    reciter: "الشيخ محمد عمران",
    desc: "من مجموعة الـ49 ابتهالاً النادرة المنسوبة للشيخ محمد عمران؛ تسجيل أرشيفي",
    url: "https://e.top4top.io/m_2271sjxlu1.mp3",
    badge: "ابتهال نادر"
  },

  // إضافات أرشيفية موثقة من مجموعة أحسن الحديث الإسلامية
  {
    id: "archive_helbaoui_noor_1988",
    category: "helbaoui",
    title: "ابتهال من مسجد النور بالعباسية (1988)",
    reciter: "الشيخ محمد الهلباوي",
    desc: "تسجيل تراثي من مسجد النور بالعباسية، القاهرة، عام 1988",
    url: "https://archive.org/download/2071215/02%20-%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A7%D9%84%D9%87%D9%84%D8%A8%D8%A7%D9%88%D9%89%20_%20%D9%81%D9%8A%D8%AF%D9%8A%D9%88%20%D9%86%D9%80%D8%A7%D8%AF%D8%B1%20%D9%85%D9%90%D9%86%20%D9%85%D8%B3%D8%AC%D8%AF%20%D8%A7%D9%84%D9%86%D9%88%D8%B1%20%D8%A8%D9%80%20%D8%A7%D9%84%D8%B9%D8%A8%D8%A7%D8%B3%D9%8A%D8%A9%20_%20%D8%B9%D8%A7%D9%85%201988%20%D9%85.mp3",
    badge: "تسجيل إذاعي نادر",
    duration: "غير محدد"
  },
  {
    id: "archive_helbaoui_ya_rab",
    category: "helbaoui",
    title: "يا رب مالي في الوجود سواك",
    reciter: "الشيخ محمد الهلباوي",
    desc: "ابتهال تراثي من تسجيلات مجموعة أحسن الحديث",
    url: "https://archive.org/download/2071215/14%20-%20%D8%A5%D8%A8%D8%AA%D9%87%D8%A7%D9%84%20%20--%20%D9%8A%D8%A7%20%D8%B1%D8%A8%20%D9%85%D8%A7%D9%84%D9%89%20%D9%81%D9%89%20%D8%A7%D9%84%D9%88%D8%AC%D9%88%D8%AF%20%D8%B3%D9%88%D8%A7%D9%83%20--%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A7%D9%84%D9%87%D9%84%D8%A8%D8%A7%D9%88%D9%89.mp3",
    badge: "ابتهال نادر",
    duration: "غير محدد"
  },
  {
    id: "archive_imran_ilahi_dhanbi",
    category: "omran_fayoumi",
    title: "إلهي إن يكن ذنبي عظيماً",
    reciter: "الشيخ محمد عمران",
    desc: "ابتهال من مجموعة أحسن الحديث الإسلامية",
    url: "https://archive.org/download/2071215/01%20-%20%D8%A5%D8%A8%D8%AA%D9%87%D8%A7%D9%84%20270214%20--%20%D8%A5%D9%84%D9%87%D9%89%20.%20%D8%A5%D9%86%20%D9%8A%D9%83%D9%86%20%D8%B0%D9%86%D8%A8%D9%89%20%D8%B9%D8%B8%D9%8A%D9%85%D8%A7%20--%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B9%D9%85%D8%B1%D8%A7%D9%86.mp3",
    badge: "ابتهال تراثي",
    duration: "غير محدد"
  },
  {
    id: "archive_imran_hussein_1979",
    category: "omran_fayoumi",
    title: "ابتهال من مسجد الإمام الحسين (1979)",
    reciter: "الشيخ محمد عمران",
    desc: "تسجيل نادر من مسجد الإمام الحسين بالقاهرة عام 1979",
    url: "https://archive.org/download/2071215/03%20-%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B9%D9%85%D8%B1%D8%A7%D9%86%20_%20%D9%81%D9%8A%D8%AF%D9%8A%D9%88%20%D9%86%D9%80%D8%A7%D8%AF%D8%B1%20%D9%85%D9%90%D9%86%20%D9%85%D8%B3%D8%AC%D8%AF%20%D8%A7%D9%84%D8%A5%D9%85%D8%A7%D9%85%20%D8%A7%D9%84%D8%AD%D8%B3%D9%8A%D9%86%20-%20%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9%20_%20%D8%B9%D8%A7%D9%85%20%201979%20%D9%85.mp3",
    badge: "تسجيل إذاعي نادر",
    duration: "غير محدد"
  },
  {
    id: "archive_bahtimi_ya_rab",
    category: "bahtimi",
    title: "يا رب ساعدنا واهدينا",
    reciter: "الشيخ كامل يوسف البهتيمي",
    desc: "ابتهال من مجموعة أحسن الحديث الإسلامية",
    url: "https://archive.org/download/2071215/01%20-%20%D9%8A%D8%A7%20%D8%B1%D8%A8%20%D8%B3%D8%A7%D8%B9%D8%AF%D9%86%D8%A7%20%D9%88%D8%A7%D9%87%D8%AF%D9%8A%D9%86%D8%A7%20-%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%83%D8%A7%D9%85%D9%84%20%D9%8A%D9%88%D8%B3%D9%81%20%D8%A7%D9%84%D8%A8%D9%87%D8%AA%D9%8A%D9%85%D9%8A.mp3",
    badge: "ابتهال نادر",
    duration: "غير محدد"
  },
  {
    id: "archive_toukhi_yathrib",
    category: "toukhi",
    title: "من يثرب لاح الصباح",
    reciter: "الشيخ محمد الطوخي",
    desc: "ابتهال تراثي من مجموعة أحسن الحديث الإسلامية",
    url: "https://archive.org/download/2071215/02%20-%20%D8%A5%D8%A8%D8%AA%D9%87%D8%A7%D9%84%20--%20%D9%85%D9%86%20%D9%8A%D8%AB%D8%B1%D8%A8%20%D9%84%D8%A7%D8%AD%20%D8%A7%D9%84%D8%B5%D8%A8%D8%A7%D8%AD%20--%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A7%D9%84%D8%B7%D9%88%D8%AE%D9%89.mp3",
    badge: "تواشيح تراثية",
    duration: "غير محدد"
  },


  {
    id: "saeed_hafez_lughat_alkalam",
    category: "saeed_hafez",
    title: "لغة الكلام",
    reciter: "الشيخ سعيد حافظ",
    desc: "ابتهال في مدح النبي ﷺ منشور على موقع قناة الكوثر",
    url: "https://cdn1.alkawthartv.ir/original/2019/07/01/636975765381088574video.mp4",
    badge: "مدح نبوي",
    sourceTag: "قناة الكوثر",
    duration: "غير محدد"
  },


  // ─── إضافات أرشيفية جديدة من مجموعة كبار المبتهلين (Internet Archive: 2071215) ───
  {
    id: "archive_ismail_samkari_rasul",
    category: "samkari",
    title: "رسول الله ما ضل عن وحي الإله وما غوى",
    reciter: "الشيخ إسماعيل السمكري",
    desc: "ابتهال تراثي من مجموعة تسجيلات كبار المبتهلين في السبعينات والثمانينات",
    url: "https://archive.org/download/2071215/01%20-%20%D8%B1%D8%B3%D9%88%D9%84%20%D8%A7%D9%84%D9%84%D9%87%20%D9%85%D8%A7%20%D8%B6%D9%84%20%D8%B9%D9%86%20%D9%88%D8%AD%D9%89%20%D8%A7%D9%84%D8%A7%D9%84%D9%87%20%D9%88%D9%85%D8%A7%20%D8%BA%D9%88%D9%89%20_%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A7%D8%B3%D9%85%D8%A7%D8%B9%D9%8A%D9%84%20%D8%A7%D9%84%D8%B3%D9%85%D9%83%D8%B1%D9%89%20_%20%D8%A7%D8%A8%D8%AA%D9%87%D8%A7%D9%84%20%D9%86%D8%A7%D8%AF%D8%B1%20..%20%D8%AD%D8%B5%D8%B1%D9%8A%D9%8B%D8%A7.mp3",
    badge: "مديح نبوي تراثي",
    sourceTag: "Internet Archive – مجموعة 2071215",
    versionTag: "MP3",
    duration: "غير محدد"
  },
  {
    id: "archive_tobar_tasbih_ard",
    category: "tobour",
    title: "تسبح لك الأرض",
    reciter: "الشيخ نصر الدين طوبار",
    desc: "ابتهال من أرشيف كبار المبتهلين في السبعينات والثمانينات",
    url: "https://archive.org/download/2071215/04%20-%20%D8%A5%D8%A8%D8%AA%D9%87%D8%A7%D9%84%20--%20%D9%85.%20%D8%AA%D8%B3%D8%A8%D8%AD%20%D9%84%D9%83%20%D8%A7%D9%84%D8%A3%D8%B1%D8%B6%20--%20%D9%86%D8%B5%D8%B1%D8%A7%D9%84%D8%AF%D9%8A%D9%86%20%D8%B7%D9%88%D8%A8%D8%A7%D8%B1.mp3",
    badge: "ابتهال إذاعي",
    sourceTag: "Internet Archive – مجموعة 2071215",
    versionTag: "MP3",
    duration: "غير محدد"
  },
  {
    id: "archive_ismail_ilaahi_daja",
    category: "samkari",
    title: "إلهي جئت في جوف الدجى متضرعًا",
    reciter: "الشيخ إسماعيل السمكري",
    desc: "مناجاة تراثية من تسجيلات الإذاعة والمساجد المحفوظة في الأرشيف",
    url: "https://archive.org/download/2071215/03%20-%20%D8%A5%D9%84%D9%87%D9%89%20%D8%AC%D8%A6%D8%AA%20%D9%81%D9%89%20%D8%AC%D9%88%D9%81%20%D8%A7%D9%84%D8%AF%D8%AC%D9%89%20%D9%85%D8%AA%D8%B6%D8%B1%D8%B9%D8%A7%20_%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A7%D8%B3%D9%85%D8%A7%D8%B9%D9%8A%D9%84%20%D8%A7%D9%84%D8%B3%D9%85%D9%83%D8%B1%D9%89%20_%20%D8%A7%D8%A8%D8%AA%D9%87%D8%A7%D9%84%20%D9%86%D8%A7%D8%AF%D8%B1%20..%20%D8%AD%D8%B5%D8%B1%D9%8A%D9%8B%D8%A7.mp3",
    badge: "مناجاة",
    sourceTag: "Internet Archive – مجموعة 2071215",
    versionTag: "MP3",
    duration: "غير محدد"
  },
  {
    id: "archive_bahtimi_nabiyan",
    category: "bahtimi",
    title: "يا نبيًا سمت بك العلياء",
    reciter: "الشيخ كامل يوسف البهتيمي",
    desc: "مديح نبوي من التسجيلات التراثية المحفوظة على Internet Archive",
    url: "https://archive.org/download/2071215/%D9%8A%D8%A7%20%D9%86%D8%A8%D9%8A%D8%A7%20%D8%B3%D9%85%D8%AA%20%D8%A8%D9%83%20%D8%A7%D9%84%D8%B9%D9%84%D9%8A%D8%A7%D8%A1%20-%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%83%D8%A7%D9%85%D9%84%20%D9%8A%D9%88%D8%B3%D9%81%20%D8%A7%D9%84%D8%A8%D9%87%D8%AA%D9%8A%D9%85%D9%8A.mp3",
    badge: "مديح نبوي",
    sourceTag: "Internet Archive – مجموعة 2071215",
    versionTag: "MP3",
    duration: "غير محدد"
  },
  {
    id: "archive_bahtimi_bushra",
    category: "bahtimi",
    title: "بشرى لنا معشر الإسلام",
    reciter: "الشيخ كامل يوسف البهتيمي",
    desc: "ابتهال تراثي من مجموعة كبار المبتهلين",
    url: "https://archive.org/download/2071215/%D8%A8%D8%B4%D8%B1%D9%89%20%D9%84%D9%86%D8%A7%20%D9%85%D8%B9%D8%B4%D8%B1%20%D8%A7%D9%84%D8%A5%D8%B3%D9%84%D8%A7%D9%85%20-%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%83%D8%A7%D9%85%D9%84%20%D9%8A%D9%88%D8%B3%D9%81%20%D8%A7%D9%84%D8%A8%D9%87%D8%AA%D9%8A%D9%85%D9%8A.mp3",
    badge: "ابتهال تراثي",
    sourceTag: "Internet Archive – مجموعة 2071215",
    versionTag: "MP3",
    duration: "غير محدد"
  },
  {
    id: "archive_hassan_qassem_rahman",
    category: "hassan_qassem",
    title: "إلى الرحمن تبتهل القلوب",
    reciter: "الشيخ حسن قاسم",
    desc: "ابتهال تراثي من تسجيلات كبار المبتهلين في السبعينات والثمانينات",
    url: "https://archive.org/download/2071215/24%20-%20%D8%A5%D9%84%D9%89%20%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D8%A7%D9%86%20%D8%AA%D8%A8%D8%AA%D9%87%D9%84%20%D8%A7%D9%84%D9%82%D9%84%D9%88%D8%A8%20--%20%D8%AD%D8%B3%D9%86%20%D9%82%D8%A7%D8%B3%D9%85.mp3",
    badge: "نفحات تراثية",
    sourceTag: "Internet Archive – مجموعة 2071215",
    versionTag: "MP3",
    duration: "غير محدد"
  },
  {
    id: "batch2_naqshbandi_nafs_tashku",
    category: "naqshbandi",
    title: "ابتهال النفس تشكو (كامل - جودة عالية)",
    reciter: "الشيخ سيد النقشبندي",
    desc: "ابتهال النفس تشكو كاملًا بجودة عالية",
    url: "https://archive.org/download/20240309_20240309_1714/النقشبندي%20-%20ابتهال%20النفس%20تشكو%20-%20كامل%20-%20جودة%20عالية.mp3",
    badge: "ابتهال نادر",
    sourceTag: "Internet Archive",
    versionTag: "MP3 مباشر"
  },
  {
    id: "batch2_naqshbandi_sitr",
    category: "naqshbandi",
    title: "يا من له ستر علي جميل",
    reciter: "الشيخ سيد النقشبندي",
    desc: "ابتهال يا من له ستر علي جميل",
    url: "https://archive.org/download/20240309_20240309_1714/يامن%20له%20ستر%20علي%20جميل%20ابتهال%20الشيخ%20سيد%20النقشبندي_.mp3",
    badge: "ابتهال",
    sourceTag: "Internet Archive",
    versionTag: "MP3 مباشر"
  },
  {
    id: "batch2_naqshbandi_zainab_1964",
    category: "naqshbandi",
    title: "ابتهالات نادرة من ساحة مسجد السيدة زينب 1964",
    reciter: "الشيخ سيد النقشبندي",
    desc: "تسجيل نادر من ساحة مسجد السيدة زينب بالقاهرة عام 1964",
    url: "https://archive.org/download/20240309_20240309_1714/إبتهالات%20نادرة%20جداللشيخ%20سيد%20النقشبندي%20من%20ساحة%20مسجد%20السيدة%20زينب%20بالقاهرة%20عام%201964مبصوت%20رائع%20وجميل.mp3",
    badge: "تسجيل نادر - 1964",
    sourceTag: "Internet Archive",
    versionTag: "MP3 مباشر"
  },
  {
    id: "batch2_naqshbandi_karam",
    category: "naqshbandi",
    title: "يا رب كرمك علينا",
    reciter: "الشيخ سيد النقشبندي",
    desc: "ابتهال يا رب كرمك علينا",
    url: "https://archive.org/download/20240309_20240309_1714/يارب%20كرمك%20علينا.mp3",
    badge: "ابتهال",
    sourceTag: "Internet Archive",
    versionTag: "MP3 مباشر"
  },
  {
    id: "batch2_naqshbandi_nour",
    category: "naqshbandi",
    title: "يا نور يوم ولد (الكوكب الأرضي)",
    reciter: "الشيخ سيد النقشبندي",
    desc: "ابتهال يا نور يوم ولد - الكوكب الأرضي",
    url: "https://archive.org/download/20240309_20240309_1714/يانور%20يوم%20ولد%20-%20الكوكب%20الأرضي%20-%20الشيخ%20سيد%20النقشبندي%20-%20النسخه%20المرئيه%20لأول%20مره.mp3",
    badge: "ابتهال",
    sourceTag: "Internet Archive",
    versionTag: "MP3 مباشر"
  },
  {
    id: "batch2_naqshbandi_mashi",
    category: "naqshbandi",
    title: "ماشي بنور الله",
    reciter: "الشيخ سيد النقشبندي",
    desc: "ابتهال ماشي بنور الله",
    url: "https://archive.org/download/54696850/ماشي%20بنور%20الله%20-%20سيد%20النقشبندي-98687528.mp3",
    badge: "ابتهال",
    sourceTag: "Internet Archive",
    versionTag: "MP3 مباشر"
  },
  {
    id: "batch2_tobar_alameen",
    category: "tobour",
    title: "يا إله العالمين",
    reciter: "الشيخ نصر الدين طوبار",
    desc: "ابتهال يا إله العالمين",
    url: "https://archive.org/download/20230916_20230916_0316/يا%20إله%20العالمين%20-%20الشيخ%20نصر%20الدين%20طوبار%20-%20خشوع%20واحساس%20لايوصف.mp3",
    badge: "ابتهال",
    sourceTag: "Internet Archive",
    versionTag: "MP3 مباشر"
  },
  {
    id: "batch2_tobar_yunus",
    category: "tobour",
    title: "ابتهال يا من آمنت يونس في بطن الحوت",
    reciter: "الشيخ نصر الدين طوبار",
    desc: "ابتهال يا من آمنت يونس في بطن الحوت",
    url: "https://archive.org/download/20230916_20230916_0316/ابتهال%20يا%20من%20آمنت%20يونس%20فى%20بطن%20الحوت%20-%20الشيخ%20نصر%20الدين%20طوبار.mp3",
    badge: "ابتهال",
    sourceTag: "Internet Archive",
    versionTag: "MP3 مباشر"
  },
  {
    id: "batch2_tobar_moonesi",
    category: "tobour",
    title: "يا مؤنسي في وحدتي يا منقذي في شدتي",
    reciter: "الشيخ نصر الدين طوبار",
    desc: "ابتهال يا مؤنسي في وحدتي يا منقذي في شدتي",
    url: "https://archive.org/download/20230916_20230916_0316/يا%20مؤنسي%20في%20وحدتي%20يا%20منقذي%20في%20شدتي%20_.%20نصر%20الدين%20طوبار.mp3",
    badge: "ابتهال",
    sourceTag: "Internet Archive",
    versionTag: "MP3 مباشر"
  },
  {
    id: "batch2_tobar_rahaba",
    category: "tobour",
    title: "يا رب عدت إلى رحابك (ابتهال نادر)",
    reciter: "الشيخ نصر الدين طوبار",
    desc: "ابتهال نادر: يا رب عدت إلى رحابك",
    url: "https://archive.org/download/20230916_20230916_0316/إبتهال%20نادر-نصر%20الدين%20طوبار-%20يارب%20عدت%20إلى%20رحابك-59%20دقيقة.mp3",
    badge: "ابتهال نادر",
    sourceTag: "Internet Archive",
    versionTag: "MP3 مباشر"
  },
  {
    id: "batch2_tobar_nafisa_1985",
    category: "tobour",
    title: "ابتهال نادر من مسجد السيدة نفيسة - القاهرة 1985",
    reciter: "الشيخ نصر الدين طوبار",
    desc: "ابتهال نادر من مسجد السيدة نفيسة بالقاهرة عام 1985",
    url: "https://archive.org/download/a214aaaaaaaaaaaaaaaaa/33%20-%20الشيخ%20نصر%20الدين%20طوبار%20_%20نـادر%20من%20مسجد%20السيدة%20نفيسة%20-%20القاهرة%20_%20عام%201985%20م.mp3",
    badge: "تسجيل نادر - 1985",
    sourceTag: "Internet Archive",
    versionTag: "MP3 مباشر"
  },
  {
    id: "batch2_fashni_hejaz",
    category: "fashni",
    title: "لي فيك يا أرض الحجاز حبيب (ابتهال نادر)",
    reciter: "الشيخ طه الفشني",
    desc: "ابتهال نادر: لي فيك يا أرض الحجاز حبيب",
    url: "https://archive.org/download/20240309_20240309_1715/001%20ابتهال%20نادر%20لملك%20المقامات%20واسطوره%20الإبتهالات%20الشيخ%20الفذ%20طه%20الفشنى%20لى%20فيكى%20يا%20ارض%20الحجاز%20حبيب.mp3",
    badge: "ابتهال نادر",
    sourceTag: "Internet Archive",
    versionTag: "MP3 مباشر"
  },
  {
    id: "batch2_fashni_ithmi",
    category: "fashni",
    title: "إلهي إن يكن ذنبي عظيمًا",
    reciter: "الشيخ طه الفشني",
    desc: "ابتهال إلهي إن يكن ذنبي عظيمًا",
    url: "https://archive.org/download/20240309_20240309_1715/002%20ابتهالات%20القارئ%20الشيخ%20طه%20الفشني%20-%20إلهي%20إن%20يكن%20ذنبي%20عظيمًا.mp3",
    badge: "ابتهال",
    sourceTag: "Internet Archive",
    versionTag: "MP3 مباشر"
  },
  {
    id: "batch2_fashni_bahraa",
    category: "fashni",
    title: "بحراء حقًا كنت تخلو عابدًا",
    reciter: "الشيخ طه الفشني",
    desc: "ابتهال بحراء حقًا كنت تخلو عابدًا",
    url: "https://archive.org/download/20240309_20240309_1715/003%20ابتهالات%20القارئ%20الشيخ%20طه%20الفشني%20-%20بحراء%20حقًا%20كنت%20تخلو%20عابدًا.mp3",
    badge: "ابتهال",
    sourceTag: "Internet Archive",
    versionTag: "MP3 مباشر"
  },
  {
    id: "batch2_fashni_yawm_agharr",
    category: "fashni",
    title: "يوم أغر وليلة غراء",
    reciter: "الشيخ طه الفشني",
    desc: "ابتهال يوم أغر وليلة غراء",
    url: "https://archive.org/download/20240309_20240309_1715/006%20الشيخ%20طه%20الفشني%20-%20يوم%20اغر%20وليلة%20غراء.mp3",
    badge: "ابتهال",
    sourceTag: "Internet Archive",
    versionTag: "MP3 مباشر"
  },
  {
    id: "batch2_fashni_aal_bayt",
    category: "fashni",
    title: "يا آل بيت النبي (مسجد خالد بن الوليد بحمص 1959)",
    reciter: "الشيخ طه الفشني",
    desc: "ابتهال يا آل بيت النبي من مسجد خالد بن الوليد بحمص عام 1959",
    url: "https://archive.org/download/20240309_20240309_1715/008%20كنز%20ثمين%20!%20الشيخ%20طه%20الفشنى%20ابتهال%20يا%20آل%20بيت%20النبى%20بمسجد%20خالد%20بن%20الوليد%20بحمص%201959%20حصريّات.mp3",
    badge: "تسجيل نادر - 1959",
    sourceTag: "Internet Archive",
    versionTag: "MP3 مباشر"
  },
  {
    id: "batch2_fashni_mukhtar",
    category: "fashni",
    title: "يا أيها المختار ثم حب الحسين",
    reciter: "الشيخ طه الفشني",
    desc: "ابتهال يا أيها المختار ثم حب الحسين",
    url: "https://archive.org/download/20240309_20240309_1715/009%20يا%20أيها%20المختار%20ثم%20حب%20الحسين%20طه%20الفشني%20ابتهالات.mp3",
    badge: "ابتهال",
    sourceTag: "Internet Archive",
    versionTag: "MP3 مباشر"
  },
  {
    id: "batch2_omran_burssaid_1987",
    category: "omran_fayoumi",
    title: "ابتهالات نادرة من أحد مساجد بورسعيد 1987",
    reciter: "الشيخ محمد عمران",
    desc: "ابتهالات نادرة من أحد مساجد بورسعيد عام 1987",
    url: "https://archive.org/download/20230916_20230916_0318/003%20الشيخ%20محمد%20عمران%20ابتهالات%20نادرة%20جدًا%20من%20أحد%20مساجد%20بورسعيد%201987%20_.%20حصريًا.mp3",
    badge: "تسجيل نادر - 1987",
    sourceTag: "Internet Archive",
    versionTag: "MP3 مباشر"
  },
  {
    id: "batch2_omran_sobhane",
    category: "omran_fayoumi",
    title: "سبحان من عنت الوجوه لوجهه (تسجيل 1993)",
    reciter: "الشيخ محمد عمران",
    desc: "ابتهال سبحان من عنت الوجوه لوجهه - تسجيل 1993",
    url: "https://archive.org/download/20230916_20230916_0318/005%20سبحان%20من%20عنت%20الوجوة%20لوجهه%20-%20الشيخ%20محمد%20عمران%20-%20فيديو%20نادر%20عام%201993.mp3",
    badge: "تسجيل نادر - 1993",
    sourceTag: "Internet Archive",
    versionTag: "MP3 مباشر"
  },
  {
    id: "batch2_omran_manajat",
    category: "omran_fayoumi",
    title: "مناجاة وتضرع وتبتل (ابتهالات الفجر - جودة عالية)",
    reciter: "الشيخ محمد عمران",
    desc: "مناجاة وتضرع وتبتل من ابتهالات الفجر بجودة عالية",
    url: "https://archive.org/download/20230916_20230916_0318/007%20مناجاة%20وتضرع%20وتبتُل%20من%20الشيخ%20محمد%20عمران%20ابتهالات%20الفجر%20جودة%20عالية%20HD.mp3",
    badge: "ابتهالات الفجر",
    sourceTag: "Internet Archive",
    versionTag: "MP3 مباشر"
  },
  {
    id: "batch2_fayoumi_amdeh",
    category: "omran_fayoumi",
    title: "امدح المكمل",
    reciter: "الشيخ محمد الفيومي",
    desc: "توشيح امدح المكمل بصوت الشيخ محمد الفيومي",
    url: "https://archive.org/download/54696850/الشيخ%20محمد%20الفيومي%20-%20امدح%20المكمل%20محمد%20الفيومي-235890956.mp3",
    badge: "توشيح",
    sourceTag: "Internet Archive",
    versionTag: "MP3 مباشر"
  },
  {
    id: "batch3_bahtimi_sarit_min_haram",
    category: "bahtimi",
    title: "سريت من حرم ليلاً",
    reciter: "الشيخ كامل يوسف البهتيمي",
    desc: "ابتهال سريت من حرم ليلاً بصوت الشيخ كامل يوسف البهتيمي",
    url: "https://archive.org/download/a214aaaaaaaaaaaaaaaaa/35%20-%20سريت%20من%20حرم%20ليلاً%20-%20الشيخ%20كامل%20يوسف%20البهتيمي.mp3",
    badge: "ابتهال نادر",
    sourceTag: "Archive.org",
    versionTag: "MP3 مباشر",
    duration: "غير محدد"
  },

];

// ═══════════════════════════════════════════════════════════════
// 6. موسوعة حصن المسلم والأذكار اليومية الشاملة (أكثر من 80 ذكراً ودعاءً بالتشكيل التام)
// ═══════════════════════════════════════════════════════════════
const AZKAR_DATA = {
  morning: {
    title: "أذكار الصباح",
    icon: "☀️",
    items: [
      {
        id: "m_kursi",
        text: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ.",
        count: 1,
        reward: "مَن قرأها حين يُصبح أُجير من الجنّ حتى يُمسي"
      },
      {
        id: "m_muawidhat",
        text: "قراءة سُوَر: الإخلاص، والفلق، والناس (ثلاث مرّات).",
        count: 3,
        reward: "تكفيكَ من كلِّ شيءٍ في يومِك"
      },
      {
        id: "m_asbahna",
        text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ.",
        count: 1,
        reward: "حفظ تام، ونفي الكسل، والوقاية من عذاب القبر والنار"
      },
      {
        id: "m_sayyid_istighfar",
        text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.",
        count: 1,
        reward: "سيد الاستغفار: مَن قاله موقناً به ومات من يومه دخل الجنة"
      },
      {
        id: "m_raditu",
        text: "رَضِيتُ بِاللَّهِ رَبّاً، وَبِالإِسْلاَمِ دِيناً، وَبِمُحَمَّدٍ ﷺ نَبِيّاً وَرَسُولاً.",
        count: 3,
        reward: "كان حقّاً على الله أن يُرضيَه يوم القيامة"
      },
      {
        id: "m_afw_afiyah",
        text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي.",
        count: 1,
        reward: "دعاء الحفظ والستر الشامل في الدين والبدن والأهل والمال"
      },
      {
        id: "m_bismillah_ladi",
        text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.",
        count: 3,
        reward: "لم يضرّه شيءٌ ولم تُصِبه فجأة بلاء حتى يُمسي"
      },
      {
        id: "m_aoodhu_bikalimat",
        text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.",
        count: 3,
        reward: "حفظ تام من شر الهوام وكل ذي شر وخبيث"
      },
      {
        id: "m_ya_hayyu",
        text: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.",
        count: 1,
        reward: "صلاح الشأن كله ودوام التوكل على الحي القيوم"
      },
      {
        id: "m_allahumma_bika_asbahna",
        text: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ.",
        count: 1,
        reward: "استشعار معية الله وتجديد العهد بحمده ونعمه"
      },
      {
        id: "m_aafini",
        text: "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ، وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ.",
        count: 3,
        reward: "حفظ العافية في الجسد والحواس والاستعاذة من الفقر وعذاب القبر"
      },
      {
        id: "m_fitrat_islam",
        text: "أَصْبَحْنَا عَلَى فِطْرَةِ الإِسْلَامِ، وَعَلَى كَلِمَةِ الإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفاً مُسْلِماً وَمَا كَانَ مِنَ الْمُشْرِكِينَ.",
        count: 1,
        reward: "الثبات على التوحيد الخالص والفطرة النبوية المباركة"
      },
      {
        id: "m_subhan_adada_khalqihi",
        text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.",
        count: 3,
        reward: "تزن عبادة ساعات طوال من التسبيح والذكر المتواصل"
      },
      {
        id: "m_fatir_samawat",
        text: "اللَّهُمَّ فَاطِرَ السَّمَاوَاتِ وَالأَرْضِ، عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءاً أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ.",
        count: 1,
        reward: "الحصن الحصين من نزغات الشيطان ومكائد النفس الأمارة"
      },
      {
        id: "m_tahlil_100",
        text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.",
        count: 10,
        reward: "كانت له عدل عشر رقاب، وكُتبت له مائة حسنة ومُحيت عنه مائة سيئة"
      },
      {
        id: "m_salawat",
        text: "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ.",
        count: 10,
        reward: "مَن صلّى عليّ حين يُصبح وحين يُمسي أدركته شفاعتي يوم القيامة"
      }
    ]
  },

  evening: {
    title: "أذكار المساء",
    icon: "🌙",
    items: [
      {
        id: "e_kursi",
        text: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ.",
        count: 1,
        reward: "مَن قرأها حين يُمسي أُجير من الجنّ حتى يُصبح"
      },
      {
        id: "e_khawateem_baqarah",
        text: "آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ ۝ لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِن قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنتَ مَوْلَانَا فَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ.",
        count: 1,
        reward: "مَن قرأ بالآيتين من آخر سورة البقرة في ليلةٍ كفتاه"
      },
      {
        id: "e_muawidhat",
        text: "قراءة سُوَر: الإخلاص، والفلق، والناس (ثلاث مرّات).",
        count: 3,
        reward: "حفظ ووقاية تامة من كل مكروه وشر حتى الصباح"
      },
      {
        id: "e_amsayna",
        text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ.",
        count: 1,
        reward: "حفظ المساء وراحة النفس وأمان الليلة حتى يصبح"
      },
      {
        id: "e_sayyid_istighfar",
        text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.",
        count: 1,
        reward: "سيد الاستغفار: مَن قاله موقناً به فمات من ليلته دخل الجنة"
      },
      {
        id: "e_raditu",
        text: "رَضِيتُ بِاللَّهِ رَبّاً، وَبِالإِسْلاَمِ دِيناً، وَبِمُحَمَّدٍ ﷺ نَبِيّاً وَرَسُولاً.",
        count: 3,
        reward: "كان حقّاً على الله أن يُرضيَه ويسعده في ليلته"
      },
      {
        id: "e_bismillah_ladi",
        text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.",
        count: 3,
        reward: "لم تصبه فجأة بلاء حتى يصبح في رعاية الله وحفظه"
      },
      {
        id: "e_aoodhu_bikalimat",
        text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.",
        count: 3,
        reward: "لم يضره في تلك الليلة شيء من لدغة أو هامة"
      },
      {
        id: "e_afw_afiyah",
        text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي.",
        count: 1,
        reward: "حفظ تام من نوائب الليل وغوائله"
      },
      {
        id: "e_allahumma_ushhiduka",
        text: "اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّداً عَبْدُكَ وَرَسُولُكَ.",
        count: 4,
        reward: "مَن قالها أربع مرات أعتقه الله من النار"
      },
      {
        id: "e_ya_hayyu",
        text: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.",
        count: 1,
        reward: "الاعتصام برحمة الله وتوكيله في تدبير الليل كله"
      },
      {
        id: "e_allahumma_bika_amsayna",
        text: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ.",
        count: 1,
        reward: "حمداً لله على نعمة المساء والإقرار بالمصير إليه"
      },
      {
        id: "e_aafini",
        text: "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ، وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ.",
        count: 3,
        reward: "العافية في الجسد والسمع والبصر والأمان من الفتن"
      },
      {
        id: "e_subhan_100",
        text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.",
        count: 100,
        reward: "حُطّت خطاياه وإن كانت مثل زبد البحر ولم يأتِ أحدٌ بأفضل مما جاء به"
      },
      {
        id: "e_astaghfirullah_100",
        text: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ.",
        count: 100,
        reward: "مغفرة الذنوب وفتح أبواب الرزق والسكينة"
      },
      {
        id: "e_salawat",
        text: "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ.",
        count: 10,
        reward: "مَن صلّى عليّ عشراً حين يُمسي أدركته شفاعتي"
      }
    ]
  },

  post_prayer: {
    title: "أذكار بعد الصلاة",
    icon: "🕌",
    items: [
      {
        id: "p_istighfar",
        text: "أَسْتَغْفِرُ اللَّهَ، أَسْتَغْفِرُ اللَّهَ، أَسْتَغْفِرُ اللَّهَ. اللَّهُمَّ أَنْتَ السَّلاَمُ وَمِنْكَ السَّلاَمُ، تَبَارَكْتَ يَا ذَا الْجَلاَلِ وَالإِكْرَامِ.",
        count: 1,
        reward: "سنة المصطفى ﷺ فور التسليم من الفريضة"
      },
      {
        id: "p_tahlil_la_mania",
        text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ.",
        count: 1,
        reward: "الإقرار بكمال قدرة الله وتفرده بالعطاء والمنع"
      },
      {
        id: "p_la_hawla",
        text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ، لَا إِلَهَ إِلَّا اللَّهُ، وَلَا نَعْبُدُ إِلَّا إِيَّاهُ، لَهُ النِّعْمَةُ وَلَهُ الْفَضْلُ وَلَهُ الثَّنَاءُ الْحَسَنُ، لَا إِلَهَ إِلَّا اللَّهُ مُخْلِصِينَ لَهُ الدِّينَ وَلَوْ كَرِهَ الْكَافِرُونَ.",
        count: 1,
        reward: "تحقيق التوحيد الخالص وشكر النعم والآلاء"
      },
      {
        id: "p_tasbeeh_33",
        text: "سُبْحَانَ اللَّهِ (33)، وَالْحَمْدُ لِلَّهِ (33)، وَاللَّهُ أَكْبَرُ (33)، وَتَمَامَ الْمِائَةِ: لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.",
        count: 1,
        reward: "غُفرت خطاياه وإن كانت مثل زبد البحر"
      },
      {
        id: "p_kursi",
        text: "قراءة آية الكرسي دبر كل صلاة مكتوبة: {اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...}",
        count: 1,
        reward: "مَن قرأها دبر كل صلاة مكتوبة لم يمنعه من دخول الجنة إلا أن يموت"
      },
      {
        id: "p_ikhlas_muawidhat",
        text: "قراءة سورة الإخلاص، والمعوذتين (الفلق والناس) دبر كل صلاة.",
        count: 1,
        reward: "حفظ وصيانة إلهية بين الصلوات الخمس"
      },
      {
        id: "p_aanni_ala_dhikrika",
        text: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ، وَشُكْرِكَ، وَحُسْنِ عِبَادَتِكَ.",
        count: 1,
        reward: "وصية النبي ﷺ لمعاذ بن جبل رضي الله عنه"
      },
      {
        id: "p_aoodhu_minal_jubn",
        text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْجُبْنِ، وَأَعُوذُ بِكَ أَنْ أُرَدَّ إِلَى أَرْذَلِ الْعُمُرِ، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الدُّنْيَا، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ.",
        count: 1,
        reward: "الاستعاذة النبوية الجامعة من آفات النفس والآخرة"
      },
      {
        id: "p_qini_adhabak",
        text: "رَبِّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.",
        count: 3,
        reward: "طلب النجاة والسلامة يوم الحساب والقيامة"
      },
      {
        id: "p_fajr_maghrib_10",
        text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ يُحْيِي وَيُمِيتُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ (10 مرات بعد الفجر والمغرب قبل أن يثني رجليه).",
        count: 10,
        reward: "كُتبت له عشر حسنات ومُحيت عنه عشر سيئات ورُفع له عشر درجات وكان في حرز من كل مكروه"
      }
    ]
  },

  sleep_wake: {
    title: "النوم والاستيقاظ",
    icon: "😴",
    items: [
      {
        id: "s_bismika_rabbi",
        text: "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ.",
        count: 1,
        reward: "حفظ النفس والروح عند النوم ورعايتها بلطف الله"
      },
      {
        id: "s_nafk_kaffayn",
        text: "جمع الكفين وقراءة الإخلاص والمعوذتين، والنفث فيهما ومسح ما استطاع من الجسد (ثلاث مرّات).",
        count: 3,
        reward: "سنة المصطفى ﷺ لوقاية الجسد والروح من الكوابيس والشرور"
      },
      {
        id: "s_kursi",
        text: "قراءة آية الكرسي كاملة قبل النوم: {اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...}",
        count: 1,
        reward: "لا يزال عليك من الله حافظ ولا يقربك شيطان حتى تصبح"
      },
      {
        id: "s_aslamtu_nafsi",
        text: "اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَوَجَّهْتُ وَجْهِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ، آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ، وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ.",
        count: 1,
        reward: "مَن قالها ومات من ليلته مات على الفطرة"
      },
      {
        id: "s_tasbeeh_fatimah",
        text: "سُبْحَانَ اللَّهِ (33)، وَالْحَمْدُ لِلَّهِ (33)، وَاللَّهُ أَكْبَرُ (34) عند النوم.",
        count: 1,
        reward: "وصية النبي ﷺ لفاطمة وعلي رضي الله عنهما؛ خيرٌ لهما من خادم وقوة للبدن"
      },
      {
        id: "s_quran_mulk",
        text: "قراءة سورة الملك المباركة كاملة: {تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ...}",
        count: 1,
        reward: "المانعة المنجية من عذاب القبر"
      },
      {
        id: "s_wake_alhamdulillah",
        text: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ.",
        count: 1,
        reward: "حمد الله فور اليقظة على نعمة الحياة وانبعاث الجسد"
      },
      {
        id: "s_wake_aafani",
        text: "الْحَمْدُ لِلَّهِ الَّذِي عَافَانِي فِي جَسَدِي، وَرَدَّ عَلَيَّ رُوحِي، وَأَذِنَ لِي بِذِكْرِهِ.",
        count: 1,
        reward: "شكر العافية وتجدد الأجل لذكره تبارك وتعالى"
      },
      {
        id: "s_wake_tahlil",
        text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ، اللَّهُمَّ اغْفِرْ لِي.",
        count: 1,
        reward: "مَن تعارّ من الليل فقالها ثم دعا استُجيب له، وإن قام فتوضأ وصلى قُبلت صلاته"
      },
      {
        id: "s_quran_kafirun",
        text: "قراءة سورة الكافرون كاملة: {قُلْ يَا أَيُّهَا الْكَافِرُونَ...} عند النوم.",
        count: 1,
        reward: "براءةٌ من الشرك لمن قرأها قبل أن ينام"
      }
    ]
  },

  quranic_duas: {
    title: "أدعية قرآنية مأثورة",
    icon: "📖",
    items: [
      {
        id: "q_rabbana_atina",
        text: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
        count: 3,
        reward: "أجمع دعاء للخير كله وسعادة الدارين ووقاية من النار"
      },
      {
        id: "q_la_tuzigh",
        text: "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً ۚ إِنَّكَ أَنتَ الْوَهَّابُ",
        count: 3,
        reward: "سؤال الثبات على الصراط المستقيم والاعتصام بالرحمة الإلهية"
      },
      {
        id: "q_walidayn",
        text: "رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
        count: 3,
        reward: "أعظم دعاء لبر الوالدين وطلب الرحمة والرضوان لهما"
      },
      {
        id: "q_sharh_sadr",
        text: "رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي ۝ وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي ۝ يَفْقَهُوا قَوْلِي",
        count: 3,
        reward: "دعاء موسى عليه السلام لانشراح الصدر وتيسير العسير"
      },
      {
        id: "q_hab_lana_azwajina",
        text: "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
        count: 3,
        reward: "صلاح الذرية والأسرة ونيل إمامة المتقين بالهدى والتقى"
      },
      {
        id: "q_yunus",
        text: "لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ",
        count: 3,
        reward: "دعوة ذي النون: ما دعا بها مسلم في كربة إلا فرّج الله عنه"
      },
      {
        id: "q_rabbana_faghfir_lana",
        text: "رَّبَّنَا إِنَّنَا سَمِعْنَا مُنَادِيًا يُنَادِي لِلْإِيمَانِ أَنْ آمِنُوا بِرَبِّكُمْ فَآمَنَّا ۚ رَبَّنَا فَاغْفِرْ لَنَا ذُنُوبَنَا وَكَفِّرْ عَنَّا سَيِّئَاتِنَا وَتَوَفَّنَا مَعَ الْأَبْرَارِ",
        count: 3,
        reward: "سؤال المغفرة وتكفير السيئات والوفاة مع الصالحين الأخيار"
      },
      {
        id: "q_hasbiyallah",
        text: "حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ ۖ عَلَيْهِ تَوَكَّلْتُ ۖ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ",
        count: 7,
        reward: "مَن قالها سبع مرات كفاه الله ما أهمه من أمر الدنيا والآخرة"
      },
      {
        id: "q_rabb_innee_lima_anzalta",
        text: "رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ",
        count: 3,
        reward: "دعاء الكليم موسى عليه السلام لجلب الخير والرزق وتيسير الزواج"
      },
      {
        id: "q_rabb_hab_lee_hukman",
        text: "رَبِّ هَبْ لِي حُكْمًا وَأَلْحِقْنِي بِالصَّالِحِينَ ۝ وَاجْعَل لِّي لِسَانَ صِدْقٍ فِي الْآخِرِينَ ۝ وَاجْعَلْنِي مِن وَرَثَةِ جَنَّةِ النَّعِيمِ",
        count: 3,
        reward: "دعاء إبراهيم الخليل عليه السلام لنيل الحكمة والذكر الطيب والجنة"
      }
    ]
  },

  prophetic_duas: {
    title: "أدعية نبوية جامعة",
    icon: "🤲",
    items: [
      {
        id: "pr_huda_tuqa",
        text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى.",
        count: 3,
        reward: "جمع أصول الفلاح في النفس والمال والدين والعاقبة"
      },
      {
        id: "pr_zawaal_nimatika",
        text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ زَوَالِ نِعْمَتِكَ، وَتَحَوُّلِ عَافِيَتِكَ، وَفُجَاءَةِ نِقْمَتِكَ، وَجَمِيعِ سَخَطِكَ.",
        count: 3,
        reward: "استدامة النعم ودفع البلايا الفجائية والمصائب"
      },
      {
        id: "pr_ya_muqallib",
        text: "يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ.",
        count: 3,
        reward: "أكثر دعاء كان يدعو به الحبيب المصطفى ﷺ للثبات"
      },
      {
        id: "pr_hamm_hazan",
        text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ.",
        count: 3,
        reward: "تفريج الهموم والديون ودفع الوهن والكسل"
      },
      {
        id: "pr_sayyid_duaa",
        text: "اللَّهُمَّ أَصْلِحْ لِي دِينِي الَّذِي هُوَ عِصْمَةُ أَمْرِي، وَأَصْلِحْ لِي دُنْيَايَ الَّتِي فِيهَا مَعَاشِي، وَأَصْلِحْ لِي آخِرَتِي الَّتِي فِيهَا مَعَادِي، وَاجْعَلِ الْحَيَاةَ زِيَادَةً لِي فِي كُلِّ خَيْرٍ، وَاجْعَلِ الْمَوْتَ رَاحَةً لِي مِنْ كُلِّ شَرٍّ.",
        count: 1,
        reward: "دعاء جامع لخير المعاش والمعاد ومآلات الأمور كلها"
      },
      {
        id: "pr_ilm_naafi",
        text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْماً نَافِعاً، وَرِزْقاً طَيِّباً، وَعَمَلاً مُتَقَبَّلاً.",
        count: 3,
        reward: "يقال كل صباح لنيل التوفيق في العلم والرزق والعمل"
      },
      {
        id: "pr_hasbi_rabbi",
        text: "اللَّهُمَّ لَكَ أَسْلَمْتُ، وَبِكَ آمَنْتُ، وَعَلَيْكَ تَوَكَّلْتُ، وَإِلَيْكَ أَنَبْتُ، وَبِكَ خَاصَمْتُ، اللَّهُمَّ إِنِّي أَعُوذُ بِعِزَّتِكَ لَا إِلَهَ إِلَّا أَنْتَ أَنْ تُضِلَّنِي، أَنْتَ الْحَيُّ الَّذِي لَا يَمُوتُ، وَالْجِنُّ وَالإِنْسُ يَمُوتُونَ.",
        count: 1,
        reward: "الاعتصام بعزة الحي القيوم الذي لا تأخذه سنة ولا نوم"
      },
      {
        id: "pr_maghfirah_jami",
        text: "اللَّهُمَّ اغْفِرْ لِي خَطِيئَتِي وَجَهْلِي، وَإِسْرَافِي فِي أَمْرِي، وَمَا أَنْتَ أَعْلَمُ بِهِ مِنِّي، اللَّهُمَّ اغْفِرْ لِي جِدِّي وَهَزْلِي، وَخَطَئِي وَعَمْدِي، وَكُلُّ ذَلِكَ عِنْدِي.",
        count: 1,
        reward: "الاستغفار الجامع النبوي لجميع صنوف الزلل"
      }
    ]
  },

  masjid_wudhu: {
    title: "أذكار المسجد والوضوء",
    icon: "🕋",
    items: [
      {
        id: "w_tasmiyah",
        text: "بِسْمِ اللَّهِ (قبل الوضوء).",
        count: 1,
        reward: "لا وضوء لمن لم يذكر اسم الله عليه"
      },
      {
        id: "w_shahadah",
        text: "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّداً عَبْدُهُ وَرَسُولُهُ. اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ.",
        count: 1,
        reward: "فُتحت له أبواب الجنة الثمانية يدخل من أيها شاء"
      },
      {
        id: "m_masjid_dukhool",
        text: "بِسْمِ اللَّهِ، وَالصَّلاَةُ وَالسَّلاَمُ عَلَى رَسُولِ اللَّهِ، اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ (عند دخول المسجد مع تقديم الرجل اليمنى).",
        count: 1,
        reward: "استنزال رحمات الله ودخول بيت من بيوته بطمأنينة"
      },
      {
        id: "m_masjid_khurooj",
        text: "بِسْمِ اللَّهِ، وَالصَّلاَةُ وَالسَّلاَمُ عَلَى رَسُولِ اللَّهِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ، اللَّهُمَّ اعْصِمْنِي مِنَ الشَّيْطَانِ الرَّجِيمِ (عند الخروج مع تقديم الرجل اليسرى).",
        count: 1,
        reward: "سؤال الفضل والرزق والاعتصام من الشيطان"
      },
      {
        id: "m_adhan_say",
        text: "ترديد الأذان خلف المؤذن كما يقول، إلا في الحيعلتين فيقول: (لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ).",
        count: 1,
        reward: "غفر له ذنبه ونال مثل أجر المؤذن"
      },
      {
        id: "m_adhan_duaa",
        text: "اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلاَةِ الْقَائِمَةِ، آتِ مُحَمَّداً الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَاماً مَحْمُوداً الَّذِي وَعَدْتَهُ.",
        count: 1,
        reward: "حلّت له شفاعة النبي ﷺ يوم القيامة"
      }
    ]
  }
};

// ═══════════════════════════════════════════════════════════════
// 6.2. نظام الأذكار اليومية المتجددة تلقائياً (31 يوماً كاملة)
// ═══════════════════════════════════════════════════════════════
const DAILY_ROTATING_ADHKAR = [
  { day: 1, title: "ذكر التوحيد والاستفتاح", text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", reward: "عدل عتق عشر رقاب وكُتبت له مائة حسنة ومُحيت عنه مائة سيئة", count: 100 },
  { day: 2, title: "سيد الاستغفار والتوبة", text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ", reward: "مَن قاله موقناً به في يومه فمات دخل الجنة", count: 1 },
  { day: 3, title: "تسبيح الملائكة وحط الخطايا", text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ", reward: "كلمتان خفيفتان على اللسان ثقيلتان في الميزان حبيبتان إلى الرحمن", count: 100 },
  { day: 4, title: "الحصن المنيع من فجأة البلاء", text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ", reward: "لم يضره شيء ولم تصبه فجأة بلاء حتى يمسي", count: 3 },
  { day: 5, title: "كنز من كنوز الجنة", text: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ", reward: "كنز من تحت عرش الرحمن وباب من أبواب الجنة", count: 100 },
  { day: 6, title: "الصلاة على النبي ﷺ", text: "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ", reward: "مَن صلى عليّ صلاة صلى الله عليه بها عشراً ورُفعت له عشر درجات", count: 100 },
  { day: 7, title: "دعوة ذي النون لتفريج الكروب", text: "لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ", reward: "ما دعا بها مكروب إلا فرّج الله عنه ونفّس كربته", count: 33 },
  { day: 8, title: "طلب العافية والستر التام", text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالآخِرَةِ، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي", reward: "الحفظ النبوي الأتم من بين يديك ومن خلفك وعن يمينك وشمالك", count: 3 },
  { day: 9, title: "صلاح الشأن كله والاستغاثة", text: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ", reward: "استدامة التوفيق والتوكل التام على القيوم", count: 3 },
  { day: 10, title: "الاعتصام بكلمات الله التامات", text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ", reward: "حفظ تام من شر الهوام والحسد وذوي الشرور", count: 3 },
  { day: 11, title: "الباقيات الصالحات", text: "سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ", reward: "أحب الكلام إلى الله وهن الباقيات الصالحات", count: 100 },
  { day: 12, title: "الرضا بالله ورسوله", text: "رَضِيتُ بِاللَّهِ رَبّاً، وَبِالإِسْلاَمِ دِيناً، وَبِمُحَمَّدٍ ﷺ نَبِيّاً وَرَسُولاً", reward: "كان حقاً على الله تعالى أن يرضيه يوم القيامة", count: 3 },
  { day: 13, title: "الاستعاذة من الهم والحزن", text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ", reward: "دواء نبوي مجرب لدفع الهموم والغموم وقضاء الديون", count: 3 },
  { day: 14, title: "سؤال الهدى والتقى والغنى", text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى", reward: "جامع خيري الدنيا والآخرة في النفس والمال", count: 3 },
  { day: 15, title: "حسبنا الله ونعم الوكيل", text: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ، عَلَى اللَّهِ تَوَكَّلْنَا", reward: "قالها إبراهيم حين أُلقي في النار وقالها المسلمون يوم أحد فكفاهم الله", count: 100 },
  { day: 16, title: "تسبيح يزن عبادة الساعات", text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ", reward: "تزن عبادة ساعات طوال من الذكر والتسبيح", count: 3 },
  { day: 17, title: "الثبات على الإيمان", text: "يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ", reward: "سؤال الثبات على الهدى حتى لقاء الله", count: 7 },
  { day: 18, title: "طلب العلم النافع والرزق الطيب", text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْماً نَافِعاً، وَرِزْقاً طَيِّباً، وَعَمَلاً مُتَقَبَّلاً", reward: "دعاء البركة والتوفيق في بداية كل صباح ومسعى", count: 3 },
  { day: 19, title: "استدامة النعمة والعافية", text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ زَوَالِ نِعْمَتِكَ، وَتَحَوُّلِ عَافِيَتِكَ، وَفُجَاءَةِ نِقْمَتِكَ، وَجَمِيعِ سَخَطِكَ", reward: "حفظ النعم الحاضرة واستدفاع النقم الغائبة", count: 3 },
  { day: 20, title: "العتق من النار", text: "اللَّهُمَّ أَجِرْنِي مِنَ النَّارِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ", reward: "مَن استجار من النار سبعاً قالت النار: يا رب أجره", count: 7 },
  { day: 21, title: "عافية الجسد والسمع والبصر", text: "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ", reward: "حفظ الحواس والبدن من الأمراض والأسقام", count: 3 },
  { day: 22, title: "الفطرة الإسلامية النقية", text: "أَصْبَحْنَا عَلَى فِطْرَةِ الإِسْلَامِ، وَعَلَى كَلِمَةِ الإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ", reward: "تجديد الانتماء والاعتزاز بهدي النبيين الكرام", count: 1 },
  { day: 23, title: "دعاء الكفاية والأمان", text: "حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ ۖ عَلَيْهِ تَوَكَّلْتُ ۖ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ", reward: "مَن قالها سبعاً كفاه الله ما أهمه من أمر دنياه وآخرته", count: 7 },
  { day: 24, title: "الاستغفار المحاء للذنوب", text: "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ", reward: "غُفرت ذنوبه وإن كان قد فرّ من الزحف", count: 100 },
  { day: 25, title: "دعاء البركة والخير العميم", text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ خَيْرِ مَا سَأَلَكَ مِنْهُ نَبِيُّكَ مُحَمَّدٌ ﷺ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا اسْتَعَاذَ مِنْهُ نَبِيُّكَ مُحَمَّدٌ ﷺ", reward: "جامع لكل دعاء استعاذ منه أو سأله النبي الكريم", count: 3 },
  { day: 26, title: "بر الوالدين في كل وقت", text: "رَّبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا", reward: "بر الوالدين بعد موتهما وحياتهما ورفعة درجاتهم", count: 10 },
  { day: 27, title: "دعاء التيسير وانشراح الصدر", text: "رَبِّ اشْرَحْ لِي صَدْرِي، وَيَسِّرْ لِي أَمْرِي، وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي يَفْقَهُوا قَوْلِي", reward: "انفراج الهموم وتسهيل العسير ونيل الفصاحة والبيان", count: 3 },
  { day: 28, title: "تطهير القلب من الغل والحسد", text: "رَبَّنَا اغْفِرْ لَنَا وَلإِخْوَانِنَا الَّذِينَ سَبَقُونَا بِالإِيمَانِ وَلا تَجْعَلْ فِي قُلُوبِنَا غِلاً لِّلَّذِينَ آمَنُوا", reward: "سلامة الصدر ونقاء القلب ومحبة الصالحين", count: 3 },
  { day: 29, title: "الاستعاذة من عذاب القبر", text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، وَمِنْ عَذَابِ النَّارِ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ، وَمِنْ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ", reward: "الوقاية النبوية الكبرى من الفتن الأربع العظام", count: 3 },
  { day: 30, title: "دعاء الفرج واليسر بعد العسر", text: "اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلاً، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلاً", reward: "تيسير كل شأن شاق وتفريج كل كرب مستعصٍ", count: 3 },
  { day: 31, title: "الخاتمة بالباقيات الصالحات", text: "اللَّهُمَّ اخْتِمْ لَنَا بِالْبَاقِيَاتِ الصَّالِحَاتِ أَعْمَالَنَا، وَاجْعَلْ خَيْرَ أَيَّامِنَا يَوْمَ نَلْقَاكَ، وَتَوَفَّنَا وَأَنْتَ رَاضٍ عَنَّا", reward: "نيل حسن الخاتمة والفوز برضوان الله وجنته", count: 3 }
];

// ═══════════════════════════════════════════════════════════════
// 7. خيارات وأذكار السبحة الإلكترونية الذكية
// ═══════════════════════════════════════════════════════════════
const DHIKR_TYPES = [
  { id: "subhanallah", text: "سُبْحَانَ اللَّهِ", target: 33 },
  { id: "alhamdulillah", text: "الْحَمْدُ لِلَّهِ", target: 33 },
  { id: "allahuakbar", text: "اللَّهُ أَكْبَرُ", target: 34 },
  { id: "la_ilaha_illa_allah", text: "لاَ إِلَهَ إِلاَّ اللَّهُ", target: 100 },
  { id: "astaghfirullah", text: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ", target: 100 },
  { id: "salawat", text: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ", target: 100 },
  { id: "la_hawla", text: "لاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللَّهِ", target: 100 },
  { id: "subhan_wa_bihamdihi", text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ سُبْحَانَ اللَّهِ الْعَظِيمِ", target: 100 }
];

// ═══════════════════════════════════════════════════════════════
// 8. قصص الأنبياء وقصص الأطفال الميسرة
// ═══════════════════════════════════════════════════════════════
const STORIES_DATA = {
  prophets: [
    {
      id: "adam",
      title: "قصة أبي البشر آدم عليه السلام",
      summary: "بداية الخلق، وتعليم آدم الأسماء، وابتلاء الشجرة، ثم التوبة والرحمة.",
      content: "بدأت قصة البشرية حين أخبر الله الملائكة أنه جاعل في الأرض خليفة، وخلق آدم عليه السلام وعلّمه الأسماء كلها. وأمر الملائكة بالسجود له تكريمًا، فسجدوا إلا إبليس الذي أبى واستكبر.\n\nوأسكن الله آدم وزوجه الجنة، ونهاهما عن شجرة معينة. فوسوس لهما الشيطان فأكلا منها، ثم أدركا خطأهما وتابا إلى الله، فتاب عليهما. وفي قصتهما نتعلم أن الإنسان قد يخطئ، لكن باب التوبة والرجوع إلى الله مفتوح.\n\nثم هبط آدم وزوجه إلى الأرض، لتبدأ حياة البشر فيها، ومعها هداية الله لعباده بالوحي والرسل. ومن دروس القصة: فضل العلم، وخطر الكبر، والحرص على طاعة الله، وعدم اليأس من رحمته."
    },
    {
      id: "nuh",
      title: "قصة نوح عليه السلام شيخ المرسلين",
      summary: "دعوة طويلة وصبر عظيم، وسفينة النجاة التي أمر الله نوحًا بصنعها.",
      content: "أرسل الله نوحًا عليه السلام إلى قومه يدعوهم إلى عبادة الله وحده وترك الأصنام. فاستمر في دعوتهم ليلًا ونهارًا، سرًّا وجهرًا، وصبر على تكذيبهم وأذاهم. وأخبرنا القرآن أنه لبث في قومه ألف سنة إلا خمسين عامًا.\n\nوأوحى الله إليه أن يصنع الفلك، فكان قومه يسخرون منه، لكنه مضى مطيعًا لأمر ربه. فلما جاء أمر الله وفار التنور، حمل في السفينة من أمره الله بحملهم، ونجّى الله نوحًا ومن آمن معه.\n\nوكان من أشد مشاهد القصة موقف ابنه الذي لم يؤمن، فلم تنفعه قرابته حين أعرض عن الإيمان. وانتهت المحنة بنجاة المؤمنين وهلاك المكذبين. وتعلمنا القصة الصبر في الدعوة، وأن النجاة بالإيمان والعمل الصالح لا بمجرد النسب."
    },
    {
      id: "ibrahim",
      title: "قصة إبراهيم خليل الرحمن عليه السلام",
      summary: "رحلة التوحيد، ومواجهة عبادة الأصنام، والنجاة من النار، وبناء الكعبة.",
      content: "نشأ إبراهيم عليه السلام بين قوم يعبدون الأصنام، فدعاهم إلى عبادة الله وحده، وبيّن لهم أن هذه الأصنام لا تسمع ولا تنفع ولا تضر. وحاور قومه بالحجة، وأظهر بطلان ما يعبدون من دون الله.\n\nولما حطم الأصنام ليقيم عليهم الحجة، غضبوا وألقوه في النار، فجعلها الله عليه بردًا وسلامًا. ثم هاجر في سبيل الله، وابتلاه ربه بأوامر عظيمة فاستجاب لها بقلب مطمئن ويقين راسخ.\n\nورفع إبراهيم مع ابنه إسماعيل قواعد البيت الحرام، ودعوا الله أن يتقبل منهما. ومن سيرته نتعلم صدق التوحيد، والثقة بالله، وطاعة الله عند الابتلاء، وأن العمل الصالح يحتاج إلى إخلاص ودعاء."
    },
    {
      id: "yusuf",
      title: "قصة يوسف الصديق عليه السلام",
      summary: "من الابتلاء إلى التمكين؛ قصة العفة والصبر والعفو في سورة يوسف.",
      content: "رأى يوسف عليه السلام رؤيا عظيمة، فقصها على أبيه يعقوب عليه السلام، فنصحه ألا يقصها على إخوته خشية الحسد. لكن الغيرة دفعت إخوته إلى إبعاده وإلقائه في الجب، ثم وصل إلى مصر وبيع هناك بثمن قليل.\n\nوفي بيت العزيز تعرض لفتنة شديدة فاستعصم بالله، واختار السجن على المعصية. وهناك أكرمه الله بالعلم والقدرة على تأويل الرؤى. ثم فسّر رؤيا الملك، وظهرت براءته، وجعله الله على خزائن الأرض.\n\nوجاء إخوته إليه بعد سنوات من الفراق، فعفا عنهم ولم ينتقم منهم، واجتمع شمله بأهله وتحققت رؤياه. وتعلّمنا قصته أن العاقبة للصبر والتقوى، وأن العفو عند القدرة من شيم الكرام."
    },
    {
      id: "musa",
      title: "قصة موسى كليم الله عليه السلام",
      summary: "من اليم إلى قصر فرعون، ثم الرسالة ومواجهة الطغيان ونجاة بني إسرائيل.",
      content: "وُلد موسى عليه السلام في زمن كان فرعون يقتل أبناء بني إسرائيل. فأوحى الله إلى أمه أن تلقيه في اليم، ووعدها أن يرده إليها ويجعله من المرسلين. فالتقطه آل فرعون، ونشأ في القصر، ثم ردّه الله إلى أمه لتقر عينها.\n\nولما بلغ أشده، خرج إلى مدين، ثم عاد بعد ذلك فكلّمه الله في الوادي المقدس، وأرسله إلى فرعون ومعه أخوه هارون عليه السلام، يدعوانه إلى عبادة الله ورفع الظلم عن بني إسرائيل.\n\nأظهر الله آياته على يد موسى، فآمن السحرة حين عرفوا الحق. ثم خرج موسى ببني إسرائيل، فلحق بهم فرعون وجنوده، فضرب موسى البحر بعصاه فانفلق، ونجّى الله المؤمنين وأغرق فرعون. وفي القصة دروس في الثقة بوعد الله والثبات أمام الظلم."
    },
    {
      id: "muhammad",
      title: "سيرة الحبيب المصطفى محمد ﷺ",
      summary: "السيرة النبوية: نزول الوحي، والدعوة بمكة، والهجرة، وبناء المجتمع في المدينة.",
      content: "وُلد محمد ﷺ في مكة، ونشأ معروفًا بالصدق والأمانة. وكان يحب الخلوة والتعبد، حتى نزل عليه الوحي في غار حراء، فكانت بداية الرسالة الخاتمة ونزول القرآن الكريم.\n\nدعا النبي ﷺ إلى توحيد الله ومكارم الأخلاق، فواجه هو وأصحابه أذى شديدًا، وصبروا وثبتوا. ثم أذن الله بالهجرة إلى المدينة، فبنى المسجد، وآخى بين المهاجرين والأنصار، وأقام مجتمعًا يقوم على الإيمان والعدل والرحمة.\n\nوبعد سنوات عاد إلى مكة، فدخلها متواضعًا، وأتم الله به نصر الإسلام. واستمر في تعليم الناس القرآن والعبادة وحسن المعاملة حتى أكمل الله به الدين، ثم توفاه الله. ومن سيرته نتعلم الرحمة، والصدق، والصبر، والتواضع، وحسن الخلق."
    }
  ],
  children: [
    {
      id: "c_kindness",
      title: "الولد الصالح وبشارة البركة",
      summary: "قصة ممتعة للأطفال تعلمهم فضل بر الوالدين والصدق في كل الأحوال",
      content: "كان هناك فتى صغير اسمه عمر، يحب والديه كثيراً ويحرص على مساعدتهما وطاعتهما بابتسامة جميلة كل يوم.\n\nفي أحد الأيام، وجد عمر محفظة نقود مفقودة في فناء المدرسة، فذهب فوراً إلى مدير المدرسة وسلمها بأمانة كاملة. شكره المعلمون والمدير أمام جميع الطلاب ونال جائزة الأمانة.\n\nولما عاد إلى بيته، فرح والداه بأمانته ودعوا له بالبركة والنجاح، فتعلم عمر أن الصدق والأمانة هما أجمل صفات المسلم الصغير."
    },
    {
      id: "c_bismillah",
      title: "بركة بسم الله الرحمن الرحيم",
      summary: "كيف تملأ البسملة طعامنا ويومنا بالنور والبركة والسرور",
      content: "كانت الطفلة مريم تجلس مع أسرتها لتناول طعام الغداء الشهي. وقبل أن تمد يدها، تذكرت وصية النبي ﷺ وقالت بصوت نقي جميل: بسم الله الرحمن الرحيم، وأكلت بيمينها ومما يليها.\n\nابتسم والدها وقال لها: بارك الله فيكِ يا بنيتي، إن البسملة تطرد الشيطان وتجعل في طعامنا وحياتنا كلها نوراً وبركة.\n\nومنذ ذلك اليوم، أصبحت مريم تبدأ كل عمل صالح ودرس وقراءة بالبسملة، وتجد التوفيق والسعادة في كل خطواتها."
    }
  ]
};
