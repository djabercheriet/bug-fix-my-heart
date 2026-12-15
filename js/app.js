/* =========================================================================
   Localization & Template Helpers
   ========================================================================= */
const UI_STRINGS = {
  en: {
    pageTitle: "v{age}.0 — System Update",
    deviceLabel: "{herName}'s OS // v{age}.0",
    buildTag: "Build {age}.0.0",
    musicLabel: "Music",
    musicOn: "Playing",
    musicOff: "Muted",
    musicAria: "Toggle background music",
    arrow: "→",

    glitchTitle: "SYSTEM GLITCH // 99%",
    glitchSub: "CRITICAL UPDATE CONFLICT :: INSPECTING MEMORY...",

    hudAria: "Patch progress",
    hudAllFixed: "All bugs patched",
    hudBugOf: "Bug {active} of 3",
    hudPct: "Patches: {pct}% ({sysPct})",
    hudSteps: ["01 Quiz", "02 Hearts", "03 Vault"],

    updateEyebrow: "OTA Network Update",
    updateHeading: "Installing v{age}.0",
    updateSubtitle: "Preparing the annual upgrade for {herName}. Keep this screen open.",
    updateConnecting: "Connecting to birthday server...",
    updateInstalling: "Installing packages...",
    updateStalledEyebrow: "Update Stalled",
    updateStalledStatus: "Stuck at 99% — conflict detected",
    updateRetryFailed: "Sector 0x{age} retry failed",
    updateLogs: [
      { text: "> Loading year_{age}_package...", type: "ok", pct: 18 },
      { text: "> Migrating laughs and core memories...", type: "normal", pct: 46 },
      { text: "> Optimizing main character energy...", type: "normal", pct: 74 },
      { text: "> Verifying birthday_cake_bundle...", type: "ok", pct: 95 },
      { text: "! WARN: Unexpected attachment in sector 0x{age}", type: "warn", pct: 99 },
      { text: "× ERR: Update stalled at 99%. Retrying...", type: "err", pct: 99 }
    ],

    bugsEyebrow: "Scan Complete",
    bugsHeading: "3 Bugs Found",
    bugsIntro: "Version {age}.0 stalled at <strong>99%</strong>. Patch all three bugs below to finish the update.",
    bugs: [
      { code: "BUG 01", title: "Memory Check Quiz", desc: "Answer 3 questions about us to verify the memory log." },
      { code: "BUG 02", title: "Heart Memory Overflow", desc: "Catch {target} falling hearts to restore reasons I love you." },
      { code: "BUG 03", title: "Encrypted Vault Lock", desc: "Enter the password (a hint unlocks after 2 wrong tries)." }
    ],
    startPatching: "Patch Bug 1 of 3 →",

    bugFixedTitle: "Bug Patched ✓",
    bugFixedSub: "Bug 0{num} — {sub}",
    bugFixedNext: "Next: Bug 0{next} →",
    bugFixedLaunch: "Launch v{age}.0 (100%) →",

    l1Eyebrow: "BUG 01 // MEMORY CHECK",
    quizCounter: "Question {current} of {total}",
    quizNext: "Next Question →",
    quizFinish: "Complete Bug 01 →",
    quizDefaultWrong: "Bold guess! Try another answer!",
    quizPassedSub: "Memory check passed",

    l2Eyebrow: "BUG 02 // HEART MEMORY",
    l2Heading: "Catch {target} Hearts",
    heartMilestonesAria: "Love reason milestones",
    reasonWaitingTag: "Waiting for hearts (first reason at {first})",
    reasonWaitingText: "Drag the basket to catch {target} hearts — no game over. Every milestone reveals a reason I love you.",
    reasonTag: "♥ {count} / {target} hearts — Reason #{num}",
    canvasAria: "Touch basket game to catch {target} hearts",
    touchHint: "Drag here to move the basket",
    heartsPassedSub: "Caught {target} hearts and restored love memory",

    l3Eyebrow: "BUG 03 // ENCRYPTED LOCK",
    l3Heading: "Unlock v{age}.0",
    passPlaceholder: "Enter password",
    passShow: "Show",
    passHide: "Hide",
    passToggleAria: "Show or hide password",
    triesZero: "Wrong tries: 0 (hint unlocks automatically after 2 tries)",
    triesOne: "Wrong tries: 1 (1 more try to unlock hint)",
    triesHintUnlocked: "Wrong tries: {tries} (Hint unlocked!)",
    hintPrefix: "Unlocked Hint: ",
    passWrongOne: "Not quite — try again!",
    passWrongHint: "Still locked! Check the unlocked hint above.",
    passSuccess: "Unlocked successfully!",
    passSubmit: "Unlock & Patch Bug 03",
    passPassedSub: "Version {age}.0 is ready to launch",

    finaleBanner: "✓ Version {age}.0 Installed",
    finaleStatusLabel: "System Update Status",
    memoriesEyebrow: "Patched Memories",
    memoriesHeading: "Memory Slideshow",
    slidePrevAria: "Previous photo",
    slideNextAria: "Next photo",
    slideDotsAria: "Choose a photo",
    slideDotAria: "Photo {index} of {total}",
    photoFallbackHint: "Add your photo at this path",
    photoCaption: "Memory {index}",
    photoTag: "#{index}",
    letterEyebrow: "Special Release Note",
    skipTypewriter: "Show All",
    replayBtn: "Replay v{age}.0"
  },

  ar: {
    pageTitle: "الإصدار {age}.0 — تحديث النظام",
    deviceLabel: "نظام {herName} // {age}.0",
    buildTag: "إصدار {age}.0.0",
    musicLabel: "الموسيقى",
    musicOn: "يعمل",
    musicOff: "صامت",
    musicAria: "تشغيل أو إيقاف الموسيقى",
    arrow: "←",

    glitchTitle: "خلل في النظام // 99%",
    glitchSub: "تعارض حرج في التحديث :: جاري فحص الذاكرة...",

    hudAria: "تقدّم إصلاح الأخطاء",
    hudAllFixed: "تم إصلاح كل الأخطاء",
    hudBugOf: "الخطأ {active} من 3",
    hudPct: "الإصلاحات: {pct}% ({sysPct})",
    hudSteps: ["01 الاختبار", "02 القلوب", "03 القفل"],

    updateEyebrow: "تحديث عبر الشبكة",
    updateHeading: "تثبيت الإصدار {age}.0",
    updateSubtitle: "جاري تجهيز الترقية السنوية لـ {herName}. أبقي هذه الشاشة مفتوحة أثناء التثبيت.",
    updateConnecting: "جاري الاتصال بخادم الميلاد...",
    updateInstalling: "جاري تثبيت الحزم...",
    updateStalledEyebrow: "توقّف التحديث",
    updateStalledStatus: "عالق عند 99% — تم رصد تعارض",
    updateRetryFailed: "فشلت إعادة محاولة القطاع 0x{age}",
    updateLogs: [
      { text: "> جاري تحميل حزمة_العام_{age}...", type: "ok", pct: 18 },
      { text: "> نقل الضحكات والذكريات الجميلة...", type: "normal", pct: 46 },
      { text: "> تحسين طاقة البطلة الرئيسية...", type: "normal", pct: 74 },
      { text: "> التحقق من حزمة_كعكة_الميلاد...", type: "ok", pct: 95 },
      { text: "! تحذير: ارتباط غير متوقع في القطاع 0x{age}", type: "warn", pct: 99 },
      { text: "× خطأ: توقّف التحديث عند 99%. جاري إعادة المحاولة...", type: "err", pct: 99 }
    ],

    bugsEyebrow: "اكتمل الفحص",
    bugsHeading: "تم العثور على 3 أخطاء",
    bugsIntro: "توقّف الإصدار {age}.0 عند <strong>99%</strong>. أصلحي الأخطاء الثلاثة التالية لإتمام التحديث.",
    bugs: [
      { code: "خطأ 01", title: "اختبار فحص الذاكرة", desc: "أجيبي عن 3 أسئلة عنّا للتحقق من سجل الذكريات." },
      { code: "خطأ 02", title: "فيضان ذاكرة القلوب", desc: "أمسكي {target} قلباً متساقطاً لاستعادة أسباب حبي لكِ." },
      { code: "خطأ 03", title: "قفل الخزنة المشفّر", desc: "أدخلي كلمة السر (سيظهر التلميح بعد محاولتين)." }
    ],
    startPatching: "إصلاح الخطأ 1 من 3 ←",

    bugFixedTitle: "تم إصلاح الخطأ ✓",
    bugFixedSub: "الخطأ 0{num} — {sub}",
    bugFixedNext: "التالي: الخطأ 0{next} ←",
    bugFixedLaunch: "تشغيل الإصدار {age}.0 (100%) ←",

    l1Eyebrow: "خطأ 01 // فحص الذاكرة",
    quizCounter: "السؤال {current} من {total}",
    quizNext: "السؤال التالي ←",
    quizFinish: "إنهاء الخطأ 01 ←",
    quizDefaultWrong: "أوه، تخمين جريء! جربي إجابة أخرى!",
    quizPassedSub: "تم اجتياز اختبار الذاكرة",

    l2Eyebrow: "خطأ 02 // ذاكرة القلوب",
    l2Heading: "أمسكي {target} قلباً",
    heartMilestonesAria: "محطات أسباب الحب",
    reasonWaitingTag: "بانتظار القلوب (السبب الأول عند {first})",
    reasonWaitingText: "اسحبي السلة لالتقاط {target} قلباً — لا خسارة هنا. كل محطة تكشف سبباً لحبي لكِ.",
    reasonTag: "♥ {count} / {target} قلباً — السبب #{num}",
    canvasAria: "لعبة سلة باللمس لالتقاط {target} قلباً",
    touchHint: "اسحبي بإصبعكِ هنا لتحريك السلة",
    heartsPassedSub: "تم التقاط {target} قلباً واستعادة ذاكرة الحب",

    l3Eyebrow: "خطأ 03 // القفل المشفّر",
    l3Heading: "افتحي الإصدار {age}.0",
    passPlaceholder: "أدخلي كلمة السر",
    passShow: "إظهار",
    passHide: "إخفاء",
    passToggleAria: "إظهار أو إخفاء كلمة السر",
    triesZero: "المحاولات الخاطئة: 0 (سيظهر التلميح تلقائياً بعد محاولتين)",
    triesOne: "المحاولات الخاطئة: 1 (محاولة أخرى لفتح التلميح)",
    triesHintUnlocked: "المحاولات الخاطئة: {tries} (تم فتح التلميح!)",
    hintPrefix: "تلميح مفتوح: ",
    passWrongOne: "محاولة غير صحيحة — حاولي مرة أخرى!",
    passWrongHint: "ما زال مغلقاً! شاهدي التلميح المفتوح أعلاه.",
    passSuccess: "تم فتح القفل بنجاح!",
    passSubmit: "افتحي القفل وأصلحي الخطأ 03",
    passPassedSub: "الإصدار {age}.0 جاهز للانطلاق",

    finaleBanner: "✓ تم تثبيت الإصدار {age}.0",
    finaleStatusLabel: "حالة تحديث النظام",
    memoriesEyebrow: "ذكريات مُصلحة",
    memoriesHeading: "شرائح الذكريات",
    slidePrevAria: "الصورة السابقة",
    slideNextAria: "الصورة التالية",
    slideDotsAria: "اختاري صورة",
    slideDotAria: "صورة {index} من {total}",
    photoFallbackHint: "أضيفي صورتكِ في المسار التالي",
    photoCaption: "ذكرى {index}",
    photoTag: "صورة {index}",
    letterEyebrow: "ملاحظة الإصدار الخاصة",
    skipTypewriter: "إظهار الكل",
    replayBtn: "إعادة تشغيل الإصدار {age}.0"
  },

  fr: {
    pageTitle: "v{age}.0 — Mise à jour système",
    deviceLabel: "OS de {herName} // v{age}.0",
    buildTag: "Build {age}.0.0",
    musicLabel: "Musique",
    musicOn: "Lecture",
    musicOff: "Muet",
    musicAria: "Activer ou couper la musique",
    arrow: "→",

    glitchTitle: "BUG SYSTÈME // 99%",
    glitchSub: "CONFLIT CRITIQUE :: ANALYSE DE LA MÉMOIRE...",

    hudAria: "Progression des correctifs",
    hudAllFixed: "Tous les bugs corrigés",
    hudBugOf: "Bug {active} sur 3",
    hudPct: "Correctifs : {pct}% ({sysPct})",
    hudSteps: ["01 Quiz", "02 Cœurs", "03 Coffre"],

    updateEyebrow: "Mise à jour réseau OTA",
    updateHeading: "Installation v{age}.0",
    updateSubtitle: "Préparation de la mise à niveau annuelle pour {herName}. Garde cet écran ouvert.",
    updateConnecting: "Connexion au serveur d'anniversaire...",
    updateInstalling: "Installation des paquets...",
    updateStalledEyebrow: "Mise à jour bloquée",
    updateStalledStatus: "Bloqué à 99% — conflit détecté",
    updateRetryFailed: "Échec de nouvelle tentative secteur 0x{age}",
    updateLogs: [
      { text: "> Chargement du paquet année_{age}...", type: "ok", pct: 18 },
      { text: "> Migration des fous rires et souvenirs...", type: "normal", pct: 46 },
      { text: "> Optimisation de l'énergie héroïne...", type: "normal", pct: 74 },
      { text: "> Vérification du pack gâteau_anniversaire...", type: "ok", pct: 95 },
      { text: "! ALERTE : Attachement inattendu secteur 0x{age}", type: "warn", pct: 99 },
      { text: "× ERR : Mise à jour bloquée à 99%. Nouvel essai...", type: "err", pct: 99 }
    ],

    bugsEyebrow: "Analyse terminée",
    bugsHeading: "3 bugs détectés",
    bugsIntro: "La version {age}.0 s'est bloquée à <strong>99%</strong>. Corrige les trois bugs ci-dessous pour terminer la mise à jour.",
    bugs: [
      { code: "BUG 01", title: "Quiz mémoire", desc: "Réponds à 3 questions sur nous pour vérifier le journal." },
      { code: "BUG 02", title: "Débordement de cœurs", desc: "Attrape {target} cœurs qui tombent pour révéler mes raisons de t'aimer." },
      { code: "BUG 03", title: "Coffre chiffré", desc: "Entre le mot de passe (un indice apparaît après 2 erreurs)." }
    ],
    startPatching: "Corriger le bug 1 sur 3 →",

    bugFixedTitle: "Bug corrigé ✓",
    bugFixedSub: "Bug 0{num} — {sub}",
    bugFixedNext: "Suivant : Bug 0{next} →",
    bugFixedLaunch: "Lancer la v{age}.0 (100%) →",

    l1Eyebrow: "BUG 01 // VÉRIFICATION MÉMOIRE",
    quizCounter: "Question {current} sur {total}",
    quizNext: "Question suivante →",
    quizFinish: "Terminer le bug 01 →",
    quizDefaultWrong: "Joli essai ! Tente une autre réponse !",
    quizPassedSub: "Test mémoire réussi",

    l2Eyebrow: "BUG 02 // MÉMOIRE DU CŒUR",
    l2Heading: "Attrape {target} cœurs",
    heartMilestonesAria: "Paliers des raisons d'amour",
    reasonWaitingTag: "En attente de cœurs (première raison à {first})",
    reasonWaitingText: "Fais glisser le panier pour attraper {target} cœurs — impossible de perdre. Chaque palier révèle une raison de t'aimer.",
    reasonTag: "♥ {count} / {target} cœurs — Raison #{num}",
    canvasAria: "Jeu tactile pour attraper {target} cœurs",
    touchHint: "Glisse ici pour déplacer le panier",
    heartsPassedSub: "{target} cœurs attrapés et souvenirs restaurés",

    l3Eyebrow: "BUG 03 // VERROU CHIFFRÉ",
    l3Heading: "Déverrouiller la v{age}.0",
    passPlaceholder: "Entre le mot de passe",
    passShow: "Afficher",
    passHide: "Masquer",
    passToggleAria: "Afficher ou masquer le mot de passe",
    triesZero: "Essais incorrects : 0 (indice débloqué après 2 essais)",
    triesOne: "Essais incorrects : 1 (encore 1 essai pour l'indice)",
    triesHintUnlocked: "Essais incorrects : {tries} (Indice débloqué !)",
    hintPrefix: "Indice débloqué : ",
    passWrongOne: "Pas tout à fait — réessaie !",
    passWrongHint: "Toujours verrouillé ! Regarde l'indice ci-dessus.",
    passSuccess: "Déverrouillé avec succès !",
    passSubmit: "Déverrouiller et corriger le bug 03",
    passPassedSub: "La version {age}.0 est prête",

    finaleBanner: "✓ Version {age}.0 installée",
    finaleStatusLabel: "État de la mise à jour",
    memoriesEyebrow: "Souvenirs restaurés",
    memoriesHeading: "Diaporama souvenirs",
    slidePrevAria: "Photo précédente",
    slideNextAria: "Photo suivante",
    slideDotsAria: "Choisir une photo",
    slideDotAria: "Photo {index} sur {total}",
    photoFallbackHint: "Ajoute ta photo à ce chemin",
    photoCaption: "Souvenir {index}",
    photoTag: "#{index}",
    letterEyebrow: "Note de version spéciale",
    skipTypewriter: "Tout afficher",
    replayBtn: "Rejouer la v{age}.0"
  }
};

