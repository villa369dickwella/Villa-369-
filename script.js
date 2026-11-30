// Villa 369 website interactions
document.addEventListener('DOMContentLoaded', () => {
  // HERO PHOTO SLIDESHOW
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
    heroImage.style.transition = 'opacity 700ms ease-in-out';
    heroImage.style.opacity = '1';

    slides.forEach((src) => {
      const preload = new Image();
      preload.src = src;
    });
    const showNextSlide = () => {
      let nextSlide = (currentSlide + 1) % slides.length;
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
        let attempts = 1;
        const tryFallback = () => {
          if (attempts >= slides.length) return;
          nextSlide = (nextSlide + 1) % slides.length;
          attempts++;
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
          fallback.onerror = tryFallback;
          fallback.src = slides[nextSlide];
        };
        tryFallback();
      };
      candidate.src = slides[nextSlide];
    };
    const initialSlide = slides.indexOf(heroImage.getAttribute('src'));
    if (initialSlide >= 0) currentSlide = initialSlide;

    if (!reduceMotion && slides.length > 1) {
      timerId = window.setInterval(showNextSlide, 5000);
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && timerId) {
        window.clearInterval(timerId);
        timerId = null;
      } else if (!document.hidden && !reduceMotion && !timerId) {
        timerId = window.setInterval(showNextSlide, 5000);
      }
    });
  }

  // EXPLORE CATEGORY FILTERS — controls both cards and the full food menu.
  const tabs = document.querySelectorAll('.tabs button');
  const cards = document.querySelectorAll('.cards article');
  const foodSection = document.querySelector('.food');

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

  
// Control the complete Food & Drinks section
const foodSection = document.getElementById('food-menu');

if (foodSection) {
    const showFoodMenu =
        filter === 'all' || filter === 'food';

    foodSection.hidden = !showFoodMenu;
    foodSection.style.display =
        showFoodMenu ? '' : 'none';
    } }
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

  // PHOTO VIEWER: property cards, food photos and hero.
  const photoSelector = [
    '.gallery-item img',
    '.property-card img',
    '.menu-photo',
    '.hero > img'
  ].join(',');

  const lightboxPhotos = Array.from(document.querySelectorAll(photoSelector));
  if (!lightboxPhotos.length) return;

  const lightbox = document.createElement('div');
  lightbox.className = 'v369-lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Photo viewer');
  lightbox.innerHTML = `
    <button type="button" class="v369-close" aria-label="Close photo viewer">&times;</button>
    <button type="button" class="v369-prev" aria-label="Previous photo">&#10094;</button>
    <img class="v369-large-image" alt="">
    <button type="button" class="v369-next" aria-label="Next photo">&#10095;</button>
    <div class="v369-counter" aria-live="polite"></div>
  `;
  document.body.appendChild(lightbox);

  const largeImage = lightbox.querySelector('.v369-large-image');
  const counter = lightbox.querySelector('.v369-counter');
  let activeIndex = 0;
  let touchStartX = 0;
  let previousOverflow = '';

  function showPhoto(index) {
    activeIndex = (index + lightboxPhotos.length) % lightboxPhotos.length;
    const selected = lightboxPhotos[activeIndex];
    largeImage.src = selected.currentSrc || selected.src;
    largeImage.alt = selected.alt || 'Villa 369 photograph';
    counter.textContent = `${activeIndex + 1} / ${lightboxPhotos.length}`;
  }

  function openPhoto(index) {
    showPhoto(index);
    previousOverflow = document.body.style.overflow;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    lightbox.querySelector('.v369-close').focus();
  }

  function closePhoto() {
    lightbox.classList.remove('open');
    document.body.style.overflow = previousOverflow;
  }

  lightboxPhotos.forEach((photo, index) => {
    photo.style.cursor = 'zoom-in';
    photo.addEventListener('click', (event) => {
      event.preventDefault();
      openPhoto(index);
    });
  });

  lightbox.querySelector('.v369-close').addEventListener('click', closePhoto);
  lightbox.querySelector('.v369-prev').addEventListener('click', () => showPhoto(activeIndex - 1));
  lightbox.querySelector('.v369-next').addEventListener('click', () => showPhoto(activeIndex + 1));

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closePhoto();
  });

  document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('open')) return;
    if (event.key === 'Escape') closePhoto();
    if (event.key === 'ArrowLeft') showPhoto(activeIndex - 1);
    if (event.key === 'ArrowRight') showPhoto(activeIndex + 1);
  });

  lightbox.addEventListener('touchstart', (event) => {
    touchStartX = event.changedTouches[0].screenX;
  }, { passive: true });

  lightbox.addEventListener('touchend', (event) => {
    const distance = event.changedTouches[0].screenX - touchStartX;
    if (Math.abs(distance) > 50) {
      showPhoto(activeIndex + (distance < 0 ? 1 : -1));
    }
  }, { passive: true });
});
