document.documentElement.classList.add("js");

(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const parallaxFrames = document.querySelectorAll("[data-parallax]");
  const veinSvg = document.querySelector("#vein-thread");
  const veinPath = document.querySelector("#vein-path");
  const phone = document.querySelector("#contact-phone");
  const lightbox = document.querySelector("#work-lightbox");
  const lightboxImage = document.querySelector("#lightbox-image");
  const lightboxCaption = document.querySelector("#lightbox-caption");
  const lightboxClose = document.querySelector(".lightbox-close");
  const lightboxNav = document.querySelectorAll("[data-lightbox-nav]");

  let pathLength = 0;
  let ticking = false;
  let lastLightboxTrigger = null;
  let currentLightboxIndex = 0;
  let swipeStartX = null;
  let lastWheelNavigation = 0;

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  function setupReveals() {
    const reveals = document.querySelectorAll(".reveal:not(.is-visible)");
    if (reduceMotion.matches || !("IntersectionObserver" in window)) {
      reveals.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -12%", threshold: 0.08 },
    );

    reveals.forEach((element) => observer.observe(element));
  }

  function setupLightbox() {
    if (!lightbox || !lightboxImage || !lightboxCaption || !lightboxClose) return;

    const getItems = () => Array.from(document.querySelectorAll(".work-open"));

    const openItem = (index, shouldOpen = false) => {
      const items = getItems();
      if (!items.length) return;

      currentLightboxIndex = (index + items.length) % items.length;
      const button = items[currentLightboxIndex];
      const sourceImage = button.querySelector("img");
      if (!sourceImage) return;

      lastLightboxTrigger = button;
      lightboxImage.src = sourceImage.currentSrc || sourceImage.src;
      lightboxImage.alt = sourceImage.alt;
      lightboxCaption.textContent = button.dataset.title || sourceImage.alt;

      if (shouldOpen && !lightbox.open) {
        lightbox.showModal();
        lightboxClose.focus();
      }
    };

    const navigate = (direction) => openItem(currentLightboxIndex + direction);

    document.addEventListener("click", (event) => {
      const button = event.target.closest(".work-open");
      if (!button) return;

      openItem(getItems().indexOf(button), true);
    });

    lightboxNav.forEach((button) => {
      button.addEventListener("click", () => navigate(Number(button.dataset.lightboxNav)));
    });

    lightbox.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") navigate(-1);
      if (event.key === "ArrowRight") navigate(1);
    });

    lightbox.addEventListener("pointerdown", (event) => {
      swipeStartX = event.clientX;
    });

    lightbox.addEventListener("pointerup", (event) => {
      if (swipeStartX === null) return;
      const distance = event.clientX - swipeStartX;
      swipeStartX = null;
      if (Math.abs(distance) < 55) return;
      navigate(distance > 0 ? -1 : 1);
    });

    lightbox.addEventListener(
      "wheel",
      (event) => {
        const distance = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
        const now = Date.now();
        if (Math.abs(distance) < 35 || now - lastWheelNavigation < 500) return;
        event.preventDefault();
        lastWheelNavigation = now;
        navigate(distance > 0 ? 1 : -1);
      },
      { passive: false },
    );

    lightboxClose.addEventListener("click", () => lightbox.close());
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener("close", () => {
      lightboxImage.removeAttribute("src");
      if (lastLightboxTrigger) lastLightboxTrigger.focus();
    });
  }

  function buildVein() {
    if (!veinSvg || !veinPath || !phone) return;

    const width = document.documentElement.clientWidth;
    const height = document.documentElement.scrollHeight;
    const phoneRect = phone.getBoundingClientRect();
    const phoneLeft = phoneRect.left + window.scrollX;
    const phoneRight = phoneRect.right + window.scrollX;
    const underlineY = phoneRect.bottom + window.scrollY + 10;
    const firstBend = Math.min(height * 0.24, underlineY * 0.25);
    const secondBend = Math.min(height * 0.55, underlineY * 0.56);
    const thirdBend = Math.min(height * 0.78, underlineY * 0.8);
    const endLeft = phoneLeft + Math.min(phoneRect.width * 0.04, 18);
    const endRight = phoneRight - Math.min(phoneRect.width * 0.04, 18);

    veinSvg.setAttribute("width", String(width));
    veinSvg.setAttribute("height", String(height));
    veinSvg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    veinSvg.style.height = `${height}px`;

    const pathData = [
      `M ${width * 0.78} 0`,
      `C ${width * 0.83} ${firstBend * 0.35}, ${width * 0.58} ${firstBend * 0.68}, ${width * 0.7} ${firstBend}`,
      `S ${width * 0.88} ${secondBend * 0.88}, ${width * 0.72} ${secondBend}`,
      `S ${width * 0.38} ${thirdBend * 0.88}, ${width * 0.49} ${thirdBend}`,
      `C ${width * 0.57} ${thirdBend + (underlineY - thirdBend) * 0.45}, ${endLeft - width * 0.08} ${underlineY}, ${endLeft} ${underlineY}`,
      `L ${endRight} ${underlineY}`,
    ].join(" ");

    veinPath.setAttribute("d", pathData);
    pathLength = veinPath.getTotalLength();
    veinPath.style.strokeDasharray = `${pathLength}`;
    updateMotion();
  }

  function updateMotion() {
    const viewportHeight = window.innerHeight;

    if (!reduceMotion.matches) {
      parallaxFrames.forEach((frame) => {
        const rect = frame.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > viewportHeight) return;

        const image = frame.querySelector("img");
        const speed = Number(frame.dataset.speed) || 0.07;
        const distanceFromCenter = viewportHeight / 2 - (rect.top + rect.height / 2);
        const limit = rect.height * 0.085;
        const offset = clamp(distanceFromCenter * speed, -limit, limit);
        image.style.transform = `translate3d(0, ${Math.round(offset)}px, 0)`;
      });
    }

    if (veinPath && pathLength) {
      if (reduceMotion.matches) {
        veinPath.style.strokeDashoffset = "0";
      } else {
        const scrollable = Math.max(document.documentElement.scrollHeight - viewportHeight, 1);
        const progress = clamp(window.scrollY / scrollable, 0, 1);
        veinPath.style.strokeDashoffset = `${pathLength * (1 - progress)}`;
      }
    }

    ticking = false;
  }

  function requestMotionUpdate() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateMotion);
  }

  setupReveals();
  setupLightbox();
  document.addEventListener("works:rendered", setupReveals);
  buildVein();

  window.addEventListener("scroll", requestMotionUpdate, { passive: true });
  window.addEventListener("resize", buildVein);
  window.addEventListener("load", buildVein);
  reduceMotion.addEventListener("change", () => {
    setupReveals();
    buildVein();
  });

  if ("ResizeObserver" in window) {
    const layoutObserver = new ResizeObserver(buildVein);
    layoutObserver.observe(document.body);
  }
})();