const LANG_STORAGE_KEY = "bfmh_lang";
const SUPPORTED_LANGS = ["en", "fr", "ar"];

function getAvailableLanguages() {
  const configured = Array.isArray(CONFIG.languages) ? CONFIG.languages : SUPPORTED_LANGS;
  const filtered = configured.filter((code) => SUPPORTED_LANGS.includes(code));
  return filtered.length ? filtered : ["en"];
}

function getDefaultLang() {
  const available = getAvailableLanguages();
  if (SUPPORTED_LANGS.includes(CONFIG.defaultLanguage)) {
    return CONFIG.defaultLanguage;
  }
  return available[0] || "en";
}

function initLanguage() {
  const available = getAvailableLanguages();
  let saved = null;
  try {
    saved = localStorage.getItem(LANG_STORAGE_KEY);
  } catch (_) {}
  if (saved && available.includes(saved)) {
    state.language = saved;
  } else {
    state.language = getDefaultLang();
  }
}

function getLang() {
  if (state.language && SUPPORTED_LANGS.includes(state.language)) {
    return state.language;
  }
  return getDefaultLang();
}

function isRTL() {
  return getLang() === "ar";
}

function getUi() {
  return UI_STRINGS[getLang()];
}

function getLocaleText() {
  const lang = getLang();
  const defLang = getDefaultLang();
  const textMap = CONFIG.text || {};
  const primary = textMap[lang] || {};
  const fallback = textMap[defLang] || textMap.en || textMap.ar || {};
  return {
    questions: Array.isArray(primary.questions) && primary.questions.length ? primary.questions : (fallback.questions || []),
    reasons: Array.isArray(primary.reasons) && primary.reasons.length ? primary.reasons : (fallback.reasons || []),
    passwordPrompt: primary.passwordPrompt ?? fallback.passwordPrompt ?? "",
    hint: primary.hint ?? fallback.hint ?? "",
    finaleTitle: primary.finaleTitle ?? fallback.finaleTitle ?? "",
    finaleSubtitle: primary.finaleSubtitle ?? fallback.finaleSubtitle ?? "",
    changelog: Array.isArray(primary.changelog) && primary.changelog.length ? primary.changelog : (fallback.changelog || []),
    letter: primary.letter && Array.isArray(primary.letter.paragraphs) ? primary.letter : (fallback.letter || { title: "", paragraphs: [], signOff: "" })
  };
}

