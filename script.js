// Villa 369 website interactions
document.addEventListener('DOMContentLoaded', () => {
  // --------------------------------------------------
  // HERO PHOTO SLIDESHOW
  // --------------------------------------------------
  const hero = document.querySelector('.hero');
  const heroImage = hero?.querySelector('img');

  if (heroImage) {
    const slides = [
      'assets/villa369-01.webp',
      'assets/villa369-02.webp',
      'assets/villa369-03.webp',
      'assets/villa369-04.webp',
      'assets/villa369-05.webp',
      'assets/villa369-06.webp',
      'assets/villa369-07.webp',
      'assets/villa369-08.webp',
      'assets/villa369-09.webp'
    ];

    let currentSlide = 0;
    let slideshowTimer = null;
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    heroImage.style.transition = 'opacity 700ms ease-in-out';

    const initialSrc = heroImage.getAttribute('src') || '';
    const initialMatch = initialSrc.match(/villa369-(\d+)\.webp$/i);
    if (initialMatch) {
      const foundIndex = slides.indexOf(
        `assets/villa369-${String(Number(initialMatch[1])).padStart(2, '0')}.webp`
      );
      if (foundIndex >= 0) currentSlide = foundIndex;
    }

    slides.forEach((src) => {
      const preload = new Image();
      preload.src = src;
    });

    function showNextSlide() {
      let attempts = 0;

      function trySlide() {
        if (attempts >= slides.length) return;

        const nextIndex = (currentSlide + 1 + attempts) % slides.length;
        attempts += 1;

        const candidate = new Image();
        candidate.onload = () => {
          heroImage.style.opacity = '0';
          window.setTimeout(() => {
            heroImage.src = slides[nextIndex];
            heroImage.alt = 'Villa 369 property photograph';
            heroImage.style.opacity = '1';
            currentSlide = nextIndex;
          }, 700);
        };
        candidate.onerror = trySlide;
        candidate.src = slides[nextIndex];
      }

      trySlide();
    }

    function startSlideshow() {
      if (!reduceMotion && !slideshowTimer && slides.length > 1) {
        slideshowTimer = window.setInterval(showNextSlide, 5000);
      }
    }

    function stopSlideshow() {
      if (slideshowTimer) {
        window.clearInterval(slideshowTimer);
        slideshowTimer = null;
      }
    }

    startSlideshow();

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopSlideshow();
      else startSlideshow();
    });
  }

  // --------------------------------------------------
  // EXPLORE CATEGORY FILTERS
  // --------------------------------------------------
  const tabs = document.querySelectorAll('.tabs button');
  const cards = document.querySelectorAll('.cards article');

  // Support either the food section ID or its existing .food class.
  const foodSection =
    document.getElementById('food-menu') ||
    document.querySelector('section.food, .food');

  function applyFilter(filter) {
    // Update active tab state.
    tabs.forEach((tab) => {
      const active = tab.dataset.filter === filter;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-pressed', String(active));
    });

    // ALL shows the four service/category cards only.
    // Property cards and their photos appear only in the Gallery tab.
    cards.forEach((card) => {
      const category = card.dataset.category;
      const show = filter === 'all'
        ? category !== 'property'
        : category === filter;

      card.hidden = !show;
      card.style.display = show ? '' : 'none';
    });

    // Show the full food menu only when Food Menu is selected.
    if (foodSection) {
      const showFoodMenu = filter === 'food';
      foodSection.hidden = !showFoodMenu;
      foodSection.style.display = showFoodMenu ? '' : 'none';
    }

    // Keep property thumbnails hidden outside the Gallery tab.
    document.body.classList.toggle('show-property-photos', filter === 'property');
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter || 'all';
      // The Food Menu tab opens the dedicated menu and ordering website.
      if (filter === 'food') {
        window.location.href = 'https://villa369dickwella.github.io/Villa-369-Food-Menu/';
        return;
      }
      applyFilter(filter);
    });
  });

  if (tabs.length) {
    const activeTab = document.querySelector('.tabs button.active');
    applyFilter(activeTab?.dataset.filter || 'all');
  }

  // --------------------------------------------------
  // MOBILE NAVIGATION
  // --------------------------------------------------
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.top-nav');

  menuToggle?.addEventListener('click', () => {
    if (!nav) return;
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  // --------------------------------------------------
  // PHOTO VIEWER
  // --------------------------------------------------
  const photoSelector = [
    '.gallery-item img',
    '.property-card img',
    '.menu-photo',
    '.hero > img'
  ].join(',');

  const lightboxPhotos = Array.from(
    document.querySelectorAll(photoSelector)
  );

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
  let activePhotoIndex = 0;
  let touchStartX = 0;
  let previousBodyOverflow = '';

  function showPhoto(index) {
    activePhotoIndex =
      (index + lightboxPhotos.length) % lightboxPhotos.length;

    const selectedPhoto = lightboxPhotos[activePhotoIndex];
    largeImage.src = selectedPhoto.currentSrc || selectedPhoto.src;
    largeImage.alt = selectedPhoto.alt || 'Villa 369 photograph';
    counter.textContent =
      `${activePhotoIndex + 1} / ${lightboxPhotos.length}`;
  }

  function openPhoto(index) {
    showPhoto(index);
    previousBodyOverflow = document.body.style.overflow;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    lightbox.querySelector('.v369-close').focus();
  }

  function closePhoto() {
    lightbox.classList.remove('open');
    document.body.style.overflow = previousBodyOverflow;
  }

  lightboxPhotos.forEach((photo, index) => {
    photo.style.cursor = 'zoom-in';
    photo.addEventListener('click', (event) => {
      event.preventDefault();
      openPhoto(index);
    });
  });

  lightbox.querySelector('.v369-close').addEventListener(
    'click',
    closePhoto
  );

  lightbox.querySelector('.v369-prev').addEventListener(
    'click',
    () => showPhoto(activePhotoIndex - 1)
  );

  lightbox.querySelector('.v369-next').addEventListener(
    'click',
    () => showPhoto(activePhotoIndex + 1)
  );

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closePhoto();
  });

  document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('open')) return;

    if (event.key === 'Escape') closePhoto();
    if (event.key === 'ArrowLeft') showPhoto(activePhotoIndex - 1);
    if (event.key === 'ArrowRight') showPhoto(activePhotoIndex + 1);
  });

  // Swipe left/right on touch screens.
  lightbox.addEventListener('touchstart', (event) => {
    touchStartX = event.changedTouches[0].screenX;
  }, { passive: true });

  lightbox.addEventListener('touchend', (event) => {
    const swipeDistance =
      event.changedTouches[0].screenX - touchStartX;

    if (Math.abs(swipeDistance) > 50) {
      showPhoto(activePhotoIndex + (swipeDistance < 0 ? 1 : -1));
    }
  }, { passive: true });
});
