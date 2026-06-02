const mobileToggle = document.querySelector('[data-mobile-toggle]');
const mobileMenu = document.querySelector('[data-mobile-menu]');
const mobileMenuLinks = document.querySelectorAll('[data-scroll-link]');
const revealItems = document.querySelectorAll('[data-reveal]');
const form = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
const yearNode = document.querySelector('[data-year]');

function setMobileOpen(isOpen) {
  mobileMenu?.classList.toggle('is-open', isOpen);
  mobileToggle?.setAttribute('aria-expanded', String(isOpen));
  mobileToggle?.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
  mobileToggle?.querySelector('.icon-menu')?.classList.toggle('hidden', isOpen);
  mobileToggle?.querySelector('.icon-close')?.classList.toggle('hidden', !isOpen);
}

mobileToggle?.addEventListener('click', () => {
  const isOpen = mobileMenu?.classList.contains('is-open') ?? false;
  setMobileOpen(!isOpen);
});

mobileMenuLinks.forEach((link) => {
  link.addEventListener('click', () => setMobileOpen(false));
});

document.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof Element)) {
    return;
  }

  const anchor = target.closest('a[href^="#"]');
  if (!anchor) {
    return;
  }

  const id = anchor.getAttribute('href');
  if (!id || id === '#') {
    return;
  }

  const section = document.querySelector(id);
  if (!section) {
    return;
  }

  event.preventDefault();
  section.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries, instance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          instance.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

form?.addEventListener('submit', (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const name = String(data.get('name') ?? '').trim();
  const subject = String(data.get('subject') ?? 'sua solicitação');

  formStatus.textContent = `${name || 'Obrigado'}! Recebemos sua mensagem sobre ${subject.toLowerCase()}.`;
  formStatus.style.color = 'var(--success)';
  form.reset();
});

const galleryFilterButtons = document.querySelectorAll('.gallery-filter-button');
const galleryItems = document.querySelectorAll('.gallery-item[data-category]');
const galleryGrid = document.querySelector('.gallery-grid');

function setGalleryFilter(filter) {
  galleryFilterButtons.forEach((button) => {
    button.classList.toggle('is-active', button.dataset.filter === filter);
  });

  galleryItems.forEach((item) => {
    const category = item.dataset.category;
    const shouldShow = filter === 'all' || category === filter;
    item.classList.toggle('hidden', !shouldShow);
  });
}

galleryFilterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    setGalleryFilter(button.dataset.filter || 'all');
  });
});

// Initialize gallery on page load
if (galleryGrid) {
  galleryGrid.classList.add('is-visible');
  setGalleryFilter('all');
}

if (yearNode) {
  yearNode.textContent = String(new Date().getFullYear());
}
