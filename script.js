document.addEventListener('DOMContentLoaded', () => {
// Explore category filters
const tabs = document.querySelectorAll('.tabs button');
const cards = document.querySelectorAll('.cards article');
const foodMenu = document.getElementById('food-menu');

function applyFilter(filter) {
  cards.forEach((card) => {
    const show = filter === 'all' || card.dataset.category === filter;
    card.style.display = show ? '' : 'none';
  });

  // Show Food & Drinks section only for All or Food
  if (foodMenu) {
    foodMenu.style.display =
      filter === 'all' || filter === 'food' ? '' : 'none';
  }

  tabs.forEach((tab) => {
    const active = tab.dataset.filter === filter;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-pressed', String(active));
  });
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    applyFilter(tab.dataset.filter);
  });
});

applyFilter('all');

  // Existing mobile navigation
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

  // Villa 369 property photo slideshow
  const lightbox = document.getElementById('villa-lightbox');
  if (!lightbox) return;

  const galleryImages = Array.from(
    document.querySelectorAll('.property-gallery .gallery-item img')
  );
  const imageEl = lightbox.querySelector('.lightbox-image');
  const captionEl = lightbox.querySelector('.lightbox-caption');
  const counterEl = lightbox.querySelector('.lightbox-counter');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  const prevBtn = lightbox.querySelector('.lightbox-prev');
  const nextBtn = lightbox.querySelector('.lightbox-next');

  if (!galleryImages.length) return;

  let currentIndex = 0;
  let lastFocusedElement = null;

  function showPhoto(index) {
    currentIndex = (index + galleryImages.length) % galleryImages.length;
    const source = galleryImages[currentIndex];

    imageEl.src = source.currentSrc || source.src;
    imageEl.alt = source.alt || 'Villa 369 property photo';

    const caption = source.closest('figure')?.querySelector('figcaption')?.textContent?.trim() || '';
    captionEl.textContent = caption;
    counterEl.textContent = `${currentIndex + 1} / ${galleryImages.length}`;

    prevBtn.disabled = galleryImages.length < 2;
    nextBtn.disabled = galleryImages.length < 2;
  }

  function openSlideshow(index) {
    lastFocusedElement = document.activeElement;
    showPhoto(index);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
    closeBtn.focus();
  }

  function closeSlideshow() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
    imageEl.removeAttribute('src');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  function goPrevious() {
    showPhoto(currentIndex - 1);
  }

  function goNext() {
    showPhoto(currentIndex + 1);
  }

  // Clicking any photo in the main gallery opens at that photo.
  galleryImages.forEach((image, index) => {
    image.classList.add('lightbox-trigger');
    image.setAttribute('tabindex', '0');
    image.setAttribute('role', 'button');
    image.setAttribute('aria-label', `Open photo ${index + 1} in slideshow`);

    image.addEventListener('click', () => openSlideshow(index));
    image.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openSlideshow(index);
      }
    });
  });

  // Clicking a Property card opens the matching image in the same slideshow.
  document.querySelectorAll('.property-card-link').forEach((link) => {
    link.addEventListener('click', (event) => {
      const cardImage = link.querySelector('img');
      if (!cardImage) return;

      const cardSource = new URL(cardImage.getAttribute('src'), window.location.href).href;
      const matchingIndex = galleryImages.findIndex((image) => {
        return new URL(image.getAttribute('src'), window.location.href).href === cardSource;
      });

      if (matchingIndex !== -1) {
        event.preventDefault();
        openSlideshow(matchingIndex);
      }
    });
  });

  closeBtn.addEventListener('click', closeSlideshow);
  prevBtn.addEventListener('click', goPrevious);
  nextBtn.addEventListener('click', goNext);

  // Clicking the dark backdrop closes the slideshow; clicks on the photo do not.
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeSlideshow();
  });

  document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('is-open')) return;

    if (event.key === 'Escape') closeSlideshow();
    if (event.key === 'ArrowLeft') goPrevious();
    if (event.key === 'ArrowRight') goNext();
  });
});
