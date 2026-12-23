import { setupWebsitePreview } from './preview.js';


const page = document.documentElement;
const wideNavigation = matchMedia('(min-width: 700px)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const bancaReturn = document.querySelector('[data-banca-return]');
const bancaParams = new URLSearchParams(location.search);
if (bancaReturn && bancaParams.get('origem') === 'banca') {
  const section = bancaParams.get('retorno');
  if (section === 'quem-faz' || section === 'rodape') bancaReturn.hash = section;
  bancaReturn.hidden = false;
}

function setupNavigation() {
  const toggle = document.querySelector('.menu-toggle');
  const label = toggle.querySelector('.menu-label');
  const signature = document.querySelector('.masthead .signature');
  const menu = document.querySelector('#menu');
  const items = [...menu.querySelectorAll('a')];
  const controls = [signature, toggle, ...items];
  const background = document.querySelectorAll('main, .site-footer, .skip, .floating-contact, .banca-return');
  let open = false;

  function setMenu(next) {
    open = next;
    page.classList.toggle('menu-open', open);
    menu.classList.toggle('is-open', open);
    menu.inert = !wideNavigation.matches && !open;
    background.forEach(item => { item.inert = open; });
    toggle.setAttribute('aria-expanded', String(open));
    label.textContent = open ? 'Fechar' : 'Menu';
  }

  function adaptMenu() {
    const focused = document.activeElement;
    if (wideNavigation.matches) {
      setMenu(false);
      if (focused === toggle) items[0].focus({ preventScroll: true });
      toggle.hidden = true;
      return;
    }
    toggle.hidden = false;
    if (menu.contains(focused)) toggle.focus({ preventScroll: true });
    setMenu(false);
  }

  page.classList.add('enhanced');
  adaptMenu();
  wideNavigation.addEventListener('change', adaptMenu);
  toggle.addEventListener('click', () => {
    setMenu(!open);
    if (open) items[0].focus({ preventScroll: true });
    else toggle.focus({ preventScroll: true });
  });
  document.querySelector('.masthead').addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || !open) return;
    setMenu(false);
    const section = document.getElementById(link.hash.slice(1));
    if (section && section !== document.body) {
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
    }
  });
  document.addEventListener('keydown', event => {
    if (!open) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      setMenu(false);
      toggle.focus({ preventScroll: true });
    }
    if (event.key !== 'Tab') return;
    const index = controls.indexOf(document.activeElement);
    if (index < 0 || (event.shiftKey ? index === 0 : index === controls.length - 1)) {
      event.preventDefault();
      controls[event.shiftKey ? controls.length - 1 : 0].focus();
    }
  });

  if ('IntersectionObserver' in window) {
    const links = new Map(items.map(link => [link.hash.slice(1), link]));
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

function setupShowcase() {
  const picker = document.querySelector('.pick');
  const buttons = [...picker.querySelectorAll('button')];
  function select(active, requested = false) {
    for (const button of buttons) {
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      if (requested && active === button) {
        panel.querySelectorAll('img').forEach(image => { image.loading = 'eager'; });
      }
      panel.hidden = active !== button;
      button.setAttribute('aria-pressed', String(!panel.hidden));
    }
  }
  buttons.forEach(button => button.addEventListener('click', () => select(button, true)));
  select(buttons.find(button => '#' + button.getAttribute('aria-controls') === location.hash) || buttons[0]);
  picker.hidden = false;
}

function setupQuotes() {
  const base = document.querySelector('#whatsapp').href.split('?')[0];
  for (const link of document.querySelectorAll('[data-service], [data-case], [data-monthly], [data-floating-contact]')) {
    let message = `Olá, Luciano! Conheci teu trabalho pelo portfólio e gostaria de solicitar um orçamento para ${link.dataset.service || 'meu projeto'}.`;
    if (link.dataset.case) message = `Olá, Luciano! Vi o projeto ${link.dataset.case} no teu portfólio e gostaria de criar algo parecido para meu negócio.`;
    if (link.hasAttribute('data-monthly')) message = 'Olá, Luciano! Tenho interesse em contratar um serviço mensal de design. Podemos conversar?';
    link.href = base + '?text=' + encodeURIComponent(message);
  }
}

function setupSceneSelectors() {
  document.querySelectorAll('[data-scene-selector]').forEach(selector => {
    const controls = selector.querySelector('.scene-switches');
    const buttons = [...controls.querySelectorAll('button')];
    const panels = buttons.map(button => document.getElementById(button.getAttribute('aria-controls')));
    let active = 0;

    function show(index) {
      active = index;
      buttons.forEach((button, position) => {
        button.setAttribute('aria-pressed', String(index === position));
        panels[position].hidden = index !== position;
      });
    }

    function select(index) {
      if (active === index) return;
      show(index);
      panels[index].dispatchEvent(new Event('portfolio-scene-cut', { bubbles: true }));
    }

    show(0);
    controls.hidden = false;
    selector.classList.add('is-interactive');
    buttons.forEach((button, index) => button.addEventListener('click', () => select(index)));
    controls.addEventListener('keydown', event => {
      const focused = buttons.indexOf(event.target);
      if (focused < 0) return;
      const next = {
        ArrowLeft: (focused + buttons.length - 1) % buttons.length,
        ArrowRight: (focused + 1) % buttons.length,
        Home: 0,
        End: buttons.length - 1
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      select(next);
      buttons[next].focus({ preventScroll: true });
    });
  });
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
  const hero = document.querySelector('.poster');
  const footer = document.querySelector('.site-footer');
  let pastHero = false;
  let atFooter = false;

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.target === hero) {
        pastHero = !entry.isIntersecting && entry.boundingClientRect.bottom <= 0;
        hero.classList.toggle('film-outside', !entry.isIntersecting);
      }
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
  const { initMotion } = await import('./motion.js?v=6');
  let lenisScript;
  initMotion(window.gsap, window.ScrollTrigger, () => lenisScript ??= loadScript('../assets/vendor/lenis.min.js'));
}

if (document.querySelector('.poster')) {
  setupNavigation();
  setupQuotes();
  setupShowcase();
  setupSceneSelectors();
  setupContact();
  setupFloatingContact();
  setupDesignReel();
} else {
  setupWebsitePreview();
  setupCasePreview();
  setupMotion();
}
