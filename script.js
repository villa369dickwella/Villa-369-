document.addEventListener("DOMContentLoaded", () => {

  // HERO IMAGE SLIDESHOW
  const heroImage = document.querySelector(".hero img");

  if (heroImage) {
    const images = [
      'assets/villa369-01.webp',
'assets/villa369-02.webp',
'assets/villa369-03.webp',
'assets/villa369-04.webp',
'assets/villa369-05.webp',
'assets/villa369-06.webp',
'assets/villa369-07.webp',
'assets/villa369-08.webp',
'assets/villa369-09.webp',
'assets/villa369-10.webp',
'assets/villa369-11.webp',
'assets/villa369-12.webp',
'assets/villa369-13.webp',
'assets/villa369-14.webp',
'assets/villa369-15.webp',
'assets/villa369-16.webp',
'assets/villa369-17.webp',
'assets/villa369-18.webp',
'assets/villa369-19.webp'
    ];

    let current = 0;
    const loadedImages = [images[0]];

    images.slice(1).forEach(src => {
      const img = new Image();

      img.onload = () => loadedImages.push(src);
      img.src = src;
    });

    heroImage.style.transition = "opacity 1s ease";

    setInterval(() => {
      if (loadedImages.length < 2) return;

      current = (current + 1) % loadedImages.length;

      heroImage.style.opacity = "0";

      setTimeout(() => {
        heroImage.src = loadedImages[current];
        heroImage.style.opacity = "1";
      }, 1000);

    }, 5000);
  }

  // CATEGORY FILTERS
  const tabs = document.querySelectorAll(".tabs button");
  const cards = document.querySelectorAll(".cards article");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.filter;

      tabs.forEach(t => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-pressed", String(active));
      });

      cards.forEach(card => {
        card.hidden =
          filter !== "all" &&
          card.dataset.category !== filter;
      });
    });
  });

  // MOBILE NAVIGATION
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".top-nav");

  toggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  nav?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle?.setAttribute("aria-expanded", "false");
    });
  });

});