function formatStr(template, vars = {}) {
  const base = {
    herName: CONFIG.herName || "",
    yourName: CONFIG.yourName || "",
    age: CONFIG.age ?? 24,
    ...vars
  };
  return String(template ?? "").replace(/\{(\w+)\}/g, (_, key) =>
    base[key] !== undefined ? String(base[key]) : `{${key}}`
  );
}

function getTargetHearts() {
  const reasonsCount = (getLocaleText().reasons || []).length || 6;
  const parsedAge = Number(CONFIG.age);
  return Number.isFinite(parsedAge) && parsedAge >= reasonsCount ? Math.round(parsedAge) : 24;
}

/* =========================================================================
   App State & Utilities
   ========================================================================= */
const state = {
  language: null,
  currentScreen: "screen-update",
  updateStalled: false,
  updateDone: false,
  quizIndex: 0,
  quizLocked: false,
  passwordWrongTries: 0,
  passwordSolved: false,
  heartGameCleanup: null,
  fireworksCleanup: null,
  slideshowCleanup: null,
  typewriterCancel: null,
  bugFixedTimer: null,
  bugFixedNextFn: null,
  timers: []
};

const $ = (id) => document.getElementById(id);
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const prefersReducedMotion = () => reducedMotionQuery.matches;

const wait = (ms) => new Promise((resolve) => {
  const t = setTimeout(resolve, ms);
  state.timers.push(t);
});

function clearAllTimers() {
  state.timers.forEach((t) => clearTimeout(t));
  state.timers = [];
  if (state.bugFixedTimer) {
    clearTimeout(state.bugFixedTimer);
    state.bugFixedTimer = null;
  }
  if (state.heartGameCleanup) {
    state.heartGameCleanup();
    state.heartGameCleanup = null;
  }
  if (state.fireworksCleanup) {
    state.fireworksCleanup();
    state.fireworksCleanup = null;
  }
  if (state.slideshowCleanup) {
    state.slideshowCleanup();
    state.slideshowCleanup = null;
  }
  if (state.typewriterCancel) {
    state.typewriterCancel(false);
    state.typewriterCancel = null;
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Normalize Arabic (٠-٩) and Persian (۰-۹) digits to Western digits (0-9)
function normalizeDigits(str) {
  return String(str)
    .replace(/[\u0660-\u0669]/g, (ch) => String(ch.charCodeAt(0) - 0x0660))
    .replace(/[\u06F0-\u06F9]/g, (ch) => String(ch.charCodeAt(0) - 0x06F0));
}

function normalizePasswordValue(str) {
  return normalizeDigits(str).trim().toLowerCase();
}

/* =========================================================================
   Background Music (uses CONFIG.music if provided, with built-in synth fallback)
   ========================================================================= */
const musicEngine = {
  audioEl: null,
  mp3Failed: false,
  ctx: null,
  master: null,
  filter: null,
  isPlaying: false,
  userMuted: false,
  stepIndex: 0,
  intervalId: null,
  chords: [
    [261.63, 329.63, 392.0, 493.88],
    [220.0, 261.63, 329.63, 392.0],
    [174.61, 220.0, 261.63, 329.63],
    [196.0, 246.94, 293.66, 392.0]
  ],

  initAudioElement() {
    if (this.audioEl || !CONFIG.music) return;
    const audio = new Audio(CONFIG.music);
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0.45;
    audio.addEventListener("error", () => {
      this.mp3Failed = true;
      if (this.isPlaying) {
        this.startSynthLoop();
      }
    });
    this.audioEl = audio;
  },

  initSynthIfNeeded() {
    if (this.ctx) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    this.ctx = new AudioCtx();
    this.filter = this.ctx.createBiquadFilter();
    this.filter.type = "lowpass";
    this.filter.frequency.value = 920;

    this.master = this.ctx.createGain();
    this.master.gain.value = 0.085;

    this.filter.connect(this.master);
    this.master.connect(this.ctx.destination);
    return true;
  },

  playSoftNote(freq, durationSec, gainPeak) {
    if (!this.ctx || !this.isPlaying || (!this.mp3Failed && this.audioEl && !this.audioEl.paused)) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const sub = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    sub.type = "triangle";
    sub.frequency.setValueAtTime(freq * 2, now);

    const subGain = this.ctx.createGain();
    subGain.gain.value = 0.16;

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gainPeak, now + 0.09);
    env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(env);
    sub.connect(subGain);
    subGain.connect(env);
    env.connect(this.filter);

    osc.start(now);
    sub.start(now);
    osc.stop(now + durationSec + 0.05);
    sub.stop(now + durationSec + 0.05);
  },

  tick() {
    if (!this.isPlaying || !this.ctx || this.ctx.state !== "running") return;
    const chordIdx = Math.floor(this.stepIndex / 4) % this.chords.length;
    const noteInChord = this.stepIndex % 4;
    const chord = this.chords[chordIdx];

    if (noteInChord === 0) {
      this.playSoftNote(chord[0] * 0.5, 2.4, 0.28);
    }
    this.playSoftNote(chord[noteInChord], 1.5, 0.22);
    this.stepIndex++;
  },

  startSynthLoop() {
    if (!this.initSynthIfNeeded()) return;
    if (this.master) {
      this.master.gain.setTargetAtTime(0.085, this.ctx.currentTime, 0.12);
    }
    if (this.intervalId) clearInterval(this.intervalId);
    this.intervalId = setInterval(() => this.tick(), 560);
    if (this.ctx.state === "suspended") {
      this.ctx.resume().then(() => this.tick()).catch(() => {});
    } else {
      this.tick();
    }
  },

  start() {
    this.userMuted = false;
    this.initAudioElement();

    if (!this.isPlaying) {
      this.isPlaying = true;
      this.updateButton();
    }

    if (this.audioEl && !this.mp3Failed) {
      const p = this.audioEl.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          this.mp3Failed = true;
          if (this.isPlaying) this.startSynthLoop();
        });
      }
      return;
    }

    this.startSynthLoop();
  },

  stop() {
    this.isPlaying = false;
    this.userMuted = true;
    if (this.audioEl) {
      this.audioEl.pause();
    }
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.08);
    }
    this.updateButton();
  },

  toggle() {
    if (this.isPlaying) this.stop();
    else this.start();
  },

  updateButton() {
    const btn = $("btn-music-toggle");
    if (!btn) return;
    const ui = getUi();
    btn.classList.toggle("playing", this.isPlaying);
    btn.setAttribute("aria-pressed", String(this.isPlaying));
    btn.innerHTML = `&#9834; ${escapeHtml(this.isPlaying ? ui.musicOn : ui.musicOff)}`;
  }
};

