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

function setupLab() {
  const kinetic = document.querySelector('[data-experiment="type"]');
  const registration = document.querySelector('[data-experiment="register"]');
  const position = kinetic.querySelector('input');
  const offset = registration.querySelector('input');
  const play = kinetic.querySelector('[data-play]');
  let frame = 0;

  function draw() {
    kinetic.style.setProperty('--poster-x', `${position.value}%`);
    registration.style.setProperty('--shift', `${Number(offset.value) * 0.035}rem`);
  }

  function pause() {
    cancelAnimationFrame(frame);
    frame = 0;
    play.textContent = 'Animar cartaz';
  }

  function updatePreference() {
    pause();
    play.hidden = reducedMotion.matches;
  }

  function animate() {
    const angle = Math.asin((Number(position.value) - 50) / 50);
    const start = performance.now();
    function tick(now) {
      position.value = String(Math.round(50 + Math.sin(angle + (now - start) / 580) * 50));
      draw();
      frame = requestAnimationFrame(tick);
    }
    play.textContent = 'Pausar animação';
    frame = requestAnimationFrame(tick);
  }

  for (const experiment of [kinetic, registration]) {
    experiment.querySelector('.lab-controls').hidden = false;
  }
  position.addEventListener('input', () => {
    pause();
    draw();
  });
  offset.addEventListener('input', draw);
  registration.querySelector('[data-reset]').addEventListener('click', () => {
    offset.value = '0';
    draw();
    offset.focus();
  });
  play.addEventListener('click', () => {
    if (frame) pause();
    else if (!reducedMotion.matches) animate();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause();
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) pause();
    });
    observer.observe(kinetic);
  }
  reducedMotion.addEventListener('change', updatePreference);
  draw();
  updatePreference();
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
  const { initMotion } = await import('./motion.js?v=2');
  let lenisScript;
  initMotion(window.gsap, window.ScrollTrigger, () => lenisScript ??= loadScript('../assets/vendor/lenis.min.js'));
}

setupWebsitePreview();

if (document.querySelector('.hero')) {
  setupNavigation();
  setupContact();
  setupFloatingContact();
  setupLab();
} else {
  setupCasePreview();
}

setupMotion();
