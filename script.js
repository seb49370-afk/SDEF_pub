document.documentElement.classList.add('js');

const CONTACT_EMAIL = 'contact@sb-evenementiel.fr';
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const header = document.querySelector('[data-header]');
const menuToggle = document.querySelector('[data-menu-toggle]');
const navigation = document.querySelector('[data-nav]');

function setMenu(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  header.classList.toggle('nav-open', open);
  document.body.classList.toggle('menu-open', open);
}

menuToggle.addEventListener('click', () => {
  setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuToggle.focus();
  }
});

window.matchMedia('(min-width: 901px)').addEventListener('change', (event) => {
  if (event.matches) setMenu(false);
});

function updateHeader() {
  header.classList.toggle('is-scrolled', window.scrollY > 24);
}

updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px' });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const eventType = document.querySelector('#event-type');

document.querySelectorAll('.service-select').forEach((button) => {
  button.addEventListener('click', () => {
    eventType.value = button.dataset.service;
    document.querySelector('#contact').scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    eventType.focus({ preventScroll: true });
  });
});

const contactForm = document.querySelector('[data-contact-form]');
const formStatus = document.querySelector('[data-form-status]');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(contactForm);
  const value = (key) => String(data.get(key) || '').trim();
  const formattedDate = value('eventDate')
    ? new Date(`${value('eventDate')}T12:00:00`).toLocaleDateString('fr-FR')
    : 'À définir';
  const subject = `Demande événementielle — ${value('eventType')}`;
  const body = [
    'Bonjour SB Événementiel,',
    '',
    value('message'),
    '',
    `Nom : ${value('name')}`,
    `Email : ${value('email')}`,
    `Type d’événement : ${value('eventType')}`,
    `Date envisagée : ${formattedDate}`,
    `Budget indicatif : ${value('budget')}`
  ].join('\n');

  formStatus.textContent = 'Votre messagerie va s’ouvrir avec votre demande préremplie.';
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

const lightbox = document.querySelector('[data-lightbox]');
const lightboxImage = document.querySelector('[data-lightbox-image]');
const lightboxCaption = document.querySelector('[data-lightbox-caption]');
const lightboxClose = document.querySelector('[data-lightbox-close]');
let lastGalleryTrigger = null;

document.querySelectorAll('.gallery-item').forEach((button) => {
  button.addEventListener('click', () => {
    const image = button.querySelector('img');
    lastGalleryTrigger = button;
    lightboxImage.src = image.dataset.full || image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = button.dataset.caption;
    lightbox.showModal();
    document.body.style.overflow = 'hidden';
  });
});

lightboxClose.addEventListener('click', () => lightbox.close());

lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});

lightbox.addEventListener('close', () => {
  document.body.style.overflow = '';
  lightboxImage.src = '';
  if (lastGalleryTrigger) lastGalleryTrigger.focus();
});

document.querySelectorAll('[data-current-year]').forEach((element) => {
  element.textContent = new Date().getFullYear();
});
