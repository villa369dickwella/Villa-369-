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
// VILLA 369 PHOTO VIEWER
const photoSelector =
  '.hero > img, .property-card-link img, .menu-photo';

const photos = [...document.querySelectorAll(photoSelector)];

let currentPhoto = 0;

const lightbox = document.createElement('div');
lightbox.className = 'v369-lightbox';

lightbox.innerHTML = `
  <button class="v369-close" aria-label="Close">&times;</button>
  <button class="v369-prev" aria-label="Previous">&#10094;</button>
  <img alt="Villa 369 photograph">
  <button class="v369-next" aria-label="Next">&#10095;</button>
  <div class="v369-counter"></div>
`;

document.body.appendChild(lightbox);

const viewerImage = lightbox.querySelector('img');
const counter = lightbox.querySelector('.v369-counter');

function showPhoto(index) {
  currentPhoto = (index + photos.length) % photos.length;

  viewerImage.src = photos[currentPhoto].src;
  viewerImage.alt = photos[currentPhoto].alt || 'Villa 369 photograph';

  counter.textContent =
    `${currentPhoto + 1} / ${photos.length}`;
}

function openViewer(index) {
  showPhoto(index);
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeViewer() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

photos.forEach((photo, index) => {
  photo.addEventListener('click', (event) => {
    event.preventDefault();
    openViewer(index);
  });
});

lightbox.querySelector('.v369-close')
  .addEventListener('click', closeViewer);

lightbox.querySelector('.v369-prev')
  .addEventListener('click', () => showPhoto(currentPhoto - 1));

lightbox.querySelector('.v369-next')
  .addEventListener('click', () => showPhoto(currentPhoto + 1));

lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeViewer();
});

document.addEventListener('keydown', (event) => {
  if (!lightbox.classList.contains('open')) return;

  if (event.key === 'Escape') closeViewer();
  if (event.key === 'ArrowLeft') showPhoto(currentPhoto - 1);
  if (event.key === 'ArrowRight') showPhoto(currentPhoto + 1);
});

// Mobile swipe support
let touchStartX = 0;

lightbox.addEventListener('touchstart', (event) => {
  touchStartX = event.changedTouches[0].screenX;
}, { passive: true });

lightbox.addEventListener('touchend', (event) => {
  const difference =
    event.changedTouches[0].screenX - touchStartX;

  if (Math.abs(difference) > 50) {
    showPhoto(currentPhoto + (difference < 0 ? 1 : -1));
  }
}, { passive: true });// VILLA 369 IMAGE ENLARGEMENT & SLIDESHOW

const photoSelector =
  '.hero > img, .property-card-link img, .menu-photo';

const photos = Array.from(
  document.querySelectorAll(photoSelector)
);

let activePhoto = 0;

const viewer = document.createElement('div');
viewer.className = 'v369-lightbox';

viewer.innerHTML = `
  <button class="v369-close" aria-label="Close">&times;</button>
  <button class="v369-prev" aria-label="Previous">&#10094;</button>
  <img alt="Villa 369 photograph">
  <button class="v369-next" aria-label="Next">&#10095;</button>
  <div class="v369-counter"></div>
`;

document.body.appendChild(viewer);

const largeImage = viewer.querySelector('img');
const photoCounter = viewer.querySelector('.v369-counter');

function displayPhoto(index) {
  activePhoto = (index + photos.length) % photos.length;

  largeImage.src = photos[activePhoto].src;
  largeImage.alt = photos[activePhoto].alt;

  photoCounter.textContent =
    `${activePhoto + 1} / ${photos.length}`;
}

function openPhoto(index) {
  displayPhoto(index);
  viewer.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closePhoto() {
  viewer.classList.remove('open');
  document.body.style.overflow = '';
}

photos.forEach((photo, index) => {
  photo.addEventListener('click', event => {
    event.preventDefault();
    openPhoto(index);
  });
});

viewer.querySelector('.v369-close')
  .addEventListener('click', closePhoto);

viewer.querySelector('.v369-prev')
  .addEventListener('click', () => displayPhoto(activePhoto - 1));

viewer.querySelector('.v369-next')
  .addEventListener('click', () => displayPhoto(activePhoto + 1));

viewer.addEventListener('click', event => {
  if (event.target === viewer) closePhoto();
});

document.addEventListener('keydown', event => {
  if (!viewer.classList.contains('open')) return;

  if (event.key === 'Escape') closePhoto();
  if (event.key === 'ArrowLeft') displayPhoto(activePhoto - 1);
  if (event.key === 'ArrowRight') displayPhoto(activePhoto + 1);
});

// Mobile swipe
let startX = 0;

viewer.addEventListener('touchstart', event => {
  startX = event.changedTouches[0].screenX;
}, { passive: true });

viewer.addEventListener('touchend', event => {
  const distance = event.changedTouches[0].screenX - startX;

  if (Math.abs(distance) > 50) {
    displayPhoto(activePhoto + (distance < 0 ? 1 : -1));
  }
}, { passive: true });
});