function setupFirstTapMusic() {
  const unlock = (e) => {
    if (e.target && e.target.closest && e.target.closest("#btn-music-toggle")) return;
    if (musicEngine.userMuted) return;
    const synthRunning = musicEngine.ctx && musicEngine.ctx.state === "running";
    const mp3Running = musicEngine.audioEl && !musicEngine.audioEl.paused;
    if (!musicEngine.isPlaying || (!synthRunning && !mp3Running)) {
      musicEngine.start();
    }
    if (musicEngine.isPlaying && (synthRunning || mp3Running)) {
      document.removeEventListener("pointerdown", unlock);
      document.removeEventListener("touchend", unlock);
      document.removeEventListener("click", unlock);
      document.removeEventListener("keydown", unlock);
    }
  };
  document.addEventListener("pointerdown", unlock, { passive: true });
  document.addEventListener("touchend", unlock, { passive: true });
  document.addEventListener("click", unlock, { passive: true });
  document.addEventListener("keydown", unlock);
}

/* =========================================================================
   Apply Language & Static UI Chrome from CONFIG
   ========================================================================= */
function applyLanguageChrome() {
  const lang = getLang();
  const dir = isRTL() ? "rtl" : "ltr";
  const ui = getUi();
  const targetHearts = getTargetHearts();

  document.documentElement.lang = lang;
  document.documentElement.dir = dir;
  document.title = formatStr(ui.pageTitle);

  $("top-device-label").textContent = formatStr(ui.deviceLabel);
  $("top-build-tag").textContent = formatStr(ui.buildTag);

  const musicBtn = $("btn-music-toggle");
  musicBtn.setAttribute("aria-label", ui.musicAria);
  musicBtn.innerHTML = `&#9834; ${escapeHtml(ui.musicLabel)}`;

  const glitchTextEl = $("glitch-text");
  glitchTextEl.textContent = ui.glitchTitle;
  glitchTextEl.setAttribute("data-text", ui.glitchTitle);
  $("glitch-sub").textContent = ui.glitchSub;

  $("patch-hud").setAttribute("aria-label", ui.hudAria);
  ui.hudSteps.forEach((label, idx) => {
    $("hud-step-" + (idx + 1)).textContent = label;
  });

  $("bugs-eyebrow").textContent = ui.bugsEyebrow;
  $("bugs-heading").textContent = ui.bugsHeading;
  $("bugs-intro").innerHTML = formatStr(ui.bugsIntro);
  ui.bugs.forEach((bug, idx) => {
    const n = `0${idx + 1}`;
    $(`bug-${n}-code`).textContent = bug.code;
    $(`bug-${n}-title`).textContent = bug.title;
    $(`bug-${n}-desc`).textContent = formatStr(bug.desc, { target: targetHearts });
  });
  $("btn-start-patching").textContent = ui.startPatching;

  $("l1-eyebrow").textContent = ui.l1Eyebrow;
  $("l2-eyebrow").textContent = ui.l2Eyebrow;
  $("l2-heading").textContent = formatStr(ui.l2Heading, { target: targetHearts });
  $("heart-milestone-dots").setAttribute("aria-label", ui.heartMilestonesAria);
  $("heart-canvas").setAttribute("aria-label", formatStr(ui.canvasAria, { target: targetHearts }));
  $("game-touch-hint").textContent = ui.touchHint;

  $("l3-eyebrow").textContent = ui.l3Eyebrow;
  $("l3-heading").textContent = formatStr(ui.l3Heading);
  $("btn-toggle-pass").setAttribute("aria-label", ui.passToggleAria);
  $("btn-pass-submit").textContent = ui.passSubmit;

  $("finale-version-banner").textContent = formatStr(ui.finaleBanner);
  $("finale-status-label").textContent = ui.finaleStatusLabel;
  $("memories-eyebrow").textContent = ui.memoriesEyebrow;
  $("memories-heading").textContent = ui.memoriesHeading;
  $("btn-slide-prev").setAttribute("aria-label", ui.slidePrevAria);
  $("btn-slide-next").setAttribute("aria-label", ui.slideNextAria);
  $("btn-slide-prev").innerHTML = isRTL() ? "&rsaquo;" : "&lsaquo;";
  $("btn-slide-next").innerHTML = isRTL() ? "&lsaquo;" : "&rsaquo;";
  $("slide-dots").setAttribute("aria-label", ui.slideDotsAria);
  $("letter-eyebrow").textContent = ui.letterEyebrow;
  $("btn-skip-typewriter").textContent = ui.skipTypewriter;
  $("btn-replay").textContent = formatStr(ui.replayBtn);
}

/* =========================================================================
   Top HUD & Screen Transitions
   ========================================================================= */
function updatePatchHud({ visible, activeBug, fixedCount }) {
  const hud = $("patch-hud");
  if (!visible) {
    hud.classList.remove("visible");
    return;
  }
  hud.classList.add("visible");

  const ui = getUi();
  const pctMap = [0, 33, 67, 100];
  const sysMap = ["99.0%", "99.3%", "99.7%", "100%"];
  const pct = pctMap[fixedCount] ?? 0;
  const sysPct = sysMap[fixedCount] ?? "99.0%";

  $("hud-level-label").textContent =
    fixedCount >= 3 ? ui.hudAllFixed : formatStr(ui.hudBugOf, { active: activeBug });
  $("hud-pct-label").textContent = formatStr(ui.hudPct, { pct, sysPct });
  $("hud-progress-fill").style.width = pct + "%";
  $("hud-progress-bar").setAttribute("aria-valuenow", String(pct));

  [1, 2, 3].forEach((n) => {
    const chip = $("hud-step-" + n);
    chip.classList.remove("active", "done");
    if (n <= fixedCount) chip.classList.add("done");
    else if (n === activeBug) chip.classList.add("active");
  });
}

function setTopDot(mode) {
  $("status-dot").className = "status-dot" + (mode ? " " + mode : "");
}

async function showScreen(nextId) {
  const prevEl = $(state.currentScreen);
  const nextEl = $(nextId);
  if (!nextEl || state.currentScreen === nextId) return;

  if (prevEl && prevEl.classList.contains("active")) {
    prevEl.classList.add("leaving");
    prevEl.classList.remove("entered");
    await wait(prefersReducedMotion() ? 20 : 250);
    prevEl.classList.remove("active", "leaving");
  }

  state.currentScreen = nextId;
  nextEl.classList.add("active");
  window.scrollTo({ top: 0, behavior: "instant" });

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      nextEl.classList.add("entered");
    });
  });
}

/* =========================================================================
   Interstitial: "Bug Patched ✓"
   ========================================================================= */
async function showBugFixed(bugNumber, subtitle, nextFn) {
  const ui = getUi();
  setTopDot("ok");
  $("bug-fixed-title").textContent = ui.bugFixedTitle;
  $("bug-fixed-sub").textContent = formatStr(ui.bugFixedSub, { num: bugNumber, sub: subtitle });
  $("btn-bug-fixed-continue").textContent =
    bugNumber < 3
      ? formatStr(ui.bugFixedNext, { next: bugNumber + 1 })
      : formatStr(ui.bugFixedLaunch);

  state.bugFixedNextFn = nextFn;
  await showScreen("screen-bug-fixed");

  requestAnimationFrame(() => {
    updatePatchHud({ visible: true, activeBug: bugNumber, fixedCount: bugNumber });
  });

  if (state.bugFixedTimer) clearTimeout(state.bugFixedTimer);
  state.bugFixedTimer = setTimeout(() => {
    proceedFromBugFixed();
  }, prefersReducedMotion() ? 1100 : 1700);
}

