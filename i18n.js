(() => {
  "use strict";

  const STORAGE_KEY = "mermer-language";
  const supportedLanguages = new Set(["az", "ru"]);

  const copy = {
    az: {
      common: {
        contact: "Əlaqə",
        languageLabel: "Dil seçimi",
        close: "Bağla",
        closeLabel: "Şəkli bağla",
        previousLabel: "Əvvəlki şəkil",
        nextLabel: "Növbəti şəkil",
        expand: "Böyüt",
        expandSuffix: "şəklini böyüt",
        galleryLabel: "İşlər qalereyası",
      },
      home: {
        title: "Mərmər və Qranit Bakı | Pilləkən, Döşəmə və Mozaika | Mərmər Art",
        description: "Bakıda mərmər, qranit, pilləkən, döşəmə, mozaika və fərdi təbii daş işləri. Mərmər Art layihələrinə və portfolio nümunələrinə baxın.",
        eyebrow: "Mərmər və qranit · Bakı",
        hero: "Zamanla formalaşan.<br />Zövqlə seçilən.",
        scroll: "Aşağı sürüşdürün",
        philosophyIndex: "01 / Material",
        philosophyTitle: "Heç bir səth<br />eyni hekayəni danışmır.",
        philosophyOne: "Təbii daş təzyiqin, hərəkətin və zamanın izlərini daşıyır. Onun xarakteri ton keçidlərində, gözlənilməz damarlarda və hər parçanı bənzərsiz edən mineral detallarda yaşayır.",
        philosophyTwo: "Biz miqyasa, tarazlığa və daşın yerləşəcəyi məkanla münasibətinə diqqətlə yanaşırıq — materialın özünü önə çıxarırıq.",
        collectionIndex: "02 / Kolleksiya",
        collectionTitle: "Seçilmiş səthlər",
        specimens: [
          ["Daş mozaika", "Fərdi kəsim / Dekorativ naxış"],
          ["Təbii daş palitrası", "Mərmər / Qranit / Mozaika"],
          ["İnteryer həlləri", "Döşəmə / Kamin / Fərdi detallar"],
          ["Dekorativ interyer", "Divar / Döşəmə / Mozaika"],
        ],
        worksIndex: "03 / İşlərimiz",
        worksTitle: "Seçilmiş işlərimiz",
        worksIntro: "Fərdi pilləkənlərdən interyer detallarına qədər — daşın xarakterini məkanın memarlığı ilə birləşdiririk.",
        scrollWorks: "Sağa və sola sürüşdürün",
        previousWorks: "Əvvəlki şəkillər",
        nextWorks: "Sonrakı şəkillər",
        seeAll: "Bütün işlərə bax",
        visionIndex: "04 / Baxış",
        quote: "“Material son toxunuş deyil.<br />Məkan məhz ondan başlayır.”",
        contactIndex: "05 / Əlaqə",
        contactKicker: "Söhbətə başlayaq",
        contactTitle: "Mərmərə zəng edin",
        hours: "İş saatları",
      },
      works: {
        title: "Mərmər İşləri Bakı | Portfolio | Mərmər Art",
        description: "Bakıda tamamlanmış mərmər, qranit, daş pilləkən, döşəmə, eksteryer və interyer layihələrindən seçilmiş portfolio.",
        back: "← Ana səhifəyə qayıt",
        index: "İşlərimiz / Portfolio",
        heading: "Seçilmiş işlərimiz",
        intro: "Pilləkən, döşəmə, eksteryer və fərdi interyer detalları üzrə tamamlanmış işlərimizdən seçmələr. Böyütmək üçün istənilən şəkilə klikləyin.",
        question: "Layihəniz var?",
        contactLink: "Əlaqə saxlayın →",
      },
    },
    ru: {
      common: {
        contact: "Контакты",
        languageLabel: "Выбор языка",
        close: "Закрыть",
        closeLabel: "Закрыть изображение",
        previousLabel: "Предыдущее изображение",
        nextLabel: "Следующее изображение",
        expand: "Открыть",
        expandSuffix: "— открыть изображение",
        galleryLabel: "Галерея работ",
      },
      home: {
        title: "Мрамор и гранит в Баку | Лестницы, полы и мозаика | Mərmər Art",
        description: "Мрамор, гранит, каменные лестницы, полы, мозаика и индивидуальные изделия из натурального камня в Баку. Работы Mərmər Art.",
        eyebrow: "Мрамор и гранит · Баку",
        hero: "Создано временем.<br />Выбрано со вкусом.",
        scroll: "Листайте вниз",
        philosophyIndex: "01 / Материал",
        philosophyTitle: "Каждая поверхность<br />рассказывает свою историю.",
        philosophyOne: "Натуральный камень хранит следы давления, движения и времени. Его характер раскрывается в переходах оттенков, неожиданных прожилках и минеральных деталях, делающих каждый фрагмент уникальным.",
        philosophyTwo: "Мы внимательно относимся к масштабу, балансу и связи камня с пространством, чтобы главным оставался сам материал.",
        collectionIndex: "02 / Коллекция",
        collectionTitle: "Избранные поверхности",
        specimens: [
          ["Каменная мозаика", "Индивидуальная резка / Декоративный узор"],
          ["Палитра натурального камня", "Мрамор / Гранит / Мозаика"],
          ["Интерьерные решения", "Пол / Камин / Индивидуальные детали"],
          ["Декоративный интерьер", "Стены / Пол / Мозаика"],
        ],
        worksIndex: "03 / Наши работы",
        worksTitle: "Избранные работы",
        worksIntro: "От индивидуальных лестниц до деталей интерьера — мы соединяем характер камня с архитектурой пространства.",
        scrollWorks: "Листайте вправо и влево",
        previousWorks: "Предыдущие изображения",
        nextWorks: "Следующие изображения",
        seeAll: "Смотреть все работы",
        visionIndex: "04 / Подход",
        quote: "«Материал — не последний штрих.<br />Именно с него начинается пространство.»",
        contactIndex: "05 / Контакты",
        contactKicker: "Давайте обсудим проект",
        contactTitle: "Позвонить Mərmər",
        hours: "Часы работы",
      },
      works: {
        title: "Работы из мрамора в Баку | Портфолио | Mərmər Art",
        description: "Портфолио выполненных в Баку проектов из мрамора и гранита: лестницы, полы, экстерьеры и детали интерьера.",
        back: "← Вернуться на главную",
        index: "Наши работы / Портфолио",
        heading: "Избранные работы",
        intro: "Подборка выполненных нами лестниц, полов, экстерьеров и индивидуальных деталей интерьера. Нажмите на фотографию, чтобы увеличить её.",
        question: "Есть проект?",
        contactLink: "Связаться с нами →",
      },
    },
  };

  const russianWorks = {
    "work-01.jpg": ["Каменные раковины", "Деталь интерьера"],
    "work-02.jpg": ["Гранитные наружные ступени", "Экстерьер"],
    "work-03.jpg": ["Изогнутые входные ступени", "Экстерьер"],
    "work-04.jpg": ["Лестница из тёмного камня", "Интерьер"],
    "work-05.jpg": ["Круглая тёмная лестница", "Индивидуальная работа"],
    "work-06.jpg": ["Минималистичная чёрная лестница", "Современный интерьер"],
    "work-07.jpg": ["Чёрно-белая лестница", "Двухцветный камень"],
    "work-08.jpg": ["Контрастная лестничная площадка", "Интерьер"],
    "work-09.jpg": ["Консольная лестница", "Индивидуальная лестница"],
    "work-10.jpg": ["Классическая изогнутая лестница", "Натуральный камень"],
    "work-11.jpg": ["Лестница из оникса с подсветкой", "Подсветка"],
    "work-12.jpg": ["Декоративная лестница с подсветкой", "Декоративная лестница"],
    "work-13.jpg": ["Светлая лестница для дома", "Жилой интерьер"],
    "work-14.jpg": ["Каменные ступени с узором", "Обработка камня"],
    "work-15.jpg": ["Вход из красного гранита", "Экстерьер"],
    "work-16.jpg": ["Лестница из гранита и стекла", "Современный интерьер"],
    "work-17.jpg": ["Двухцветная изогнутая лестница", "Индивидуальная лестница"],
    "work-18.jpg": ["Двухцветная прямая лестница", "Интерьер"],
    "work-19.jpg": ["Серо-чёрная лестница", "Каменная облицовка"],
    "work-20.jpg": ["Лестница для узкого пространства", "Индивидуальное решение"],
    "work-21.jpg": ["Ступени из чёрного и серого камня", "Каменная облицовка"],
    "work-22.jpg": ["Лестница из тёмного мрамора", "Жилой интерьер"],
    "work-23.jpg": ["Лестница скульптурной формы", "Индивидуальная работа"],
    "work-24.jpg": ["Винтовая лестница из белого мрамора", "Натуральный мрамор"],
    "work-25.jpg": ["Белая лестница с чёрными полосами", "Контрастный дизайн"],
    "work-26.jpg": ["Ступени из коричневого камня", "Каменная облицовка"],
    "work-27.jpg": ["Основание двухцветной изогнутой лестницы", "Индивидуальная работа"],
    "work-28.jpg": ["Каменная лестница с LED-подсветкой", "Подсветка"],
    "work-29.jpg": ["Угловая лестница из тёмного камня", "Современный интерьер"],
    "work-30.jpg": ["Решение для лестницы и пола", "Комплексная облицовка"],
    "work-31.jpg": ["Мраморная стена и лестница", "Интерьер"],
    "work-32.jpg": ["Лестница из полированного тёмного камня", "Каменная облицовка"],
    "work-33.jpg": ["Фронтальная чёрно-белая лестница", "Контрастный дизайн"],
    "work-34.jpg": ["Винтовая лестница из белого мрамора", "Индивидуальная лестница"],
    "work-35.jpg": ["Ступени из серого и чёрного камня", "Обработка камня"],
    "work-36.jpg": ["Симметричная чёрно-белая лестница", "Интерьер"],
    "work-37.jpg": ["Чёрно-белая лестничная площадка", "Интерьер"],
    "work-38.jpg": ["Плиты из натурального камня", "Выбор материала"],
    "work-39.jpg": ["Коллекция мраморных плит", "Выбор материала"],
    "work-40.jpg": ["Склад и зона выбора камня", "Коллекция камня"],
  };

  function getStoredLanguage() {
    const requested = new URLSearchParams(window.location.search).get("lang");
    if (supportedLanguages.has(requested)) return requested;
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return supportedLanguages.has(stored) ? stored : "az";
    } catch {
      return "az";
    }
  }

  let currentLanguage = getStoredLanguage();

  const setText = (selector, value) => {
    const element = document.querySelector(selector);
    if (element && value !== undefined) element.textContent = value;
  };

  const setHtml = (selector, value) => {
    const element = document.querySelector(selector);
    if (element && value !== undefined) element.innerHTML = value;
  };

  const setAttribute = (selector, attribute, value) => {
    const element = document.querySelector(selector);
    if (element && value !== undefined) element.setAttribute(attribute, value);
  };

  const setMetaContent = (selector, value) => setAttribute(selector, "content", value);

  function applyCommon(language) {
    const common = copy[language].common;
    setText(".header-phone", common.contact);
    setAttribute(".header-phones", "aria-label", common.contact);
    setAttribute(".language-switcher", "aria-label", common.languageLabel);
    setText(".lightbox-close", common.close);
    setAttribute(".lightbox-close", "aria-label", common.closeLabel);
    setAttribute(".lightbox-prev", "aria-label", common.previousLabel);
    setAttribute(".lightbox-next", "aria-label", common.nextLabel);

    document.querySelectorAll("[data-language]").forEach((button) => {
      if (button.dataset.language === language) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
    });
  }

  function applyHome(language) {
    const home = copy[language].home;
    document.title = home.title;
    setAttribute('meta[name="description"]', "content", home.description);
    setText(".eyebrow", home.eyebrow);
    setHtml("#hero-title", home.hero);
    const scrollCue = document.querySelector(".scroll-cue");
    if (scrollCue) scrollCue.lastChild.textContent = home.scroll;
    setText(".philosophy > .section-index", home.philosophyIndex);
    setHtml("#philosophy-title", home.philosophyTitle);
    const bodyParagraphs = document.querySelectorAll(".body-copy p");
    if (bodyParagraphs[0]) bodyParagraphs[0].textContent = home.philosophyOne;
    if (bodyParagraphs[1]) bodyParagraphs[1].textContent = home.philosophyTwo;
    setText(".collection-heading .section-index", home.collectionIndex);
    setText("#collection-title", home.collectionTitle);
    document.querySelectorAll(".specimen").forEach((specimen, index) => {
      const specimenCopy = home.specimens[index];
      if (!specimenCopy) return;
      const title = specimen.querySelector("h3");
      const detail = specimen.querySelector("figcaption p");
      if (title) title.textContent = specimenCopy[0];
      if (detail) detail.textContent = specimenCopy[1];
    });
    setText(".works > .section-index", home.worksIndex);
    setText("#works-title", home.worksTitle);
    setText(".works-intro", home.worksIntro);
    setText(".works-carousel-controls > span", home.scrollWorks);
    setAttribute('[data-work-scroll="-1"]', "aria-label", home.previousWorks);
    setAttribute('[data-work-scroll="1"]', "aria-label", home.nextWorks);
    const allWorksLink = document.querySelector(".works-more-link");
    if (allWorksLink) {
      allWorksLink.firstChild.textContent = `${home.seeAll} `;
      allWorksLink.href = language === "ru" ? "works.html?lang=ru" : "works.html";
    }
    setText(".pull-quote .section-index", home.visionIndex);
    setHtml(".pull-quote blockquote", home.quote);
    setText(".contact .section-index", home.contactIndex);
    setText(".contact-kicker", home.contactKicker);
    setText("#contact-title", home.contactTitle);
    setText(".hours span", home.hours);
  }

  function applyWorksPage(language) {
    const works = copy[language].works;
    document.title = works.title;
    setAttribute('meta[name="description"]', "content", works.description);
    setText(".works-back", works.back);
    setText(".works--page > .section-index", works.index);
    setText("#works-page-title", works.heading);
    setText(".works--page .works-intro", works.intro);
    setText(".works-page-cta p", works.question);
    setText(".works-page-cta a", works.contactLink);
    setAttribute(".works-back", "href", language === "ru" ? "/?lang=ru" : "/");
    setAttribute(".works-page-cta a", "href", language === "ru" ? "/?lang=ru#contact" : "/#contact");
  }

  function updateSeoMetadata(language) {
    const isWorksPage = document.body.classList.contains("works-page");
    const pageCopy = isWorksPage ? copy[language].works : copy[language].home;
    const baseUrl = isWorksPage ? "https://mermerart.az/works.html" : "https://mermerart.az/";
    const canonicalUrl = language === "ru" ? `${baseUrl}?lang=ru` : baseUrl;
    setAttribute('link[rel="canonical"]', "href", canonicalUrl);
    setMetaContent('meta[property="og:title"]', pageCopy.title);
    setMetaContent('meta[property="og:description"]', pageCopy.description);
    setMetaContent('meta[property="og:url"]', canonicalUrl);
    setMetaContent('meta[property="og:locale"]', language === "ru" ? "ru_RU" : "az_AZ");

    document.querySelectorAll("[data-language]").forEach((link) => {
      const targetLanguage = link.dataset.language;
      const suffix = targetLanguage === "ru" ? "?lang=ru" : "";
      link.href = isWorksPage ? `works.html${suffix}` : `/${suffix}`;
    });
  }

  function applyLanguage(language, persist = true) {
    if (!supportedLanguages.has(language)) return;
    currentLanguage = language;
    document.documentElement.lang = language;
    applyCommon(language);
    if (document.body.classList.contains("works-page")) applyWorksPage(language);
    else applyHome(language);
    updateSeoMetadata(language);

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, language);
      } catch {
        // The page still works if storage is unavailable.
      }
    }

    document.dispatchEvent(new CustomEvent("languagechange", { detail: { language } }));
  }

  function translateWork(file, title, category) {
    if (currentLanguage !== "ru") return [title, category];
    const filename = String(file).split("/").pop().split("?")[0];
    return russianWorks[filename] || [title, category];
  }

  window.MermerI18n = {
    applyLanguage,
    getLanguage: () => currentLanguage,
    getCommon: () => copy[currentLanguage].common,
    translateWork,
  };

  document.querySelectorAll("[data-language]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      const url = new URL(window.location.href);
      if (button.dataset.language === "ru") url.searchParams.set("lang", "ru");
      else url.searchParams.delete("lang");
      window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
      applyLanguage(button.dataset.language);
    });
  });

  applyLanguage(currentLanguage, false);
})();
