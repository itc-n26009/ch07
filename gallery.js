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

document.querySelectorAll(".gallery img").forEach((image) => {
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
