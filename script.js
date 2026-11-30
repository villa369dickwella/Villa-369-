// Villa 369 website interactions
document.addEventListener('DOMContentLoaded', () => {
  // HERO PHOTO SLIDESHOW
  // Uses the existing image files already referenced by index.html.
  const hero = document.querySelector('.hero');
  const heroImage = hero?.querySelector('img');

  if (hero && heroImage) {
    const slides = [
      'assets/villa369-hero.webp',
      'assets/villa369-01.webp',
      'assets/villa369-02.webp',
      'assets/villa369-03.webp',
      'assets/villa369-04.webp',
      'assets/villa369-05.webp',
      'assets/villa369-06.webp'
    ];

    let currentSlide = 0;
    let timerId = null;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Keep the existing hero layout and add only a smooth image fade.
    heroImage.style.transition = 'opacity 700ms ease-in-out';
    heroImage.style.opacity = '1';

    // Preload slides so the hero does not flash while changing photos.
    slides.forEach((src) => {
      const preload = new Image();
      preload.src = src;
    });

    const showNextSlide = () => {
      let nextSlide = (currentSlide + 1) % slides.length;

      // Skip an image if its file is missing.
      const candidate = new Image();
      candidate.onload = () => {
        heroImage.style.opacity = '0';
        window.setTimeout(() => {
          heroImage.src = slides[nextSlide];
          heroImage.alt = 'Villa 369 property photograph';
          heroImage.style.opacity = '1';
          currentSlide = nextSlide;
        }, 700);
      };
      candidate.onerror = () => {
        nextSlide = (nextSlide + 1) % slides.length;
        if (nextSlide !== currentSlide) {
          const fallback = new Image();
          fallback.onload = () => {
            heroImage.style.opacity = '0';
            window.setTimeout(() => {
              heroImage.src = slides[nextSlide];
              heroImage.alt = 'Villa 369 property photograph';
              heroImage.style.opacity = '1';
              currentSlide = nextSlide;
            }, 700);
          };
          fallback.src = slides[nextSlide];
        }
      };
      candidate.src = slides[nextSlide];
    };

    if (!reduceMotion && slides.length > 1) {
      timerId = window.setInterval(showNextSlide, 5000);
    }

    // Pause automatic changes when the browser tab is hidden.
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && timerId) {
        window.clearInterval(timerId);
        timerId = null;
      } else if (!document.hidden && !reduceMotion && !timerId) {
        timerId = window.setInterval(showNextSlide, 5000);
      }
    });
  }

  // EXPLORE CATEGORY FILTERS
  const tabs = document.querySelectorAll('.tabs button');
  const cards = document.querySelectorAll('.cards article');

  function applyFilter(filter) {
    tabs.forEach((tab) => {
      const active = tab.dataset.filter === filter;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-pressed', String(active));
    });

    cards.forEach((card) => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.hidden = !show;
      card.style.display = show ? '' : 'none';
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => applyFilter(tab.dataset.filter));
  });

  if (tabs.length) {
    const activeTab = document.querySelector('.tabs button.active');
    applyFilter(activeTab?.dataset.filter || 'all');
  }

  // MOBILE NAVIGATION
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.top-nav');

  toggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  nav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle?.setAttribute('aria-expanded', 'false');
    });
  });
});