function proceedFromBugFixed() {
  if (state.bugFixedTimer) {
    clearTimeout(state.bugFixedTimer);
    state.bugFixedTimer = null;
  }
  const fn = state.bugFixedNextFn;
  state.bugFixedNextFn = null;
  if (typeof fn === "function") fn();
}

/* =========================================================================
   Screen 1: Fake Update -> 99% Stall -> Glitch -> 3 Bugs
   ========================================================================= */
async function runFakeUpdateSequence() {
  clearAllTimers();
  setTopDot("");
  updatePatchHud({ visible: false, activeBug: 0, fixedCount: 0 });
  state.updateStalled = false;
  state.updateDone = false;

  const ui0 = getUi();
  const fill = $("progress-fill");
  const pctEl = $("progress-pct");
  const emblem = $("os-emblem");
  const logBox = $("terminal-log");
  const statusEl = $("progress-status");
  const bar = $("progress-bar");

  fill.style.width = "0%";
  fill.classList.remove("stalled");
  pctEl.textContent = "0%";
  pctEl.classList.remove("stalled");
  emblem.classList.remove("stalled");
  $("update-eyebrow").className = "eyebrow";
  $("update-eyebrow").textContent = ui0.updateEyebrow;
  $("update-heading").textContent = formatStr(ui0.updateHeading);
  $("update-subtitle").textContent = formatStr(ui0.updateSubtitle);
  statusEl.textContent = ui0.updateConnecting;
  bar.setAttribute("aria-valuenow", "0");
  logBox.innerHTML = "";

  if (state.currentScreen !== "screen-update") {
    await showScreen("screen-update");
  } else {
    $("screen-update").classList.add("active", "entered");
  }

  const fast = prefersReducedMotion();
  await wait(fast ? 250 : 550);

  const logCount = ui0.updateLogs.length;
  for (let i = 0; i < logCount; i++) {
    const ui = getUi();
    const entry = ui.updateLogs[i];
    const line = document.createElement("div");
    line.className = "log-line" + (entry.type !== "normal" ? " " + entry.type : "");
    line.textContent = formatStr(entry.text);
    logBox.appendChild(line);
    while (logBox.children.length > 4) {
      logBox.removeChild(logBox.firstChild);
    }

    fill.style.width = entry.pct + "%";
    pctEl.textContent = entry.pct + "%";
    bar.setAttribute("aria-valuenow", String(entry.pct));

    if (entry.pct === 99) {
      state.updateStalled = true;
      fill.classList.add("stalled");
      pctEl.classList.add("stalled");
      emblem.classList.add("stalled");
      setTopDot("error");
      $("update-eyebrow").className = "eyebrow danger";
      $("update-eyebrow").textContent = ui.updateStalledEyebrow;
      statusEl.textContent = ui.updateStalledStatus;
      await wait(fast ? 500 : 1300);
    } else {
      statusEl.textContent = ui.updateInstalling;
      await wait(fast ? 260 : 680);
    }
  }

  state.updateDone = true;
  statusEl.textContent = formatStr(getUi().updateRetryFailed);
  await wait(fast ? 450 : 1200);

  const glitch = $("glitch-overlay");
  if (!fast) {
    glitch.classList.add("active");
    await wait(1550);
  }

  await showScreen("screen-bugs");
  glitch.classList.remove("active");
}

/* =========================================================================
   Level 1: Memory Quiz
   ========================================================================= */
function initLevel1() {
  state.quizIndex = 0;
  state.quizLocked = false;
  setTopDot("error");
  updatePatchHud({ visible: true, activeBug: 1, fixedCount: 0 });
  renderQuizQuestion();
  showScreen("screen-level-1");
}

function renderQuizQuestion() {
  const ui = getUi();
  const questions = getLocaleText().questions || [];
  const q = questions[state.quizIndex];
  const total = questions.length;
  state.quizLocked = false;

  $("quiz-counter").textContent = formatStr(ui.quizCounter, { current: state.quizIndex + 1, total });
  $("l1-heading").textContent = formatStr(q.question);

  const feedback = $("quiz-feedback");
  feedback.className = "feedback-banner";
  feedback.textContent = "";

  const nextBtn = $("btn-l1-next");
  nextBtn.style.display = "none";

  const optionsBox = $("quiz-options");
  optionsBox.innerHTML = "";

  q.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-option";
    btn.innerHTML = `<span>${escapeHtml(formatStr(optText))}</span><span aria-hidden="true" style="opacity:0.45;font-size:12px;">0${idx + 1}</span>`;
    btn.addEventListener("click", () => handleQuizAnswer(btn, idx, q));
    optionsBox.appendChild(btn);
  });
}

function handleQuizAnswer(btn, idx, q) {
  if (state.quizLocked) return;
  const ui = getUi();
  const questions = getLocaleText().questions || [];
  const feedback = $("quiz-feedback");

  if (idx === q.correctIndex) {
    state.quizLocked = true;
    btn.classList.add("correct");
    feedback.className = "feedback-banner success visible";
    feedback.textContent = "✓ " + formatStr(q.reaction);

    const nextBtn = $("btn-l1-next");
    const isLast = state.quizIndex === questions.length - 1;
    nextBtn.textContent = isLast ? ui.quizFinish : ui.quizNext;
    nextBtn.style.display = "inline-flex";
  } else {
    btn.classList.remove("wrong");
    void btn.offsetWidth;
    btn.classList.add("wrong");
    const playful =
      (Array.isArray(q.wrongMessages) && q.wrongMessages[idx]) || ui.quizDefaultWrong;
    feedback.className = "feedback-banner playful visible";
    feedback.textContent = formatStr(playful);
  }
}

/* =========================================================================
   Level 2: Touch/Mouse Basket Game to Catch Hearts
   ========================================================================= */
function initLevel2() {
  const ui = getUi();
  const targetHearts = getTargetHearts();
  const reasons = getLocaleText().reasons || [];
  const dotCount = Math.max(1, reasons.length);
  const firstMilestone = Math.max(1, Math.round(targetHearts / dotCount));

  setTopDot("error");
  updatePatchHud({ visible: true, activeBug: 2, fixedCount: 1 });

  $("heart-count-label").textContent = `0 / ${targetHearts}`;
  $("reason-tag").textContent = formatStr(ui.reasonWaitingTag, { first: firstMilestone });
  $("reason-text").textContent = formatStr(ui.reasonWaitingText, { target: targetHearts });
  $("reason-banner").classList.remove("pop");
  $("game-touch-hint").style.opacity = "1";

  const dotsContainer = $("heart-milestone-dots");
  dotsContainer.innerHTML = "";
  for (let i = 0; i < dotCount; i++) {
    const dot = document.createElement("span");
    dot.className = "milestone-dot";
    dotsContainer.appendChild(dot);
  }

  showScreen("screen-level-2").then(() => {
    startHeartGame();
  });
}

