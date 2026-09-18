(async () => {
  "use strict";

  const gallery = document.querySelector(".works-grid");
  if (!gallery) return;

  const knownWorks = [
    ["work-01.jpg", "Daş əlüzyuyanlar", "İnteryer detalı"],
    ["work-02.jpg", "Qranit eksteryer pillələri", "Eksteryer"],
    ["work-03.jpg", "Əyri giriş pillələri", "Eksteryer"],
    ["work-04.jpg", "Tünd daş pilləkən", "İnteryer"],
    ["work-05.jpg", "Dairəvi tünd pilləkən", "Fərdi iş"],
    ["work-06.jpg", "Minimal qara pilləkən", "Müasir interyer"],
    ["work-07.jpg", "Qara-ağ pilləkən", "İki rəngli daş"],
    ["work-08.jpg", "Kontrast pilləkən meydançası", "İnteryer"],
    ["work-09.jpg", "Asma pilləkən həlli", "Fərdi pilləkən"],
    ["work-10.jpg", "Klassik əyri pilləkən", "Təbii daş"],
    ["work-11.jpg", "İşıqlandırılmış oniks pilləkən", "İşıqlı tətbiq"],
    ["work-12.jpg", "Dekorativ işıqlı pilləkən", "Dekorativ pilləkən"],
    ["work-13.jpg", "İşıqlı yaşayış pilləkəni", "Yaşayış interyeri"],
    ["work-14.jpg", "Naxışlı daş pillələr", "Daş emalı"],
    ["work-15.jpg", "Qırmızı qranit giriş", "Eksteryer"],
    ["work-16.jpg", "Qranit və şüşə pilləkən", "Müasir interyer"],
    ["work-17.jpg", "İki rəngli əyri pilləkən", "Fərdi pilləkən"],
    ["work-18.jpg", "İki rəngli düz pilləkən", "İnteryer"],
    ["work-19.jpg", "Boz-qara pilləkən", "Daş üzləmə"],
    ["work-20.jpg", "Dar məkan üçün pilləkən", "Fərdi həll"],
    ["work-21.jpg", "Qara və boz daş pillələr", "Daş üzləmə"],
    ["work-22.jpg", "Tünd mərmər pilləkən", "Yaşayış interyeri"],
    ["work-23.jpg", "Heykəltəraşlıq formalı pilləkən", "Fərdi iş"],
    ["work-24.jpg", "Ağ mərmər dolama pilləkən", "Təbii mərmər"],
    ["work-25.jpg", "Qara zolaqlı ağ pilləkən", "Kontrast dizayn"],
    ["work-26.jpg", "Qəhvəyi daş pillələr", "Daş üzləmə"],
    ["work-27.jpg", "İki rəngli əyri pilləkən bazası", "Fərdi iş"],
    ["work-28.jpg", "LED işıqlı daş pilləkən", "İşıqlı tətbiq"],
    ["work-29.jpg", "Bucaqlı tünd pilləkən", "Müasir interyer"],
    ["work-30.jpg", "Pilləkən və döşəmə həlli", "Kompleks üzləmə"],
    ["work-31.jpg", "Mərmər divar və pilləkən", "İnteryer"],
    ["work-32.jpg", "Cilalanmış tünd pilləkən", "Daş üzləmə"],
    ["work-33.jpg", "Qara-ağ frontal pilləkən", "Kontrast dizayn"],
    ["work-34.jpg", "Ağ mərmər dolama pilləkən", "Fərdi pilləkən"],
    ["work-35.jpg", "Boz-qara daş pillələr", "Daş emalı"],
    ["work-36.jpg", "Simmetrik qara-ağ pilləkən", "İnteryer"],
    ["work-37.jpg", "Qara-ağ pilləkən meydançası", "İnteryer"],
    ["work-38.jpg", "Təbii daş lövhələr", "Material seçimi"],
    ["work-39.jpg", "Mərmər lövhə kolleksiyası", "Material seçimi"],
    ["work-40.jpg", "Daş anbarı və seçim sahəsi", "Daş kolleksiyası"],
  ];

  const knownWorkByFile = new Map(knownWorks.map((work) => [work[0], work]));
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  })[character]);
  const titleFromFilename = (file) => {
    const name = file.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim();
    const numberedWork = name.match(/^work\s+(\d+)$/i);
    if (numberedWork) return `İş ${numberedWork[1]}`;
    return name.replace(/\b\w/g, (letter) => letter.toUpperCase());
  };

  let allWorks = knownWorks;
  try {
    const response = await fetch("/api/works", { cache: "no-store" });
    if (!response.ok) throw new Error(`Gallery request failed: ${response.status}`);
    const { works: listedWorks } = await response.json();
    if (!Array.isArray(listedWorks)) throw new Error("Invalid gallery response");
    allWorks = listedWorks.map((work) => [
      work.url || `images/our-works/${work.file}`,
      work.title || titleFromFilename(work.file),
      work.category || "Yeni iş",
      work.featured === true,
    ]);
  } catch (error) {
    console.warn("Using the built-in works gallery:", error);
  }

  const isWorksPage = Boolean(gallery.closest(".works--page"));
  const previewFiles = ["work-23.jpg", "work-11.jpg", "work-01.jpg", "work-03.jpg", "work-13.jpg", "work-16.jpg"];
  const featuredWorks = allWorks.filter((work) => work[3]).slice(0, 6);
  const remainingWorks = allWorks.filter((work) => !featuredWorks.includes(work));
  const works = isWorksPage
    ? allWorks
    : featuredWorks.length
      ? [...featuredWorks, ...remainingWorks]
      : [
          ...previewFiles.map((file) => knownWorkByFile.get(file)).filter(Boolean),
          ...allWorks.filter((work) => !previewFiles.includes(work[0].split("/").pop())),
        ];

  gallery.replaceChildren();

  works.forEach(([file, title, category], index) => {
    const number = isWorksPage
      ? String(index + 1).padStart(2, "0")
      : String(index + 1).padStart(2, "0");
    const imageSource = file.startsWith("http") || file.startsWith("/") || file.startsWith("images/")
      ? file
      : `images/our-works/${file}`;
    const safeSource = escapeHtml(imageSource);
    const figure = document.createElement("figure");
    const layoutClass = index === 0
      ? " work-card--hero"
      : index < 3
        ? " work-card--feature"
        : "";

    figure.className = `work-card${layoutClass} reveal`;
    figure.dataset.workFile = imageSource;
    figure.dataset.workTitle = title;
    figure.dataset.workCategory = category;
    figure.dataset.workNumber = number;
    figure.innerHTML = `
      <button class="work-open" type="button">
        <img src="${safeSource}" alt="" loading="lazy" />
        <span class="work-expand" aria-hidden="true"></span>
      </button>
      <figcaption>
        <div>
          <span></span>
          <h3></h3>
        </div>
      </figcaption>
    `;
    gallery.appendChild(figure);
  });

  const updateGalleryLanguage = () => {
    const i18n = window.MermerI18n;
    const common = i18n
      ? i18n.getCommon()
      : { expand: "Böyüt", expandSuffix: "şəklini böyüt", galleryLabel: "İşlər qalereyası" };

    gallery.setAttribute("aria-label", common.galleryLabel);
    gallery.querySelectorAll(".work-card").forEach((figure) => {
      const originalTitle = figure.dataset.workTitle;
      const originalCategory = figure.dataset.workCategory;
      const [title, category] = i18n
        ? i18n.translateWork(figure.dataset.workFile, originalTitle, originalCategory)
        : [originalTitle, originalCategory];
      const button = figure.querySelector(".work-open");
      const image = figure.querySelector("img");
      const expand = figure.querySelector(".work-expand");
      const meta = figure.querySelector("figcaption span");
      const heading = figure.querySelector("h3");

      if (button) {
        button.dataset.title = title;
        button.setAttribute("aria-label", `${title} ${common.expandSuffix}`);
      }
      if (image) image.alt = title;
      if (expand) expand.textContent = common.expand;
      if (meta) meta.textContent = `${figure.dataset.workNumber} / ${category}`;
      if (heading) heading.textContent = title;
    });
  };

  document.addEventListener("languagechange", updateGalleryLanguage);
  updateGalleryLanguage();

  if (!isWorksPage) {
    gallery.tabIndex = 0;
    const controls = document.querySelectorAll("[data-work-scroll]");
    const updateControls = () => {
      controls.forEach((button) => {
        const direction = Number(button.dataset.workScroll);
        button.disabled = direction < 0
          ? gallery.scrollLeft <= 2
          : gallery.scrollLeft + gallery.clientWidth >= gallery.scrollWidth - 2;
      });
    };
    controls.forEach((button) => {
      button.addEventListener("click", () => {
        gallery.scrollBy({
          left: Number(button.dataset.workScroll) * gallery.clientWidth * 0.82,
          behavior: "smooth",
        });
      });
    });
    gallery.addEventListener("scroll", updateControls, { passive: true });
    window.addEventListener("resize", updateControls);
    updateControls();
  }

  document.dispatchEvent(new CustomEvent("works:rendered"));
})();
