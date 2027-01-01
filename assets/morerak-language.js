const translations = {
  en: {
    language: "Language",
    navigation: "Apps",
    apps: "MoreRak apps",
    description: "Meet MoreRak’s everyday apps: ViewSide Link, FindArrow, and Memosy.",
    tagline: "Crafting Utility and Delight for Your Daily Life",
    workoutAlt: "A phone behind a person doing a squat streams their form to a second phone in front.",
    viewside: "Live camera viewing and file sharing.",
    findarrow: "Find your mouse pointer on Windows.",
    memosy: "Quick notes and to-dos.",
  },
  ar: {
    language: "اللغة",
    navigation: "التطبيقات",
    apps: "تطبيقات MoreRak",
    description: "تعرّف على تطبيقات MoreRak للاستخدام اليومي: ViewSide Link وFindArrow وMemosy.",
    tagline: "نصنع أدوات مفيدة تضيف البهجة إلى حياتك اليومية",
    workoutAlt: "يبث هاتف خلف شخص يؤدي تمرين القرفصاء وضعية التمرين مباشرة إلى هاتف آخر أمامه.",
    viewside: "عرض مباشر للكاميرا ومشاركة الملفات.",
    findarrow: "اعثر على مؤشر الفأرة في ويندوز.",
    memosy: "ملاحظات سريعة وقوائم مهام.",
  },
  de: {
    language: "Sprache",
    navigation: "Apps",
    apps: "MoreRak-Apps",
    description: "Entdecke die MoreRak-Apps für den Alltag: ViewSide Link, FindArrow und Memosy.",
    tagline: "Wir entwickeln praktische Apps, die deinen Alltag bereichern",
    workoutAlt: "Ein Smartphone hinter einer Person überträgt ihre Kniebeuge live auf ein zweites Smartphone vor ihr.",
    viewside: "Live-Kamerabild ansehen und Dateien teilen.",
    findarrow: "Finde deinen Mauszeiger unter Windows.",
    memosy: "Schnelle Notizen und Aufgabenlisten.",
  },
  es: {
    language: "Idioma",
    navigation: "Aplicaciones",
    apps: "Aplicaciones de MoreRak",
    description: "Descubre las aplicaciones de MoreRak para el día a día: ViewSide Link, FindArrow y Memosy.",
    tagline: "Creamos herramientas útiles que alegran tu día a día",
    workoutAlt: "Un teléfono detrás de una persona que hace una sentadilla transmite su postura en directo a otro situado delante.",
    viewside: "Ve la cámara en directo y comparte archivos.",
    findarrow: "Encuentra el puntero del ratón en Windows.",
    memosy: "Notas rápidas y listas de tareas.",
  },
  fr: {
    language: "Langue",
    navigation: "Applications",
    apps: "Applications MoreRak",
    description: "Découvrez les applications MoreRak pour le quotidien : ViewSide Link, FindArrow et Memosy.",
    tagline: "Nous créons des outils utiles qui égayent votre quotidien",
    workoutAlt: "Un téléphone placé derrière une personne qui fait un squat transmet sa posture en direct sur un second téléphone placé devant elle.",
    viewside: "Visualisez la caméra en direct et partagez des fichiers.",
    findarrow: "Retrouvez le pointeur de votre souris sous Windows.",
    memosy: "Notes rapides et listes de tâches.",
  },
  ja: {
    language: "言語",
    navigation: "アプリ",
    apps: "MoreRakのアプリ",
    description: "毎日に役立つMoreRakのアプリ、ViewSide Link、FindArrow、Memosyをご紹介します。",
    tagline: "毎日をもっと便利に、もっと楽しく",
    workoutAlt: "スクワットをする人の後ろに置いたスマートフォンが、前にあるもう一台へフォームをライブ配信しています。",
    viewside: "カメラ映像のライブ表示とファイル共有。",
    findarrow: "Windowsでマウスポインターを見つける。",
    memosy: "すぐに書けるメモとToDoリスト。",
  },
  ko: {
    language: "언어",
    navigation: "앱",
    apps: "MoreRak 앱",
    description: "일상에 편리함을 더하는 MoreRak의 앱, ViewSide Link, FindArrow, Memosy를 만나보세요.",
    tagline: "일상에 편리함과 즐거움을 더하는 도구를 만듭니다",
    workoutAlt: "스쿼트하는 사람의 뒤에 놓인 스마트폰이 운동 자세를 촬영해 앞쪽 스마트폰으로 실시간 전송합니다.",
    viewside: "실시간 카메라 화면 보기와 파일 공유.",
    findarrow: "Windows에서 마우스 포인터를 빠르게 찾기.",
    memosy: "빠른 메모와 할 일 관리.",
  },
};

const languageSelect = document.getElementById("site-language");
const storageKey = "morerak_home_language";

function detectLanguage() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (Object.hasOwn(translations, saved)) return saved;
  } catch {
    // Browser language also works when storage is unavailable.
  }

  const preferences = navigator.languages?.length ? navigator.languages : [navigator.language];
  return preferences
    .map(locale => locale?.toLowerCase().split("-")[0])
    .find(language => Object.hasOwn(translations, language)) ?? "en";
}

function applyLanguage(language) {
  const copy = translations[language];
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.title = `MoreRak — ${copy.tagline}`;
  document.querySelector('meta[name="description"]').content = copy.description;
  document.querySelector('meta[property="og:description"]').content = copy.tagline;
  document.querySelectorAll("[data-copy]").forEach(element => {
    element.textContent = copy[element.dataset.copy];
  });
  document.querySelectorAll("[data-label]").forEach(element => {
    element.setAttribute("aria-label", copy[element.dataset.label]);
  });
  document.querySelector(".hero-art img").alt = copy.workoutAlt;
  languageSelect.value = language;
  languageSelect.setAttribute("aria-label", copy.language);
}

applyLanguage(detectLanguage());
languageSelect.hidden = false;

languageSelect.addEventListener("change", () => {
  applyLanguage(languageSelect.value);
  try {
    localStorage.setItem(storageKey, languageSelect.value);
  } catch {
    // The current selection still applies when storage is unavailable.
  }
});

if (/^ko\b/i.test(navigator.language)) {
  document.getElementById("viewside-app-store").href =
    "https://apps.apple.com/kr/app/viewon-link/id6787559105";
}