function startHeartGame() {
  if (state.heartGameCleanup) {
    state.heartGameCleanup();
    state.heartGameCleanup = null;
  }

  const ui = getUi();
  const reasons = getLocaleText().reasons || [];
  const TARGET_HEARTS = getTargetHearts();
  const milestoneThresholds = reasons.map((_, idx) =>
    Math.round(((idx + 1) * TARGET_HEARTS) / reasons.length)
  );

  const canvas = $("heart-canvas");
  canvas.style.touchAction = "none";
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  let width = canvas.clientWidth || 340;
  let height = canvas.clientHeight || 260;

  const basket = {
    x: width / 2,
    targetX: width / 2,
    y: height - 30,
    w: 84,
    h: 22,
    glow: 0
  };

  const resizeCanvas = () => {
    width = canvas.clientWidth || 340;
    height = canvas.clientHeight || 260;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    basket.y = height - 30;
  };
  resizeCanvas();

  let caught = 0;
  let completed = false;
  let hearts = [];
  let particles = [];
  let keys = { left: false, right: false };
  let spawnTimer = 0;
  let lastTime = performance.now();
  let rafId = 0;
  let hintHidden = false;

  const heartColors = ["#f472b6", "#fb7185", "#fbbf24", "#ff85b3"];

  function spawnHeart() {
    const margin = 24;
    const startX = margin + Math.random() * Math.max(40, width - margin * 2);
    hearts.push({
      x: startX,
      baseX: startX,
      y: -16,
      size: 13 + Math.random() * 4,
      vy: 110 + Math.random() * 50,
      swayAmp: prefersReducedMotion() ? 0 : 10 + Math.random() * 12,
      swayFreq: 1.5 + Math.random() * 1.3,
      phase: Math.random() * Math.PI * 2,
      color: heartColors[Math.floor(Math.random() * heartColors.length)]
    });
  }

  function spawnCatchParticles(x, y, color) {
    if (prefersReducedMotion()) return;
    for (let i = 0; i < 10; i++) {
      const angle = (Math.PI * 2 * i) / 10 + Math.random() * 0.4;
      const speed = 50 + Math.random() * 90;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 30,
        r: 2 + Math.random() * 2.5,
        color,
        life: 1
      });
    }
  }

  function drawHeartShape(x, y, size, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    const s = size * 0.65;
    ctx.moveTo(0, s * 0.45);
    ctx.bezierCurveTo(-s * 1.15, -s * 0.35, -s * 0.65, -s * 1.35, 0, -s * 0.55);
    ctx.bezierCurveTo(s * 0.65, -s * 1.35, s * 1.15, -s * 0.35, 0, s * 0.45);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawBasket() {
    const halfW = basket.w / 2;
    const left = basket.x - halfW;
    const top = basket.y - basket.h / 2;

    ctx.save();
    if (basket.glow > 0) {
      ctx.shadowColor = "#f472b6";
      ctx.shadowBlur = 18 * basket.glow;
    }

    const grad = ctx.createLinearGradient(left, top, left + basket.w, top + basket.h);
    grad.addColorStop(0, "#5eead4");
    grad.addColorStop(0.5, "#38bdf8");
    grad.addColorStop(1, "#f472b6");

    ctx.fillStyle = "rgba(17, 24, 39, 0.9)";
    ctx.strokeStyle = grad;
    ctx.lineWidth = 2.5;

    ctx.beginPath();
    ctx.moveTo(left + 3, top);
    ctx.lineTo(left + basket.w - 3, top);
    ctx.quadraticCurveTo(left + basket.w, top, left + basket.w - 6, top + basket.h);
    ctx.quadraticCurveTo(basket.x, top + basket.h + 5, left + 6, top + basket.h);
    ctx.quadraticCurveTo(left, top, left + 3, top);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = grad;
    ctx.fillRect(left + 10, top + 3, basket.w - 20, 2.5);
    ctx.restore();
  }

  function revealReason(milestoneIndex, count) {
    const dots = $("heart-milestone-dots").querySelectorAll(".milestone-dot");
    if (dots[milestoneIndex]) dots[milestoneIndex].classList.add("lit");

    const reason = reasons[milestoneIndex % reasons.length] || "";
    $("reason-tag").textContent = formatStr(ui.reasonTag, {
      count,
      target: TARGET_HEARTS,
      num: milestoneIndex + 1
    });
    $("reason-text").textContent = formatStr(reason);
    const banner = $("reason-banner");
    banner.classList.remove("pop");
    void banner.offsetWidth;
    banner.classList.add("pop");
  }

  function handleClientX(clientX) {
    const rect = canvas.getBoundingClientRect();
    const relX = clientX - rect.left;
    const minX = basket.w / 2 + 6;
    const maxX = width - basket.w / 2 - 6;
    basket.targetX = Math.max(minX, Math.min(maxX, relX));
    if (!hintHidden) {
      hintHidden = true;
      $("game-touch-hint").style.opacity = "0";
    }
  }

  const onPointerDown = (e) => {
    if (e.cancelable) e.preventDefault();
    handleClientX(e.clientX);
  };
  const onPointerMove = (e) => {
    if (e.buttons === 1 || e.pointerType === "touch" || e.pointerType === "mouse") {
      handleClientX(e.clientX);
    }
  };
  const onTouchStart = (e) => {
    if (e.cancelable) e.preventDefault();
    if (e.touches[0]) handleClientX(e.touches[0].clientX);
  };
  const onTouchMove = (e) => {
    if (e.cancelable) e.preventDefault();
    if (e.touches[0]) handleClientX(e.touches[0].clientX);
  };
  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") keys.left = true;
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") keys.right = true;
  };
  const onKeyUp = (e) => {
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") keys.left = false;
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") keys.right = false;
  };

  canvas.addEventListener("pointerdown", onPointerDown, { passive: false });
  canvas.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("touchstart", onTouchStart, { passive: false });
  canvas.addEventListener("touchmove", onTouchMove, { passive: false });
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
  window.addEventListener("resize", resizeCanvas);

  spawnHeart();
  const secondHeartTimer = setTimeout(() => { if (!completed) spawnHeart(); }, 320);
  state.timers.push(secondHeartTimer);

  function loop(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (keys.left) basket.targetX -= 340 * dt;
    if (keys.right) basket.targetX += 340 * dt;
    const minX = basket.w / 2 + 6;
    const maxX = width - basket.w / 2 - 6;
    basket.targetX = Math.max(minX, Math.min(maxX, basket.targetX));
    basket.x += (basket.targetX - basket.x) * Math.min(1, dt * 18);
    basket.glow = Math.max(0, basket.glow - dt * 2.4);

    if (!completed) {
      spawnTimer += dt;
      if (spawnTimer >= 0.56 && hearts.length < 6) {
        spawnTimer = 0;
        spawnHeart();
      }
    }

    ctx.clearRect(0, 0, width, height);

    for (let i = hearts.length - 1; i >= 0; i--) {
      const h = hearts[i];
      h.y += h.vy * dt;
      h.phase += h.swayFreq * dt;
      h.x = Math.max(18, Math.min(width - 18, h.baseX + Math.sin(h.phase) * h.swayAmp));

      const hitX = Math.abs(h.x - basket.x) <= basket.w / 2 + 12;
      const hitY = h.y >= basket.y - basket.h / 2 - 12 && h.y <= basket.y + basket.h / 2 + 10;

      if (!completed && hitX && hitY) {
        caught++;
        basket.glow = 1;
        spawnCatchParticles(h.x, basket.y - 6, h.color);
        hearts.splice(i, 1);

        $("heart-count-label").textContent = `${caught} / ${TARGET_HEARTS}`;

        const milestoneIdx = milestoneThresholds.indexOf(caught);
        if (milestoneIdx !== -1) {
          revealReason(milestoneIdx, caught);
        }

        if (caught >= TARGET_HEARTS) {
          completed = true;
          hearts = [];
          const finishTimer = setTimeout(() => {
            if (state.heartGameCleanup) {
              state.heartGameCleanup();
              state.heartGameCleanup = null;
            }
            showBugFixed(2, formatStr(ui.heartsPassedSub, { target: TARGET_HEARTS }), initLevel3);
          }, 1150);
          state.timers.push(finishTimer);
        }
        continue;
      }

      if (h.y > height + 24) {
        hearts.splice(i, 1);
        continue;
      }

      drawHeartShape(h.x, h.y, h.size, h.color);
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 180 * dt;
      p.life -= dt * 2.1;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    drawBasket();

    if (!completed || particles.length > 0 || basket.glow > 0) {
      rafId = requestAnimationFrame(loop);
    }
  }

  rafId = requestAnimationFrame(loop);

  state.heartGameCleanup = () => {
    cancelAnimationFrame(rafId);
    canvas.style.touchAction = "auto";
    canvas.removeEventListener("pointerdown", onPointerDown);
    canvas.removeEventListener("pointermove", onPointerMove);
    canvas.removeEventListener("touchstart", onTouchStart);
    canvas.removeEventListener("touchmove", onTouchMove);
    window.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("keyup", onKeyUp);
    window.removeEventListener("resize", resizeCanvas);
  };
}

/* =========================================================================
   Level 3: Password Lock (Hint after 2 wrong tries)
   ========================================================================= */
function initLevel3() {
  if (state.heartGameCleanup) {
    state.heartGameCleanup();
    state.heartGameCleanup = null;
  }
  const ui = getUi();
  const locale = getLocaleText();
  state.passwordWrongTries = 0;
  state.passwordSolved = false;
  setTopDot("error");
  updatePatchHud({ visible: true, activeBug: 3, fixedCount: 2 });

  $("pass-prompt").textContent = formatStr(locale.passwordPrompt || "");
  const input = $("pass-input");
  input.value = "";
  input.type = "password";
  input.disabled = false;
  input.placeholder = ui.passPlaceholder;
  $("btn-toggle-pass").textContent = ui.passShow;

  $("tries-meta").textContent = ui.triesZero;
  $("pass-hint-box").className = "feedback-banner hint";
  $("pass-hint-box").textContent = ui.hintPrefix + formatStr(locale.hint || "");
  $("pass-feedback").className = "feedback-banner";
  $("pass-feedback").textContent = "";

  showScreen("screen-level-3").then(() => {
    setTimeout(() => input.focus({ preventScroll: true }), 200);
  });
}

