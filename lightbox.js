document.addEventListener('DOMContentLoaded', () => {
  const lightbox = document.getElementById('villa-lightbox');
  if (!lightbox) return;

  // Use the 19 existing Property card images; no extra gallery section is created.
  const cards = Array.from(document.querySelectorAll('.property-card-link'));
  const photos = cards.map((link) => ({
    link,
    image: link.querySelector('img'),
    caption: link.querySelector('h3')?.textContent?.trim() ||
             link.querySelector('img')?.alt ||
             'Villa 369 property photo'
  })).filter((item) => item.image);

  if (!photos.length) return;

  const imageEl = lightbox.querySelector('.lightbox-image');
  const captionEl = lightbox.querySelector('.lightbox-caption');
  const counterEl = lightbox.querySelector('.lightbox-counter');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  const prevBtn = lightbox.querySelector('.lightbox-prev');
  const nextBtn = lightbox.querySelector('.lightbox-next');

  let currentIndex = 0;
  let previousFocus = null;

  function showPhoto(index) {
    currentIndex = (index + photos.length) % photos.length;
    const photo = photos[currentIndex];
    imageEl.src = photo.image.currentSrc || photo.image.src;
    imageEl.alt = photo.image.alt || photo.caption;
    captionEl.textContent = photo.caption;
    counterEl.textContent = `${currentIndex + 1} / ${photos.length}`;
  }

  function openAt(index) {
    previousFocus = document.activeElement;
    showPhoto(index);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
    closeBtn.focus();
  }

  function close() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
    imageEl.removeAttribute('src');
    if (previousFocus && previousFocus.focus) previousFocus.focus();
  }

  photos.forEach((photo, index) => {
    photo.image.style.cursor = 'zoom-in';
    photo.link.addEventListener('click', (event) => {
      event.preventDefault();
      openAt(index);
    });
  });

  closeBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', () => showPhoto(currentIndex - 1));
  nextBtn.addEventListener('click', () => showPhoto(currentIndex + 1));

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) close();
  });

  document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (event.key === 'Escape') close();
    if (event.key === 'ArrowLeft') showPhoto(currentIndex - 1);
    if (event.key === 'ArrowRight') showPhoto(currentIndex + 1);
  });
});