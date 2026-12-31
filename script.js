document.documentElement.classList.add('js');

const header = document.querySelector('[data-header]');
const menuToggle = document.querySelector('[data-menu-toggle]');
const navigation = document.querySelector('[data-nav]');
const menuLabel = document.querySelector('.menu-toggle-label');

const updateHeader = () => {
  header?.classList.toggle('is-scrolled', window.scrollY > 12);
};

const closeMenu = () => {
  if (!menuToggle || !navigation) return;
  menuToggle.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('is-open');
  document.body.classList.remove('menu-open');
  if (menuLabel) menuLabel.textContent = 'Menu';
};

updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  navigation?.classList.toggle('is-open', !isOpen);
  document.body.classList.toggle('menu-open', !isOpen);
  if (menuLabel) menuLabel.textContent = isOpen ? 'Menu' : 'Fermer';
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeMenu();
    menuToggle?.focus();
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 900) closeMenu();
});

const revealItems = document.querySelectorAll('.reveal');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if ('IntersectionObserver' in window && !reducedMotion) {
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

const eventTypeField = document.querySelector('#event-type');

document.querySelectorAll('[data-event-type]').forEach((link) => {
  link.addEventListener('click', () => {
    if (!eventTypeField) return;
    eventTypeField.value = link.dataset.eventType || '';
    eventTypeField.dispatchEvent(new Event('change', { bubbles: true }));
  });
});

const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('[data-form-status]');

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!formStatus) return;

  formStatus.className = 'form-status';
  formStatus.textContent = '';

  const recipient = (contactForm.dataset.email || '').trim();

  if (!recipient) {
    formStatus.classList.add('is-error');
    formStatus.textContent = 'Le formulaire n’est pas encore connecté à une adresse e-mail. Aucune donnée n’a été envoyée.';
    return;
  }

  const data = new FormData(contactForm);
  const eventType = String(data.get('eventType') || 'Non précisé');
  const subject = `Demande de devis — ${eventType}`;
  const body = [
    `Nom : ${data.get('name')}`,
    `E-mail : ${data.get('email')}`,
    `Téléphone : ${data.get('phone') || 'Non renseigné'}`,
    `Type d’événement : ${eventType}`,
    `Date envisagée : ${data.get('date') || 'Non renseignée'}`,
    '',
    'Projet :',
    String(data.get('message') || '')
  ].join('\n');

  window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  formStatus.classList.add('is-success');
  formStatus.textContent = 'Votre messagerie s’ouvre avec votre demande préremplie. Vérifiez le message avant de l’envoyer.';
});

contactForm?.addEventListener('input', () => {
  if (!formStatus) return;
  formStatus.className = 'form-status';
  formStatus.textContent = '';
});

document.querySelectorAll('[data-year]').forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});
