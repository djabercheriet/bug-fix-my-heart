/* =========================================================================
   Personal Configuration — Edit everything here before sharing!
   ========================================================================= */
const CONFIG = {
  // Basic details (supports {herName}, {yourName}, and {age} placeholders in text)
  herName: "Alex",
  yourName: "Sam",
  age: 24,

  // Available languages shown in the switcher ("en", "fr", "ar")
  languages: ["ar", "fr", "en"],

  // Default language if no saved choice exists (or when a text block is missing)
  defaultLanguage: "en",

  // Accepted password answers (case-insensitive, supports Arabic & Western digits)
  password: ["14022024"],

  // Memory photos (plain file paths)
  photos: [
    "assets/photos/placeholder-1.png",
    "assets/photos/placeholder-2.png",
    "assets/photos/placeholder-3.png"
  ],

  // Optional background music path (e.g. "assets/music/song.mp3"), or "" for built-in synth
  music: "",

  // Per-language personal content
  text: {
    en: {
      // Level 1: 3-question memory quiz
      questions: [
        {
          question: "Where did we share our favorite coffee or unforgettable meal?",
          options: [
            "By the waterfront",
            "Our favorite corner cafe",
            "At the downtown bistro",
            "On a late-night drive"
          ],
          correctIndex: 1,
          wrongMessages: [
            "Wait... did you go there without me? Try again!",
            null,
            "Bold guess, but nope! Hint: somewhere cozy.",
            "Nope! Both my memory and my appetite say otherwise."
          ],
          reaction: "Memory verified! You're still undefeated."
        },
        {
          question: "Where did we first meet?",
          options: [
            "At a friend's gathering",
            "At university",
            "At a coffee shop",
            "At the bookstore"
          ],
          correctIndex: 0,
          wrongMessages: [
            null,
            "Who are you and what have you done with my favorite person?",
            "Close-ish if we squint! Try another option.",
            "Not even at 2 AM would you pick this one!"
          ],
          reaction: "Check passed! Never doubted you for a second."
        },
        {
          question: "What is my favorite thing about you?",
          options: [
            "Your smile",
            "Your sense of humor",
            "Your kind heart",
            "Everything about you"
          ],
          correctIndex: 2,
          wrongMessages: [
            "Definitely top tier, but not the answer for this bug!",
            "Are you just tapping buttons to read these messages?",
            null,
            "Nice try, though you're not wrong!"
          ],
          reaction: "All three memory blocks verified!"
        }
      ],

      // Level 2: 6 short reasons revealed as hearts are caught
      reasons: [
        "The way your laugh can fix my entire day in an instant.",
        "How you turn ordinary errands into my favorite adventures.",
        "Your kindness to everyone around you, even on tired days.",
        "Your little happy dance whenever good food arrives.",
        "The quiet peace of just being right next to you.",
        "Everything you are at {age} — endlessly lucky to love you."
      ],

      // Level 3: Password prompt & hint (hint unlocks after 2 wrong tries)
      passwordPrompt:
        "Enter our special date (DDMMYYYY) to unlock v{age}.0.",
      hint: "Our anniversary date in DDMMYYYY format (e.g. Valentine's Day 2024).",

      // Finale screen
      finaleTitle: "Happy Birthday, {herName}!",
      finaleSubtitle:
        "Version {age}.0 installed successfully. All bugs fixed and every system is celebrating you today.",
      changelog: [
        { tag: "NEW", text: "Unlocked 365 days of adventures, calm mornings, and good times." },
        { tag: "FIX", text: "Cleared all leftover stress from the previous version." },
        { tag: "BOOST", text: "Increased luck, laughter, and happy plans by 240%." }
      ],

      // Love letter (typewriter effect)
      letter: {
        title: "Release Notes for Year {age}",
        paragraphs: [
          "Happy Birthday, {herName}! Watching you grow, laugh, and take on everything this past year has been my favorite thing to witness.",
          "Thank you for every long conversation, every shared song, and for making ordinary days feel like memories worth keeping.",
          "May version {age}.0 bring you bold adventures, quiet mornings, and everything your heart has been wishing for."
        ],
        signOff: "With all my love, {yourName}"
      }
    },

    ar: {
      // المستوى الأول: اختبار من 3 أسئلة
      questions: [
        {
          question: "أين تناولنا ألذ قهوة أو وجبة لا تُنسى معاً؟",
          options: [
            "على الكورنيش",
            "مقهانا المفضل في الزاوية",
            "مطعم وسط المدينة",
            "في جولة مسائية بالسيارة"
          ],
          correctIndex: 1,
          wrongMessages: [
            "لحظة... هل ذهبتِ إلى هناك بدوني؟ حاولي مجدداً!",
            null,
            "تخمين جريء لكن خطأ! تلميح: مكان دافئ وهادئ.",
            "لا! ذاكرتي ومعدتي تتذكران مكاناً آخر تماماً."
          ],
          reaction: "تم التحقق من الذاكرة! ما زلتِ متفوّقة."
        },
        {
          question: "أين كان أول لقاء بيننا؟",
          options: [
            "في تجمع للأصدقاء",
            "في الجامعة",
            "في المقهى",
            "في المكتبة"
          ],
          correctIndex: 0,
          wrongMessages: [
            null,
            "من أنتِ وماذا فعلتِ بشخصيتي المفضلة؟",
            "قريب نوعاً ما لو أغمضنا أعيننا! جربي خياراً آخر.",
            "حتى في الثانية فجراً لن تختاري هذا الخيار!"
          ],
          reaction: "اجتزتِ الفحص بنجاح! لم أشك بكِ لحظة."
        },
        {
          question: "ما أكثر شيء أحبه فيكِ؟",
          options: [
            "ابتسامتكِ",
            "روحكِ المرحة",
            "قلبكِ الطيب",
            "كل ما فيكِ"
          ],
          correctIndex: 2,
          wrongMessages: [
            "جميلة فعلاً، لكنها ليست إجابة هذا الخطأ!",
            "هل تضغطين الأزرار فقط لتقرئي هذه الرسائل الطريفة؟",
            null,
            "محاولة لطيفة، وأنتِ لستِ مخطئة تماماً!"
          ],
          reaction: "تم التحقق من كل كتل الذاكرة الثلاث!"
        }
      ],

      // المستوى الثاني: 6 أسباب قصيرة تظهر أثناء التقاط القلوب
      reasons: [
        "الطريقة التي تُصلح بها ضحكتكِ يومي كله فوراً.",
        "كيف تحوّلين أبسط المشاوير اليومية إلى مغامرة جميلة.",
        "طيبتكِ مع كل من حولكِ حتى عندما تكونين متعبة.",
        "رقصتكِ الصغيرة السعيدة عندما يصل الطعام اللذيذ.",
        "الشعور بالطمأنينة والراحة لمجرّد وجودي بجانبكِ.",
        "كل ما أنتِ عليه في عامكِ الـ {age} — محظوظ جداً بحبكِ."
      ],

      // المستوى الثالث: سؤال وتلميح كلمة السر (يظهر التلميح بعد محاولتين خاطئتين)
      passwordPrompt:
        "أدخلي تاريخنا المميز (DDMMYYYY) لفتح الإصدار {age}.0.",
      hint: "تاريخ مناسبتنا الخاصة بصيغة يوم/شهر/سنة بدون فواصل (مثال: 14022024).",

      // شاشة الخاتمة
      finaleTitle: "كل عام وأنتِ بخير يا {herName}!",
      finaleSubtitle:
        "تم تثبيت الإصدار {age}.0 بنجاح. أُصلحت جميع الأخطاء وكل الأنظمة تحتفل بكِ اليوم.",
      changelog: [
        { tag: "جديد", text: "فتح 365 يوماً مليئة بالمغامرات والهدوء والأوقات الجميلة." },
        { tag: "إصلاح", text: "إزالة كل الطاقة السلبية المتبقية من الإصدار السابق." },
        { tag: "تحسين", text: "رفع نسبة الحظ والضحك والخطط السعيدة بنسبة 240%." }
      ],

      // الرسالة بتأثير الآلة الكاتبة
      letter: {
        title: "رسالة لعامكِ الـ {age}",
        paragraphs: [
          "كل عام وأنتِ بألف خير يا {herName}! رؤيتكِ تكبرين، وتضحكين، وتتجاوزين كل التحديات في العام الماضي كانت أجمل ما شاهدته.",
          "شكراً لكِ على كل حديث طويل، وكل أغنية شاركناها، وعلى جعل الأيام العادية تبدو وكأنها ذكرى تستحق البقاء.",
          "أتمنى أن يحمل لكِ الإصدار {age}.0 مغامرات جريئة، وصباحات هادئة، وكل ما تتمنينه من قلبكِ."
        ],
        signOff: "مع كل الحب، {yourName}"
      }
    },

    fr: {
      // Niveau 1 : quiz mémoire en 3 questions
      questions: [
        {
          question: "Où avons-nous partagé notre meilleur café ou un repas inoubliable ?",
          options: [
            "Au bord de l'eau",
            "Notre café préféré du coin",
            "Au bistro du centre-ville",
            "Lors d'une balade nocturne en voiture"
          ],
          correctIndex: 1,
          wrongMessages: [
            "Attends... tu y es allée sans moi ? Réessaie !",
            null,
            "Joli pari, mais non ! Indice : un endroit cosy.",
            "Non ! Ma mémoire et mon appétit disent tout le contraire."
          ],
          reaction: "Mémoire vérifiée ! Tu es toujours imbattable."
        },
        {
          question: "Où nous sommes-nous rencontrés pour la première fois ?",
          options: [
            "Chez des amis",
            "À l'université",
            "Dans un café",
            "À la librairie"
          ],
          correctIndex: 0,
          wrongMessages: [
            null,
            "Qui es-tu et qu'as-tu fait de ma personne préférée ?",
            "Presque, si on plisse un peu les yeux ! Essaie une autre option.",
            "Même à 2 h du matin tu ne choisirais pas ça !"
          ],
          reaction: "Vérification réussie ! Je n'ai pas douté une seconde."
        },
        {
          question: "Quelle est la chose que je préfère chez toi ?",
          options: [
            "Ton sourire",
            "Ton sens de l'humour",
            "Ton grand cœur",
            "Tout chez toi"
          ],
          correctIndex: 2,
          wrongMessages: [
            "Carrément génial, mais ce n'est pas la réponse pour ce bug !",
            "Tu appuies sur les boutons juste pour lire ces messages ?",
            null,
            "Bien tenté, même si tu n'as pas tout à fait tort !"
          ],
          reaction: "Les trois blocs mémoire sont validés !"
        }
      ],

      // Niveau 2 : 6 raisons révélées en attrapant les cœurs
      reasons: [
        "La façon dont ton rire répare toute ma journée en un instant.",
        "Comment tu transformes de simples courses en mes aventures préférées.",
        "Ta gentillesse envers tout le monde, même les jours de fatigue.",
        "Ta petite danse de joie dès qu'un bon plat arrive.",
        "La douce sérénité d'être simplement tout près de toi.",
        "Tout ce que tu es à {age} ans — infiniment chanceux de t'aimer."
      ],

      // Niveau 3 : invite et indice du mot de passe (l'indice s'ouvre après 2 erreurs)
      passwordPrompt:
        "Entre notre date spéciale (JJMMAAAA) pour déverrouiller la v{age}.0.",
      hint: "Notre date anniversaire au format JJMMAAAA (ex. la Saint-Valentin 2024).",

      // Écran final
      finaleTitle: "Joyeux anniversaire, {herName} !",
      finaleSubtitle:
        "Version {age}.0 installée avec succès. Tous les bugs sont corrigés et tout le système te célèbre aujourd'hui.",
      changelog: [
        { tag: "NOUVEAU", text: "Déblocage de 365 jours d'aventures, de matins calmes et de beaux moments." },
        { tag: "CORRECTIF", text: "Suppression de tout le stress restant de la version précédente." },
        { tag: "BOOST", text: "Chance, rires et jolis projets augmentés de 240 %." }
      ],

      // Lettre d'amour (effet machine à écrire)
      letter: {
        title: "Notes de version pour tes {age} ans",
        paragraphs: [
          "Joyeux anniversaire, {herName} ! Te voir grandir, rire et relever tous les défis de cette année a été ma plus belle joie.",
          "Merci pour chaque longue conversation, chaque chanson partagée et pour transformer les jours ordinaires en souvenirs précieux.",
          "Que cette version {age}.0 t'apporte de belles aventures, des matins paisibles et tout ce que ton cœur souhaite."
        ],
        signOff: "Avec tout mon amour, {yourName}"
      }
    }
  }
};
