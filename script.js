document.documentElement.classList.add('js');

const header = document.querySelector('[data-header]');
const navigation = document.querySelector('#navigation');
const navigationToggle = document.querySelector('.nav-toggle');

const setMenuState = (open) => {
  if (!navigation || !navigationToggle) return;
  navigation.classList.toggle('is-open', open);
  navigationToggle.setAttribute('aria-expanded', String(open));
  navigationToggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
};

if (navigationToggle && navigation) {
  navigationToggle.addEventListener('click', () => {
    setMenuState(navigationToggle.getAttribute('aria-expanded') !== 'true');
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuState(false));
  });

  document.addEventListener('click', (event) => {
    if (header && !header.contains(event.target)) setMenuState(false);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1000) setMenuState(false);
  });
}

const updateHeader = () => {
  if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
};

updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenuState(false);
});

const revealItems = document.querySelectorAll('[data-reveal]');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -35px' });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const lightbox = document.querySelector('#lightbox');
const lightboxImage = document.querySelector('[data-lightbox-image]');
const lightboxCaption = document.querySelector('[data-lightbox-caption]');
const lightboxCount = document.querySelector('[data-lightbox-count]');
const galleryItems = Array.from(document.querySelectorAll('[data-lightbox]'));
let activeGalleryIndex = 0;

const updateLightbox = (index) => {
  if (!lightboxImage || !lightboxCaption || !lightboxCount || galleryItems.length === 0) return;
  activeGalleryIndex = (index + galleryItems.length) % galleryItems.length;
  const activeItem = galleryItems[activeGalleryIndex];
  const thumbnail = activeItem.querySelector('img');
  lightboxImage.src = activeItem.getAttribute('href');
  lightboxImage.alt = thumbnail ? thumbnail.alt : '';
  lightboxCaption.textContent = activeItem.dataset.caption || '';
  lightboxCount.textContent = `${activeGalleryIndex + 1} / ${galleryItems.length}`;
};

const openLightbox = (index) => {
  if (!lightbox || typeof lightbox.showModal !== 'function') return;
  updateLightbox(index);
  lightbox.showModal();
};

galleryItems.forEach((item, index) => {
  item.addEventListener('click', (event) => {
    if (!lightbox || typeof lightbox.showModal !== 'function') return;
    event.preventDefault();
    openLightbox(index);
  });
});

if (lightbox) {
  const closeButton = lightbox.querySelector('[data-lightbox-close]');
  const previousButton = lightbox.querySelector('[data-lightbox-prev]');
  const nextButton = lightbox.querySelector('[data-lightbox-next]');

  if (closeButton) closeButton.addEventListener('click', () => lightbox.close());
  if (previousButton) previousButton.addEventListener('click', () => updateLightbox(activeGalleryIndex - 1));
  if (nextButton) nextButton.addEventListener('click', () => updateLightbox(activeGalleryIndex + 1));

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) lightbox.close();
  });

  document.addEventListener('keydown', (event) => {
    if (!lightbox.open) return;
    if (event.key === 'ArrowLeft') updateLightbox(activeGalleryIndex - 1);
    if (event.key === 'ArrowRight') updateLightbox(activeGalleryIndex + 1);
  });
}
