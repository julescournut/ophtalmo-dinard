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
