/* Forge frontend - no framework, no build step. Provider credentials are
   entered by each user and kept in their Windows profile by the local server. */
const UA = 'Mozilla/5.0';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, c => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const I18N = {
  ar: {
    appname: 'فورج', home: 'الرئيسية', live: 'مباشر', series: 'مسلسلات',
    movies: 'أفلام', continue: 'متابعة المشاهدة', mylist: 'قائمتي', search: 'بحث',
    settings: 'الإعدادات', loading: 'جاري التحميل...', refresh: 'تحديث',
    searchph: 'ابحث عن أفلام، مسلسلات، أشخاص...',
    featured: 'مختار لك', recentSeries: 'مسلسلات حديثة', recentMovies: 'أفلام حديثة',
    popularLive: 'قنوات مشهورة', noContinue: 'ما فيه مشاهدة حالية',
    noContinueSub: 'ابدأ تشغيل أي حلقة أو فيلم و rtl بتطلع هنا',
    noFav: 'قائمتي فارغة', noFavSub: 'اضغط على النجمة في أي مسلسل أو فيلم لتضاف هنا',
    seasons: 'المواسم', play: 'تشغيل', addFav: 'إضافة لقائمتي',
    removeFav: 'إزالة من قائمتي', language: 'اللغة', theme: 'الثيم',
    themeSub: 'غيّر ألوان التطبيق بضغطة واحدة',
    transparency: 'الشفافية', transparencySub: 'خلي الواجهة شفافة وتظهر سطح المكتب من خلفها',
    player: 'المشغل', playbackSettings: 'إعدادات التشغيل', autoNext: 'الحلقة التالية تلقائياً',
    autoNextSub: 'انتقل للحلقة التالية تلقائياً بعد انتهاء الحلقة الحالية',
    defaultSpeed: 'السرعة الافتراضية', seekStep: 'خطوة التقديم', seconds: 'ثانية',
    enabled: 'مفعّل', disabled: 'متوقف',
    builtin: 'المشغل المدمج', clearProgress: 'مسح سجل المشاهدة',
    about: 'عن التطبيق', results: 'نتائج البحث', noResults: 'ما فيه نتائج',
    all: 'الكل', showMore: 'عرض المزيد', year: 'سنة', genre: 'نوع',
    watched: 'مشاهدة', resume: 'متابعة من', loadingData: 'جاري جلب المكتبة...',
    mkvnote: 'تعذّر تجهيز الحلقة. تأكد من اتصال المزوّد، ثم أعد المحاولة.',
    converting: 'جاري تجهيز الحلقة للمشغل المدمج...', nextEpisode: 'الحلقة التالية',
    livem3u8: 'قناة مباشرة', done: 'اكتملت', clearDone: 'تم المسح',
    playPause: 'تشغيل/إيقاف', unmute: 'إلغاء الكتم', mute: 'كتم الصوت', playbackSpeed: 'سرعة التشغيل', normal: 'طبيعي',
    picture: 'وضع الصورة', fit: 'ملاءمة', fill: 'تعبئة', stretch: 'تمديد', zoom: 'تكبير',
    pip: 'صورة داخل صورة', pipUnavailable: 'صورة داخل صورة غير متاحة في هذا العرض',
    noAudioTracks: 'لا توجد مسارات صوتية متعددة', noSubtitleTracks: 'لا توجد ترجمات متاحة',
    subtitlesOff: 'إيقاف الترجمة', stats: 'إحصاءات التشغيل', resolution: 'الدقة',
    engine: 'المحرك', volume: 'الصوت', playNow: 'شغّل الآن',
    lockControls: 'قفل التحكمات', unlockControls: 'فتح التحكمات',
    lockedHint: 'التحكمات مقفلة', tapUnlock: 'اضغط للفتح',
    sleepTimer: 'مؤقّت النوم', sleepOff: 'متوقف', sleepEnded: 'توقف النوم',
    sleepIn: 'يتوقف خلال', audio: 'الصوت', subtitles: 'الترجمة',
    quality: 'الجودة', auto: 'تلقائي', off: 'إيقاف',
    preferredAudio: 'الصوت المفضّل', preferredSubtitle: 'الترجمة المفضّلة',
    bufferMode: 'حجم المخزن المؤقت', bufferSub: 'وازن بين السلاسة وتأخير القنوات الحية',
    smooth: 'أقصى سلاسة', balanced: 'متوازن', fast: 'أقل تأخير',
    autoResume: 'استئناف عند انقطاع البث', autoResumeSub: 'يعيد فتح المصدر من نفس الثانية عند التجميد',
    showRemaining: 'إظهار الوقت المتبقي', timeLeft: 'المتبقي', elapsed: 'المنقضي',
    streamRetry: 'انقطع البث، جاري الاستئناف...', streamFailed: 'تعذّر استئناف البث',
    retryNow: 'إعادة المحاولة', noTracks: 'لا توجد مسارات',
    brightness: 'السطوع', contrast: 'التباين', saturation: 'التشبع', sharpness: 'الحدّة',
    reset: 'إعادة ضبط', custom: 'مخصص',
    upscale: 'تكبير الدقة', upscaleOff: 'إيقاف', upscaleLite: 'تحسين (HD)', upscaleFull: 'تكبير (HD+)',
    upscaleNote: 'يتوقف تلقائياً إذا انخفضت الإطارات أو زاد الحمل على الجهاز.',
    upscaleAutoOff: 'أُوقف التكبير تلقائياً لحماية الجهاز',
    upscaleAutoDowngrade: 'خُفّض التكبير تلقائياً بسبب الأداء',
    upscaleUnavailable: 'تكبير الدقة غير متاح في هذا العرض',
    noPrevEpisode: 'لا توجد حلقة سابقة', noNextEpisode: 'لا توجد حلقة تالية',
    externalPlayer: 'مشغل خارجي', externalPlayerMissing: 'لم يُعثر على PotPlayer',
    jump: 'اقفز', jumpTo: 'اقفز إلى الدقيقة', minutes: 'دقيقة', go: 'اذهب',
    seekUnavailable: 'القفز غير متاح في هذا البث',
    favAdded: 'أُضيف لقائمتي', favRemoved: 'أُزيل من قائمتي',
    refreshed: 'تم تحديث المكتبة', auth: 'مشغل مدمج · بدون تنصيب',
    discover: 'اكتشف', anime: 'أنمي وكرتون', calendar: 'التقويم', downloads: 'التنزيلات',
    customizeHome: 'تخصيص الصفحة', featuredRec: 'مختار لك',
    tuneRec: 'اضبط التوصيات', tuneSub: 'إعجاب يقرّب مشابهاتها، وعدم إعجاب يخفي العنوان.',
    like: 'إعجاب', dislike: 'عدم إعجاب', browseCatalogs: 'تصفح مكتباتك',
    type: 'النوع', catalog: 'المكتبة', browse: 'تصفح', cantDecide: 'ما تقدر تقرر؟',
    surpriseMe: 'فاجئني', surpriseSub: 'اختر لك عنواناً غريباً من المكتبة.',
    surpriseSimilar: 'مشابه للي تابعتها', surpriseRandom: 'بلا علاقة (عشوائي)',
    surpriseInput: 'اكتب اسم مسلسل وهو يجيبلك مشابه', surpriseGo: 'هات مشابه',
    surpriseHint: 'مثلاً: Yellowjackets', similarReason: 'لأنك تحب',
    randomReason: 'اختيار عشوائي من خارج اهتماماتك', noSurprise: 'ما لقيت عنوان مشابه',
    browseByGenre: 'تصفح حسب النوع', topSeries: 'أفضل المسلسلات', topMovies: 'أفضل الأفلام',
    newSeries: 'جدد المسلسلات', newMovies: 'جدد الأفلام', animation: 'أنمي وكرتون',
    releases: 'الإصدارات', today: 'اليوم', upcoming: 'القادم', myLibraryTab: 'مكتبتي',
    library: 'مكتبتي', libraryTitle: 'كل مكتبتك في مكان واحد',
    librarySub: 'قائمتي، متابعة المشاهدة، الهيستوري والتنزيلات في صفحة واحدة.',
    libraryAll: 'الكل', libraryEmpty: 'مكتبتك فارغة',
    libraryEmptySub: 'أضف عنواناً من أي مسلسل أو فيلم وابدأ المشاهدة لتظهر هنا.',
    browse: 'تصفح', accountNav: 'حسابي', collapse: 'طي القائمة', expand: 'توسيع القائمة',
    allUpcoming: 'كل القادم', weekStarts: 'يبدأ الأسبوع يوم الاثنين',
    episodesDropped: 'حلقات نزلت', noCalendar: 'ما فيه حلقات في هذا الأسبوع',
    calendarNote: 'التواريخ حسب تاريخ إضافة الحلقة على المزوّد (لا يوفّر تاريخ بث رسمي).',
    downloadsSoon: 'نظام التنزيل قريباً', downloadsSub: 'بنضيف تحميل الحلقات والأفلام للعرض بدون إنترنت.',
    knownDuration: 'المدة الكاملة', save: 'حفظ', notInLibrary: 'غير موجود في مكتبة المزوّد',
    liveSearchPh: 'ابحث عن قناة أو رياضة... مثال: f1', liveHint: 'اكتب اسم القناة أو الرياضة لعرض النتائج',
    liveCount: 'قناة', noLiveResults: 'لا توجد قنوات مطابقة', clearLive: 'مسح',
    surpriseModeSub: 'اختر من ذوقك', surpriseRandomSub: 'خارج اهتماماتك تماماً',
    episodes: 'الحلقات', youMightLike: 'قد يعجبك أيضاً', connecting: 'جاري الاتصال...',
    markWatched: 'تحديد كمشاهَد', markUnwatched: 'إلغاء المشاهدة', markSeasonWatched: 'تحديد الموسم كمشاهَد', markSeasonUnwatched: 'إلغاء مشاهدة الموسم',
    cancel: 'إلغاء', aired: 'أُضيف في',
    episodeOptions: 'خيارات الحلقات', showAll: 'كل الحلقات', unwatchedOnly: 'غير المشاهدة فقط',
    oldestFirst: 'الأقدم أولاً', newestFirst: 'الأحدث أولاً', allWatched: 'كل الحلقات مشاهدة ✓',
    setupTitle: 'اربط حسابك', setupSub: 'أدخل رابط المزوّد وبيانات حسابك. تُحفظ البيانات في ملف خاص بحساب ويندوز لديك فقط.',
    serverUrl: 'رابط المزوّد', serverUrlPh: 'http://example.com:80',
    username: 'اسم المستخدم', password: 'كلمة المرور',
    saveConfig: 'حفظ وبدء التحميل', configSaved: 'تم حفظ الحساب وتحديث المكتبة', configError: 'تحقق من الرابط والبيانات',
    account: 'حساب المزوّد', changeAccount: 'تغيير الحساب', configured: 'حساب مربوط',
    notConfigured: 'لم يُدخل الحساب بعد', download: 'تنزيل',
    downloadsEmpty: 'ما فيه تنزيلات', downloadsEmptySub: 'اضغط زر التنزيل في أي فيلم أو حلقة وستظهر هنا.',
    queued: 'في الانتظار', downloading: 'جارٍ التنزيل', cancelled: 'ملغي', failed: 'فشل',
    cancelDownload: 'إلغاء', removeDownload: 'حذف', playDownload: 'تشغيل',
    downloadStarted: 'أُضيف للتنزيل', downloadFailed: 'تعذّر بدء التنزيل',
    downloadHint: 'التنزيلات تُحفظ محلياً وتُشغّل بدون إنترنت.',
    speed: 'السرعة', size: 'الحجم', retry: 'إعادة المحاولة',
    downloadEp: 'تنزيل الحلقة', downloadMovie: 'تنزيل الفيلم',
    history: 'الهيستوري', historySub: 'كل الحلقات والأفلام اللي تابعتها، قابلة للحذف.',
    noHistory: 'الهيستوري فاضي', noHistorySub: 'أي حلقه تشغّلها ستظهر هنا.',
    selectAll: 'تحديد الكل', deselectAll: 'إلغاء التحديد',
    hideFromHome: 'إخفاء من الصفحة الرئيسية', hiddenFromHome: 'أُخفي من الصفحة الرئيسية',
    showOnHome: 'إظهار في الصفحة الرئيسية', shownOnHome: 'أُظهر في الصفحة الرئيسية',
    historyDeleted: 'حُذف من الهيستوري', deleteHistory: 'حذف من الهيستوري', watchedAt: 'آخر تشغيل',
  },
  en: {
    appname: 'Forge', home: 'Home', live: 'Live TV', series: 'Series',
    movies: 'Movies', continue: 'Continue Watching', mylist: 'My List',
    search: 'Search', settings: 'Settings', loading: 'Loading...', refresh: 'Refresh',
    searchph: 'Search movies, shows, people...',
    featured: 'Featured', recentSeries: 'New series', recentMovies: 'New movies',
    popularLive: 'Popular channels', noContinue: 'Nothing in progress',
    noContinueSub: 'Play any episode or movie and it will appear here',
    noFav: 'My List is empty', noFavSub: 'Tap the star on any title to add it here',
    seasons: 'Seasons', play: 'Play', addFav: 'Add to My List',
    removeFav: 'Remove from My List', language: 'Language', theme: 'Theme',
    themeSub: 'Change the app colours with one click',
    transparency: 'Transparency', transparencySub: 'Let the desktop show through the interface',
    player: 'Player', playbackSettings: 'Playback', autoNext: 'Autoplay next episode',
    autoNextSub: 'Move to the next episode automatically when one ends',
    defaultSpeed: 'Default speed', seekStep: 'Seek step', seconds: 'seconds',
    enabled: 'On', disabled: 'Off',
    builtin: 'Built-in', clearProgress: 'Clear watch history',
    about: 'About', results: 'Search results', noResults: 'No results',
    all: 'All', showMore: 'Show more', year: 'Year', genre: 'Genre',
    watched: 'watched', resume: 'Resume at', loadingData: 'Loading library...',
    mkvnote: 'Could not prepare this episode. Check the provider connection and try again.',
    converting: 'Preparing the episode for the built-in player...', nextEpisode: 'Next episode',
    livem3u8: 'Live channel', done: 'Completed', clearDone: 'Cleared',
    playPause: 'Play/Pause', unmute: 'Unmute', mute: 'Mute', playbackSpeed: 'Playback speed', normal: 'Normal',
    picture: 'Picture mode', fit: 'Fit', fill: 'Fill', stretch: 'Stretch', zoom: 'Zoom',
    pip: 'Picture in picture', pipUnavailable: 'Picture in picture is not available here',
    noAudioTracks: 'No multiple audio tracks', noSubtitleTracks: 'No subtitles available',
    subtitlesOff: 'Subtitles off', stats: 'Playback stats', resolution: 'Resolution',
    engine: 'Engine', volume: 'Volume', playNow: 'Play now',
    lockControls: 'Lock controls', unlockControls: 'Unlock controls',
    lockedHint: 'Controls are locked', tapUnlock: 'Tap to unlock',
    sleepTimer: 'Sleep timer', sleepOff: 'Off', sleepEnded: 'Sleep timer ended',
    sleepIn: 'Stops in', audio: 'Audio', subtitles: 'Subtitles',
    quality: 'Quality', auto: 'Auto', off: 'Off',
    preferredAudio: 'Preferred audio', preferredSubtitle: 'Preferred subtitles',
    bufferMode: 'Buffer size', bufferSub: 'Balance smoothness and live latency',
    smooth: 'Smoothest', balanced: 'Balanced', fast: 'Lowest latency',
    autoResume: 'Resume after stalls', autoResumeSub: 'Reopen the stream at the same second when playback freezes',
    showRemaining: 'Show time remaining', timeLeft: 'Remaining', elapsed: 'Elapsed',
    streamRetry: 'Stream interrupted, resuming...', streamFailed: 'Could not resume the stream',
    retryNow: 'Retry', noTracks: 'No tracks available',
    brightness: 'Brightness', contrast: 'Contrast', saturation: 'Saturation', sharpness: 'Sharpness',
    reset: 'Reset', custom: 'Custom',
    upscale: 'HD upscale', upscaleOff: 'Off', upscaleLite: 'Enhance (HD)', upscaleFull: 'Upscale (HD+)',
    upscaleNote: 'Turns off automatically if frames drop or the device is under load.',
    upscaleAutoOff: 'Upscale turned off automatically to protect your device',
    upscaleAutoDowngrade: 'Upscale reduced automatically due to performance',
    upscaleUnavailable: 'HD upscale is not available in this view',
    noPrevEpisode: 'No previous episode', noNextEpisode: 'No next episode',
    externalPlayer: 'External player', externalPlayerMissing: 'PotPlayer not found',
    jump: 'Jump', jumpTo: 'Jump to minute', minutes: 'min', go: 'Go',
    seekUnavailable: 'Seeking is not available for this stream',
    favAdded: 'Added to My List', favRemoved: 'Removed from My List',
    refreshed: 'Library refreshed', auth: 'Built-in player · no setup',
    discover: 'Discover', anime: 'Anime & Kids', calendar: 'Calendar', downloads: 'Downloads',
    customizeHome: 'Customize page', featuredRec: 'Featured & Recommended',
    tuneRec: 'Tune your recommendations',
    tuneSub: 'Thumbs up surfaces similar picks. Thumbs down hides the title.',
    like: 'Like', dislike: 'Dislike', browseCatalogs: 'Browse your catalogs',
    type: 'Type', catalog: 'Catalog', browse: 'Browse', cantDecide: "Can't decide?",
    surpriseMe: 'Surprise me', surpriseSub: 'Pick a random title from the library.',
    surpriseSimilar: 'Similar to what I watched', surpriseRandom: 'Unrelated random',
    surpriseInput: 'Name a series and get a similar one', surpriseGo: 'Find similar',
    surpriseHint: 'e.g. Yellowjackets', similarReason: 'Because you like',
    randomReason: 'A random pick outside your interests', noSurprise: 'No similar title found',
    browseByGenre: 'Browse by genre', topSeries: 'Top series', topMovies: 'Top movies',
    newSeries: 'New series', newMovies: 'New movies', animation: 'Anime & Kids',
    releases: 'Releases', today: 'Today', upcoming: 'Upcoming', myLibraryTab: 'My library',
    library: 'My Library', libraryTitle: 'Your whole library in one place',
    librarySub: 'Your list, continue watching, history and downloads on one page.',
    libraryAll: 'All', libraryEmpty: 'Your library is empty',
    libraryEmptySub: 'Add a title from any series or movie and play something to see it here.',
    browse: 'Browse', accountNav: 'Account', collapse: 'Collapse', expand: 'Expand',
    allUpcoming: 'All upcoming', weekStarts: 'Week starts on Monday',
    episodesDropped: 'episodes added', noCalendar: 'No episodes this week',
    calendarNote: 'Dates use the provider add date (no official air dates are available).',
    downloadsSoon: 'Downloads are coming soon',
    downloadsSub: 'Episode and movie downloads for offline viewing will be added here.',
    knownDuration: 'Full duration', save: 'Save', notInLibrary: 'Not in the provider library',
    liveSearchPh: 'Search a channel or sport... e.g. f1', liveHint: 'Type a channel or sport to see results',
    liveCount: 'channels', noLiveResults: 'No matching channels', clearLive: 'Clear',
    surpriseModeSub: 'Based on your taste', surpriseRandomSub: 'Outside your interests',
    episodes: 'Episodes', youMightLike: 'You Might Also Like', connecting: 'CONNECTING',
    markWatched: 'Mark watched', markUnwatched: 'Mark unwatched', markSeasonWatched: 'Mark season watched', markSeasonUnwatched: 'Mark season unwatched',
    cancel: 'Cancel', aired: 'Added',
    episodeOptions: 'Episode options', showAll: 'All episodes', unwatchedOnly: 'Unwatched only',
    oldestFirst: 'Oldest first', newestFirst: 'Newest first', allWatched: 'All episodes watched ✓',
    setupTitle: 'Connect your account', setupSub: 'Enter your provider URL and credentials. They are stored only in your Windows user profile.',
    serverUrl: 'Provider URL', serverUrlPh: 'http://example.com:80',
    username: 'Username', password: 'Password',
    saveConfig: 'Save & load library', configSaved: 'Account saved and library refreshed', configError: 'Check the URL and credentials',
    account: 'Provider account', changeAccount: 'Change account', configured: 'Connected',
    notConfigured: 'No account configured', download: 'Download',
    downloadsEmpty: 'No downloads yet', downloadsEmptySub: 'Press Download on any movie or episode and it will appear here.',
    queued: 'Queued', downloading: 'Downloading', cancelled: 'Cancelled', failed: 'Failed',
    cancelDownload: 'Cancel', removeDownload: 'Remove', playDownload: 'Play',
    downloadStarted: 'Added to downloads', downloadFailed: 'Could not start download',
    downloadHint: 'Files are stored locally and play without internet.',
    speed: 'Speed', size: 'Size', retry: 'Retry',
    downloadEp: 'Download episode', downloadMovie: 'Download movie',
    history: 'History', historySub: 'Every episode and movie you played, with delete controls.',
    noHistory: 'History is empty', noHistorySub: 'Anything you play will appear here.',
    selectAll: 'Select all', deselectAll: 'Deselect all',
    hideFromHome: 'Hide from Home', hiddenFromHome: 'Hidden from Home',
    showOnHome: 'Show on Home', shownOnHome: 'Shown on Home',
    historyDeleted: 'Deleted from History', deleteHistory: 'Delete from history', watchedAt: 'Last played',
  },
};

const state = {
  settings: { lang: 'ar', theme: 'forge', transparency: 'off', player: 'builtin',
    sidebarCollapsed: false, navGroups: { browse: true, account: true }, libraryTab: 'all',
    homeRows: null, liked: {}, hidden: {}, hiddenContinue: {}, volume: 1, muted: false,
    autoNext: true, defaultSpeed: 1, seekStep: 10,
    autoResume: true, showRemaining: false, bufferMode: 'balanced',
    preferredAudio: 'auto', preferredSubtitle: 'off', upscaleMode: 'off',
    picture: { preset: 'original', brightness: 1, contrast: 1, saturation: 1, sharpness: 0 } },
  config: { base: '', username: '', password: '', configured: false },
  catalog: null, progress: {}, favs: {}, view: 'home',
  detail: null, limits: {}, catFilter: {}, season: '', search: '', homeRowsShown: 10,
  playables: [], current: null, hls: null, lastSave: 0, transcodeToken: '',
  userVolume: 1, lastVolume: 1, userMuted: false,
  audioGraph: false, audioGraphFailed: false, audioCtx: null, gainNode: null, compNode: null, mediaSource: null,
  playerMenu: '', aspect: 'fit', showStats: false, playerEngine: '', currentReady: false,
  playerFullActive: false, playerAutoMaximized: false, pointerRevealedControls: false,
  playerLocked: false, sleepTimer: null, sleepEndsAt: 0, sleepMinutes: 0,
  resumeAttempts: 0, lastFatalAt: 0, trackPrefsApplied: false,
  nextTimer: null, nextTarget: null, nextLeft: 0,
  calendar: null, calendarTab: 'today', surprise: null, customOpen: false,
  liveSearch: '', liveBase: 0, detailFilter: 'all', detailSort: 'asc', epOptionsOpen: false,
  downloads: [], downloadTimer: null,
};

