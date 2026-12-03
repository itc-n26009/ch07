const lightbox = document.createElement("dialog");
lightbox.className = "lightbox";
lightbox.setAttribute("aria-label", "写真の拡大表示");

lightbox.innerHTML = `
  <button class="lightbox-close" aria-label="閉じる">×</button>
  <img src="" alt="">
  <p class="lightbox-caption"></p>
`;

document.body.appendChild(lightbox);

const largeImage = lightbox.querySelector("img");
const caption = lightbox.querySelector(".lightbox-caption");

document.querySelectorAll(".gallery img, .fact-card img, .season-grid img").forEach((image) => {
  image.tabIndex = 0;
  image.setAttribute("role", "button");
  image.setAttribute("aria-label", image.alt + "を拡大");

  const openImage = () => {
    largeImage.src = image.src;
    largeImage.alt = image.alt;
    caption.textContent =
      image.closest("figure")?.querySelector("figcaption")?.textContent
      || image.alt;

    lightbox.showModal();
  };

  image.addEventListener("click", openImage);

  image.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openImage();
    }
  });
});

lightbox.querySelector(".lightbox-close")
  .addEventListener("click", () => lightbox.close());

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    lightbox.close();
  }
});

// スクロール時のフェードイン演出
if (
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(
    ".section h2, .section .eyebrow, .gallery figure, .facts, .season-grid, .map-embed, .movie-embed, form"
  ).forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
  });
}

// Luxury cinematic effects
(() => {
  const progress = document.querySelector(".scroll-progress");
  const hero = document.querySelector(".hero");
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  let ticking = false;

  function updateScroll() {
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;

    const ratio = maxScroll > 0
      ? Math.min(1, Math.max(0, window.scrollY / maxScroll))
      : 0;

    if (progress) {
      progress.style.transform = `scaleX(${ratio})`;
    }

    if (hero && !reducedMotion.matches) {
      hero.style.setProperty(
        "--hero-shift",
        `${Math.min(window.scrollY * 0.12, 80)}px`
      );
    }

    ticking = false;
  }

  function requestUpdate() {
    if (!ticking) {
      requestAnimationFrame(updateScroll);
      ticking = true;
    }
  }

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  window.addEventListener("load", requestUpdate);
  requestUpdate();

  if (
    reducedMotion.matches ||
    !("IntersectionObserver" in window)
  ) return;

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const element = entry.target;
      const target = Number(element.dataset.count);
      const start = performance.now();
      const duration = 1600;

      function animate(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        element.textContent = Math.round(target * eased)
          .toLocaleString("en-US");

        if (progress < 1) requestAnimationFrame(animate);
      }

      requestAnimationFrame(animate);
      counterObserver.unobserve(element);
    });
  }, { threshold: 0.5 });

  document.querySelectorAll("[data-count]").forEach((element) => {
    counterObserver.observe(element);
  });
})();

// Enable lightbox on the entire season card
document.querySelectorAll(".season-grid article").forEach((card) => {
  card.addEventListener("click", (event) => {
    const image = card.querySelector("img");

    if (image && event.target !== image) {
      image.click();
    }
  });
});