function handlePasswordSubmit(e) {
  e.preventDefault();
  if (state.passwordSolved) return;

  const ui = getUi();
  const input = $("pass-input");
  const normalizedInput = normalizePasswordValue(input.value);
  const acceptedList = Array.isArray(CONFIG.password) ? CONFIG.password : [CONFIG.password];
  const accepted = acceptedList.map((a) => normalizePasswordValue(a));
  const feedback = $("pass-feedback");

  if (normalizedInput && accepted.includes(normalizedInput)) {
    state.passwordSolved = true;
    input.disabled = true;
    feedback.className = "feedback-banner success visible";
    feedback.textContent = "✓ " + ui.passSuccess;
    const t = setTimeout(() => {
      showBugFixed(3, formatStr(ui.passPassedSub), initFinale);
    }, 500);
    state.timers.push(t);
  } else {
    state.passwordWrongTries++;
    input.classList.remove("shake");
    void input.offsetWidth;
    input.classList.add("shake");

    if (state.passwordWrongTries < 2) {
      $("tries-meta").textContent = ui.triesOne;
      feedback.className = "feedback-banner error visible";
      feedback.textContent = ui.passWrongOne;
    } else {
      $("tries-meta").textContent = formatStr(ui.triesHintUnlocked, { tries: state.passwordWrongTries });
      $("pass-hint-box").classList.add("visible");
      feedback.className = "feedback-banner error visible";
      feedback.textContent = ui.passWrongHint;
    }
  }
}

/* =========================================================================
   Finale: 100% Progress, Fireworks, Slideshow, Typewriter Letter
   ========================================================================= */
function initFinale() {
  const locale = getLocaleText();
  setTopDot("gold");
  updatePatchHud({ visible: false, activeBug: 3, fixedCount: 3 });

  $("finale-heading").textContent = formatStr(locale.finaleTitle || "");
  $("finale-subheadline").textContent = formatStr(locale.finaleSubtitle || "");

  const finaleFill = $("finale-progress-fill");
  finaleFill.style.width = "99%";
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      finaleFill.style.width = "100%";
    });
  });

  const list = $("changelog-list");
  list.innerHTML = "";
  (locale.changelog || []).forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `<span class="changelog-tag">${escapeHtml(formatStr(item.tag))}</span><span>${escapeHtml(formatStr(item.text))}</span>`;
    list.appendChild(li);
  });

  initSlideshow();
  startLetterTypewriter();

  showScreen("screen-finale");
  startFireworks();
}