const t = (key) => (I18N[state.settings.lang] || I18N.ar)[key] || key;
const PLACEHOLDER = 'branding/Forge-Logo-Mark.png';

// Theme colours come from CSS variables; JS only picks the active palette.
const THEMES = [
  { id: 'forge', ar: 'فورج', en: 'Forge', c1: '#3050f0', c2: '#a030f0' },
  { id: 'ember', ar: 'لهب', en: 'Ember', c1: '#ff4d3d', c2: '#2f80ff' },
  { id: 'aurora', ar: 'شفق', en: 'Aurora', c1: '#22d3ee', c2: '#34d399' },
  { id: 'rose', ar: 'وردي', en: 'Rose', c1: '#f43f8e', c2: '#a855f7' },
  { id: 'gold', ar: 'ذهبي', en: 'Gold', c1: '#f5a524', c2: '#ff6b4a' },
  { id: 'mono', ar: 'فضي', en: 'Mono', c1: '#cbd5e1', c2: '#7dd3fc' },
];
function applyTheme(id) {
  const theme = THEMES.some(x => x.id === id) ? id : 'forge';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('forge-theme', theme); } catch (e) { /* private mode */ }
}

const TRANSPARENCY = [
  { id: 'off', ar: 'معطّل', en: 'Off', opacity: 1 },
  { id: 'light', ar: 'خفيفة', en: 'Light', opacity: .9 },
  { id: 'glass', ar: 'زجاجية', en: 'Glass', opacity: .74 },
  { id: 'clear', ar: 'شفافة', en: 'Clear', opacity: .46 },
];
function applyTransparency(id) {
  const mode = TRANSPARENCY.some(x => x.id === id) ? id : 'off';
  document.documentElement.dataset.transparency = mode;
  try { localStorage.setItem('forge-transparency', mode); } catch (e) { /* private mode */ }
  const chosen = TRANSPARENCY.find(x => x.id === mode);
  windowAction('opacity:' + chosen.opacity);
}

// One global guard so a single broken provider image never throws console errors.
document.addEventListener('error', (event) => {
  const node = event.target;
  if (node && node.tagName === 'IMG' && !node.dataset.fallback) {
    node.dataset.fallback = '1';
    node.src = PLACEHOLDER;
  }
}, true);

