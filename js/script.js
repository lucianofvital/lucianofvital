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
  const selector = document.querySelector('.design-selector');
  const buttons = [...selector.querySelectorAll('button')];
  const pieces = buttons.map(button => document.getElementById(button.getAttribute('aria-controls')));
  let active = 0;
  let transition;

  function show(index) {
    if (active === index) return;
    transition?.cancel();
    active = index;
    pieces[active].querySelector('img').loading = 'eager';
    buttons.forEach((button, position) => {
      button.setAttribute('aria-pressed', String(position === active));
      pieces[position].hidden = position !== active;
    });

    if (!reducedMotion.matches) {
      transition = pieces[active].querySelector('.design-projection').animate([
        { opacity: .58, clipPath: 'inset(0 2% 20% 2%)' },
        { opacity: 1, clipPath: 'inset(0)' }
      ], { duration: 410, easing: 'cubic-bezier(.22,.72,.24,1)' });
    }
  }

  selector.hidden = false;
  pieces.slice(1).forEach(piece => { piece.hidden = true; });
  if ('IntersectionObserver' in window) {
    const nearby = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      pieces.forEach(piece => { piece.querySelector('img').loading = 'eager'; });
      nearby.disconnect();
    }, { rootMargin: '420px' });
    nearby.observe(selector);
  }
  buttons.forEach((button, index) => button.addEventListener('click', () => show(index)));
  selector.addEventListener('keydown', event => {
    const steps = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 };
    let index;
    if (event.key === 'Home') index = 0;
    else if (event.key === 'End') index = buttons.length - 1;
    else if (event.key in steps) index = (buttons.indexOf(event.target) + steps[event.key] + buttons.length) % buttons.length;
    if (index === undefined) return;
    event.preventDefault();
    buttons[index].focus();
    show(index);
  });
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) transition?.cancel();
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
  const { initMotion } = await import('./motion.js?v=3');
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