function initSlideshow() {
  if (state.slideshowCleanup) {
    state.slideshowCleanup();
    state.slideshowCleanup = null;
  }

  const ui = getUi();
  const rtl = isRTL();
  const track = $("slideshow-track");
  const dotsBox = $("slide-dots");
  const viewport = $("slideshow-viewport");
  const countEl = $("slideshow-count");
  const photos = Array.isArray(CONFIG.photos) ? CONFIG.photos : [];
  const total = photos.length;
  let index = 0;
  let autoTimer = null;

  track.innerHTML = "";
  dotsBox.innerHTML = "";

  if (total === 0) {
    countEl.textContent = "0 / 0";
    return;
  }

  photos.forEach((photoEntry, idx) => {
    const src = typeof photoEntry === "string" ? photoEntry : photoEntry.src;
    const caption =
      typeof photoEntry === "string"
        ? formatStr(ui.photoCaption, { index: idx + 1 })
        : formatStr(photoEntry.caption || ui.photoCaption, { index: idx + 1 });
    const tag =
      typeof photoEntry === "string"
        ? formatStr(ui.photoTag, { index: idx + 1 })
        : formatStr(photoEntry.tag || ui.photoTag, { index: idx + 1 });

    const slide = document.createElement("div");
    slide.className = "slide-item";
    slide.innerHTML = `
      <div class="memory-frame">
        <img src="${escapeHtml(src)}" alt="${escapeHtml(caption)}" />
        <div class="memory-fallback">
          <span style="font-size:22px;" aria-hidden="true">&#128247;</span>
          <span style="font-size:13.5px;color:var(--text-muted);">${escapeHtml(ui.photoFallbackHint)}</span>
          <code>${escapeHtml(src)}</code>
        </div>
      </div>
      <div class="memory-meta">
        <span class="memory-caption">${escapeHtml(caption)}</span>
        <span class="memory-tag">${escapeHtml(tag)}</span>
      </div>
    `;
    const img = slide.querySelector("img");
    const fallback = slide.querySelector(".memory-fallback");
    img.addEventListener("error", () => {
      img.style.display = "none";
      fallback.classList.add("active");
    });
    track.appendChild(slide);

    const dotBtn = document.createElement("button");
    dotBtn.type = "button";
    dotBtn.className = "slide-dot-btn" + (idx === 0 ? " active" : "");
    dotBtn.setAttribute("role", "tab");
    dotBtn.setAttribute("aria-label", formatStr(ui.slideDotAria, { index: idx + 1, total }));
    dotBtn.setAttribute("aria-selected", String(idx === 0));
    dotBtn.innerHTML = `<span class="slide-dot-visual"></span>`;
    dotBtn.addEventListener("click", () => {
      pauseAuto();
      goTo(idx);
    });
    dotsBox.appendChild(dotBtn);
  });

  function goTo(nextIdx) {
    index = (nextIdx + total) % total;
    const offset = rtl ? index * 100 : -index * 100;
    track.style.transform = `translateX(${offset}%)`;
    countEl.textContent = `${index + 1} / ${total}`;
    const dotBtns = dotsBox.querySelectorAll(".slide-dot-btn");
    dotBtns.forEach((b, i) => {
      const active = i === index;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
  }

  function pauseAuto() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  const prevBtn = $("btn-slide-prev");
  const nextBtn = $("btn-slide-next");
  const onPrev = () => { pauseAuto(); goTo(index - 1); };
  const onNext = () => { pauseAuto(); goTo(index + 1); };

  prevBtn.addEventListener("click", onPrev);
  nextBtn.addEventListener("click", onNext);

  let startX = 0;
  let startY = 0;
  const onTouchStart = (e) => {
    if (!e.touches[0]) return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  };
  const onTouchEnd = (e) => {
    if (!e.changedTouches[0]) return;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 34 && Math.abs(dx) > Math.abs(dy)) {
      pauseAuto();
      const goNext = rtl ? dx > 0 : dx < 0;
      goTo(goNext ? index + 1 : index - 1);
    }
  };

  viewport.addEventListener("touchstart", onTouchStart, { passive: true });
  viewport.addEventListener("touchend", onTouchEnd, { passive: true });

  if (!prefersReducedMotion() && total > 1) {
    autoTimer = setInterval(() => goTo(index + 1), 5000);
  }

  goTo(0);

  state.slideshowCleanup = () => {
    pauseAuto();
    prevBtn.removeEventListener("click", onPrev);
    nextBtn.removeEventListener("click", onNext);
    viewport.removeEventListener("touchstart", onTouchStart);
    viewport.removeEventListener("touchend", onTouchEnd);
  };
}

function startLetterTypewriter() {
  if (state.typewriterCancel) {
    state.typewriterCancel(false);
    state.typewriterCancel = null;
  }

  const letter = getLocaleText().letter || { title: "", paragraphs: [], signOff: "" };
  $("letter-title").textContent = formatStr(letter.title);
  const body = $("letter-body");
  const skipBtn = $("btn-skip-typewriter");
  body.innerHTML = "";

  const segments = [
    ...(letter.paragraphs || []).map((text) => ({ text: formatStr(text), isSign: false })),
    { text: formatStr(letter.signOff), isSign: true }
  ];

  function renderInstant() {
    body.innerHTML = "";
    segments.forEach((seg) => {
      const p = document.createElement("p");
      if (seg.isSign) p.className = "letter-signoff";
      p.textContent = seg.text;
      body.appendChild(p);
    });
    skipBtn.classList.add("hidden");
  }

  if (prefersReducedMotion()) {
    renderInstant();
    return;
  }

  skipBtn.classList.remove("hidden");
  let cancelled = false;
  let timerId = null;
  let segIdx = 0;
  let charIdx = 0;

  const cursor = document.createElement("span");
  cursor.className = "type-cursor";
  cursor.setAttribute("aria-hidden", "true");

  let activeP = document.createElement("p");
  if (segments[0].isSign) activeP.className = "letter-signoff";
  body.appendChild(activeP);
  activeP.appendChild(cursor);

  function step() {
    if (cancelled) return;
    const seg = segments[segIdx];
    if (charIdx < seg.text.length) {
      charIdx++;
      activeP.textContent = seg.text.slice(0, charIdx);
      activeP.appendChild(cursor);
      timerId = setTimeout(step, 18);
    } else if (segIdx < segments.length - 1) {
      segIdx++;
      charIdx = 0;
      activeP = document.createElement("p");
      if (segments[segIdx].isSign) activeP.className = "letter-signoff";
      body.appendChild(activeP);
      activeP.appendChild(cursor);
      timerId = setTimeout(step, 240);
    } else {
      cursor.remove();
      skipBtn.classList.add("hidden");
    }
  }

  timerId = setTimeout(step, 350);

  state.typewriterCancel = (shouldRenderAll = true) => {
    cancelled = true;
    if (timerId) clearTimeout(timerId);
    if (shouldRenderAll) renderInstant();
  };
}

/* =========================================================================
   Canvas Fireworks (respects prefers-reduced-motion)
   ========================================================================= */
function startFireworks() {
  if (state.fireworksCleanup) {
    state.fireworksCleanup();
    state.fireworksCleanup = null;
  }

  const canvas = $("fireworks-canvas");
  const ctx = canvas.getContext("2d");

  if (prefersReducedMotion()) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    return;
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = window.innerWidth;
  let h = window.innerHeight;

  const resize = () => {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();

  const palette = ["#fbbf24", "#f472b6", "#5eead4", "#38bdf8", "#a78bfa", "#ffffff"];
  const rockets = [];
  const sparks = [];
  let rafId = 0;
  let lastTime = performance.now();
  let launchTimer = 0;
  let active = true;

  function launchRocket() {
    const startX = w * (0.15 + Math.random() * 0.7);
    const targetY = h * (0.14 + Math.random() * 0.34);
    rockets.push({
      x: startX,
      y: h + 8,
      vx: (Math.random() - 0.5) * 65,
      vy: -(390 + Math.random() * 140),
      targetY,
      color: palette[Math.floor(Math.random() * palette.length)],
      trail: []
    });
  }

  function burst(x, y, baseColor) {
    const count = 40;
    const altColor = palette[Math.floor(Math.random() * palette.length)];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
      const speed = 75 + Math.random() * 155;
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: i % 3 === 0 ? altColor : baseColor,
        life: 1,
        decay: 0.55 + Math.random() * 0.45,
        size: 1.7 + Math.random() * 1.4,
        trail: []
      });
    }
  }

  launchRocket();
  const t1 = setTimeout(() => { if (active) launchRocket(); }, 280);
  const t2 = setTimeout(() => { if (active) launchRocket(); }, 580);
  state.timers.push(t1, t2);

  function tick(now) {
    if (!active) return;
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    ctx.clearRect(0, 0, w, h);

    launchTimer += dt;
    if (launchTimer >= 1.35) {
      launchTimer = 0;
      if (rockets.length < 3) launchRocket();
    }

    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.trail.push({ x: r.x, y: r.y });
      if (r.trail.length > 6) r.trail.shift();

      r.x += r.vx * dt;
      r.y += r.vy * dt;
      r.vy += 120 * dt;

      for (let t = 0; t < r.trail.length; t++) {
        const pt = r.trail[t];
        ctx.save();
        ctx.globalAlpha = ((t + 1) / r.trail.length) * 0.7;
        ctx.fillStyle = r.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.save();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(r.x, r.y, 2.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (r.y <= r.targetY || r.vy >= -30) {
        burst(r.x, r.y, r.color);
        rockets.splice(i, 1);
      }
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.trail.push({ x: s.x, y: s.y });
      if (s.trail.length > 4) s.trail.shift();

      s.vx *= Math.pow(0.28, dt);
      s.vy *= Math.pow(0.32, dt);
      s.vy += 125 * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.life -= s.decay * dt;

      if (s.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }

      if (s.trail.length > 1) {
        ctx.save();
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.size;
        ctx.lineCap = "round";
        ctx.globalAlpha = Math.max(0, s.life * 0.55);
        ctx.beginPath();
        ctx.moveTo(s.trail[0].x, s.trail[0].y);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
        ctx.restore();
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, s.life);
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    rafId = requestAnimationFrame(tick);
  }

  rafId = requestAnimationFrame(tick);
  window.addEventListener("resize", resize);

  state.fireworksCleanup = (extraBurst = false) => {
    if (extraBurst) {
      launchRocket();
      setTimeout(() => { if (active) launchRocket(); }, 220);
      return;
    }
    active = false;
    cancelAnimationFrame(rafId);
    window.removeEventListener("resize", resize);
    ctx.clearRect(0, 0, w, h);
  };
}

/* =========================================================================
   App Initialization & Event Bindings
   ========================================================================= */
function setLanguage(lang) {
  const available = getAvailableLanguages();
  if (!available.includes(lang) || state.language === lang) return;

  state.language = lang;
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch (_) {}

  applyLanguageChrome();
  updateLanguageSwitcherState();
  if (musicEngine.isPlaying || musicEngine.userMuted) {
    musicEngine.updateButton();
  }

  if (state.currentScreen === "screen-update") {
    const ui = getUi();
    $("update-heading").textContent = formatStr(ui.updateHeading);
    $("update-subtitle").textContent = formatStr(ui.updateSubtitle);
    $("update-eyebrow").textContent = state.updateStalled ? ui.updateStalledEyebrow : ui.updateEyebrow;
    if (state.updateDone) {
      $("progress-status").textContent = formatStr(ui.updateRetryFailed);
    } else if (state.updateStalled) {
      $("progress-status").textContent = ui.updateStalledStatus;
    } else {
      $("progress-status").textContent = ui.updateConnecting;
    }
  }
}

function updateLanguageSwitcherState() {
  const switcher = $("lang-switcher");
  if (!switcher) return;
  const active = getLang();
  switcher.querySelectorAll(".lang-btn").forEach((btn) => {
    const isCurrent = btn.dataset.lang === active;
    btn.classList.toggle("active", isCurrent);
    btn.setAttribute("aria-pressed", String(isCurrent));
  });
}

function renderLanguageSwitcher() {
  const switcher = $("lang-switcher");
  if (!switcher) return;
  const available = getAvailableLanguages();
  switcher.innerHTML = "";

  if (available.length <= 1) {
    switcher.classList.add("hidden");
    return;
  }

  switcher.classList.remove("hidden");
  available.forEach((code) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "lang-btn";
    btn.dataset.lang = code;
    btn.textContent = code.toUpperCase();
    btn.addEventListener("click", () => setLanguage(code));
    switcher.appendChild(btn);
  });

  updateLanguageSwitcherState();
}

function initApp() {
  initLanguage();
  renderLanguageSwitcher();
  applyLanguageChrome();
  setupFirstTapMusic();

  $("btn-music-toggle").addEventListener("click", () => {
    musicEngine.toggle();
  });

  $("btn-start-patching").addEventListener("click", initLevel1);
  $("btn-bug-fixed-continue").addEventListener("click", proceedFromBugFixed);

  $("btn-l1-next").addEventListener("click", () => {
    const ui = getUi();
    const questions = getLocaleText().questions || [];
    if (state.quizIndex < questions.length - 1) {
      state.quizIndex++;
      renderQuizQuestion();
    } else {
      showBugFixed(1, ui.quizPassedSub, initLevel2);
    }
  });

  $("btn-toggle-pass").addEventListener("click", () => {
    const ui = getUi();
    const input = $("pass-input");
    const isPass = input.type === "password";
    input.type = isPass ? "text" : "password";
    $("btn-toggle-pass").textContent = isPass ? ui.passHide : ui.passShow;
  });

  $("pass-form").addEventListener("submit", handlePasswordSubmit);

  $("btn-skip-typewriter").addEventListener("click", () => {
    if (state.typewriterCancel) state.typewriterCancel(true);
  });

  $("btn-replay").addEventListener("click", () => {
    runFakeUpdateSequence();
  });

  runFakeUpdateSequence();
}

document.addEventListener("DOMContentLoaded", initApp);