const unwrapImage = (value) => {
  let url = String(value || '').trim().split('|')[0];
  for (let i = 0; i < 4 && /image\.php\?url=/i.test(url); i += 1) {
    try {
      const inner = decodeURIComponent(url.split(/[?&]url=/i)[1].split('&')[0]);
      if (!inner || inner === url) break;
      url = inner;
    } catch (_) { break; }
  }
  return url;
};
const img = (url) => {
  const clean = unwrapImage(url);
  return clean ? '/api/image?url=' + encodeURIComponent(clean) : PLACEHOLDER;
};
const keyOf = (url) => {
  let path = (url || '').split('|')[0].replace(/^https?:\/\/[^/]+/i, '');
  const match = path.match(/\/(series|movie|live)\/[^/]+\/[^/]+\/(.+)$/);
  return match ? '/' + match[1] + '/' + match[2] : path;
};
const fullUrl = (key) => {
  const path = keyOf(key);
  const parts = path.replace(/^\//, '').split('/');
  if ((parts[0] === 'series' || parts[0] === 'movie' || parts[0] === 'live') && parts.length === 2) {
    return `${state.config.base}/${parts[0]}/${state.config.username}/${state.config.password}/${parts[1]}`;
  }
  return state.config.base + path;
};
const liveUrl = (ch) => `${state.config.base}/live/${state.config.username}/${state.config.password}/${ch.stream_id}.m3u8`;
const movieUrl = (item) => `${state.config.base}/movie/${state.config.username}/${state.config.password}/${item.stream_id}.${item.container_extension || 'mp4'}|User-Agent=${UA}`;
const fmt = (s) => {
  s = Math.max(0, Math.floor(s || 0));
  return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
};
const addedDate = (value) => {
  const n = Number(value);
  if (!n) return '';
  const date = new Date(n > 1e12 ? n : n * 1000);
  if (isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

async function jfetch(url, options) {
  const res = await fetch(url, options);
  return res.json();
}
function post(url, body) {
  return jfetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}
let winActionChain = Promise.resolve();
let lastMaxToggle = 0;
function windowAction(action) {
  if (action === 'close' && navigator.sendBeacon) {
    navigator.sendBeacon('/api/transcode-stop-all', '');
  }
  // A fast second press must not undo the first one: the Win32 calls are
  // asynchronous over HTTP and two in-flight toggles otherwise race.
  if (action === 'togglemax') {
    const now = Date.now();
    if (now - lastMaxToggle < 480) return winActionChain;
    lastMaxToggle = now;
  }
  // Serialize every window command so drag/minimize/maximize never overlap.
  winActionChain = winActionChain
    .catch(() => {})
    .then(() => jfetch('/api/window?action=' + encodeURIComponent(action)))
    .catch(() => ({ ok: false }));
  return winActionChain;
}
function setPlayingChrome(playing) {
  $('#app').classList.toggle('is-playing', !!playing);
}
function toast(message) {
  const node = $('#toast');
  node.textContent = message;
  node.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => node.classList.remove('show'), 2600);
}

function applyLang() {
  const lang = state.settings.lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $$('[data-i18n-title]').forEach(el => { el.title = t(el.dataset.i18nTitle); });
  applyShell();
  const clock = $('#playerClock');
  if (clock) clock.title = t('showRemaining') + ' (R)';
  syncTrackPills();
  updateSleepUI();
}

const NAV_GROUP_IDS = ['browse', 'account'];
function applyShell() {
  const root = document.documentElement;
  const collapsed = !!state.settings.sidebarCollapsed;
  root.dataset.sidebar = collapsed ? 'collapsed' : 'expanded';
  const groups = state.settings.navGroups || {};
  $$('.nav-group').forEach(group => {
    const open = groups[group.dataset.group] !== false;
    group.dataset.open = open ? 'true' : 'false';
    const head = $('.nav-group-head', group);
    if (head) head.setAttribute('aria-expanded', String(open));
  });
  const toggle = $('.nav-collapse');
  if (toggle) {
    const label = t(collapsed ? 'expand' : 'collapse');
    toggle.title = label;
    toggle.setAttribute('aria-label', label);
    const span = $('span', toggle);
    if (span) span.textContent = label;
  }
  try {
    localStorage.setItem('forge-sidebar-collapsed', collapsed ? '1' : '0');
    localStorage.setItem('forge-nav-groups', JSON.stringify(groups));
  } catch (e) { /* private mode */ }
}

function go(view) {
  if (!$('#player').classList.contains('hidden')) {
    if (state.current && state.current.type !== 'live' && state.current.type !== 'local') saveProgress(false);
    haltPlayback();
    $('#player').classList.add('hidden');
  }
  state.view = view;
  state.customOpen = false;
  $('#customModal').classList.add('hidden');
  $$('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.view === view));
  $('#viewTitle').textContent = t(view);
  render();
  syncDownloadPolling();
}

/* ---------- cards ---------- */
function posterCard(item, kind, sub) {
  const id = kind === 'series' ? item.series_id : item.stream_id;
  const image = item.cover || item.stream_icon || '';
  return `<div class="card" data-act="detail" data-kind="${kind}" data-id="${esc(id)}">
    <img class="poster" src="${img(image)}" loading="lazy" decoding="async" alt="">
    <span class="card-play"><svg><use href="#i-playcircle"/></svg></span>
    <div class="card-title">${esc(item.name)}</div>
    <div class="card-sub">${esc(sub || (item.releaseDate || '').slice(0, 4) || '')}</div>
  </div>`;
}

function row(title, cards, key) {
  if (!cards.length) return '';
  return `<section class="row"><div class="row-head"><h2>${title}</h2></div>
    <div class="row-scroll">${cards.join('')}</div></section>`;
}

function continueRow() {
  const hiddenContinue = state.settings.hiddenContinue || {};
  const entries = Object.entries(state.progress)
    .filter(([key, r]) => !hiddenContinue[key] && !r.done && Number(r.pos) > 30)
    .sort((a, b) => (b[1].ts || 0) - (a[1].ts || 0))
    .slice(0, 20);
  const cards = entries.map(([key, rec]) => {
    const i = state.playables.length;
    state.playables.push({
      url: fullUrl(key) + '|User-Agent=' + UA,
      title: rec.title || key, series: rec.series || '', icon: rec.icon || '',
      type: rec.type || 'episode', sid: rec.sid || '', eid: rec.eid || '',
      total: Number(rec.total) || 0,
    });
    const pct = Math.min(100, Math.round(100 * (rec.pos || 0) / (rec.total || 1)));
    return `<div class="card" data-act="playitem" data-pi="${i}">
      <button class="card-remove" data-act="hide-continue" data-id="${esc(key)}"
        title="${t('hideFromHome')}" aria-label="${t('hideFromHome')}">×</button>
      <span class="card-play"><svg><use href="#i-play"/></svg></span>
      <img class="poster" src="${img(rec.icon)}" loading="lazy" decoding="async" alt="">
      <div class="card-title">${esc(rec.title || key)}</div>
      <div class="card-sub">${t('resume')} ${fmt(rec.pos)} / ${fmt(rec.total)}</div>
      <div class="bar"><i style="width:${pct}%"></i></div>
    </div>`;
  });
  return row(t('continue'), cards);
}

function favRow() {
  const cards = Object.values(state.favs).map(fav => {
    const item = fav.kind === 'series'
      ? state.catalog.series.find(x => String(x.series_id) === String(fav.id))
      : state.catalog.movies.find(x => String(x.stream_id) === String(fav.id));
    if (!item) return '';
    return posterCard(item, fav.kind, fav.kind === 'series' ? t('series') : t('movies'));
  }).filter(Boolean);
  return row(t('mylist'), cards);
}

function homeView() {
  const c = state.catalog;
  const featured = c.series.find(s => (s.backdrop_path || []).length)
    || c.series.find(s => s.cover) || c.series[0];
  const backdrop = (featured && featured.backdrop_path && featured.backdrop_path[0])
    || (featured && featured.cover) || '';
  const heroBg = backdrop ? img(backdrop) : 'branding/Forge-Banner.png';
  const recentSeries = [...c.series].sort((a, b) =>
    Number(b.last_modified || 0) - Number(a.last_modified || 0)).slice(0, 18);
  const recentMovies = [...c.movies].sort((a, b) =>
    Number(b.added || b.last_modified || 0) - Number(a.added || a.last_modified || 0)).slice(0, 18);
  const live = c.live.slice(0, 16);
  const liveCards = live.map(ch => {
    const i = state.playables.length;
    state.playables.push({
      url: liveUrl(ch),
      title: ch.name, icon: ch.stream_icon, type: 'live', sid: '', eid: ch.stream_id,
    });
    return `<div class="card" data-act="playitem" data-pi="${i}">
      <img class="poster" style="height:100px;object-fit:contain;background:#fff;padding:6px"
           src="${img(ch.stream_icon)}" loading="lazy" decoding="async" alt="">
      <div class="card-title">${esc(ch.name)}</div><div class="card-sub">${t('livem3u8')}</div>
    </div>`;
  });
  const heroId = esc(featured && featured.series_id || '');
  const heroYear = esc((featured && featured.releaseDate || '').slice(0, 4));
  const heroGenre = esc((featured && featured.genre || '').split(/[,.|/]/)[0].trim());
  const heroRating = esc(featured && featured.rating || '');
  const heroPlot = esc(featured && featured.plot || t('setupSub'));
  const heroName = esc(featured ? featured.name : 'Forge');
  return `<div class="hero">
      <div class="hero-img" style="background-image:url('${heroBg}')"></div>
      <div class="hero-fade"></div>
      <div class="hero-content">
        <img class="hero-logo" src="branding/Forge-Logo.png" alt="Forge">
        <div class="hero-kicker">
          <span class="hero-badge">${t('featured')}</span>
          <span class="hero-note">${t('series')}</span>
        </div>
        <h1>${heroName}</h1>
        <div class="hero-meta">
          ${heroRating ? `<span class="hero-meta-pill">★ ${heroRating}</span>` : ''}
          ${heroYear ? `<span class="hero-dot">${heroYear}</span>` : ''}
          ${heroGenre ? `<span class="hero-dot">${heroGenre}</span>` : ''}
          <span class="hero-dot">${t('series')}</span>
        </div>
        <p>${heroPlot}</p>
        <div class="hero-buttons">
          <button class="btn-main" data-act="detail" data-kind="series" data-id="${heroId}">▶ ${t('play')}</button>
          <button class="btn-ghost" data-act="detail" data-kind="series" data-id="${heroId}">${t('more')}</button>
          <button class="btn-ghost hero-secondary" data-act="fav" data-kind="series" data-id="${heroId}">+ ${t('mylist')}</button>
        </div>
      </div>
    </div>
    <div class="row-head home-tools">
      <div class="home-tools-copy"><span class="home-tools-kicker">Forge</span><h2>${t('home')}</h2></div>
      <button class="pill outline" data-act="custom" data-id="home">⚙ ${t('customizeHome')}</button>
    </div>
    ${homeRowsHtml(liveCards)}`;
}

function categoryGrid(kind) {
  const isSeries = kind === 'series';
  const cardKind = isSeries ? 'series' : 'movie';
  const items = isSeries ? state.catalog.series : state.catalog.movies;
  const cats = isSeries ? state.catalog.series_categories : state.catalog.movie_categories;
  const active = state.catFilter[kind] || '';
  const filtered = active
    ? items.filter(x => String(x.category_id) === String(active))
    : items;
  const limit = state.limits[kind] || 48;
  const picker = `<div class="filter-bar"><span>${t('browseByGenre')}</span>
    <select class="genre-select" data-act="cat-select" data-kind="${kind}">
      <option value="" ${active ? '' : 'selected'}>${t('all')}</option>
      ${cats.map(c => `<option value="${esc(c.category_id)}"
        ${String(active) === String(c.category_id) ? 'selected' : ''}>${esc(c.category_name)}</option>`).join('')}
    </select></div>`;
  const cards = filtered.slice(0, limit).map(x => posterCard(x, cardKind,
    (x.release_date || x.releaseDate || '').slice(0, 4))).join('');
  const more = filtered.length > limit
    ? `<button class="more-btn" data-act="more" data-kind="${kind}">${t('showMore')} (${filtered.length})</button>` : '';
  return picker + `<div class="grid">${cards}</div>` + more;
}

const LIVE_ALIASES = {
  f1: ['f1', 'f one', 'formula', 'فورمولا', 'ف1', 'فورمولا 1'],
  formula: ['f1', 'formula', 'فورمولا'],
  sport: ['sport', 'رياضة', 'رياضه'],
  sports: ['sport', 'رياضة', 'رياضه'],
  football: ['football', 'soccer', 'كرة', 'kora'],
  basket: ['basket', 'basketball', 'كرة السلة'],
};

function liveCategoryName(id) {
  const cat = state.catalog.live_categories.find(c => String(c.category_id) === String(id));
  return cat ? cat.category_name : '';
}

function liveMatch(channel, query) {
  const tokens = norm(query).replace(/[^\u0600-\u06FFa-z0-9\s]/g, ' ')
    .split(/\s+/).filter(Boolean);
  if (!tokens.length) return false;
  const hay = norm(String(channel.name || '') + ' ' + liveCategoryName(channel.category_id));
  return tokens.every(tok => hay.includes(tok)
    || (LIVE_ALIASES[tok] || []).some(word => hay.includes(norm(word))));
}

function buildLiveResults() {
  state.playables.length = state.liveBase || 0;
  const query = (state.liveSearch || '').trim();
  const active = state.catFilter.live || '';
  const channels = query
    ? state.catalog.live.filter(ch =>
      (!active || String(ch.category_id) === String(active)) && liveMatch(ch, query)).slice(0, 160)
    : [];
  const cards = channels.map(ch => {
    const i = state.playables.length;
    state.playables.push({
      url: liveUrl(ch),
      title: ch.name, icon: ch.stream_icon, type: 'live', sid: '', eid: ch.stream_id,
    });
    return `<div class="channel" data-act="playitem" data-pi="${i}">
      <img src="${img(ch.stream_icon)}" loading="lazy" decoding="async" alt="">
      <b>${esc(ch.name)}</b></div>`;
  }).join('');
  return {
    html: channels.length ? `<div class="channels">${cards}</div>`
      : emptyState(query ? t('noLiveResults') : t('liveHint'), query || t('liveSearchPh')),
    count: query ? `${channels.length} ${t('liveCount')}` : '',
  };
}

function updateLiveResults() {
  const box = $('#liveResults');
  if (!box) return;
  const result = buildLiveResults();
  box.innerHTML = result.html;
  const count = $('#liveCount');
  if (count) count.textContent = result.count;
}

function liveView() {
  const cats = state.catalog.live_categories;
  const active = state.catFilter.live || '';
  const chips = cats.map(c => `<button class="chip ${String(active) === String(c.category_id) ? 'active' : ''}"
    data-act="cat" data-kind="live" data-id="${esc(c.category_id)}">${esc(c.category_name)}</button>`).join('');
  state.liveBase = state.playables.length;
  const result = buildLiveResults();
  return `<div class="live-search">
      <input id="liveSearch" type="search" value="${esc(state.liveSearch || '')}"
        placeholder="${esc(t('liveSearchPh'))}" data-i18n-ph="liveSearchPh">
      <span id="liveCount" class="live-count">${result.count}</span>
      ${state.liveSearch ? `<button class="pill" data-act="live-clear">${t('clearLive')}</button>` : ''}
    </div>
    <div class="chip-row live-cat-row">${chips}</div>
    <div id="liveResults">${result.html}</div>`;
}

function listView(kind) {
  let items;
  if (kind === 'continue') {
    const hiddenContinue = state.settings.hiddenContinue || {};
    const keys = Object.entries(state.progress)
      .filter(([key, r]) => !hiddenContinue[key] && !r.done && Number(r.pos) > 30)
      .sort((a, b) => (b[1].ts || 0) - (a[1].ts || 0));
    return keys.length ? `<div class="grid">${keys.map(([key, rec]) => {
      const i = state.playables.length;
      state.playables.push({
        url: fullUrl(key) + '|User-Agent=' + UA, title: rec.title || key,
        icon: rec.icon || '', series: rec.series || '', type: rec.type || 'episode',
        sid: rec.sid || '', eid: rec.eid || '', total: Number(rec.total) || 0,
      });
      const pct = Math.min(100, Math.round(100 * (rec.pos || 0) / (rec.total || 1)));
      return `<div class="card" data-act="playitem" data-pi="${i}">
        <button class="card-remove" data-act="hide-continue" data-id="${esc(key)}"
          title="${t('hideFromHome')}" aria-label="${t('hideFromHome')}">✕</button>
        <img class="poster" src="${img(rec.icon)}" loading="lazy" decoding="async" alt="">
        <div class="card-title">${esc(rec.title || key)}</div>
        <div class="card-sub">${fmt(rec.pos)} / ${fmt(rec.total)}</div>
        <div class="bar"><i style="width:${pct}%"></i></div></div>`;
    }).join('')}</div>` : emptyState(t('noContinue'), t('noContinueSub'));
  }
  if (kind === 'mylist') {
    items = Object.values(state.favs).map(fav => {
      const item = fav.kind === 'series'
        ? state.catalog.series.find(x => String(x.series_id) === String(fav.id))
        : state.catalog.movies.find(x => String(x.stream_id) === String(fav.id));
      return item ? posterCard(item, fav.kind) : '';
    }).filter(Boolean);
    return items.length ? `<div class="grid">${items.join('')}</div>`
      : emptyState(t('noFav'), t('noFavSub'));
  }
  return '';
}

function emptyState(title, sub) {
  return `<div class="empty"><b>${title}</b>${sub}</div>`;
}

function historyView() {
  const hiddenContinue = state.settings.hiddenContinue || {};
  const entries = Object.entries(state.progress)
    .sort((a, b) => (b[1].ts || 0) - (a[1].ts || 0));
  if (!entries.length) return emptyState(t('noHistory'), t('noHistorySub'));
  return `<div class="history-list">${entries.map(([key, rec]) => {
    const i = state.playables.length;
    state.playables.push({
      url: fullUrl(key) + '|User-Agent=' + UA,
      title: rec.title || key, series: rec.series || '', icon: rec.icon || '',
      type: rec.type || 'episode', sid: rec.sid || '', eid: rec.eid || '',
      total: Number(rec.total) || 0,
    });
    const hidden = !!hiddenContinue[key];
    const status = rec.done ? t('done')
      : `${t('resume')} ${fmt(rec.pos)} / ${fmt(rec.total)}`;
    const when = addedDate(rec.ts);
    return `<div class="history-item" data-act="playitem" data-pi="${i}">
      <div class="history-poster">
        <img src="${img(rec.icon)}" loading="lazy" decoding="async" alt="">
        <span class="history-play">▶</span>
      </div>
      <div class="history-main">
        <b>${esc(rec.title || key)}</b>
        <small>${esc(rec.series || (rec.type === 'movie' ? t('movies') : t('series')))}</small>
        <div class="history-meta">
          <span class="history-tag">${esc(status)}</span>
          ${when ? `<span>${t('watchedAt')} ${esc(when)}</span>` : ''}
        </div>
      </div>
      <div class="history-actions">
        ${hidden
          ? `<button class="mini-btn" data-act="history-show" data-id="${esc(key)}"
              title="${t('showOnHome')}" aria-label="${t('showOnHome')}">
              <svg><use href="#i-home"/></svg></button>`
          : `<button class="mini-btn" data-act="hide-continue" data-id="${esc(key)}"
              title="${t('hideFromHome')}" aria-label="${t('hideFromHome')}">✕</button>`}
        <button class="mini-btn danger" data-act="history-delete" data-id="${esc(key)}"
          title="${t('deleteHistory')}" aria-label="${t('deleteHistory')}">
          <svg><use href="#i-trash"/></svg></button>
      </div>
    </div>`;
  }).join('')}</div>`;
}

const LIBRARY_TABS = [
  { id: 'all', ar: 'الكل', en: 'All', icon: 'i-bookmark' },
  { id: 'mylist', ar: 'قائمتي', en: 'My List', icon: 'i-bookmark' },
  { id: 'continue', ar: 'متابعة المشاهدة', en: 'Continue', icon: 'i-playcircle' },
  { id: 'history', ar: 'الهيستوري', en: 'History', icon: 'i-history' },
  { id: 'downloads', ar: 'التنزيلات', en: 'Downloads', icon: 'i-download' },
];

function libraryAllView() {
  const continuing = continueRow();
  const saved = favRow();
  if (!continuing && !saved) return emptyState(t('libraryEmpty'), t('libraryEmptySub'));
  return continuing + saved;
}

function libraryView() {
  const wanted = LIBRARY_TABS.some(x => x.id === state.settings.libraryTab)
    ? state.settings.libraryTab : 'all';
  const body = wanted === 'all' ? libraryAllView()
    : wanted === 'mylist' || wanted === 'continue' ? listView(wanted)
    : wanted === 'history' ? historyView()
    : downloadsView();
  return `<section class="library-page">
    <header class="library-head">
      <span class="library-eyebrow" data-i18n="library">${esc(t('library'))}</span>
      <h1 data-i18n="libraryTitle">${esc(t('libraryTitle'))}</h1>
      <p data-i18n="librarySub">${esc(t('librarySub'))}</p>
    </header>
    <div class="library-tabs" role="tablist">
      ${LIBRARY_TABS.map(tab => `
        <button class="lib-tab ${wanted === tab.id ? 'active' : ''}" role="tab"
          aria-selected="${wanted === tab.id}" data-act="lib-tab" data-id="${tab.id}">
          <svg><use href="#${tab.icon}"/></svg>
          <span>${esc(state.settings.lang === 'en' ? tab.en : tab.ar)}</span>
        </button>`).join('')}
    </div>
    <div class="library-body">${body}</div>
  </section>`;
}

function searchView() {
  const q = (state.search || '').trim();
  if (!q) return emptyState(t('search'), t('searchph'));
  const needle = q.toLowerCase();
  const series = state.catalog.series.filter(x => (x.name || '').toLowerCase().includes(needle)).slice(0, 60);
  const movies = state.catalog.movies.filter(x => (x.name || '').toLowerCase().includes(needle)).slice(0, 60);
  if (!series.length && !movies.length) return emptyState(t('noResults'), q);
  return `<h2 style="margin-bottom:18px">${t('results')}: ${esc(q)}</h2>` +
    (series.length ? row(t('series'), series.map(x => posterCard(x, 'series'))) : '') +
    (movies.length ? row(t('movies'), movies.map(x => posterCard(x, 'movie'))) : '');
}

/* ---------- Harbor-style discovery, rows and calendar ---------- */
const norm = (value) => String(value || '').toLowerCase();

function genreSet(item) {
  return new Set(norm(item && item.genre).split(/[,|/&]+/).map(x => x.trim()).filter(Boolean));
}

function wordSet(item) {
  return new Set(norm(item && item.plot).split(/\W+/).filter(w => w.length > 3));
}

function similarity(a, b) {
  let score = 0;
  const ga = genreSet(a);
  genreSet(b).forEach(g => { if (ga.has(g)) score += 4; });
  const pb = wordSet(b);
  let shared = 0;
  wordSet(a).forEach(w => { if (pb.has(w)) shared += 1; });
  score += Math.min(8, shared);
  const ra = Number(a && a.rating) || 0;
  const rb = Number(b && b.rating) || 0;
  if (ra && rb) score += Math.max(0, 2 - Math.abs(ra - rb) / 2);
  const ya = Number(String((a && a.releaseDate) || '').slice(0, 4));
  const yb = Number(String((b && b.releaseDate) || '').slice(0, 4));
  if (ya && yb) score += Math.max(0, 1.5 - Math.abs(ya - yb) / 10);
  return score;
}

function similarPicks(kind, count = 12) {
  const d = state.detail;
  const info = d.info || {};
  const hidden = state.settings.hidden || {};
  const key = (item) => itemKey(item.series_id ? 'series' : 'movie', item);
  return allTitles()
    .filter(item => key(item) !== kind + ':' + d.id && !hidden[key(item)])
    .map(item => ({ item, score: similarity(info, item) }))
    .sort((a, b) => b.score - a.score ||
      String(b.item.added || '').localeCompare(String(a.item.added || '')))
    .slice(0, count)
    .map(v => v.item);
}

function allTitles() {
  return [...state.catalog.series, ...state.catalog.movies];
}

function titleById(kind, id) {
  const list = kind === 'series' ? state.catalog.series : state.catalog.movies;
  return list.find(x => String(x.series_id || x.stream_id) === String(id));
}

function itemKey(kind, item) {
  return kind + ':' + String((item && (item.series_id || item.stream_id)) || '');
}

function profileGenres() {
  const counts = {};
  const ids = [];
  Object.values(state.favs).forEach(fav => {
    if (fav.kind === 'series' || fav.kind === 'movie') ids.push([fav.kind, fav.id]);
  });
  Object.values(state.progress).forEach(rec => {
    if (rec.sid) ids.push(['series', rec.sid]);
  });
  Object.keys(state.settings.liked || {}).forEach(key => {
    const [kind, id] = key.split(':');
    ids.push([kind, id]);
  });
  ids.forEach(([kind, id]) => {
    const item = titleById(kind, id);
    if (item) genreSet(item).forEach(g => { counts[g] = (counts[g] || 0) + 1; });
  });
  return counts;
}

function genreAffinity(item, profile) {
  let score = 0;
  genreSet(item).forEach(g => { score += profile[g] || 0; });
  return score;
}

function ranking(pool, profile) {
  return pool.map(item => ({
    item,
    score: genreAffinity(item, profile) * 3 + similarity(
      Object.keys(profile).length ? { genre: Object.keys(profile).join(', ') } : {}, item),
  })).sort((a, b) => b.score - a.score);
}

function recommendedItem() {
  const hidden = state.settings.hidden || {};
  const pool = allTitles().filter(item => !hidden[itemKey(item.series_id ? 'series' : 'movie', item)]);
  const ranked = ranking(pool, profileGenres()).slice(0, 24);
  const chosen = ranked.length
    ? ranked[Math.floor(Math.random() * Math.min(ranked.length, 12))].item
    : state.catalog.series[0];
  const kind = chosen && chosen.series_id ? 'series' : 'movie';
  return { item: chosen, kind };
}

function animeItems() {
  const movieCats = ['56', '57', '58', '677'];
  const movies = state.catalog.movies.filter(m => movieCats.includes(String(m.category_id)));
  const series = state.catalog.series.filter(s =>
    /anime|anim|أنمي|انمي|كارتون/i.test(String(s.genre || '') + ' ' + String(s.name || '')));
  return [...movies, ...series];
}

function rowDefs(scope) {
  const defs = [];
  if (scope === 'home') {
    defs.push(
      { id: 'continue', title: t('continue') },
      { id: 'fav', title: t('mylist') },
      { id: 'recentSeries', title: t('recentSeries') },
      { id: 'recentMovies', title: t('recentMovies') },
      { id: 'anime', title: t('animation') },
      { id: 'popularLive', title: t('popularLive') },
    );
  } else {
    defs.push(
      { id: 'rec', title: t('featuredRec') },
      { id: 'surprise', title: t('cantDecide') },
      { id: 'browse', title: t('browseCatalogs') },
      { id: 'genres', title: t('browseByGenre') },
    );
    return defs;
  }
  state.catalog.series_categories.forEach(cat => defs.push({
    id: 'series:' + cat.category_id, title: cat.category_name,
    kind: 'series', cat: cat.category_id,
  }));
  state.catalog.movie_categories.forEach(cat => defs.push({
    id: 'movie:' + cat.category_id, title: cat.category_name,
    kind: 'movie', cat: cat.category_id,
  }));
  return defs;
}

function customKey(scope) {
  return scope === 'home' ? 'homeRows' : 'discoverRows';
}

function selectedRows(scope) {
  const saved = state.settings[customKey(scope)];
  if (Array.isArray(saved)) return new Set(saved);
  if (scope === 'home') return new Set(rowDefs('home').map(def => def.id));
  return new Set(['rec', 'surprise', 'browse', 'genres']);
}

function sortedByNew(items, kind) {
  return [...items].sort((a, b) => kind === 'movie'
    ? Number(b.added || b.last_modified || 0) - Number(a.added || a.last_modified || 0)
    : Number(b.last_modified || 0) - Number(a.last_modified || 0));
}

function homeRowsHtml(liveCards) {
  const selected = selectedRows('home');
  const defs = rowDefs('home').filter(def => selected.has(def.id))
    .sort((a, b) => Number(['continue', 'fav'].includes(b.id))
      - Number(['continue', 'fav'].includes(a.id)));
  let html = '';
  defs.slice(0, state.homeRowsShown).forEach(def => {
    if (def.id === 'continue') html += continueRow();
    else if (def.id === 'fav') html += favRow();
    else if (def.id === 'recentSeries')
      html += row(def.title, sortedByNew(state.catalog.series, 'series').slice(0, 18)
        .map(x => posterCard(x, 'series')));
    else if (def.id === 'recentMovies')
      html += row(def.title, sortedByNew(state.catalog.movies, 'movie').slice(0, 18)
        .map(x => posterCard(x, 'movie')));
    else if (def.id === 'anime')
      html += row(def.title, animeItems().slice(0, 18).map(x => posterCard(x,
        state.catalog.movies.includes(x) ? 'movie' : 'series')));
    else if (def.id === 'popularLive') html += row(def.title, liveCards);
    else if (def.kind) {
      const items = (def.kind === 'series' ? state.catalog.series : state.catalog.movies)
        .filter(x => String(x.category_id) === String(def.cat));
      html += row(def.title, sortedByNew(items, def.kind).slice(0, 18)
        .map(x => posterCard(x, def.kind)));
    }
  });
  if (defs.length > state.homeRowsShown) {
    html += `<div class="row-more"><button class="pill outline" data-act="more-rows">${t('showMore')} · ${defs.length - state.homeRowsShown}</button></div>`;
  }
  return html || emptyState(t('customizeHome'), t('tuneSub'));
}

function surpriseCard() {
  const s = state.surprise;
  if (!s) return '';
  if (!s.item) {
    return `<div class="section-box"><p>${esc(s.reason)}</p></div>`;
  }
  if (s.list) {
    return `<div class="section-box"><h3>${esc(s.item.name)}</h3>
      <p>${esc(s.reason)}</p><div class="row-scroll">${s.list.map(x =>
        posterCard(x, 'series')).join('')}</div></div>`;
  }
  const kind = state.catalog.series.includes(s.item) ? 'series' : 'movie';
  return `<div class="section-box"><h3>${t('cantDecide')}</h3>
    <div class="surprise-result">
      <img src="${img(s.item.cover || s.item.stream_icon)}" alt="">
      <div><b>${esc(s.item.name)}</b>
        <p>${esc(s.reason)} · ${esc((s.item.genre || '').slice(0, 70))}</p>
        <button class="btn-main" data-act="detail" data-kind="${kind}"
          data-id="${esc(s.item.series_id || s.item.stream_id)}">▶ ${t('play')}</button>
      </div></div></div>`;
}

function genreShortcuts() {
  const links = [];
  state.catalog.series_categories.slice(0, 12).forEach(cat => links.push(
    `<button class="genre-link" data-act="disc-genre" data-kind="series"
      data-id="${esc(cat.category_id)}">${esc(t('series'))} · ${esc(cat.category_name)}</button>`));
  state.catalog.movie_categories.slice(0, 12).forEach(cat => links.push(
    `<button class="genre-link" data-act="disc-genre" data-kind="movie"
      data-id="${esc(cat.category_id)}">${esc(t('movies'))} · ${esc(cat.category_name)}</button>`));
  return `<div class="genre-links">${links.join('')}</div>`;
}

function discoverView() {
  const selected = selectedRows('discover');
  const rec = recommendedItem();
  const rk = itemKey(rec.kind, rec.item);
  const liked = !!(state.settings.liked || {})[rk];
  const type = state.discoverType || 'series';
  const cats = type === 'series' ? state.catalog.series_categories : state.catalog.movie_categories;
  const head = `<div class="row-head" style="margin-top:18px"><h2>${t('discover')}</h2>
    <button class="pill" data-act="custom" data-id="discover">⚙ ${t('customizeHome')}</button></div>`;
  let left = '';
  let right = '';

  if (selected.has('rec')) {
    left += `<div class="discover-hero">
      <img src="${img(rec.item.cover || rec.item.stream_icon)}" alt="">
      <div><h3>${esc(rec.item.name)}</h3>
        <p>${esc((rec.item.plot || '').slice(0, 260))}</p>
        <div class="detail-meta"><span>★ ${esc(rec.item.rating || '')}</span>
          <span>${esc((rec.item.releaseDate || '').slice(0, 4))}</span>
          <span>${esc((rec.item.genre || '').slice(0, 80))}</span></div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
          <button class="thumb-btn ${liked ? 'on' : ''}" data-act="like" data-id="${esc(rk)}">👍</button>
          <button class="thumb-btn" data-act="dislike" data-id="${esc(rk)}">👎</button>
          <button class="btn-main" data-act="detail" data-kind="${rec.kind}"
            data-id="${esc(rec.item.series_id || rec.item.stream_id)}">▶ ${t('play')}</button>
        </div></div></div>`;
  }
  if (selected.has('surprise')) {
    left += `<div class="section-box"><div class="row-head"><h3>${t('cantDecide')}</h3></div>
      <p>${t('surpriseSub')}</p>
      <div class="surprise-modes">
        <button class="mode-card" data-act="surprise" data-id="similar">
          <svg><use href="#i-sparkle"/></svg>
          <span><b>${t('surpriseSimilar')}</b><small>${t('surpriseModeSub')}</small></span>
        </button>
        <button class="mode-card" data-act="surprise" data-id="random">
          <svg><use href="#i-shuffle"/></svg>
          <span><b>${t('surpriseRandom')}</b><small>${t('surpriseRandomSub')}</small></span>
        </button>
      </div>
      <div class="pick-grid">
        <input id="surpriseName" class="pick-input" placeholder="${esc(t('surpriseHint'))}">
        <button class="btn-main" data-act="surprise-name">${t('surpriseGo')}</button>
      </div>
      <p style="margin-top:8px;margin-bottom:0">${t('surpriseInput')}</p>
      ${surpriseCard()}</div>`;
  }
  if (selected.has('browse')) {
    right += `<div class="section-box"><div class="row-head"><h3>${t('browseCatalogs')}</h3></div>
      <p>${t('type')} / ${t('catalog')}</p>
      <div class="pick-grid">
        <select class="pick-select" data-act="disc-type">
          <option value="series" ${type === 'series' ? 'selected' : ''}>${t('series')}</option>
          <option value="movie" ${type === 'movie' ? 'selected' : ''}>${t('movies')}</option>
        </select>
        <select class="pick-select" id="discCatalog">
          ${cats.map(cat => `<option value="${esc(cat.category_id)}">${esc(cat.category_name)}</option>`).join('')}
        </select>
        <button class="btn-main" data-act="disc-browse">${t('browse')}</button>
      </div></div>`;
  }
  if (selected.has('genres')) {
    right += `<div class="section-box"><div class="row-head"><h3>${t('browseByGenre')}</h3></div>
      <p>${t('tuneSub')}</p>${genreShortcuts()}</div>`;
  }
  return head + `<div class="discover-grid"><div>${left}</div>
    <div class="discover-side">${right}</div></div>`;
}

function pickSurprise(mode) {
  const hidden = state.settings.hidden || {};
  const profile = profileGenres();
  const pool = allTitles().filter(item => !hidden[itemKey(item.series_id ? 'series' : 'movie', item)]);
  if (!pool.length) return toast(t('noSurprise'));
  let chosen;
  if (mode === 'similar' && Object.keys(profile).length) {
    const ranked = ranking(pool, profile);
    const top = ranked.slice(0, Math.min(40, ranked.length));
    chosen = top[Math.floor(Math.random() * top.length)].item;
    const genres = Object.keys(profile).slice(0, 3).join('، ');
    state.surprise = {
      item: chosen, reason: t('similarReason') + ' ' + genres,
    };
  } else {
    const unrelated = pool.filter(item => genreAffinity(item, profile) === 0);
    const source = unrelated.length ? unrelated : pool;
    chosen = source[Math.floor(Math.random() * source.length)];
    state.surprise = { item: chosen, reason: t('randomReason') };
  }
  render();
}

function findSimilarByName() {
  const input = $('#surpriseName');
  const q = norm((input && input.value || '').trim());
  if (!q) return toast(t('surpriseHint'));
  const series = state.catalog.series;
  const exact = series.find(x => norm(x.name) === q);
  const ref = exact || series.find(x => norm(x.name).includes(q))
    || series.find(x => q.includes(norm(x.name)) && norm(x.name).length > 2);
  if (!ref) {
    state.surprise = { item: null, reason: q + ' — ' + t('notInLibrary') };
    toast(t('noSurprise'));
    return render();
  }
  const hidden = state.settings.hidden || {};
  const list = series.filter(x => String(x.series_id) !== String(ref.series_id)
    && !hidden['series:' + x.series_id])
    .map(x => ({ item: x, score: similarity(ref, x) }))
    .filter(x => x.score > 1)
    .sort((a, b) => b.score - a.score)
    .slice(0, 12).map(x => x.item);
  state.surprise = {
    item: ref, list,
    reason: list.length ? t('similarReason') + ' ' + ref.name : t('noSurprise'),
  };
  render();
}

async function persistSettings() {
  await post('/api/settings', {
    liked: state.settings.liked || {},
    hidden: state.settings.hidden || {},
    hiddenContinue: state.settings.hiddenContinue || {},
    homeRows: state.settings.homeRows || null,
    discoverRows: state.settings.discoverRows || null,
    sidebarCollapsed: !!state.settings.sidebarCollapsed,
    navGroups: state.settings.navGroups || { browse: true, account: true },
    libraryTab: state.settings.libraryTab || 'all',
    autoNext: state.settings.autoNext !== false,
    defaultSpeed: Number(state.settings.defaultSpeed) || 1,
    seekStep: Number(state.settings.seekStep) || 10,
    autoResume: state.settings.autoResume !== false,
    showRemaining: !!state.settings.showRemaining,
    bufferMode: state.settings.bufferMode || 'balanced',
    preferredAudio: state.settings.preferredAudio || 'auto',
    preferredSubtitle: state.settings.preferredSubtitle || 'off',
    upscaleMode: state.settings.upscaleMode || 'off',
    picture: state.settings.picture || null,
  });
}

async function hideContinue(key) {
  state.settings.hiddenContinue = state.settings.hiddenContinue || {};
  state.settings.hiddenContinue[key] = 1;
  await persistSettings();
  toast(t('hiddenFromHome'));
  render();
}

async function showContinue(key) {
  state.settings.hiddenContinue = state.settings.hiddenContinue || {};
  delete state.settings.hiddenContinue[key];
  await persistSettings();
  toast(t('shownOnHome'));
  render();
}

async function deleteHistoryItem(key) {
  await post('/api/progress-delete', { key });
  delete state.progress[key];
  state.settings.hiddenContinue = state.settings.hiddenContinue || {};
  delete state.settings.hiddenContinue[key];
  await persistSettings();
  toast(t('historyDeleted'));
  render();
}

function progressEntryFor(item) {
  return {
    pos: 0,
    total: Math.max(0, Math.floor(Number(item.total) || 0)),
    done: true,
    ts: Date.now() / 1000,
    title: item.title || '',
    series: item.series || '',
    icon: item.icon || '',
    type: item.type || 'episode',
    sid: item.sid || '',
    eid: item.eid || '',
  };
}

async function toggleEpisodeWatched(playableIndex) {
  const item = state.playables[Number(playableIndex)];
  if (!item || !item.url) return;
  const key = keyOf(item.url);
  const rec = state.progress[key];
  const nowDone = !(rec && rec.done);
  if (nowDone) {
    const entry = progressEntryFor(item);
    state.progress[key] = entry;
    await post('/api/progress', { [key]: entry });
    toast(t('markWatched'));
  } else {
    await post('/api/progress-delete', { key });
    delete state.progress[key];
    toast(t('markUnwatched'));
  }
  renderDetail();
}

async function markSeasonWatched(season) {
  const d = state.detail;
  if (!d || d.kind !== 'series' || !d.info) return;
  const eps = (d.info.episodes || {})[String(season)] || [];
  if (!eps.length) return;
  const updates = {};
  const keys = [];
  const now = Date.now() / 1000;
  eps.forEach((ep) => {
    const url = episodeUrl(ep);
    const key = keyOf(url);
    keys.push(key);
    const num = ep.episode_num || 0;
    const epSeason = ep.season || season || 1;
    const title = d.info.name + ' - S' + epSeason + ' E' + num + ((ep.title || '').trim() ? ' · ' + (ep.title || '').trim() : '');
    updates[key] = {
      pos: 0,
      total: Math.max(0, Math.floor(Number(ep.info && ep.info.duration_secs) || 0)),
      done: true,
      ts: now,
      title,
      series: d.info.name || '',
      icon: (ep.info && ep.info.movie_image) || d.info.cover || '',
      type: 'episode',
      sid: d.id,
      eid: ep.id || '',
    };
  });
  const allDone = keys.length && keys.every((key) => state.progress[key] && state.progress[key].done);
  if (allDone) {
    await Promise.all(keys.map((key) => post('/api/progress-delete', { key })));
    keys.forEach((key) => { delete state.progress[key]; });
    toast(t('markSeasonUnwatched'));
  } else {
    Object.assign(state.progress, updates);
    await post('/api/progress', updates);
    toast(t('markSeasonWatched'));
  }
  renderDetail();
}

function currentDate() {
  return new Date().toISOString().slice(0, 10);
}

function calendarView() {
  if (!state.calendar) {
    fetch('/api/calendar').then(r => r.json()).then(data => {
      state.calendar = data;
      render();
    }).catch(error => {
      state.calendar = { events: [], error: String(error) };
      render();
    });
    return `<div class="loading"><div class="spinner"></div>${t('loading')}</div>`;
  }
  const events = state.calendar.events || [];
  const today = currentDate();
  const tabs = [
    ['today', t('today')], ['upcoming', t('upcoming')], ['all', t('all')],
  ].map(([id, label]) => `<button class="chip ${state.calendarTab === id ? 'active' : ''}"
    data-act="cal-tab" data-id="${id}">${label}</button>`).join('');
  let html = `<div class="row-head"><h2>${t('releases')}</h2></div>
    <div class="calendar-tabs">${tabs}</div>
    <p style="color:var(--muted);font-size:11px;margin-bottom:18px">${t('calendarNote')}</p>`;
  if (state.calendar.error) html += `<div class="empty">${esc(state.calendar.error)}</div>`;

  if (state.calendarTab === 'today') {
    const date = new Date(today + 'T00:00:00Z');
    const weekday = date.getUTCDay();
    const back = state.weekMonday ? (weekday + 6) % 7 : weekday;
    date.setUTCDate(date.getUTCDate() - back);
    let days = '';
    for (let i = 0; i < 7; i += 1) {
      const day = date.toISOString().slice(0, 10);
      const list = events.filter(e => e.date === day);
      const cards = list.map(e => {
        const label = e.subtitle === 'releaseDate' || e.subtitle === 'added'
          ? t('releases') : e.subtitle + ' · ' + t('episodesDropped');
        return `<button class="calendar-event" data-act="calevent"
          data-kind="${e.kind}" data-id="${esc(e.id)}">
          ${esc(e.title)}<small>${label}</small></button>`;
      }).join('');
      days += `<div class="calendar-day ${day === today ? 'today' : ''}">
        <b>${day}</b>${cards || `<small>${t('noCalendar')}</small>`}</div>`;
      date.setUTCDate(date.getUTCDate() + 1);
    }
    html += `<div class="calendar-week">${days}</div>`;
  } else {
    const list = state.calendarTab === 'upcoming'
      ? events.filter(e => e.date >= today).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 80)
      : events.slice(0, 160);
    html += list.length ? `<div class="grid">${list.map(e => {
      const label = e.subtitle === 'releaseDate' || e.subtitle === 'added'
        ? t('releases') : e.subtitle + ' · ' + t('episodesDropped');
      return `<div class="card" data-act="detail" data-kind="${e.kind}" data-id="${esc(e.id)}">
        <img class="poster" src="${img(e.cover)}" loading="lazy" decoding="async" alt="">
        <div class="card-title">${esc(e.title)}</div>
        <div class="card-sub">${esc(e.date)} · ${label}</div></div>`;
    }).join('')}</div>` : emptyState(t('noCalendar'), t('calendarNote'));
  }
  return html;
}

/* ---------- downloads ---------- */
const humanSize = (value) => {
  let n = Number(value) || 0;
  if (n < 1024) return Math.round(n) + ' B';
  const units = ['KB', 'MB', 'GB', 'TB'];
  let i = -1;
  while (n >= 1024 && i < units.length - 1) { n /= 1024; i++; }
  return n.toFixed(n >= 10 ? 0 : 1) + ' ' + units[i];
};

const downloadStateKey = (status) => ({ queued: 'queued', downloading: 'downloading',
  done: 'done', cancelled: 'cancelled', error: 'failed' }[status] || 'failed');

function downloadStatus(job) {
  return `<span class="dl-status ${esc(job.status)}">${t(downloadStateKey(job.status))}</span>`;
}

function downloadCard(job) {
  const active = job.status === 'queued' || job.status === 'downloading';
  const pct = Math.min(100, Math.max(0, Math.round(Number(job.progress) || 0)));
  const retryPayload = job.kind === 'series'
    ? { kind: 'series', sid: job.sid, eid: job.eid }
    : { kind: 'movie', mid: job.mid };
  const actions = active
    ? `<button class="pill outline" data-act="download-cancel" data-id="${esc(job.id)}">${t('cancelDownload')}</button>`
    : `<button class="pill outline" data-act="download-remove" data-id="${esc(job.id)}">${t('removeDownload')}</button>`;
  const play = job.status === 'done'
    ? `<button class="pill dl-play" data-act="download-play" data-id="${esc(job.id)}">▶ ${t('playDownload')}</button>` : '';
  const retry = (job.status === 'error' || job.status === 'cancelled')
    ? `<button class="pill" data-act="download-again" data-payload="${esc(JSON.stringify(retryPayload))}">${t('retry')}</button>` : '';
  let meta = t(downloadStateKey(job.status));
  if (job.status === 'downloading' || job.status === 'queued') {
    const size = job.total
      ? `${humanSize(job.bytes)} / ${humanSize(job.total)}`
      : humanSize(job.bytes);
    meta = `${pct}% · ${size}` + (job.speed ? ` · ${humanSize(job.speed)}/s` : '');
  } else if (job.status === 'done') {
    meta = humanSize(job.bytes || job.total);
  }
  return `<div class="download-card">
    <div class="dl-poster">${job.icon ? `<img src="${img(job.icon)}" loading="lazy" decoding="async" alt="">`
      : '<svg><use href="#i-download"/></svg>'}</div>
    <div class="dl-body">
      <div class="dl-top"><b>${esc(job.title)}</b>${downloadStatus(job)}</div>
      <small>${esc(job.subtitle || '')}</small>
      <div class="dl-bar"><i style="width:${pct}%"></i></div>
      <div class="dl-meta">${esc(meta)}</div>
      ${job.error ? `<div class="dl-error">${esc(job.error)}</div>` : ''}
    </div>
    <div class="dl-actions">${play}${retry}${actions}</div>
  </div>`;
}

function renderDownloadList() {
  const list = $('#downloadList');
  if (!list) return;
  list.innerHTML = state.downloads.length
    ? state.downloads.map(downloadCard).join('')
    : emptyState(t('downloadsEmpty'), t('downloadsEmptySub'));
}

function downloadsView() {
  return `<div class="downloads-page">
    <div class="row-head"><h2>${t('downloads')}</h2>
      <button class="pill" data-act="download-refresh">${t('refresh')}</button></div>
    <p class="dl-hint">${t('downloadHint')}</p>
    <div id="downloadList"></div>
  </div>`;
}

function syncDownloadPolling() {
  const active = state.downloads.some(j => j.status === 'queued' || j.status === 'downloading');
  const inDownloads = state.view === 'downloads'
    || (state.view === 'library' && state.settings.libraryTab === 'downloads');
  const wanted = active && inDownloads && state.config.configured;
  if (wanted && !state.downloadTimer) {
    state.downloadTimer = setInterval(refreshDownloads, 1500);
  } else if (!wanted && state.downloadTimer) {
    clearInterval(state.downloadTimer);
    state.downloadTimer = null;
  }
}

async function refreshDownloads() {
  if (!state.config.configured) return;
  try {
    const result = await jfetch('/api/downloads');
    state.downloads = result.jobs || [];
    renderDownloadList();
    syncDownloadPolling();
  } catch (_) { /* server is local and may be restarting */ }
}

async function requestDownload(payload) {
  try {
    const result = await post('/api/download/start', payload);
    if (result.error) throw new Error(result.error);
    toast(t('downloadStarted'));
    refreshDownloads();
  } catch (error) {
    toast(t('downloadFailed') + ': ' + (error.message || error));
  }
}

async function normalizeProgress(progress) {
  const clean = {};
  Object.entries(progress || {}).forEach(([key, rec]) => {
    clean[keyOf(state.config.base + key)] = rec;
  });
  if (Object.keys(clean).length !== Object.keys(progress || {}).length
      || Object.keys(clean).some(key => !Object.prototype.hasOwnProperty.call(progress, key))) {
    await post('/api/progress-clear', {});
    await post('/api/progress', clean);
    return clean;
  }
  return progress || {};
}

async function saveProviderConfig(prefix = 'cfg') {
  const base = $('#' + prefix + 'Base').value.trim();
  const username = $('#' + prefix + 'User').value.trim();
  const password = $('#' + prefix + 'Pass').value;
  const result = await post('/api/config', { base, username, password });
  if (result.error) { toast(result.error); return false; }
  state.config = result;
  applyLang();
  toast(t('configSaved'));
  return true;
}

function openCustom(scope) {
  state.customOpen = scope;
  renderCustom();
  $('#customModal').classList.remove('hidden');
}

function renderCustom() {
  const scope = state.customOpen || 'home';
  const selected = selectedRows(scope);
  const rows = rowDefs(scope).map(def => `<label class="custom-item">
    <input type="checkbox" data-id="${esc(def.id)}" ${selected.has(def.id) ? 'checked' : ''}>
    <span>${esc(def.title)}</span></label>`).join('');
  $('#customList').innerHTML = `<div class="custom-tools">
      <button class="pill" data-act="custom-all">${t('selectAll')}</button>
      <button class="pill outline" data-act="custom-none">${t('deselectAll')}</button>
    </div>` + rows + `<button class="btn-main" style="margin-top:16px"
    data-act="custom-save">${t('save')}</button>`;
}

function settingsView() {
  const s = state.settings;
  return `<div style="max-width:620px">
    <section class="row"><div class="row-head"><h2>${t('account')}</h2>
      <span class="dl-status ${state.config.configured ? 'done' : 'error'}">
        ${state.config.configured ? t('configured') : t('notConfigured')}</span></div>
      <div class="config-fields">
        <label><span>${t('serverUrl')}</span><input id="cfgBase" type="url" dir="ltr"
          value="${esc(state.config.base || '')}" placeholder="${esc(t('serverUrlPh'))}"></label>
        <label><span>${t('username')}</span><input id="cfgUser" dir="ltr"
          value="${esc(state.config.username || '')}"></label>
        <label><span>${t('password')}</span><input id="cfgPass" type="password" dir="ltr"
          value="${esc(state.config.password || '')}"></label>
      </div>
      <button class="btn-main" style="margin-top:14px" data-act="config-save">${t('changeAccount')}</button>
    </section>
    <section class="row"><div class="row-head"><h2>${t('language')}</h2></div>
      <div class="chip-row">
        <button class="chip ${s.lang === 'ar' ? 'active' : ''}" data-act="lang" data-id="ar">العربية</button>
        <button class="chip ${s.lang === 'en' ? 'active' : ''}" data-act="lang" data-id="en">English</button>
      </div></section>
    <section class="row"><div class="row-head"><h2>${t('theme')}</h2></div>
      <div class="theme-grid">${THEMES.map(th => `
        <button class="theme-swatch ${(s.theme || 'forge') === th.id ? 'active' : ''}"
          data-act="theme" data-id="${th.id}" aria-label="${esc(th.en)} theme">
          <span class="theme-dot" style="background:linear-gradient(135deg,${th.c1},${th.c2})"></span>
          <span>${esc(s.lang === 'en' ? th.en : th.ar)}</span>
        </button>`).join('')}</div>
      <div class="theme-hint">${t('themeSub')}</div>
    </section>
    <section class="row"><div class="row-head"><h2>${t('transparency')}</h2></div>
      <div class="theme-grid">${TRANSPARENCY.map(mode => `
        <button class="theme-swatch ${(s.transparency || 'off') === mode.id ? 'active' : ''}"
          data-act="transparency" data-id="${mode.id}" aria-label="${esc(mode.en)} transparency">
          <span class="trans-dot" style="opacity:${mode.opacity}"></span>
          <span>${esc(s.lang === 'en' ? mode.en : mode.ar)}</span>
        </button>`).join('')}</div>
      <div class="theme-hint">${t('transparencySub')}</div>
    </section>
    <section class="row"><div class="row-head"><h2>${t('playbackSettings')}</h2></div>
      <div class="setting-line">
        <div><b>${t('autoNext')}</b><small>${t('autoNextSub')}</small></div>
        <button class="chip ${s.autoNext !== false ? 'active' : ''}" data-act="autoNext">${s.autoNext !== false ? t('enabled') : t('disabled')}</button>
      </div>
      <div class="setting-line"><div><b>${t('defaultSpeed')}</b></div>
        <div class="chip-row">${[0.75, 1, 1.25, 1.5, 2].map(v =>
          `<button class="chip ${(s.defaultSpeed || 1) === v ? 'active' : ''}" data-act="defaultSpeed" data-id="${v}">${v}x</button>`).join('')}</div>
      </div>
      <div class="setting-line"><div><b>${t('seekStep')}</b></div>
        <div class="chip-row">${[10, 30].map(v =>
          `<button class="chip ${(s.seekStep || 10) === v ? 'active' : ''}" data-act="seekStep" data-id="${v}">${v} ${t('seconds')}</button>`).join('')}</div>
      </div>
      <div class="setting-line"><div><b>${t('autoResume')}</b><small>${t('autoResumeSub')}</small></div>
        <button class="chip ${s.autoResume !== false ? 'active' : ''}" data-act="autoResume">${s.autoResume !== false ? t('enabled') : t('disabled')}</button>
      </div>
      <div class="setting-line"><div><b>${t('showRemaining')}</b></div>
        <button class="chip ${s.showRemaining ? 'active' : ''}" data-act="showRemaining">${s.showRemaining ? t('enabled') : t('disabled')}</button>
      </div>
      <div class="setting-line"><div><b>${t('bufferMode')}</b><small>${t('bufferSub')}</small></div>
        <div class="chip-row">${['smooth', 'balanced', 'fast'].map(v =>
          `<button class="chip ${(s.bufferMode || 'balanced') === v ? 'active' : ''}" data-act="bufferMode" data-id="${v}">${esc(t(v))}</button>`).join('')}</div>
      </div>
      <div class="setting-line"><div><b>${t('preferredAudio')}</b></div>
        <select class="pick-select" data-act="preferredAudio">
          ${[['auto', t('auto')], ['ara', 'العربية'], ['eng', 'English']].map(([v, label]) =>
            `<option value="${v}" ${(s.preferredAudio || 'auto') === v ? 'selected' : ''}>${esc(label)}</option>`).join('')}
        </select>
      </div>
      <div class="setting-line"><div><b>${t('preferredSubtitle')}</b></div>
        <select class="pick-select" data-act="preferredSubtitle">
          ${[['off', t('subtitlesOff')], ['auto', t('auto')], ['ara', 'العربية'], ['eng', 'English']].map(([v, label]) =>
            `<option value="${v}" ${(s.preferredSubtitle || 'off') === v ? 'selected' : ''}>${esc(label)}</option>`).join('')}
        </select>
      </div>
    </section>
    <section class="row"><div class="row-head"><h2>${t('about')}</h2></div>
      <div class="empty" style="padding:22px;text-align:start;line-height:2">
        Forge v3 · ${t('auth')}<br>${(state.catalog?.series || []).length} ${t('series')} · ${(state.catalog?.movies || []).length} ${t('movies')} · ${(state.catalog?.live || []).length} ${t('live')}
      </div></section>
    <button class="pill outline" data-act="clear">${t('clearProgress')}</button>
  </div>`;
}

function render() {
  state.playables = [];
  const view = $('#view');
  if (!state.catalog) {
    view.innerHTML = `<div class="loading"><div class="spinner"></div>${t('loadingData')}</div>`;
    return;
  }
  if (state.view === 'home') view.innerHTML = homeView();
  else if (state.view === 'discover') view.innerHTML = discoverView();
  else if (state.view === 'series' || state.view === 'movies') view.innerHTML = categoryGrid(state.view);
  else if (state.view === 'anime') {
    const items = animeItems();
    const limit = state.limits.anime || 48;
    const more = items.length > limit
      ? `<button class="more-btn" data-act="more" data-kind="anime">${t('showMore')} (${items.length})</button>` : '';
    view.innerHTML = row(t('animation'), items.slice(0, limit).map(x =>
      posterCard(x, x.series_id ? 'series' : 'movie'))) + more;
  }
  else if (state.view === 'live') view.innerHTML = liveView();
  else if (state.view === 'calendar') view.innerHTML = calendarView();
  else if (state.view === 'downloads') view.innerHTML = downloadsView();
  else if (state.view === 'library') view.innerHTML = libraryView();
  else if (state.view === 'continue' || state.view === 'mylist') view.innerHTML = listView(state.view);
  else if (state.view === 'history') view.innerHTML = historyView();
  else if (state.view === 'search') view.innerHTML = searchView();
  else if (state.view === 'settings') view.innerHTML = settingsView();
  if (state.view === 'downloads'
      || (state.view === 'library' && state.settings.libraryTab === 'downloads')) {
    refreshDownloads();
  }
  syncDownloadPolling();
}

/* ---------- detail ---------- */
async function openDetail(kind, id) {
  if (!$('#player').classList.contains('hidden')) {
    if (state.current && state.current.type !== 'live' && state.current.type !== 'local') saveProgress(false);
    haltPlayback();
    $('#player').classList.add('hidden');
  }
  if (kind === 'movies') kind = 'movie';
  state.detail = { kind, id: String(id), info: null, season: '' };
  state.detailFilter = 'all';
  state.detailSort = 'asc';
  state.epOptionsOpen = false;
  $('#detail').classList.remove('hidden');
  $('#detailBody').innerHTML = `<div class="loading"><div class="spinner"></div>${t('loading')}</div>`;
  try {
    if (kind === 'series') {
      const info = await jfetch('/api/series?id=' + encodeURIComponent(id));
      state.detail.info = info;
      const seasons = Object.keys(info.episodes || {}).sort((a, b) => Number(a) - Number(b));
      state.detail.season = seasons[0] || '';
    } else {
      state.detail.info = kind === 'movie'
        ? state.catalog.movies.find(x => String(x.stream_id) === String(id))
        : state.catalog.live.find(x => String(x.stream_id) === String(id));
    }
    renderDetail();
  } catch (error) {
    $('#detailBody').innerHTML = `<div class="empty"><b>${esc(error.message || error)}</b></div>`;
  }
}

function favKey(kind, id) {
  return (kind === 'series' ? 'series:' : 'movie:') + id;
}

function renderDetail() {
  const d = state.detail;
  const info = d.info || {};
  // Rebuild the playable list for this detail view so episode indexes and
  // prev/next links always point at the current season.
  state.playables = [];
  const isSeries = d.kind === 'series';
  const name = info.name || '';
  const cover = info.cover || info.stream_icon || '';
  const backdrop = (info.backdrop_path && info.backdrop_path[0]) || cover;
  $('#detailBackdrop').style.backgroundImage = `url("${img(backdrop)}")`;
  const fk = favKey(d.kind === 'live' ? 'movie' : d.kind, d.id);
  const isFav = !!state.favs[fk];
  const meta = [];
  if (info.rating) meta.push('★ ' + esc(info.rating));
  const year = String(info.releaseDate || info.release_date || '').slice(0, 4);
  if (year) meta.push(esc(year));
  if (isSeries && info.episodes) {
    const count = Object.values(info.episodes).reduce((n, eps) => n + eps.length, 0);
    if (count) meta.push(count + ' ' + t('episodes'));
  }
  if (d.kind === 'movie' && (info.duration || info.duration_secs)) {
    meta.push(fmt(Number(info.duration_secs || info.duration) || 0));
  }
  if (info.genre) meta.push(esc(info.genre));

  const typeLabel = isSeries ? t('series') : d.kind === 'movie' ? t('movies') : t('live');
  const firstGenre = info.genre ? String(info.genre).split(/[,.|/]/)[0].trim() : '';
  let html = `<div class="detail-head">
    <img class="detail-cover" src="${img(cover)}" alt="">
    <div class="detail-info">
      <div class="detail-kicker">
        <span class="detail-badge">${esc(typeLabel)}</span>
        ${year ? `<span class="detail-kicker-dot">${esc(year)}</span>` : ''}
        ${firstGenre ? `<span class="detail-kicker-dot">${esc(firstGenre)}</span>` : ''}
      </div>
      <h1>${esc(name)}</h1>
      <div class="detail-meta">${meta.map(x => `<span>${x}</span>`).join('')}</div>
      <div class="detail-plot">${esc(info.plot || '')}</div>
      <div class="detail-actions">
        <button class="btn-main" data-act="detailplay" data-kind="${d.kind}" data-id="${d.id}">
          <svg width="18" height="18" style="fill:currentColor"><use href="#i-play"/></svg>${t('play')}
        </button>
        ${d.kind === 'live' ? '' : `<button class="btn-ghost" data-act="fav" data-kind="${d.kind}" data-id="${d.id}">
          ${isFav ? '★ ' + t('removeFav') : '☆ ' + t('addFav')}</button>`}
        ${d.kind === 'movie' ? `<button class="btn-ghost" data-act="download-movie" data-id="${d.id}">
          <svg width="17" height="17" style="fill:none;stroke:currentColor;stroke-width:1.8"><use href="#i-download"/></svg>${t('downloadMovie')}</button>` : ''}
      </div>
    </div></div>`;

  if (isSeries) {
    const seasons = Object.keys(info.episodes || {}).sort((a, b) => Number(a) - Number(b));
    const seasonHtml = seasons.map(num => {
      const eps = info.episodes[num] || [];
      const done = eps.filter(ep => (state.progress[keyOf(episodeUrl(ep))] || {}).done).length;
      const pct = eps.length ? Math.round(100 * done / eps.length) : 0;
      const allDone = eps.length > 0 && done === eps.length;
      return `<button class="season-pill ${String(num) === String(d.season) ? 'active' : ''}"
        data-act="season" data-id="${esc(num)}">
        <span>${t('seasons')} ${esc(num)}</span><small>${done}/${eps.length}${pct ? ' · ' + pct + '%' : ''}</small>
        <span class="season-mark ${allDone ? 'done' : ''}" data-act="season-mark" data-id="${esc(num)}"
          title="${allDone ? t('markSeasonUnwatched') : t('markSeasonWatched')}"
          aria-label="${allDone ? t('markSeasonUnwatched') : t('markSeasonWatched')}">
          <svg><use href="#i-check"/></svg>
        </span>
      </button>`;
    }).join('');
    html += `<div class="season-bar">
      <div class="season-list">${seasonHtml}</div>
      <div class="ep-tools">
        <button class="ep-options-btn ${state.epOptionsOpen ? 'active' : ''}" data-act="ep-options"
          aria-label="${t('episodeOptions')}"><svg><use href="#i-sliders"/></svg></button>
        ${state.epOptionsOpen ? `<div class="ep-options-menu">
          <div class="ep-options-title">${t('episodeOptions')}</div>
          <button class="ep-option ${state.detailFilter === 'all' ? 'on' : ''}" data-act="ep-filter" data-id="all">${t('showAll')}<span class="tick">✓</span></button>
          <button class="ep-option ${state.detailFilter === 'unwatched' ? 'on' : ''}" data-act="ep-filter" data-id="unwatched">${t('unwatchedOnly')}<span class="tick">✓</span></button>
          <div class="ep-sep"></div>
          <button class="ep-option ${state.detailSort === 'asc' ? 'on' : ''}" data-act="ep-sort" data-id="asc">${t('oldestFirst')}<span class="tick">✓</span></button>
          <button class="ep-option ${state.detailSort === 'desc' ? 'on' : ''}" data-act="ep-sort" data-id="desc">${t('newestFirst')}<span class="tick">✓</span></button>
        </div>` : ''}
      </div>
    </div>`;

    const episodes = (info.episodes[d.season] || []).filter(ep => {
      if (state.detailFilter !== 'unwatched') return true;
      return !(state.progress[keyOf(episodeUrl(ep))] || {}).done;
    });
    if (state.detailSort === 'desc') episodes.reverse();
    html += `<div class="row-head" style="margin-top:22px">
      <h2>${t('episodes')} <span class="count">${episodes.length}</span></h2></div>`;
    if (!episodes.length) {
      html += `<div class="episodes"><div class="ep-empty">${t('allWatched')}</div></div>`;
    } else {
      const epStart = state.playables.length;
      html += `<div class="episodes">` + episodes.map((ep, idx) => {
        const url = episodeUrl(ep);
        const rec = state.progress[keyOf(url)] || {};
        const num = ep.episode_num || 0;
        const season = ep.season || d.season || 1;
        const dur = Number(ep.info && ep.info.duration_secs) || 0;
        const raw = (ep.title || '').trim();
        const title = raw && !/^\s*(?:S)?\d{1,2}\s*[.\-_ ]\s*E?\d{1,3}\s*$/i.test(raw)
          ? raw : `E${num}`;
        const date = addedDate(ep.added);
        let metaLine = `S${String(season).padStart(2, '0')} E${String(num).padStart(2, '0')}`;
        if (date) metaLine += ' · ' + date;
        const image = (ep.info && ep.info.movie_image) || cover;
        const pct = rec.done ? 100 : Math.min(100, Math.round(100 * (rec.pos || 0) / (rec.total || 1)));
        const i = state.playables.length;
        state.playables.push({
          url, title: name + ' - S' + season + ' E' + num + (raw ? ' · ' + raw : ''),
          series: name, icon: image, type: 'episode', sid: d.id, eid: ep.id,
          total: dur,
        });
        return `<div class="episode ${rec.done ? 'done' : ''}" data-act="playitem" data-pi="${i}"
          style="--i:${idx}">
          <div class="ep-thumb">
            <img src="${img(image)}" loading="lazy" decoding="async" alt="">
            <span class="ep-num">${esc(num)}</span>
            ${dur ? `<span class="ep-dur">${fmt(dur)}</span>` : ''}
            <span class="ep-check">✓</span>
            <span class="ep-play"><svg><use href="#i-play"/></svg></span>
            <div class="bar"><i style="width:${pct}%"></i></div>
          </div>
          <div class="episode-body">
            <b>${esc(title)}</b><small>${esc(metaLine)}</small>
            ${!rec.done && rec.pos > 30 ? `<small class="ep-resume">${t('resume')} ${fmt(rec.pos)}</small>` : ''}
          </div>
          <div class="ep-actions">
            <button class="ep-action-btn ep-watch ${rec.done ? 'done' : ''}" data-act="ep-watch" data-pi="${i}"
              title="${rec.done ? t('markUnwatched') : t('markWatched')}" aria-label="${rec.done ? t('markUnwatched') : t('markWatched')}">
              <svg><use href="#i-check"/></svg></button>
            <button class="ep-action-btn ep-download" data-act="download-ep" data-sid="${d.id}" data-eid="${ep.id}"
              title="${t('downloadEp')}" aria-label="${t('downloadEp')}">
              <svg><use href="#i-download"/></svg></button>
          </div>
        </div>`;
      }).join('') + '</div>';
      // Link the built episode list so Next/Prev and auto-advance keep working
      // across the whole season instead of stopping after one hop.
      for (let k = epStart; k < state.playables.length; k += 1) {
        state.playables[k].prev = k > epStart ? state.playables[k - 1] : null;
        state.playables[k].next = k + 1 < state.playables.length ? state.playables[k + 1] : null;
      }
    }
  }

  if (isSeries || d.kind === 'movie') {
    const picks = similarPicks(d.kind, 12)
      .map(x => posterCard(x, x.series_id ? 'series' : 'movie'));
    if (picks.length) {
      html += `<section class="row detail-similar">
        <div class="row-head"><h2>${t('youMightLike')}</h2></div>
        <div class="row-scroll">${picks.join('')}</div></section>`;
    }
  }
  $('#detailBody').innerHTML = html;
}

function episodeUrl(ep) {
  const ext = ep.container_extension || 'mkv';
  return `${state.config.base}/series/${state.config.username}/${state.config.password}/${ep.id}.${ext}|User-Agent=${UA}`;
}

/* ---------- player - Harbour UX ported to Forge's built-in engine ---------- */
let playerTimer = null;
let actionTimer = null;
let idleTimer = null;
let volumeToastTimer = null;
let volumeSaveTimer = null;
let menuTarget = '';
const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
const VOLUME_MAX = 2;
const BUFFER_PRESETS = {
  smooth: { maxBufferLength: 30, maxBufferSize: 60 * 1000 * 1000, backBufferLength: 60, lowLatencyMode: false },
  balanced: { maxBufferLength: 15, maxBufferSize: 30 * 1000 * 1000, backBufferLength: 30, lowLatencyMode: false },
  fast: { maxBufferLength: 8, maxBufferSize: 20 * 1000 * 1000, backBufferLength: 15, lowLatencyMode: true },
};
const SLEEP_OPTIONS = [0, 15, 30, 45, 60, 90];

function setPlayerNote(text) {
  const note = $('#playerNote');
  note.textContent = text || '';
  note.classList.toggle('hidden', !text);
}
function showLoading(show) {
  $('#playerLoading').classList.toggle('hidden', !show);
  $('#playerLoading b').textContent = t('connecting');
}
function syncPlayIcon() {
  const video = $('#video');
  const playing = !video.paused && !video.ended;
  $('#playerPlay').querySelector('use').setAttribute('href', playing ? '#i-pause' : '#i-play');
  $('#playerBigPlay').querySelector('use').setAttribute('href', '#i-play');
  $('#playerBigPlay').classList.toggle('hidden', playing || !!state.current && !state.currentReady);
}
function togglePlay() {
  const video = $('#video');
  if (video.paused || video.ended) autoplayVideo();
  else video.pause();
}

/* ---------- volume: normal 0-100%, Harbour boost up to 200% ---------- */
function effectiveVolume() {
  return state.userMuted ? 0 : state.userVolume;
}
function ensureAudioGraph() {
  if (state.audioGraph || state.audioGraphFailed) return;
  const video = $('#video');
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) { state.audioGraphFailed = true; return; }
  try {
    state.audioCtx = new AC();
    state.gainNode = state.audioCtx.createGain();
    state.compNode = state.audioCtx.createDynamicsCompressor();
    state.compNode.threshold.value = -2;
    state.compNode.knee.value = 6;
    state.compNode.ratio.value = 12;
    state.compNode.attack.value = 0.003;
    state.compNode.release.value = 0.25;
    state.mediaSource = state.audioCtx.createMediaElementSource(video);
    state.mediaSource.connect(state.gainNode);
    state.gainNode.connect(state.compNode);
    state.compNode.connect(state.audioCtx.destination);
    state.audioGraph = true;
  } catch (_) {
    state.audioGraphFailed = true;
  }
}
function applyVolume() {
  const video = $('#video');
  const level = effectiveVolume();
  if (state.audioGraph && state.gainNode) {
    video.muted = false;
    video.volume = 1;
    state.gainNode.gain.value = Math.max(0, Math.min(VOLUME_MAX, level));
  } else {
    video.volume = Math.min(1, Math.max(0, level));
    video.muted = level === 0;
  }
}
function syncVolumeUI() {
  const pct = Math.round(state.userVolume * 100);
  const slider = $('#playerVolume');
  const label = $('#playerVolumePct');
  if (!slider) return;
  slider.value = pct;
  // 0-200% maps onto the whole track, with 100% exactly in the middle.
  slider.style.setProperty('--vol', Math.max(0, Math.min(100, pct / 2)) + '%');
  slider.style.setProperty('--volcolor', pct > 100 ? '#fb923c' : '#fff');
  slider.classList.toggle('boost', pct > 100);
  label.textContent = pct + '%';
  label.classList.toggle('boost', pct > 100);
  const muted = effectiveVolume() === 0;
  $('#playerMute').querySelector('use').setAttribute('href', muted ? '#i-mute' : '#i-volume');
  $('#playerMute').classList.toggle('is-on', muted);
  $('#playerVolumeToastVal').textContent = pct + '%';
  $('#playerVolumeToast').classList.toggle('bump', pct > 100);
}
function persistVolume() {
  clearTimeout(volumeSaveTimer);
  volumeSaveTimer = setTimeout(() => {
    post('/api/settings', { volume: state.userVolume, muted: state.userMuted }).catch(() => {});
  }, 300);
}
function showVolumeToast() {
  const node = $('#playerVolumeToast');
  node.classList.remove('hidden');
  clearTimeout(volumeToastTimer);
  volumeToastTimer = setTimeout(() => node.classList.add('hidden'), 1100);
}
function setVolume(value, options = {}) {
  const next = Math.max(0, Math.min(VOLUME_MAX, Math.round(Number(value) * 100) / 100));
  if (next > 0 && state.userMuted) state.userMuted = false;
  if (next > 0) state.lastVolume = next;
  state.userVolume = next;
  applyVolume();
  syncVolumeUI();
  if (options.persist !== false) persistVolume();
  if (options.toast) showVolumeToast();
}
function toggleMute() {
  if (effectiveVolume() === 0) {
    state.userMuted = false;
    if (state.userVolume === 0) state.userVolume = state.lastVolume || 1;
    showAction('#i-volume', t('unmute'));
  } else {
    state.userMuted = true;
    showAction('#i-mute', t('mute'));
  }
  applyVolume();
  syncVolumeUI();
  persistVolume();
  showVolumeToast();
}
function syncMuteIcon() { syncVolumeUI(); }
function syncSeekButtons() {
  const step = state.settings.seekStep || 10;
  const back = $('#playerBack10');
  const fwd = $('#playerForward10');
  if (back) { back.textContent = '-' + step; back.title = 'Back ' + step + 's (←)'; }
  if (fwd) { fwd.textContent = '+' + step; fwd.title = 'Forward ' + step + 's (→)'; }
}

/* ---------- lock, sleep timer and track preferences ---------- */
function setPlayerLocked(locked) {
  state.playerLocked = !!locked;
  $('#player').classList.toggle('player-locked-on', state.playerLocked);
  $('#playerLocked').classList.toggle('hidden', !state.playerLocked);
  const btn = $('#playerLock');
  btn.querySelector('use').setAttribute('href', state.playerLocked ? '#i-unlock' : '#i-lock');
  btn.classList.toggle('is-on', state.playerLocked);
  btn.setAttribute('aria-label', t(state.playerLocked ? 'unlockControls' : 'lockControls'));
  btn.title = t(state.playerLocked ? 'unlockControls' : 'lockControls') + ' (L)';
  if (state.playerLocked) closePlayerMenu();
  showControls(true);
}
function toggleLock() {
  setPlayerLocked(!state.playerLocked);
  showAction(state.playerLocked ? '#i-lock' : '#i-unlock',
    t(state.playerLocked ? 'lockControls' : 'unlockControls'));
}
function updateSleepUI() {
  const btn = $('#playerSleep');
  if (!btn) return;
  const left = state.sleepEndsAt ? Math.max(0, Math.ceil((state.sleepEndsAt - Date.now()) / 1000)) : 0;
  btn.classList.toggle('is-on', !!state.sleepTimer);
  btn.title = state.sleepTimer ? t('sleepIn') + ' ' + fmt(left) : t('sleepTimer') + ' (S)';
  const remain = $('#sleepRemain');
  if (remain) remain.textContent = state.sleepTimer ? fmt(left) : t('sleepOff');
}
function setSleepTimer(minutes) {
  clearInterval(state.sleepTimer);
  state.sleepTimer = null;
  state.sleepEndsAt = 0;
  state.sleepMinutes = 0;
  if (minutes > 0) {
    state.sleepMinutes = minutes;
    state.sleepEndsAt = Date.now() + minutes * 60000;
    state.sleepTimer = setInterval(() => {
      const left = Math.max(0, Math.ceil((state.sleepEndsAt - Date.now()) / 1000));
      updateSleepUI();
      if (left > 0) return;
      clearInterval(state.sleepTimer);
      state.sleepTimer = null;
      state.sleepEndsAt = 0;
      state.sleepMinutes = 0;
      $('#video').pause();
      toast(t('sleepEnded'));
      updateSleepUI();
    }, 1000);
  }
  updateSleepUI();
  showAction('#i-sleep', minutes > 0 ? fmt(minutes * 60) : t('sleepOff'));
}
function trackLangMatches(track, pref) {
  if (!pref || pref === 'auto') return false;
  const wanted = String(pref).toLowerCase().slice(0, 2);
  const lang = String((track && track.lang) || '').toLowerCase();
  const name = String((track && track.name) || '').toLowerCase();
  return lang.startsWith(wanted) || name.includes(wanted) || name.includes(String(pref).toLowerCase());
}
function pickTrackIndex(tracks, pref) {
  if (!tracks || !tracks.length) return 0;
  const found = tracks.findIndex(track => trackLangMatches(track, pref));
  return found < 0 ? 0 : found;
}
function applyTrackPreferences() {
  const hls = state.hls;
  if (!hls) return;
  if (hls.audioTracks && hls.audioTracks.length) {
    try { hls.audioTrack = pickTrackIndex(hls.audioTracks, state.settings.preferredAudio); }
    catch (_) { /* track list changed while applying */ }
  }
  if (hls.subtitleTracks && hls.subtitleTracks.length) {
    const pref = state.settings.preferredSubtitle || 'off';
    try { hls.subtitleTrack = pref === 'off' ? -1 : pickTrackIndex(hls.subtitleTracks, pref); }
    catch (_) { /* track list changed while applying */ }
  }
  syncTrackPills();
}
function syncTrackPills() {
  const audioBtn = $('#playerAudioBtn');
  const subBtn = $('#playerSubBtn');
  const qualityBtn = $('#playerQualityBtn');
  if (!audioBtn || !subBtn || !qualityBtn) return;
  const hls = state.hls;
  let audioLabel = t('audio');
  let subLabel = t('subtitles');
  let qualityLabel = t('quality');
  if (hls) {
    const audio = hls.audioTracks && hls.audioTracks[hls.audioTrack];
    if (audio) audioLabel = audio.name || audio.lang || t('audio');
    const sub = hls.subtitleTracks && hls.subtitleTracks[hls.subtitleTrack];
    if (sub) subLabel = sub.name || sub.lang || t('subtitles');
    const level = hls.levels && hls.levels[hls.currentLevel];
    if (level && level.height) qualityLabel = level.height + 'p';
  }
  audioBtn.querySelector('span').textContent = audioLabel;
  subBtn.querySelector('span').textContent = subLabel;
  qualityBtn.querySelector('span').textContent = qualityLabel;
  audioBtn.classList.toggle('is-on', !!(hls && hls.audioTracks && hls.audioTracks.length > 1));
  subBtn.classList.toggle('is-on', !!(hls && hls.subtitleTracks && hls.subtitleTrack >= 0));
  qualityBtn.classList.toggle('is-on', !!(hls && hls.currentLevel >= 0));
}
function updateBufferedBar() {
  const bar = $('#playerBuffered');
  if (!bar) return;
  const video = $('#video');
  const total = timelineTotal();
  if (!total || !video.buffered || !video.buffered.length) {
    bar.style.width = '0%';
    return;
  }
  const offset = (state.current && state.current.offset) || 0;
  const end = video.buffered.end(video.buffered.length - 1) + offset;
  const pct = Math.max(0, Math.min(100, 100 * end / total));
  bar.style.width = pct + '%';
}
function toggleRemaining() {
  state.settings.showRemaining = !state.settings.showRemaining;
  updatePlayerTime();
  persistSettings().catch(() => {});
  showAction('#i-jump', t(state.settings.showRemaining ? 'timeLeft' : 'elapsed'));
}

/* ---------- picture quality + HD upscale ----------
   Picture presets are plain CSS filters (GPU-cheap). The HD upscaler draws
   the video into a WebGL2 canvas: a Catmull-Rom upscale pass followed by a
   clamped unsharp pass. It only runs on new video frames and turns itself
   off when frame pacing or render cost goes bad, so it can never make the
   app unresponsive. */
const PICTURE_PRESETS = {
  original: { ar: 'أصلي', en: 'Original', brightness: 1, contrast: 1, saturation: 1, sharpness: 0 },
  sharp: { ar: 'حاد', en: 'Sharp', brightness: 1.02, contrast: 1.06, saturation: 1.05, sharpness: .45 },
  cinema: { ar: 'سينمائي', en: 'Cinematic', brightness: 1.02, contrast: 1.14, saturation: 1.12, sharpness: .25 },
  vivid: { ar: 'زاهي', en: 'Vivid', brightness: 1.04, contrast: 1.08, saturation: 1.3, sharpness: .3 },
  night: { ar: 'ليلي', en: 'Night', brightness: .86, contrast: 1.06, saturation: .92, sharpness: .1 },
};
const UPSCALE_MAX_PIXELS = 1920 * 1080;
const UPSCALE_VERTEX = `#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;
const UPSCALE_BICUBIC = `#version 300 es
precision mediump float;
uniform sampler2D u_src;
uniform vec2 u_srcSize;
in vec2 v_uv;
out vec4 outColor;
vec4 crWeights(float f) {
  float f2 = f * f;
  float f3 = f2 * f;
  return vec4(-0.5 * f3 + f2 - 0.5 * f,
               1.5 * f3 - 2.5 * f2 + 1.0,
              -1.5 * f3 + 2.0 * f2 + 0.5 * f,
               0.5 * f3 - 0.5 * f2);
}
void main() {
  vec2 texel = v_uv * u_srcSize - 0.5;
  vec2 base = floor(texel);
  vec2 f = texel - base;
  vec4 wx = crWeights(f.x);
  vec4 wy = crWeights(f.y);
  vec3 sum = vec3(0.0);
  for (int j = 0; j < 4; j++) {
    for (int i = 0; i < 4; i++) {
      vec2 pos = (base + vec2(float(i) - 1.0, float(j) - 1.0) + 0.5) / u_srcSize;
      float w = wx[i] * wy[j];
      sum += texture(u_src, clamp(pos, vec2(0.0), vec2(1.0))).rgb * w;
    }
  }
  outColor = vec4(clamp(sum, 0.0, 1.0), 1.0);
}`;
const UPSCALE_SHARPEN = `#version 300 es
precision mediump float;
uniform sampler2D u_src;
uniform vec2 u_texel;
uniform float u_amount;
in vec2 v_uv;
out vec4 outColor;
void main() {
  vec3 c = texture(u_src, v_uv).rgb;
  vec3 n = texture(u_src, v_uv + vec2(0.0, -u_texel.y)).rgb;
  vec3 s = texture(u_src, v_uv + vec2(0.0, u_texel.y)).rgb;
  vec3 e = texture(u_src, v_uv + vec2(u_texel.x, 0.0)).rgb;
  vec3 w = texture(u_src, v_uv + vec2(-u_texel.x, 0.0)).rgb;
  vec3 mn = min(min(min(n, s), min(e, w)), c);
  vec3 mx = max(max(max(n, s), max(e, w)), c);
  vec3 sharpened = c + (c * 4.0 - n - s - e - w) * u_amount;
  outColor = vec4(clamp(sharpened, mn, mx), 1.0);
}`;
const upscale = {
  gl: null, programBicubic: null, programSharpen: null,
  tex: null, fbo: null, fboTex: null, fboSize: [0, 0], buffer: null,
  running: false, mode: 'off', handle: 0, raf: 0, dest: { x: 0, y: 0, w: 0, h: 0 },
  stamps: [], fps: 0, cost: 0, slowChecks: 0, guardHits: 0, lastDropped: 0,
  lastMediaTime: null, lastPresentation: 0,
};
function clampNum(value, min, max, fallback) {
  const number = Number(value);
  if (!isFinite(number)) return fallback;
  return Math.max(min, Math.min(max, number));
}
function pictureValues() {
  const p = state.settings.picture || {};
  return {
    preset: PICTURE_PRESETS[p.preset] ? p.preset : (p.preset === 'custom' ? 'custom' : 'original'),
    brightness: clampNum(p.brightness, .6, 1.4, 1),
    contrast: clampNum(p.contrast, .6, 1.4, 1),
    saturation: clampNum(p.saturation, 0, 2, 1),
    sharpness: clampNum(p.sharpness, 0, .6, 0),
  };
}
function syncSharpenKernel(amount) {
  const kernel = $('#forgeSharpenKernel');
  if (!kernel) return;
  const a = Math.max(0, Math.min(.6, amount));
  const edge = (-a).toFixed(4);
  kernel.setAttribute('kernelMatrix',
    ['0', edge, '0', edge, (1 + 4 * a).toFixed(4), edge, '0', edge, '0'].join(' '));
}
function applyPicture() {
  const video = $('#video');
  if (!video) return;
  const p = pictureValues();
  const parts = [];
  if (Math.abs(p.brightness - 1) > .001) parts.push('brightness(' + p.brightness.toFixed(3) + ')');
  if (Math.abs(p.contrast - 1) > .001) parts.push('contrast(' + p.contrast.toFixed(3) + ')');
  if (Math.abs(p.saturation - 1) > .001) parts.push('saturate(' + p.saturation.toFixed(3) + ')');
  if (p.sharpness > .001) {
    syncSharpenKernel(p.sharpness);
    parts.push('url(#forgeSharpen)');
  }
  video.style.filter = parts.join(' ');
  syncPicturePill();
}
function syncPicturePill() {
  const btn = $('#playerPictureBtn');
  if (!btn) return;
  const p = pictureValues();
  const preset = PICTURE_PRESETS[p.preset];
  btn.querySelector('span').textContent = preset
    ? (state.settings.lang === 'en' ? preset.en : preset.ar) : t('custom');
  btn.classList.toggle('is-on', p.preset !== 'original');
}
function setPicturePreset(id) {
  const key = PICTURE_PRESETS[id] ? id : 'original';
  const preset = PICTURE_PRESETS[key];
  state.settings.picture = {
    preset: key, brightness: preset.brightness, contrast: preset.contrast,
    saturation: preset.saturation, sharpness: preset.sharpness,
  };
  applyPicture();
  persistSettings().catch(() => {});
}
let pictureSaveTimer = null;
function schedulePictureSave() {
  clearTimeout(pictureSaveTimer);
  pictureSaveTimer = setTimeout(() => persistSettings().catch(() => {}), 500);
}
function pictureMenuHtml() {
  const p = pictureValues();
  let html = '<div class="pm-title">' + esc(t('picture')) + '</div><div class="pm-presets">';
  Object.entries(PICTURE_PRESETS).forEach(([id, preset]) => {
    html += '<button data-pm="picture-preset" data-value="' + id + '" class="'
      + (p.preset === id ? 'on' : '') + '">'
      + esc(state.settings.lang === 'en' ? preset.en : preset.ar) + '</button>';
  });
  html += '</div>';
  [['brightness', t('brightness'), 60, 140], ['contrast', t('contrast'), 60, 140],
   ['saturation', t('saturation'), 0, 200], ['sharpness', t('sharpness'), 0, 60]].forEach(([key, label, min, max]) => {
    const value = Math.round(p[key] * 100);
    html += '<div class="pm-slider"><label>' + esc(label)
      + '<span data-pic-label="' + key + '">' + value + '%</span></label>'
      + '<input type="range" data-pic="' + key + '" min="' + min + '" max="' + max
      + '" value="' + value + '"></div>';
  });
  html += '<button data-pm="picture-reset">' + esc(t('reset')) + '</button>';
  return html;
}

function upscaleMode() {
  return state.settings.upscaleMode === 'full' ? 'full'
    : state.settings.upscaleMode === 'lite' ? 'lite' : 'off';
}
function syncUpscalePill() {
  const btn = $('#playerUpscaleBtn');
  if (!btn) return;
  const mode = upscaleMode();
  btn.classList.toggle('is-on', mode !== 'off');
  btn.querySelector('span').textContent = mode === 'full' ? 'HD+' : 'HD';
  btn.title = t('upscale');
}
function upscaleMenuHtml() {
  const mode = upscaleMode();
  let html = '<div class="pm-title">' + esc(t('upscale')) + '</div>';
  [['off', t('upscaleOff')], ['lite', t('upscaleLite')], ['full', t('upscaleFull')]].forEach(([id, label]) => {
    html += '<button data-pm="upscale" data-value="' + id + '" class="'
      + (mode === id ? 'on' : '') + '">' + esc(label)
      + '<small>' + (mode === id ? '✓' : '') + '</small></button>';
  });
  html += '<div class="pm-note">' + esc(t('upscaleNote')) + '</div>';
  return html;
}

function compileGlShader(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(log || 'shader compile failed');
  }
  return shader;
}
function createGlProgram(gl, fragmentSource) {
  const program = gl.createProgram();
  const vs = compileGlShader(gl, gl.VERTEX_SHADER, UPSCALE_VERTEX);
  const fs = compileGlShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const log = gl.getProgramInfoLog(program);
    gl.deleteProgram(program);
    throw new Error(log || 'program link failed');
  }
  return program;
}
function initUpscaleGl() {
  if (upscale.gl) return true;
  const canvas = $('#playerCanvas');
  if (!canvas) return false;
  let gl = null;
  try {
    gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false,
      stencil: false, preserveDrawingBuffer: false, powerPreference: 'low-power' });
  } catch (_) { gl = null; }
  if (!gl) return false;
  try {
    upscale.programBicubic = createGlProgram(gl, UPSCALE_BICUBIC);
    upscale.programSharpen = createGlProgram(gl, UPSCALE_SHARPEN);
  } catch (error) {
    console.warn('HD upscale disabled:', error && error.message);
    return false;
  }
  upscale.gl = gl;
  upscale.tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, upscale.tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  upscale.buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, upscale.buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    upscale.gl = null;
    setUpscaleMode('off', { silent: false });
  }, false);
  return true;
}
function resizeUpscaleCanvas() {
  const stage = $('#playerStage');
  const canvas = $('#playerCanvas');
  if (!stage || !canvas) return;
  const cw = Math.max(2, Math.min(stage.clientWidth || 2, 1920));
  const ch = Math.max(2, Math.min(stage.clientHeight || 2, 1080));
  if (canvas.width !== cw || canvas.height !== ch) {
    canvas.width = cw;
    canvas.height = ch;
  }
}
function computeUpscaleDest() {
  const stage = $('#playerStage');
  const canvas = $('#playerCanvas');
  const video = $('#video');
  const cw = Math.max(1, stage.clientWidth);
  const ch = Math.max(1, stage.clientHeight);
  const sx = canvas.width / cw;
  const sy = canvas.height / ch;
  const vw = video.videoWidth || Math.round(cw * 9 / 16);
  const vh = video.videoHeight || Math.round(ch * 9 / 16);
  let w;
  let h;
  if (state.aspect === 'stretch') {
    w = cw; h = ch;
  } else {
    const scale = state.aspect === 'fit' ? Math.min(cw / vw, ch / vh) : Math.max(cw / vw, ch / vh);
    w = vw * scale; h = vh * scale;
    if (state.aspect === 'zoom') { w *= 1.12; h *= 1.12; }
  }
  const factor = Math.min(1, Math.sqrt(UPSCALE_MAX_PIXELS / Math.max(1, w * h)));
  w = Math.max(2, Math.round(w * factor * sx));
  h = Math.max(2, Math.round(h * factor * sy));
  return { x: Math.round((canvas.width - w) / 2), y: Math.round((canvas.height - h) / 2), w, h };
}
function ensureUpscaleFbo(gl, w, h) {
  if (upscale.fbo && upscale.fboSize[0] === w && upscale.fboSize[1] === h) return;
  if (upscale.fbo) gl.deleteFramebuffer(upscale.fbo);
  if (upscale.fboTex) gl.deleteTexture(upscale.fboTex);
  upscale.fboTex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, upscale.fboTex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  upscale.fbo = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, upscale.fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, upscale.fboTex, 0);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  upscale.fboSize = [w, h];
}
function drawUpscaleQuad(gl, program) {
  gl.useProgram(program);
  const loc = gl.getAttribLocation(program, 'a_pos');
  gl.bindBuffer(gl.ARRAY_BUFFER, upscale.buffer);
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}
function drawUpscaleFrame() {
  const gl = upscale.gl;
  const video = $('#video');
  const canvas = $('#playerCanvas');
  if (!gl || !canvas || !video.videoWidth) return;
  const started = performance.now();
  resizeUpscaleCanvas();
  const dest = computeUpscaleDest();
  upscale.dest = dest;
  gl.bindTexture(gl.TEXTURE_2D, upscale.tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.clearColor(0, 0, 0, 1);
  gl.clear(gl.COLOR_BUFFER_BIT);
  const y = canvas.height - dest.y - dest.h;
  if (upscale.mode === 'full') {
    ensureUpscaleFbo(gl, dest.w, dest.h);
    gl.bindFramebuffer(gl.FRAMEBUFFER, upscale.fbo);
    gl.viewport(0, 0, dest.w, dest.h);
    const bicubic = upscale.programBicubic;
    gl.useProgram(bicubic);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, upscale.tex);
    gl.uniform1i(gl.getUniformLocation(bicubic, 'u_src'), 0);
    gl.uniform2f(gl.getUniformLocation(bicubic, 'u_srcSize'), video.videoWidth, video.videoHeight);
    drawUpscaleQuad(gl, bicubic);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(dest.x, y, dest.w, dest.h);
    const sharpen = upscale.programSharpen;
    gl.useProgram(sharpen);
    gl.bindTexture(gl.TEXTURE_2D, upscale.fboTex);
    gl.uniform1i(gl.getUniformLocation(sharpen, 'u_src'), 0);
    gl.uniform2f(gl.getUniformLocation(sharpen, 'u_texel'), 1 / dest.w, 1 / dest.h);
    gl.uniform1f(gl.getUniformLocation(sharpen, 'u_amount'), .22);
    drawUpscaleQuad(gl, sharpen);
  } else {
    gl.viewport(dest.x, y, dest.w, dest.h);
    const sharpen = upscale.programSharpen;
    gl.useProgram(sharpen);
    gl.bindTexture(gl.TEXTURE_2D, upscale.tex);
    gl.uniform1i(gl.getUniformLocation(sharpen, 'u_src'), 0);
    gl.uniform2f(gl.getUniformLocation(sharpen, 'u_texel'), 1 / dest.w, 1 / dest.h);
    gl.uniform1f(gl.getUniformLocation(sharpen, 'u_amount'), .18);
    drawUpscaleQuad(gl, sharpen);
  }
  upscale.cost = performance.now() - started;
}
function updatePlayerCaption() {
  const node = $('#playerCaption');
  if (!node) return;
  if (!upscale.running) {
    node.textContent = '';
    node.classList.add('hidden');
    return;
  }
  let text = '';
  [...($('#video').textTracks || [])].forEach((track) => {
    if (track.mode !== 'showing' || !track.activeCues) return;
    [...track.activeCues].forEach((cue) => {
      const clean = String(cue.text || '').replace(/<[^>]*>/g, '').trim();
      if (clean) text += (text ? '\n' : '') + clean;
    });
  });
  node.textContent = text;
  node.classList.toggle('hidden', !text);
}
function resetUpscaleMeters() {
  upscale.stamps = [];
  upscale.slowChecks = 0;
  upscale.lastDropped = 0;
  upscale.lastMediaTime = null;
  upscale.lastPresentation = 0;
  upscale.fps = 0;
}
function guardUpscale(metadata) {
  const video = $('#video');
  if (!metadata || typeof metadata.presentationTime !== 'number') return;
  if (video.seeking) { resetUpscaleMeters(); return; }
  const now = metadata.presentationTime;
  const stamps = upscale.stamps;
  stamps.push(now);
  if (stamps.length > 90) stamps.shift();
  if (stamps.length >= 30) {
    const span = stamps[stamps.length - 1] - stamps[0];
    upscale.fps = span > 0 ? Math.round((stamps.length - 1) * 1000 / span) : 0;
  }
  // Compare how fast frames arrive with how fast the media itself advances:
  // a lagging renderer makes wall time outrun media time. This adapts to any
  // source frame rate and playback speed instead of assuming 60 fps.
  let lagging = false;
  if (typeof metadata.mediaTime === 'number' && upscale.lastMediaTime !== null) {
    const mediaDelta = metadata.mediaTime - upscale.lastMediaTime;
    const wallDelta = (now - upscale.lastPresentation) / 1000;
    const expected = mediaDelta / (video.playbackRate || 1);
    if (mediaDelta > 0 && expected > 0.004 && wallDelta > expected * 1.6) lagging = true;
  }
  if (typeof metadata.mediaTime === 'number') {
    upscale.lastMediaTime = metadata.mediaTime;
    upscale.lastPresentation = now;
  }
  if (upscale.cost > 16) lagging = true;
  if (video.getVideoPlaybackQuality) {
    const dropped = video.getVideoPlaybackQuality().droppedVideoFrames;
    if (upscale.lastDropped && dropped - upscale.lastDropped > 10) lagging = true;
    upscale.lastDropped = dropped;
  }
  upscale.slowChecks = lagging ? upscale.slowChecks + 1 : Math.max(0, upscale.slowChecks - 2);
  if (upscale.slowChecks >= 12) triggerUpscaleGuard();
}
function triggerUpscaleGuard() {
  if (!upscale.running) return;
  upscale.guardHits += 1;
  if (upscale.mode === 'full' && upscale.guardHits === 1) {
    setUpscaleMode('lite', { auto: true });
    return;
  }
  setUpscaleMode('off', { auto: true });
}
function onUpscaleFrame(now, metadata) {
  if (!upscale.running) return;
  const video = $('#video');
  if (!video.paused && !video.ended) {
    guardUpscale(metadata);
    if (!upscale.running) return;
    drawUpscaleFrame();
    updatePlayerCaption();
  }
  scheduleUpscaleFrame();
}
function scheduleUpscaleFrame() {
  if (!upscale.running) return;
  const video = $('#video');
  if (video.requestVideoFrameCallback) {
    upscale.handle = video.requestVideoFrameCallback(onUpscaleFrame);
  } else {
    upscale.raf = requestAnimationFrame(() => onUpscaleFrame(performance.now(), null));
  }
}
function startUpscaleLoop() {
  if (upscale.running || upscaleMode() === 'off') return;
  if (!$('#player') || $('#player').classList.contains('hidden')) return;
  if (document.pictureInPictureElement) return;
  if (!initUpscaleGl()) {
    state.settings.upscaleMode = 'off';
    syncUpscalePill();
    toast(t('upscaleUnavailable'));
    return;
  }
  upscale.mode = upscaleMode();
  upscale.running = true;
  resetUpscaleMeters();
  upscale.guardHits = 0;
  $('#playerCanvas').classList.remove('hidden');
  scheduleUpscaleFrame();
  syncUpscalePill();
}
function stopUpscaleLoop() {
  upscale.running = false;
  const video = $('#video');
  if (upscale.handle && video.cancelVideoFrameCallback) {
    try { video.cancelVideoFrameCallback(upscale.handle); } catch (_) { /* already gone */ }
  }
  upscale.handle = 0;
  if (upscale.raf) cancelAnimationFrame(upscale.raf);
  upscale.raf = 0;
  const canvas = $('#playerCanvas');
  if (canvas) canvas.classList.add('hidden');
  const caption = $('#playerCaption');
  if (caption) { caption.textContent = ''; caption.classList.add('hidden'); }
  syncUpscalePill();
}
function setUpscaleMode(mode, options = {}) {
  const next = mode === 'full' ? 'full' : mode === 'lite' ? 'lite' : 'off';
  state.settings.upscaleMode = next;
  stopUpscaleLoop();
  if (next !== 'off') startUpscaleLoop();
  syncUpscalePill();
  if (!options.silent) persistSettings().catch(() => {});
  if (options.auto) toast(next === 'off' ? t('upscaleAutoOff') : t('upscaleAutoDowngrade'));
}

/* ---------- transport feedback, auto-hide, menus ---------- */
function showAction(icon, label) {
  const node = $('#playerAction');
  node.querySelector('use').setAttribute('href', icon || '#i-play');
  node.querySelector('span').textContent = label || '';
  node.classList.remove('hidden');
  node.style.animation = 'none';
  void node.offsetWidth;
  node.style.animation = '';
  clearTimeout(actionTimer);
  actionTimer = setTimeout(() => node.classList.add('hidden'), 750);
}
const IDLE_HIDE_MS = 3000;
function showControls(sticky = false) {
  $('#player').classList.remove('controls-idle');
  clearTimeout(idleTimer);
  if (sticky) return;
  const video = $('#video');
  // Auto-hide works in windowed and fullscreen playback alike, so the
  // timeline and buttons clear out while watching. Paused playback, open
  // menus and the next-episode card keep the transport visible.
  if (state.playerLocked || video.paused || state.playerMenu || !$('#playerNextCard').classList.contains('hidden')) return;
  if ($('#player').classList.contains('hidden')) return;
  idleTimer = setTimeout(hideControls, IDLE_HIDE_MS);
}
function hideControls() {
  if (state.playerMenu) return;
  if (!$('#playerNextCard').classList.contains('hidden')) return;
  if ($('#video').paused) return;
  if ($('#player').classList.contains('hidden')) return;
  $('#player').classList.add('controls-idle');
}
function closePlayerMenu() {
  state.playerMenu = '';
  $('#playerMenu').classList.add('hidden');
  $('#playerMenu').innerHTML = '';
  showControls();
}
function openPlayerMenu(kind) {
  if (state.playerMenu === kind) return closePlayerMenu();
  state.playerMenu = kind;
  clearTimeout(idleTimer);
  paintPlayerMenu(kind);
}
function paintPlayerMenu(kind) {
  const video = $('#video');
  let html = '';
  if (kind === 'speed') {
    html = '<div class="pm-title">' + esc(t('playbackSpeed')) + '</div>';
    SPEEDS.forEach(rate => {
      const on = Math.abs(Number(video.playbackRate || 1) - rate) < 0.01;
      html += '<button data-pm="speed" data-value="' + rate + '" class="' + (on ? 'on' : '') + '">'
        + (rate === 1 ? esc(t('normal')) : rate + '×')
        + '<small>' + (on ? '✓' : '') + '</small></button>';
    });
  } else if (kind === 'aspect') {
    html = '<div class="pm-title">' + esc(t('picture')) + '</div>';
    [['fit', 'fit'], ['fill', 'fill'], ['stretch', 'stretch'], ['zoom', 'zoom']].forEach(([id]) => {
      const on = state.aspect === id;
      html += '<button data-pm="aspect" data-value="' + id + '" class="' + (on ? 'on' : '') + '">'
        + esc(t(id)) + '<small>' + (on ? '✓' : '') + '</small></button>';
    });
  } else if (kind === 'jump') {
    html = '<div class="pm-title">' + esc(t('jumpTo')) + '</div>';
    [5, 10, 20, 30, 45].forEach((m) => {
      html += '<button data-pm="jump" data-value="' + (m * 60) + '">'
        + m + ' ' + esc(t('minutes')) + '</button>';
    });
    html += '<div class="pm-jump"><input id="jumpMinute" type="number" min="0" max="999" '
      + 'placeholder="' + esc(t('minutes')) + '">'
      + '<button data-pm="jump" data-value="custom">' + esc(t('go')) + '</button></div>';
  } else if (kind === 'audio') {
    const tracks = (state.hls && state.hls.audioTracks) || [];
    html = '<div class="pm-title">' + esc(t('audio')) + '</div>';
    if (!tracks.length) html += '<div class="pm-empty">' + esc(t('noTracks')) + '</div>';
    tracks.forEach((track, index) => {
      const on = state.hls && state.hls.audioTrack === index;
      html += '<button data-pm="audio" data-value="' + index + '" class="' + (on ? 'on' : '') + '">'
        + esc(track.name || track.lang || (t('audio') + ' ' + (index + 1)))
        + '<small>' + (on ? '✓' : '') + '</small></button>';
    });
  } else if (kind === 'subtitle') {
    const tracks = (state.hls && state.hls.subtitleTracks) || [];
    html = '<div class="pm-title">' + esc(t('subtitles')) + '</div>'
      + '<button data-pm="subtitle" data-value="-1" class="' + (!state.hls || state.hls.subtitleTrack < 0 ? 'on' : '') + '">'
      + esc(t('subtitlesOff')) + '<small>' + (!state.hls || state.hls.subtitleTrack < 0 ? '✓' : '') + '</small></button>';
    if (!tracks.length) html += '<div class="pm-empty">' + esc(t('noTracks')) + '</div>';
    tracks.forEach((track, index) => {
      const on = state.hls && state.hls.subtitleTrack === index;
      html += '<button data-pm="subtitle" data-value="' + index + '" class="' + (on ? 'on' : '') + '">'
        + esc(track.name || track.lang || (t('subtitles') + ' ' + (index + 1)))
        + '<small>' + (on ? '✓' : '') + '</small></button>';
    });
  } else if (kind === 'quality') {
    const levels = ((state.hls && state.hls.levels) || [])
      .map((level, index) => ({ level, index }))
      .filter(x => x.level && x.level.height)
      .sort((a, b) => b.level.height - a.level.height);
    html = '<div class="pm-title">' + esc(t('quality')) + '</div>'
      + '<button data-pm="quality" data-value="-1" class="' + (!state.hls || state.hls.currentLevel < 0 ? 'on' : '') + '">'
      + esc(t('auto')) + '<small>' + (!state.hls || state.hls.currentLevel < 0 ? '✓' : '') + '</small></button>';
    if (!levels.length) html += '<div class="pm-empty">' + esc(t('noTracks')) + '</div>';
    levels.forEach(({ level, index }) => {
      const on = state.hls && state.hls.currentLevel === index;
      html += '<button data-pm="quality" data-value="' + index + '" class="' + (on ? 'on' : '') + '">'
        + level.height + 'p<small>' + (on ? '✓' : '') + '</small></button>';
    });
  } else if (kind === 'sleep') {
    html = '<div class="pm-title">' + esc(t('sleepTimer')) + ' · <span id="sleepRemain"></span></div>';
    SLEEP_OPTIONS.forEach((minutes) => {
      const on = state.sleepMinutes === minutes;
      html += '<button data-pm="sleep" data-value="' + minutes + '" class="' + (on ? 'on' : '') + '">'
        + (minutes ? fmt(minutes * 60) : esc(t('sleepOff')))
        + '<small>' + (on ? '✓' : '') + '</small></button>';
    });
  } else if (kind === 'picture') {
    html = pictureMenuHtml();
  } else if (kind === 'upscale') {
    html = upscaleMenuHtml();
  }
  const node = $('#playerMenu');
  node.innerHTML = html;
  node.classList.remove('hidden');
  if (kind === 'sleep') updateSleepUI();
}
function syncAspect() {
  const video = $('#video');
  video.classList.remove('pm-fill', 'pm-stretch', 'pm-zoom');
  if (state.aspect === 'fill') video.classList.add('pm-fill');
  else if (state.aspect === 'stretch') video.classList.add('pm-stretch');
  else if (state.aspect === 'zoom') video.classList.add('pm-zoom');
  $('#playerAspect').classList.toggle('is-on', state.aspect !== 'fit');
}
function cycleAspect() {
  const modes = ['fit', 'fill', 'stretch', 'zoom'];
  state.aspect = modes[(modes.indexOf(state.aspect) + 1) % modes.length];
  syncAspect();
  showAction('#i-aspect', t(state.aspect));
}
function windowLooksMaximized() {
  const w = window.screen && (window.screen.availWidth || window.screen.width);
  const h = window.screen && (window.screen.availHeight || window.screen.height);
  return !!w && !!h && window.innerWidth >= w - 12 && window.innerHeight >= h - 12;
}
function syncFullscreenIcon() {
  const full = state.playerFullActive || !!document.fullscreenElement;
  const btn = $('#playerFull');
  btn.querySelector('use').setAttribute('href', full ? '#i-collapse' : '#i-expand');
  btn.setAttribute('aria-label', full ? 'Exit fullscreen' : 'Fullscreen');
  btn.title = full ? 'Exit fullscreen (F)' : 'Fullscreen (F)';
}
function enterPlayerFullscreen() {
  if (state.playerFullActive) return;
  state.playerAutoMaximized = !windowLooksMaximized();
  state.playerFullActive = true;
  syncFullscreenIcon();
  showControls();
  // The player button drives the real app window now: maximize Forge first so
  // the video fills the screen even when the app was opened as a small window.
  if (state.playerAutoMaximized) windowAction('maximize');
  try {
    const request = $('#playerStage').requestFullscreen();
    if (request && typeof request.catch === 'function') request.catch(() => {});
  } catch (_) {
    // requestFullscreen can be blocked in a frameless WebView2 window; the
    // maximized frameless app window is the fallback fullscreen surface.
  }
}
async function exitPlayerFullscreen() {
  if (!state.playerFullActive) return;
  state.playerFullActive = false;
  syncFullscreenIcon();
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
  } catch (_) { /* already out of browser fullscreen */ }
  if (state.playerAutoMaximized) {
    windowAction('restore');
    state.playerAutoMaximized = false;
  }
  showControls();
}
function toggleFullscreen() {
  if (state.playerFullActive) exitPlayerFullscreen();
  else enterPlayerFullscreen();
}
async function togglePip() {
  const video = $('#video');
  try {
    if (document.pictureInPictureElement) await document.exitPictureInPicture();
    else await video.requestPictureInPicture();
    showAction('#i-pip', t('pip'));
  } catch (_) {
    toast(t('pipUnavailable'));
  }
}
async function openExternalPlayer() {
  const item = state.current;
  if (!item) return;
  const raw = String(item.url || '').split('|')[0];
  if (!/^https?:\/\//i.test(raw)) {
    toast(t('externalPlayerMissing'));
    return;
  }
  showAction('#i-external', t('externalPlayer'));
  try {
    const result = await jfetch('/api/external-player?url=' + encodeURIComponent(raw));
    if (!result || !result.ok) throw new Error((result && result.error) || t('externalPlayerMissing'));
    toast(t('externalPlayer'));
  } catch (_) {
    toast(t('externalPlayerMissing'));
  }
}
function bufferedEnd() {
  const video = $('#video');
  return video.buffered.length ? video.buffered.end(video.buffered.length - 1) : 0;
}
function timelineTotal() {
  const video = $('#video');
  return Math.floor((state.current && state.current.total)
    || (isFinite(video.duration) && video.duration > 0 ? video.duration : 0));
}
function seekToAbsolute(seconds, announce = true) {
  const item = state.current;
  if (!item || item.type === 'live') return;
  const target = Math.max(0, Math.floor(seconds));
  const video = $('#video');
  if (item.type === 'local') {
    const limit = (isFinite(video.duration) && video.duration > 0
      ? video.duration : bufferedEnd()) - 0.25;
    if (limit > 0) {
      video.currentTime = Math.min(limit, target);
      updatePlayerTime();
      showControls();
    }
    return;
  }
  // A remuxed MKV/AVI has its own ffmpeg process. Restarting it with -ss at
  // the requested second is instant and works even though the browser only
  // sees a few buffered seconds of the growing HLS playlist.
  if (state.transcodeToken) {
    playItem(item, target);
    if (announce) showAction('#i-jump', fmt(target));
    return;
  }
  const limit = (isFinite(video.duration) && video.duration > 0
    ? video.duration : bufferedEnd()) - 0.25;
  if (limit > 0) {
    video.currentTime = Math.min(limit, target);
    updatePlayerTime();
    showControls();
    if (announce) showAction('#i-jump', fmt(target));
  } else {
    toast(t('seekUnavailable'));
  }
}
function seekBy(delta) {
  const item = state.current;
  if (!item || item.type === 'live') return;
  const video = $('#video');
  const current = (video.currentTime || 0) + (item.offset || 0);
  const target = Math.max(0, current + delta);
  const localTarget = target - (item.offset || 0);
  // Stay inside the loaded HLS window when possible; otherwise restart the
  // remux at the new absolute position.
  if (state.transcodeToken && localTarget >= 0 && localTarget <= bufferedEnd() - 0.2) {
    video.currentTime = localTarget;
    updatePlayerTime();
    showControls();
  } else {
    seekToAbsolute(target, false);
  }
  showAction(delta > 0 ? '#i-next' : '#i-back', (delta > 0 ? '+' : '') + delta + 's');
}
function setSpeed(rate, announce = true) {
  const video = $('#video');
  const speed = Math.max(0.25, Math.min(4, Number(rate) || 1));
  video.playbackRate = speed;
  const label = (Math.round(speed * 100) / 100) + '×';
  $('#playerSpeed').textContent = label;
  $('#playerSpeed').classList.toggle('is-on', Math.abs(speed - 1) > 0.01);
  if (announce) showAction('#i-gauge', label);
}
function cycleSpeed(dir) {
  const current = Number($('#video').playbackRate || 1);
  let index = SPEEDS.findIndex(x => Math.abs(x - current) < 0.01);
  if (index < 0) index = SPEEDS.indexOf(1);
  index = Math.max(0, Math.min(SPEEDS.length - 1, index + dir));
  setSpeed(SPEEDS[index]);
}
function cycleAudio() {
  const hls = state.hls;
  if (!hls || !hls.audioTracks || hls.audioTracks.length < 2) {
    return toast(t('noAudioTracks'));
  }
  hls.audioTrack = (hls.audioTrack + 1) % hls.audioTracks.length;
  const track = hls.audioTracks[hls.audioTrack];
  showAction('#i-volume', track && (track.name || track.lang) ? (track.name || track.lang) : 'Audio');
}
function cycleSubtitle() {
  const hls = state.hls;
  if (hls && hls.subtitleTracks && hls.subtitleTracks.length) {
    const next = hls.subtitleTrack + 1;
    hls.subtitleTrack = next >= hls.subtitleTracks.length ? -1 : next;
    showAction('#i-stats', hls.subtitleTrack < 0 ? t('subtitlesOff')
      : (hls.subtitleTracks[hls.subtitleTrack].name || hls.subtitleTracks[hls.subtitleTrack].lang || 'Subtitles'));
    return;
  }
  const tracks = [...($('#video').textTracks || [])];
  if (!tracks.length) return toast(t('noSubtitleTracks'));
  const active = tracks.findIndex(track => track.mode === 'showing');
  tracks.forEach(track => { track.mode = 'disabled'; });
  const next = active + 1;
  if (next < tracks.length) {
    tracks[next].mode = 'showing';
    showAction('#i-stats', tracks[next].label || tracks[next].language || 'Subtitles');
  } else {
    showAction('#i-stats', t('subtitlesOff'));
  }
}
function toggleStats(force) {
  const show = typeof force === 'boolean' ? force : !state.showStats;
  state.showStats = show;
  $('#playerStats').classList.toggle('hidden', !show);
  $('#playerStatsBtn').classList.toggle('is-on', show);
  if (show) renderStats();
}
function renderStats() {
  if (!state.showStats) return;
  const video = $('#video');
  const hls = state.hls;
  let level = '';
  if (hls && hls.levels && hls.currentLevel >= 0 && hls.levels[hls.currentLevel]) {
    const l = hls.levels[hls.currentLevel];
    level = (l.height ? l.height + 'p' : '') + (l.bitrate ? ' · ' + Math.round(l.bitrate / 1000) + ' kbps' : '');
  }
  const buffered = video.buffered && video.buffered.length
    ? Math.max(0, video.buffered.end(video.buffered.length - 1) - video.currentTime) : 0;
  const q = video.videoHeight ? video.videoWidth + '×' + video.videoHeight : '—';
  const engine = hls ? 'HLS.js' : (state.playerEngine || 'HTML5');
  $('#playerStats').innerHTML =
    '<div><b>' + esc(t('stats')) + '</b></div>' +
    '<div><span>' + esc(t('resolution')) + '</span>' + esc(q) + '</div>' +
    '<div><span>' + esc(t('engine')) + '</span>' + esc(engine) + '</div>' +
    '<div><span>' + esc(t('playbackSpeed')) + '</span>' + (Math.round(Number(video.playbackRate || 1) * 100) / 100) + '×</div>' +
    '<div><span>' + esc(t('volume')) + '</span>' + Math.round(state.userVolume * 100) + '%' + (state.userMuted ? ' (mute)' : '') + '</div>' +
    '<div><span>Buffer</span>' + buffered.toFixed(1) + 's</div>' +
    '<div><span>' + esc(t('upscale')) + '</span>' + (upscale.running
      ? esc(upscale.mode) + ' · ' + upscale.fps + ' fps · ' + upscale.cost.toFixed(1) + 'ms'
      : esc(t('off'))) + '</div>' +
    (level ? '<div><span>Level</span>' + esc(level) + '</div>' : '') +
    '<div><span>Dropped</span>' + (video.getVideoPlaybackQuality ? video.getVideoPlaybackQuality().droppedVideoFrames : 0) + '</div>';
}

function autoplayVideo() {
  const video = $('#video');
  ensureAudioGraph();
  if (state.audioCtx && state.audioCtx.state === 'suspended') state.audioCtx.resume().catch(() => {});
  const promise = video.play();
  if (promise && promise.then) {
    promise.then(() => {
      state.currentReady = true;
      applyVolume();
      syncMuteIcon();
      syncPlayIcon();
      showControls();
    }).catch(() => { showLoading(false); syncPlayIcon(); syncMuteIcon(); });
  }
}

function updatePlayerTime() {
  const node = $('#playerTime');
  const clock = $('#playerClock');
  const seek = $('#playerSeek');
  const item = state.current;
  if (!node || !item) return;
  if (item.type === 'live') {
    node.textContent = t('livem3u8');
    clock.textContent = 'LIVE';
    updateBufferedBar();
    return;
  }
  const video = $('#video');
  const position = Math.floor((video.currentTime || 0) + (item.offset || 0));
  const total = Math.floor(item.total || video.duration || 0);
  const end = !total ? '--:--'
    : state.settings.showRemaining ? '-' + fmt(Math.max(0, total - position)) : fmt(total);
  const text = fmt(position) + ' / ' + end;
  node.textContent = text + (item.total ? ' · ' + t('knownDuration') : '');
  clock.textContent = text;
  updateBufferedBar();
  if (document.activeElement !== seek) {
    seek.value = total ? Math.min(1000, Math.round(1000 * position / total)) : 0;
  }
}

function updateQualityChip() {
  const video = $('#video');
  const chip = $('#playerQuality');
  if (!video.videoHeight || !state.current || state.current.type === 'live') {
    chip.classList.add('hidden');
    return;
  }
  chip.textContent = video.videoWidth + '×' + video.videoHeight;
  chip.classList.remove('hidden');
  syncTrackPills();
}

/* ---------- next-episode countdown, like Harbour's Up Next card ---------- */
function cancelNextAuto() {
  if (state.nextTimer) clearInterval(state.nextTimer);
  state.nextTimer = null;
  state.nextTarget = null;
  $('#playerNextCard').classList.add('hidden');
  $('#playerNextBar').style.transform = 'scaleX(1)';
}
function scheduleNext() {
  const next = state.current && state.current.next;
  if (!next) {
    toast(t('done'));
    showControls();
    return;
  }
  cancelNextAuto();
  state.nextTarget = next;
  const nextImage = $('#playerNextImage');
  if (nextImage) nextImage.src = next.icon ? img(next.icon) : 'branding/Forge-Banner.png';
  $('#playerNextCount').textContent = state.settings.autoNext === false ? '' : '10s';
  $('#playerNextLabel').textContent = t('nextEpisode');
  $('#playerNextTitle').textContent = next.title || '';
  $('#playerNextNow').textContent = t('playNow');
  $('#playerNextCancel').textContent = t('cancel');
  $('#playerNextCard').classList.remove('hidden');
  $('#playerNextBar').style.transform = 'scaleX(1)';
  showControls(true);
  if (state.settings.autoNext === false) return;
  state.nextLeft = 10;
  state.nextTimer = setInterval(() => {
    state.nextLeft -= 1;
    $('#playerNextCount').textContent = Math.max(0, state.nextLeft) + 's';
    $('#playerNextBar').style.transform = 'scaleX(' + Math.max(0, state.nextLeft / 10) + ')';
    if (state.nextLeft <= 0) {
      clearInterval(state.nextTimer);
      state.nextTimer = null;
      const target = state.nextTarget;
      cancelNextAuto();
      if (target) playItem(target);
    }
  }, 1000);
}

async function playItem(item, startAt = null, options = {}) {
  if (!item) return;
  cancelNextAuto();
  closePlayerMenu();
  stopUpscaleLoop();
  stopTranscode();
  if (!options.retry) state.resumeAttempts = 0;
  state.trackPrefsApplied = false;
  state.current = item;
  state.currentReady = false;
  item.offset = 0;
  $('#playerTitle').textContent = item.title || '';
  $('#playerSub').textContent = item.series || (item.type === 'live' ? t('livem3u8') : '');
  $('#player').classList.remove('hidden', 'controls-idle');
  setPlayingChrome(true);
  $('#playerQuality').classList.add('hidden');
  showLoading(true);
  setPlayerNote('');
  $('#playerSeek').value = 0;
  $('#playerSeek').blur();
  $('#playerClock').textContent = '00:00 / --:--';
  setSpeed(state.settings.defaultSpeed || 1, false);
  syncPlayIcon();
  syncAspect();
  clearInterval(playerTimer);
  playerTimer = setInterval(() => { updatePlayerTime(); renderStats(); }, 1000);
  updatePlayerTime();
  const video = $('#video');
  if (state.hls) { state.hls.destroy(); state.hls = null; }
  video.removeAttribute('src');
  video.load();
  // Muted autoplay starts instantly; the saved volume is applied on 'playing'.
  video.muted = true;
  syncVolumeUI();
  showControls(true);
  if (item.type === 'local') {
    showLoading(true);
    video.src = item.url;
    autoplayVideo();
    return;
  }
  const path = keyOf(item.url);
  const rec = state.progress[path] || {};
  const savedAt = Number(rec.pos) > 30 ? Number(rec.pos) : 0;
  const resumeAt = startAt === null ? savedAt : Math.max(0, Math.floor(startAt));
  // The remuxed HLS playlist only grows a few seconds at a time. Ask the
  // backend for the real file duration once so seeking can use the full
  // timeline instead of the current buffer length.
  if (!item.total && item.type !== 'live' && item.type !== 'local') {
    jfetch('/api/duration?path=' + encodeURIComponent(path)).then((r) => {
      if (r && r.duration > 0 && state.current === item) {
        item.total = Math.floor(r.duration);
        updatePlayerTime();
      }
    }).catch(() => {});
  }
  if (/\.(mkv|avi|ts|flv|wmv)$/i.test(path)) {
    setPlayerNote(t('converting'));
    try {
      const result = await jfetch('/api/transcode?path=' + encodeURIComponent(path)
        + '&start=' + Math.floor(resumeAt));
      if (result.error) throw new Error(result.error);
      state.transcodeToken = result.token;
      item.offset = Math.floor(resumeAt);
      setPlayerNote('');
      return startHls(result.url);
    } catch (error) {
      showLoading(false);
      setPlayerNote(error.message || t('mkvnote'));
      return;
    }
  }
  startHls('/api/stream?path=' + encodeURIComponent(path), resumeAt);
}

function stopTranscode(keepalive = false) {
  if (!state.transcodeToken) return;
  const token = state.transcodeToken;
  state.transcodeToken = '';
  const url = '/api/transcode-stop?token=' + encodeURIComponent(token);
  if (keepalive && navigator.sendBeacon) navigator.sendBeacon(url);
  else fetch(url, { keepalive: true }).catch(() => {});
}

function haltPlayback() {
  setPlayingChrome(false);
  clearInterval(playerTimer);
  playerTimer = null;
  cancelNextAuto();
  closePlayerMenu();
  stopUpscaleLoop();
  setPlayerLocked(false);
  clearInterval(state.sleepTimer);
  state.sleepTimer = null;
  state.sleepEndsAt = 0;
  state.sleepMinutes = 0;
  updateSleepUI();
  state.resumeAttempts = 0;
  syncTrackPills();
  showLoading(false);
  setPlayerNote('');
  exitPlayerFullscreen();
  stopTranscode(true);
  const video = $('#video');
  video.pause();
  setSpeed(1, false);
  applyVolume();
  syncMuteIcon();
  if (state.hls) { state.hls.destroy(); state.hls = null; }
  video.removeAttribute('src');
  video.load();
  syncPlayIcon();
  state.current = null;
  state.currentReady = false;
  toggleStats(false);
}

function startHls(streamUrl, resumeAt = 0) {
  const video = $('#video');
  const preset = BUFFER_PRESETS[state.settings.bufferMode] || BUFFER_PRESETS.balanced;
  let fallback = true;
  let hls = null;
  if (resumeAt) {
    video.addEventListener('loadedmetadata', () => {
      try { video.currentTime = resumeAt; } catch (_) { /* not seekable yet */ }
    }, { once: true });
  }
  if (window.Hls && Hls.isSupported()) {
    state.playerEngine = 'HLS.js';
    hls = new Hls({
      ...preset, enableWorker: true, subtitleDisplay: true, maxBufferHole: 0.5,
    });
    state.hls = hls;
    hls.on(Hls.Events.MANIFEST_PARSED, () => {
      applyTrackPreferences();
      state.trackPrefsApplied = true;
    });
    hls.on(Hls.Events.AUDIO_TRACKS_UPDATED, () => {
      if (!state.trackPrefsApplied) applyTrackPreferences();
    });
    hls.on(Hls.Events.SUBTITLE_TRACKS_UPDATED, () => {
      if (!state.trackPrefsApplied) applyTrackPreferences();
    });
    hls.on(Hls.Events.AUDIO_TRACK_SWITCHED, syncTrackPills);
    hls.on(Hls.Events.SUBTITLE_TRACK_SWITCH, syncTrackPills);
    hls.on(Hls.Events.LEVEL_SWITCHED, syncTrackPills);
    hls.on(Hls.Events.ERROR, (_, data) => {
      if (!data.fatal || state.hls !== hls) return;
      const now = Date.now();
      if (now - state.lastFatalAt < 1200) return;
      state.lastFatalAt = now;
      const item = state.current;
      const position = Math.floor(video.currentTime || 0);
      const absolute = position + ((item && item.offset) || 0);
      const canResume = state.settings.autoResume !== false && item
        && item.type !== 'live' && item.type !== 'local'
        && absolute > 5 && state.resumeAttempts < 2;
      const destroy = () => {
        try { hls.destroy(); } catch (_) { /* already destroyed */ }
        if (state.hls === hls) state.hls = null;
      };
      showLoading(false);
      if (fallback) {
        fallback = false;
        if (canResume) {
          state.resumeAttempts += 1;
          setPlayerNote(t('streamRetry'));
          showLoading(true);
          destroy();
          video.removeAttribute('src');
          video.load();
          if (state.transcodeToken) {
            playItem(item, absolute, { retry: true });
          } else {
            state.playerEngine = 'HLS.js';
            startHls(streamUrl, position);
          }
          return;
        }
        destroy();
        state.playerEngine = 'HTML5';
        video.src = streamUrl;
        autoplayVideo();
        return;
      }
      destroy();
      setPlayerNote(t('streamFailed'));
    });
    hls.loadSource(streamUrl);
    hls.attachMedia(video);
    autoplayVideo();
  } else {
    state.playerEngine = 'HTML5';
    video.src = streamUrl;
    autoplayVideo();
  }
}

/* ---------- player events ---------- */
$('#playerCancel').addEventListener('click', closePlayer);
$('#playerBack').addEventListener('click', closePlayer);
$('#playerBigPlay').addEventListener('click', togglePlay);
$('#playerPlay').addEventListener('click', togglePlay);
$('#playerBack10').addEventListener('click', () => seekBy(-(state.settings.seekStep || 10)));
$('#playerForward10').addEventListener('click', () => seekBy(state.settings.seekStep || 10));
$('#playerPrev').addEventListener('click', () => {
  const prev = state.current && state.current.prev;
  if (prev) playItem(prev);
  else toast(t('noPrevEpisode'));
});
$('#playerNext').addEventListener('click', () => {
  const next = state.current && state.current.next;
  if (next) playItem(next);
  else toast(t('noNextEpisode'));
});
$('#playerSpeed').addEventListener('click', () => openPlayerMenu('speed'));
$('#playerAspect').addEventListener('click', () => openPlayerMenu('aspect'));
$('#playerJump').addEventListener('click', () => openPlayerMenu('jump'));
$('#playerStatsBtn').addEventListener('click', () => toggleStats());
$('#playerPip').addEventListener('click', togglePip);
$('#playerMute').addEventListener('click', toggleMute);
$('#playerFull').addEventListener('click', toggleFullscreen);
$('#playerExternal').addEventListener('click', openExternalPlayer);
$('#playerLock').addEventListener('click', toggleLock);
$('#playerUnlock').addEventListener('click', () => setPlayerLocked(false));
$('#playerLocked').addEventListener('click', (e) => {
  if (e.target.id === 'playerLocked') setPlayerLocked(false);
});
$('#playerSleep').addEventListener('click', () => openPlayerMenu('sleep'));
$('#playerUpscaleBtn').addEventListener('click', () => openPlayerMenu('upscale'));
$('#playerPictureBtn').addEventListener('click', () => openPlayerMenu('picture'));
$('#playerAudioBtn').addEventListener('click', () => openPlayerMenu('audio'));
$('#playerSubBtn').addEventListener('click', () => openPlayerMenu('subtitle'));
$('#playerQualityBtn').addEventListener('click', () => openPlayerMenu('quality'));
$('#playerClock').addEventListener('click', toggleRemaining);
$('#playerVolume').addEventListener('input', (e) => {
  setVolume(Number(e.target.value) / 100, { toast: true });
});
$('#playerVolumeWrap').addEventListener('wheel', (e) => {
  e.preventDefault();
  const step = e.shiftKey ? 0.25 : 0.05;
  setVolume(state.userVolume + (e.deltaY < 0 ? step : -step), { toast: true });
}, { passive: false });
$('#playerNextNow').addEventListener('click', () => {
  const next = state.nextTarget || (state.current && state.current.next);
  cancelNextAuto();
  if (next) playItem(next);
});
$('#playerNextCancel').addEventListener('click', () => {
  cancelNextAuto();
  showControls();
});
$('#playerMenu').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-pm]');
  if (!btn) return;
  if (btn.dataset.pm === 'speed') setSpeed(Number(btn.dataset.value));
  else if (btn.dataset.pm === 'aspect') {
    state.aspect = btn.dataset.value;
    syncAspect();
    showAction('#i-aspect', t(state.aspect));
  } else if (btn.dataset.pm === 'jump') {
    const raw = btn.dataset.value;
    const minutes = raw === 'custom'
      ? Number(($('#jumpMinute') || {}).value)
      : Number(raw) / 60;
    if (isFinite(minutes) && minutes >= 0) {
      seekToAbsolute(minutes * 60);
      $('#playerSeek').blur();
    }
  } else if (btn.dataset.pm === 'audio') {
    if (!state.hls) return toast(t('noAudioTracks'));
    const index = Number(btn.dataset.value);
    try { state.hls.audioTrack = index; } catch (_) { /* stale track */ }
    const track = state.hls.audioTracks && state.hls.audioTracks[index];
    syncTrackPills();
    showAction('#i-audio', (track && (track.name || track.lang)) || t('audio'));
  } else if (btn.dataset.pm === 'subtitle') {
    if (!state.hls) return toast(t('noSubtitleTracks'));
    const index = Number(btn.dataset.value);
    try { state.hls.subtitleTrack = index; } catch (_) { /* stale track */ }
    const track = index >= 0 && state.hls.subtitleTracks && state.hls.subtitleTracks[index];
    syncTrackPills();
    showAction('#i-cc', track ? ((track.name || track.lang) || t('subtitles')) : t('subtitlesOff'));
  } else if (btn.dataset.pm === 'quality') {
    if (!state.hls) return toast(t('noTracks'));
    const index = Number(btn.dataset.value);
    try { state.hls.currentLevel = index; } catch (_) { /* stale level */ }
    const level = index >= 0 && state.hls.levels && state.hls.levels[index];
    syncTrackPills();
    showAction('#i-quality', level && level.height ? level.height + 'p' : t('auto'));
  } else if (btn.dataset.pm === 'sleep') {
    setSleepTimer(Number(btn.dataset.value) || 0);
  } else if (btn.dataset.pm === 'picture-preset') {
    setPicturePreset(btn.dataset.value);
    return paintPlayerMenu('picture');
  } else if (btn.dataset.pm === 'picture-reset') {
    setPicturePreset('original');
    return paintPlayerMenu('picture');
  } else if (btn.dataset.pm === 'upscale') {
    setUpscaleMode(btn.dataset.value);
    return paintPlayerMenu('upscale');
  }
  closePlayerMenu();
});
$('#playerMenu').addEventListener('input', (e) => {
  const input = e.target.closest('[data-pic]');
  if (!input) return;
  const key = input.dataset.pic;
  const value = Number(input.value);
  const picture = state.settings.picture || (state.settings.picture = {});
  picture[key] = value / 100;
  picture.preset = 'custom';
  applyPicture();
  const label = $('[data-pic-label="' + key + '"]', $('#playerMenu'));
  if (label) label.textContent = value + '%';
  schedulePictureSave();
});
document.addEventListener('click', (e) => {
  if (!state.playerMenu) return;
  if (e.target.closest('#playerMenu') || e.target.closest('#playerSpeed') || e.target.closest('#playerAspect')
    || e.target.closest('#playerJump') || e.target.closest('#playerAudioBtn')
    || e.target.closest('#playerSubBtn') || e.target.closest('#playerQualityBtn')
    || e.target.closest('#playerSleep') || e.target.closest('#playerClock')
    || e.target.closest('#playerUpscaleBtn') || e.target.closest('#playerPictureBtn')) return;
  closePlayerMenu();
});
$('#playerSeek').addEventListener('input', (e) => {
  const total = timelineTotal();
  if (total > 0) seekToAbsolute((Number(e.target.value) / 1000) * total, false);
});
$('.player-seekrow').addEventListener('mousemove', (e) => {
  const row = $('.player-seekrow');
  const tip = $('#playerHoverTime');
  const total = timelineTotal();
  if (total <= 0) return tip.classList.add('hidden');
  const rect = row.getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  tip.textContent = fmt(ratio * total);
  tip.style.insetInlineStart = (ratio * 100) + '%';
  tip.classList.remove('hidden');
});
$('.player-seekrow').addEventListener('mouseleave', () => $('#playerHoverTime').classList.add('hidden'));
$('#player').addEventListener('pointermove', () => showControls());
$('#player').addEventListener('wheel', () => showControls(), { passive: true });
$('#player').addEventListener('touchstart', () => showControls(), { passive: true });
// Reveal controls on press before the click is hit-tested. The first click
// only wakes the transport; it never toggles playback by accident.
$('#playerStage').addEventListener('pointerdown', () => {
  state.pointerRevealedControls = $('#player').classList.contains('controls-idle');
  showControls();
}, true);

/* Single click toggles playback; double click toggles fullscreen, as in Harbour. */
let stageClickTimer = null;
$('#playerStage').addEventListener('click', (e) => {
  const wokeControls = state.pointerRevealedControls;
  state.pointerRevealedControls = false;
  if (wokeControls) return;
  if (state.playerLocked) return;
  if (e.target.closest('button, input, .player-menu, .player-next-card, .player-top, .player-bottom, .player-stats')) return;
  if (e.detail > 1) {
    clearTimeout(stageClickTimer);
    return;
  }
  clearTimeout(stageClickTimer);
  stageClickTimer = setTimeout(() => togglePlay(), 210);
});
$('#playerStage').addEventListener('dblclick', (e) => {
  if (state.playerLocked) return;
  if (e.target.closest('button, input, .player-menu, .player-next-card, .player-top, .player-bottom, .player-stats')) return;
  clearTimeout(stageClickTimer);
  toggleFullscreen();
});
document.addEventListener('fullscreenchange', () => {
  // Esc/WebView2 may leave browser fullscreen while our window is still
  // maximized; keep the native window state and the button icon in sync.
  if (!document.fullscreenElement && state.playerFullActive) exitPlayerFullscreen();
  syncFullscreenIcon();
  showControls();
});

$('#video').addEventListener('playing', () => {
  state.currentReady = true;
  state.resumeAttempts = 0;
  setPlayerNote('');
  showLoading(false);
  applyVolume();
  syncPlayIcon();
  syncMuteIcon();
  updateQualityChip();
  showControls();
  if (upscaleMode() !== 'off') startUpscaleLoop();
});
$('#video').addEventListener('enterpictureinpicture', () => stopUpscaleLoop());
$('#video').addEventListener('leavepictureinpicture', () => {
  if (upscaleMode() !== 'off') startUpscaleLoop();
});
window.addEventListener('resize', () => {
  if (!upscale.running) return;
  resizeUpscaleCanvas();
  drawUpscaleFrame();
});
$('#video').addEventListener('play', () => { syncPlayIcon(); showControls(); });
$('#video').addEventListener('pause', () => { syncPlayIcon(); showControls(true); });
$('#video').addEventListener('waiting', () => { if (state.current) showLoading(true); });
$('#video').addEventListener('loadedmetadata', () => { updatePlayerTime(); updateQualityChip(); });
$('#video').addEventListener('resize', updateQualityChip);
$('#video').addEventListener('ended', () => {
  saveProgress(true);
  scheduleNext();
});

function saveProgress(done) {
  const item = state.current;
  const video = $('#video');
  if (!item || item.type === 'live' || item.type === 'local') return;
  const pos = done ? 0 : Math.floor((video.currentTime || 0) + (item.offset || 0));
  const key = keyOf(item.url);
  const known = Math.floor(item.total || 0);
  const previous = Math.floor((state.progress[key] || {}).total || 0);
  // Never replace a real provider duration with the few seconds currently in
  // the growing HLS buffer.
  const total = known || (previous > pos ? previous : 0);
  if (!done && pos < 5) return;
  post('/api/progress', {
    [key]: {
      pos, total, done: !!done, ts: Date.now() / 1000,
      title: item.title || key, series: item.series || '',
      icon: item.icon || '', type: item.type || 'episode',
      sid: item.sid || '', eid: item.eid || '',
    },
  });
  state.progress[key] = {
    pos, total, done: !!done, ts: Date.now() / 1000,
    title: item.title || key, series: item.series || '',
    icon: item.icon || '', type: item.type || 'episode',
    sid: item.sid || '', eid: item.eid || '',
  };
}

function closePlayer() {
  if (state.current && state.current.type !== 'live' && state.current.type !== 'local') saveProgress(false);
  $('#playerTime').textContent = '';
  $('#playerClock').textContent = '00:00 / 00:00';
  $('#playerSeek').value = 0;
  haltPlayback();
  $('#player').classList.add('hidden');
  setPlayingChrome(false);
  render();
}

/* ---------- events ---------- */
document.addEventListener('click', async (e) => {
  const nav = e.target.closest('.nav-item');
  if (nav) return go(nav.dataset.view);

  const node = e.target.closest('[data-act]');
  if (!node) return;
  const act = node.dataset.act;
  const id = node.dataset.id;
  const kind = node.dataset.kind;

  if (act === 'detail') return openDetail(kind, id);
  if (act === 'season-mark') { e.preventDefault(); e.stopPropagation(); return markSeasonWatched(id); }
  if (act === 'ep-watch') { e.preventDefault(); e.stopPropagation(); return toggleEpisodeWatched(node.dataset.pi); }
  if (act === 'season') { state.detail.season = id; state.epOptionsOpen = false; return renderDetail(); }
  if (act === 'ep-options') { state.epOptionsOpen = !state.epOptionsOpen; return renderDetail(); }
  if (act === 'ep-filter') { state.detailFilter = id; state.epOptionsOpen = false; return renderDetail(); }
  if (act === 'ep-sort') { state.detailSort = id; state.epOptionsOpen = false; return renderDetail(); }
  if (act === 'config-save' || act === 'setup-save') {
    const ok = await saveProviderConfig(act === 'setup-save' ? 'setup' : 'cfg');
    if (ok) { $('#setupModal').classList.add('hidden'); initApp(); }
    return;
  }
  if (act === 'download-movie') return requestDownload({ kind: 'movie', mid: id });
  if (act === 'download-ep') return requestDownload({ kind: 'series', sid: node.dataset.sid, eid: node.dataset.eid });
  if (act === 'download-again') {
    try { return requestDownload(JSON.parse(node.dataset.payload)); }
    catch (_) { return; }
  }
  if (act === 'download-refresh') return refreshDownloads();
  if (act === 'download-cancel') {
    await post('/api/download/cancel', { id });
    return refreshDownloads();
  }
  if (act === 'download-remove') {
    await post('/api/download/remove', { id });
    return refreshDownloads();
  }
  if (act === 'download-play') {
    const job = state.downloads.find(x => x.id === id);
    if (job) playItem({ url: '/api/download/file?id=' + encodeURIComponent(id),
      title: job.title + ' · ' + (job.subtitle || ''), icon: job.icon, type: 'local' });
    return;
  }
  if (act === 'custom-all') {
    $$('#customList input[type="checkbox"]').forEach(input => { input.checked = true; });
    return;
  }
  if (act === 'custom-none') {
    $$('#customList input[type="checkbox"]').forEach(input => { input.checked = false; });
    return;
  }
  if (act === 'hide-continue') return hideContinue(id);
  if (act === 'history-show') return showContinue(id);
  if (act === 'history-delete') return deleteHistoryItem(id);
  if (act === 'playitem') return playItem(state.playables[Number(node.dataset.pi)]);
  if (act === 'detailplay') {
    const d = state.detail;
    if (d.kind === 'series') {
      const eps = d.info.episodes[d.season] || [];
      const ep = eps[0];
      if (ep) return playItem({
        url: episodeUrl(ep),
        title: d.info.name + ' - S' + d.season + ' E' + ep.episode_num,
        series: d.info.name, icon: d.info.cover, type: 'episode',
        sid: d.id, eid: ep.id, total: Number(ep.info && ep.info.duration_secs) || 0,
      });
    }
    const item = d.info;
    const url = d.kind === 'movie' ? movieUrl(item) : liveUrl(item);
    return playItem({
      url, title: item.name, icon: item.stream_icon || item.cover,
      type: d.kind === 'movie' ? 'movie' : 'live', sid: '', eid: item.stream_id,
    });
  }
  if (act === 'fav') {
    const key = favKey(kind, id);
    if (state.favs[key]) { delete state.favs[key]; toast(t('favRemoved')); }
    else {
      const item = kind === 'series'
        ? state.catalog.series.find(x => String(x.series_id) === String(id))
        : state.catalog.movies.find(x => String(x.stream_id) === String(id));
      state.favs[key] = {
        kind, id: String(id), name: item && item.name,
        icon: item && (item.cover || item.stream_icon),
      };
      toast(t('favAdded'));
    }
    await post('/api/favourites', state.favs);
    return renderDetail();
  }
  if (act === 'cat') { state.catFilter[kind] = id; return render(); }
  if (act === 'more') { state.limits[kind] = (state.limits[kind] || 48) + 48; return render(); }
  if (act === 'more-rows') { state.homeRowsShown += 10; return render(); }
  if (act === 'lang') {
    state.settings.lang = id;
    await post('/api/settings', { lang: id });
    applyLang(); return render();
  }
  if (act === 'theme') {
    state.settings.theme = id;
    applyTheme(id);
    await post('/api/settings', { theme: id });
    return render();
  }
  if (act === 'transparency') {
    state.settings.transparency = id;
    applyTransparency(id);
    await post('/api/settings', { transparency: id });
    return render();
  }
  if (act === 'autoNext') {
    state.settings.autoNext = state.settings.autoNext === false;
    await persistSettings();
    return render();
  }
  if (act === 'defaultSpeed') {
    state.settings.defaultSpeed = Number(id) || 1;
    await persistSettings();
    return render();
  }
  if (act === 'seekStep') {
    state.settings.seekStep = Number(id) || 10;
    syncSeekButtons();
    await persistSettings();
    return render();
  }
  if (act === 'autoResume' || act === 'showRemaining') {
    state.settings[act] = !state.settings[act];
    if (act === 'showRemaining') updatePlayerTime();
    await persistSettings();
    return render();
  }
  if (act === 'bufferMode') {
    state.settings.bufferMode = id;
    await persistSettings();
    return render();
  }
  if (act === 'nav-group') {
    const groups = state.settings.navGroups || (state.settings.navGroups = {});
    groups[id] = groups[id] === false;
    applyShell();
    await persistSettings();
    return;
  }
  if (act === 'sidebar-collapse') {
    state.settings.sidebarCollapsed = !state.settings.sidebarCollapsed;
    applyShell();
    await persistSettings();
    return;
  }
  if (act === 'lib-tab') {
    state.settings.libraryTab = id;
    await persistSettings();
    syncDownloadPolling();
    return render();
  }
  if (act === 'surprise') return pickSurprise(id);
  if (act === 'surprise-name') return findSimilarByName();
  if (act === 'disc-browse') {
    const select = $('#discCatalog');
    if (!select) return;
    const kind = state.discoverType === 'movie' ? 'movie' : 'series';
    state.catFilter[kind] = select.value;
    return go(kind);
  }
  if (act === 'disc-genre') {
    state.catFilter[kind] = id;
    return go(kind);
  }
  if (act === 'live-clear') {
    state.liveSearch = '';
    return render();
  }
  if (act === 'like' || act === 'dislike') {
    state.settings.liked = state.settings.liked || {};
    state.settings.hidden = state.settings.hidden || {};
    if (act === 'like') {
      state.settings.liked[id] = 1;
      delete state.settings.hidden[id];
      toast(t('like'));
    } else {
      state.settings.hidden[id] = 1;
      delete state.settings.liked[id];
      toast(t('dislike'));
    }
    await persistSettings();
    return render();
  }
  if (act === 'custom') return openCustom(id);
  if (act === 'custom-save') {
    const chosen = $$('#customList input:checked').map(input => input.dataset.id);
    state.settings[customKey(state.customOpen || 'home')] = chosen;
    await persistSettings();
    $('#customModal').classList.add('hidden');
    return render();
  }
  if (act === 'cal-tab') { state.calendarTab = id; return render(); }
  if (act === 'calevent') return openDetail(kind, id);
  if (act === 'clear') {
    await jfetch('/api/progress-clear', { method: 'POST' });
    state.progress = {}; toast(t('clearDone')); return render();
  }
});

document.addEventListener('change', (e) => {
  const node = e.target.closest('[data-act]');
  if (!node) return;
  if (node.dataset.act === 'cat-select') {
    state.catFilter[node.dataset.kind] = node.value;
    render();
  } else if (node.dataset.act === 'disc-type') {
    state.discoverType = node.value;
    render();
  } else if (node.dataset.act === 'preferredAudio' || node.dataset.act === 'preferredSubtitle') {
    state.settings[node.dataset.act] = node.value;
    state.trackPrefsApplied = false;
    persistSettings().catch(() => {});
  }
});

document.addEventListener('input', (e) => {
  if (e.target && e.target.id === 'liveSearch') {
    state.liveSearch = e.target.value;
    updateLiveResults();
  }
});

$('#customClose').addEventListener('click', () => $('#customModal').classList.add('hidden'));
$('#customModal').addEventListener('click', (e) => {
  if (e.target.id === 'customModal') $('#customModal').classList.add('hidden');
});

$$('.win-btn').forEach(btn => btn.addEventListener('click', (e) => {
  // Keep window commands away from the page click delegation underneath.
  e.preventDefault();
  e.stopPropagation();
  windowAction(btn.dataset.win);
}));
let dragTimer = null;
let dragPending = null;
function clearPendingDrag() {
  clearTimeout(dragTimer);
  dragTimer = null;
  dragPending = null;
}
$('#winbar').addEventListener('pointerdown', (e) => {
  if (e.button !== 0) return;
  if (e.target.closest('.win-btn')) return;
  // Move window only from the top title/brand area.
  if (!e.target.closest('.win-drag')) return;
  e.stopPropagation();
  clearPendingDrag();
  dragPending = { x: e.clientX, y: e.clientY };
  // Wait briefly so a double-click becomes maximize instead of a drag.
  dragTimer = setTimeout(() => {
    if (!dragPending) return;
    dragPending = null;
    dragTimer = null;
    windowAction('drag');
  }, 160);
});
$('#winbar').addEventListener('pointermove', (e) => {
  if (!dragPending) return;
  if (Math.abs(e.clientX - dragPending.x) > 4 || Math.abs(e.clientY - dragPending.y) > 4) {
    clearPendingDrag();
  }
});
$('#winbar').addEventListener('pointerup', clearPendingDrag);
$('#winbar').addEventListener('pointercancel', clearPendingDrag);
$('#winbar').addEventListener('pointerleave', clearPendingDrag);
$('#winbar').addEventListener('dblclick', (e) => {
  if (e.target.closest('.win-btn')) return;
  if (!e.target.closest('.win-drag')) return;
  e.preventDefault();
  e.stopPropagation();
  clearPendingDrag();
  windowAction('togglemax');
});
$('#winbar').addEventListener('click', (e) => e.stopPropagation());

document.addEventListener('click', (e) => {
  if (!state.epOptionsOpen) return;
  if (e.target.closest('.ep-options-menu') || e.target.closest('.ep-options-btn')) return;
  state.epOptionsOpen = false;
  renderDetail();
});
/* Desktop media-player shortcuts, matching Harbour's hotkey map. */
document.addEventListener('keydown', (e) => {
  const playerOpen = !$('#player').classList.contains('hidden');
  if (!playerOpen) return;
  const tag = (e.target && e.target.tagName) || '';
  if (tag === 'INPUT' || tag === 'TEXTAREA' || e.target.isContentEditable) {
    if (e.key === 'Escape') e.target.blur();
    return;
  }
  const key = e.key;
  if (key === 'Escape') {
    e.preventDefault();
    if (state.playerMenu) { closePlayerMenu(); return; }
    if (state.playerLocked) { toggleLock(); return; }
    closePlayer();
    return;
  }
  if (key === 'l' || key === 'L') {
    e.preventDefault(); toggleLock(); return;
  }
  showControls();
  if (state.playerLocked) return;
  if (key === ' ' || key === 'k' || key === 'K') {
    e.preventDefault();
    togglePlay();
    showAction($('#video').paused ? '#i-play' : '#i-pause', t('playPause') || 'Play/Pause');
  } else if (key === 'ArrowLeft') {
    e.preventDefault(); seekBy(-(state.settings.seekStep || 10));
  } else if (key === 'ArrowRight') {
    e.preventDefault(); seekBy(state.settings.seekStep || 10);
  } else if (key === 'ArrowUp') {
    e.preventDefault(); setVolume(state.userVolume + 0.05, { toast: true }); showControls();
  } else if (key === 'ArrowDown') {
    e.preventDefault(); setVolume(state.userVolume - 0.05, { toast: true }); showControls();
  } else if (key === 'm' || key === 'M') {
    e.preventDefault(); toggleMute();
  } else if (key === 'f' || key === 'F') {
    e.preventDefault(); toggleFullscreen();
  } else if (key === 'n' || key === 'N') {
    e.preventDefault();
    const next = state.current && state.current.next;
    if (next) playItem(next); else toast(t('noNextEpisode'));
  } else if (key === 'b' || key === 'B') {
    e.preventDefault();
    const prev = state.current && state.current.prev;
    if (prev) playItem(prev); else toast(t('noPrevEpisode'));
  } else if (key === 'v' || key === 'V') {
    e.preventDefault(); cycleAspect();
  } else if (key === 'p' || key === 'P') {
    e.preventDefault(); togglePip();
  } else if (key === 'x' || key === 'X') {
    e.preventDefault(); openExternalPlayer();
  } else if (key === 'i' || key === 'I') {
    e.preventDefault(); toggleStats();
  } else if (key === 'j' || key === 'J') {
    e.preventDefault(); openPlayerMenu('jump');
  } else if (key === '[') {
    e.preventDefault(); cycleSpeed(-1);
  } else if (key === ']') {
    e.preventDefault(); cycleSpeed(1);
  } else if (key === 'r' || key === 'R') {
    e.preventDefault(); toggleRemaining();
  } else if (key === 's' || key === 'S') {
    e.preventDefault(); openPlayerMenu('sleep');
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (!$('#player').classList.contains('hidden')) return;
  if (state.epOptionsOpen) { state.epOptionsOpen = false; return renderDetail(); }
  if (!$('#customModal').classList.contains('hidden')) return $('#customModal').classList.add('hidden');
  if (!$('#detail').classList.contains('hidden')) $('#detail').classList.add('hidden');
});
window.addEventListener('pagehide', () => {
  if (!state.current) return;
  if (state.current.type !== 'live' && state.current.type !== 'local') saveProgress(false);
  stopTranscode(true);
  if (navigator.sendBeacon) navigator.sendBeacon('/api/transcode-stop-all');
  try { $('#video').pause(); } catch (_) { /* page is unloading */ }
});

$('#detailClose').addEventListener('click', () => $('#detail').classList.add('hidden'));
$('#playerClose').addEventListener('click', closePlayer);
$('#langBtn').addEventListener('click', () => {
  state.settings.lang = state.settings.lang === 'ar' ? 'en' : 'ar';
  post('/api/settings', { lang: state.settings.lang });
  applyLang(); render();
});
$('#refreshBtn').addEventListener('click', async () => {
  toast(t('refresh'));
  const result = await jfetch('/api/refresh');
  toast(result.error || t('refreshed'));
});
$('#globalSearch').addEventListener('input', (e) => {
  state.search = e.target.value;
  if (state.view !== 'search') go('search');
  else render();
});
$('#globalSearch').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') go('search');
});
$('#video').addEventListener('timeupdate', () => {
  if (!state.current) return;
  updatePlayerTime();
  if (upscale.running) updatePlayerCaption();
  const now = Date.now();
  if (now - state.lastSave > 5000) { state.lastSave = now; saveProgress(false); }
});
$('#video').addEventListener('error', () => {
  if (state.current && !state.hls) { showLoading(false); setPlayerNote(t('mkvnote')); }
});
$('#detail').addEventListener('click', (e) => {
  if (e.target.id === 'detail') $('#detail').classList.add('hidden');
});

/* Hide broken provider logos instead of showing the browser's broken-image icon. */
document.addEventListener('error', (e) => {
  if (e.target && e.target.tagName === 'IMG') e.target.style.visibility = 'hidden';
}, true);

/* ---------- init ---------- */
async function initApp() {
  try {
    windowAction('frameless');
    const [config, settings, progressRaw, favs] = await Promise.all([
      jfetch('/api/config'), jfetch('/api/settings'),
      jfetch('/api/progress'), jfetch('/api/favourites'),
    ]);
    let progress = progressRaw;
    state.config = config;
    state.settings = {
      lang: 'ar', theme: 'forge', transparency: 'off', player: 'builtin',
      sidebarCollapsed: false, navGroups: { browse: true, account: true }, libraryTab: 'all',
      homeRows: null, discoverRows: null,
      liked: {}, hidden: {}, hiddenContinue: {}, ...settings,
    };
    if (!state.settings.navGroups || typeof state.settings.navGroups !== 'object') {
      state.settings.navGroups = { browse: true, account: true };
    }
    applyTheme(state.settings.theme);
    applyTransparency(state.settings.transparency);
    applyShell();
    state.userVolume = Math.max(0, Math.min(2, Number(state.settings.volume) || 0));
    if (!state.userVolume) state.userVolume = 1;
    state.lastVolume = state.userVolume || 1;
    state.userMuted = !!state.settings.muted;
    applyVolume();
    syncVolumeUI();
    syncAspect();
    syncSeekButtons();
    applyPicture();
    syncUpscalePill();
    progress = await normalizeProgress(progress);
    state.progress = progress;
    state.favs = favs;
    applyLang();
    if (!config.configured) {
      state.catalog = null;
      $('#setupBase').value = config.base || '';
      $('#setupUser').value = config.username || '';
      $('#setupPass').value = '';
      $('#setupModal').classList.remove('hidden');
      $('#view').innerHTML = `<div class="empty"><b>${t('setupTitle')}</b>${t('setupSub')}</div>`;
      return;
    }
    $('#setupModal').classList.add('hidden');
    render();
    const catalog = await jfetch('/api/catalog');
    if (catalog.error) throw new Error(catalog.error);
    state.catalog = catalog;
    $('#cacheStatus').textContent =
      `${catalog.series.length} · ${catalog.movies.length} · ${catalog.live.length}`;
    render();
    refreshDownloads();
  } catch (error) {
    $('#view').innerHTML = `<div class="empty"><b>${esc(error.message || error)}</b></div>`;
  }
}
initApp();
