const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 10);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reducedMotion && 'IntersectionObserver' in window) {
  const groups = [
    '.section-header',
    '.expertise',
    '.parcours-photo',
    '.timeline li',
    '.list li',
    '.highlight',
    '.publications li',
    '.gallery .media',
    '.contact-grid > *',
  ];

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px' });

  groups.forEach((selector) => {
    document.querySelectorAll(selector).forEach((element, index) => {
      element.classList.add('reveal');
      element.style.transitionDelay = `${(index % 4) * 90}ms`;
      observer.observe(element);
    });
  });
}

document.querySelectorAll('[data-open-dialog]').forEach((trigger) => {
  const dialog = document.getElementById(trigger.dataset.openDialog);
  if (!dialog) {
    return;
  }
  trigger.addEventListener('click', (event) => {
    event.preventDefault();
    dialog.showModal();
  });
});

const dialogFromHash = window.location.hash ? document.getElementById(window.location.hash.slice(1)) : null;
if (dialogFromHash instanceof HTMLDialogElement) {
  dialogFromHash.showModal();
}

document.querySelectorAll('.dialog').forEach((dialog) => {
  dialog.querySelectorAll('[data-close-dialog]').forEach((button) => {
    button.addEventListener('click', () => dialog.close());
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
});

document.querySelectorAll('.ba-range').forEach((range) => {
  const frame = range.closest('.ba-frame');
  const update = () => frame.style.setProperty('--pos', `${range.value}%`);
  range.addEventListener('input', update);
  update();
});

const filters = document.querySelector('.filters');
if (filters) {
  const buttons = [...filters.querySelectorAll('.filter')];
  const results = [...document.querySelectorAll('.result')];
  const empty = document.querySelector('.results-empty');
  const apply = (value) => {
    const known = buttons.some((button) => button.dataset.filter === value);
    const current = known ? value : 'tous';
    buttons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.filter === current)));
    let visible = 0;
    results.forEach((result) => {
      const show = current === 'tous' || result.dataset.intervention === current;
      result.hidden = !show;
      visible += show ? 1 : 0;
    });
    empty.hidden = visible > 0;
  };
  buttons.forEach((button) => button.addEventListener('click', () => {
    apply(button.dataset.filter);
    history.replaceState(null, '', button.dataset.filter === 'tous' ? window.location.pathname : `#${button.dataset.filter}`);
  }));
  filters.hidden = false;
  apply(window.location.hash.slice(1));
}

const menuToggle = document.querySelector('.menu-toggle');
if (menuToggle) {
  const setMenu = (open) => {
    header.classList.toggle('menu-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  };
  menuToggle.addEventListener('click', () => setMenu(!header.classList.contains('menu-open')));
  header.querySelectorAll('.nav-links a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && header.classList.contains('menu-open')) {
      setMenu(false);
      menuToggle.focus();
    }
  });
}
