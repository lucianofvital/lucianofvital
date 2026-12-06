import { setupWebsitePreview } from './preview.js';

const page = document.documentElement;
const wideNavigation = matchMedia('(min-width: 700px)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function setupNavigation() {
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('#menu');

  function setMenu(open) {
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }

  function adaptMenu() {
    if (wideNavigation.matches && document.activeElement === toggle) {
      menu.querySelector('a').focus();
    }
    if (!wideNavigation.matches && menu.contains(document.activeElement)) {
      setMenu(true);
    } else {
      setMenu(false);
    }
    toggle.hidden = wideNavigation.matches;
  }

  page.classList.add('enhanced');
  adaptMenu();
  wideNavigation.addEventListener('change', adaptMenu);
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') === 'false'));
  menu.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || wideNavigation.matches) return;
    setMenu(false);
    const section = document.getElementById(link.hash.slice(1));
    if (section) {
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || toggle.getAttribute('aria-expanded') === 'false') return;
    setMenu(false);
    toggle.focus();
  });

  if ('IntersectionObserver' in window) {
    const links = new Map([...menu.querySelectorAll('a')].map(link => [link.hash.slice(1), link]));
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const link = links.get(entry.target.id);
        if (entry.isIntersecting) {
          links.forEach(item => item.removeAttribute('aria-current'));
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      }
    }, { rootMargin: '-20% 0px -62%' });
    links.forEach((_link, id) => observer.observe(document.getElementById(id)));
  }
}

function setupContact() {
  const contact = document.querySelector('#whatsapp');
  const copy = document.querySelector('[data-copy-contact]');
  const feedback = document.querySelector('.copy-feedback');
  const digits = new URL(contact.href).pathname.slice(1);
  const number = `+${digits.slice(0, 2)} (${digits.slice(2, 4)}) ${digits.slice(4, 9)}-${digits.slice(9)}`;
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(number);
      feedback.textContent = `Número copiado: ${number}.`;
    } catch {
      feedback.textContent = `WhatsApp: ${number}.`;
    }
  });
}

function setupFloatingContact() {
  if (!('IntersectionObserver' in window)) return;
  const float = document.querySelector('[data-floating-contact]');
  const hero = document.querySelector('.hero');
  const footer = document.querySelector('.site-footer');
  let pastHero = false;
  let atFooter = false;

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.target === hero) pastHero = !entry.isIntersecting && entry.boundingClientRect.bottom <= 0;
      if (entry.target === footer) atFooter = entry.isIntersecting;
    }
    float.hidden = !pastHero || atFooter;
  });

  observer.observe(hero);
  observer.observe(footer);
}

function setupDesignReel() {
  const floor = document.querySelector('.design-floor');
  const stack = floor.querySelector('.design-stack');
  const controls = document.querySelector('.design-controls');
  const selector = controls.querySelector('.design-selection');
  const buttons = [...selector.querySelectorAll('button')];
  const pieces = buttons.map(button => document.getElementById(button.getAttribute('aria-controls')));
  const dialog = document.querySelector('.design-dialog');
  const dialogTitle = dialog.querySelector('h2');
  const detail = dialog.querySelector('img');
  const count = controls.querySelector('.design-counter');
  let active = 0;
  let opener;

  function show(index) {
    active = (index + pieces.length) % pieces.length;
    pieces.forEach((piece, position) => {
      const positionInStack = (position - active + pieces.length) % pieces.length;
      piece.dataset.position = ['active', 'next', 'previous'][positionInStack];
      piece.querySelector('a').tabIndex = position === active ? 0 : -1;
      buttons[position].setAttribute('aria-pressed', String(position === active));
    });
    count.value = `${String(active + 1).padStart(2, '0')} / ${String(pieces.length).padStart(2, '0')}`;
  }

  show(0);
  floor.classList.add('is-stacked');
  controls.hidden = false;
  buttons.forEach((button, index) => button.addEventListener('click', () => show(index)));
  controls.querySelectorAll('[data-design-step]').forEach(button => {
    button.addEventListener('click', () => show(active + Number(button.dataset.designStep)));
  });
  selector.addEventListener('keydown', event => {
    const step = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    show(buttons.indexOf(event.target) + step);
    buttons[active].focus();
  });

  pieces.forEach((piece, index) => {
    const link = piece.querySelector('a');
    const artwork = piece.querySelector('img');
    if (typeof dialog.showModal === 'function') link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (index !== active) {
        event.preventDefault();
        show(index);
        return;
      }
      if (typeof dialog.showModal !== 'function') return;
      event.preventDefault();
      opener = link;
      dialogTitle.textContent = piece.querySelector('figcaption strong').textContent;
      detail.alt = artwork.alt;
      detail.src = link.href;
      dialog.showModal();
    });
  });
  dialog.addEventListener('close', () => opener?.focus({ preventScroll: true }));
  stack.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || reducedMotion.matches) return;
    const box = stack.getBoundingClientRect();
    stack.style.setProperty('--stack-x', `${12 * ((event.clientX - box.left) / box.width - .5)}px`);
    stack.style.setProperty('--stack-y', `${10 * ((event.clientY - box.top) / box.height - .5)}px`);
  }, { passive: true });
  stack.addEventListener('pointerleave', () => {
    stack.style.removeProperty('--stack-x');
    stack.style.removeProperty('--stack-y');
  });
}

function setupCasePreview() {
  const dialog = document.querySelector('.case-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const button = document.querySelector('[data-open-preview]');
  const close = dialog.querySelector('[data-close-preview]');
  button.hidden = false;
  button.addEventListener('click', () => {
    dialog.showModal();
    close.focus();
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) {
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    }
  });
  dialog.addEventListener('close', () => button.focus({ preventScroll: true }));
}

function loadScript(path) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = new URL(path, import.meta.url).href;
    script.onload = resolve;
    script.onerror = reject;
    document.head.append(script);
  });
}

async function setupMotion() {
  try {
    await loadScript('../assets/vendor/gsap.min.js');
    await loadScript('../assets/vendor/ScrollTrigger.min.js');
  } catch {
    return;
  }
  const { initMotion } = await import('./motion.js?v=4');
  let lenisScript;
  initMotion(window.gsap, window.ScrollTrigger, () => lenisScript ??= loadScript('../assets/vendor/lenis.min.js'));
}

setupWebsitePreview();

if (document.querySelector('.hero')) {
  setupNavigation();
  setupContact();
  setupFloatingContact();
  setupDesignReel();
} else {
  setupCasePreview();
}

setupMotion();
