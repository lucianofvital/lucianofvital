function heroMotion(gsap, desktop) {
  const hero = document.querySelector('.hero');
  const words = [...hero.querySelectorAll('.hero-line > span')];
  const title = words.map(word => word.textContent);
  if (!hero.dataset.entered && !location.hash && scrollY < 64) {
    hero.dataset.entered = 'true';
    words.forEach((word, index) => {
      word.setAttribute('aria-hidden', 'true');
      word.replaceChildren(...Array.from(title[index], letter => {
        const character = document.createElement('span');
        character.className = 'hero-char';
        character.textContent = letter;
        return character;
      }));
    });

    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .fromTo(words, { clipPath: 'inset(-22% 0 100% 0)' }, { clipPath: 'inset(-22% -2% -5% -2%)', duration: .74, stagger: .1 }, 0)
      .from('.hero-char', { yPercent: 73, rotation: 7, duration: .72, stagger: .025 }, .05)
      .from('.hero-paper', { xPercent: 17, rotation: -16, duration: .86 }, 0)
      .from('.hero-portrait', { xPercent: 11, scale: 1.07, duration: .93 }, .04)
      .from('.hero-light', { xPercent: -35, opacity: 0, duration: .82 }, .19)
      .from('.hero-film', { xPercent: -12, duration: .69 }, .15);
  }

  const scene = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true }
  });
  scene.to('.hero-paper', { y: desktop ? 105 : 28, rotation: -4 }, 0)
    .to('.hero-portrait', { y: desktop ? 56 : 14 }, 0)
    .to('.hero-halftone', { y: desktop ? 138 : 40 }, 0)
    .to('.hero-light', { x: desktop ? 75 : 24, y: desktop ? 87 : 21 }, 0)
    .to('.hero-film', { x: desktop ? -42 : -14, y: desktop ? 20 : 8 }, 0);
  if (desktop) scene.to('.hero-line', { y: -68, stagger: .08 }, 0);
}

function editorialMotion(gsap, desktop) {
  const about = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: '.about-art', start: 'top bottom', end: 'bottom top', scrub: 1 }
  });
  about.fromTo('.about-backing', { x: desktop ? -42 : -15, rotation: -14 }, { x: 14, rotation: -5 }, 0)
    .fromTo('.about-photo', { y: desktop ? 52 : 18 }, { y: desktop ? -30 : -10 }, 0)
    .fromTo('.about-type', { x: desktop ? -42 : -12 }, { x: desktop ? 28 : 9 }, 0)
    .fromTo('.about-note', { y: 13 }, { y: -12 }, 0);

  gsap.utils.toArray('.skills-list li').forEach(row => {
    const marks = row.querySelector('.skill-mark');
    gsap.fromTo(marks, { x: desktop ? -55 : -14, rotation: -22, scale: .7 }, {
      x: 0, rotation: 0, scale: 1,
      scrollTrigger: { trigger: row, start: 'top 94%', end: 'bottom 64%', scrub: true }
    });
    if (desktop) {
      gsap.from(row.querySelector('h3'), {
        x: -24,
        clipPath: 'inset(0 15% 0 0)',
        scrollTrigger: { trigger: row, start: 'top 92%', end: 'bottom 61%', scrub: .5 }
      });
    }
  });

  gsap.utils.toArray('.process-list li').forEach(item => {
    gsap.from(item.querySelector('h3'), {
      y: 12, clipPath: 'inset(0 0 24% 0)', duration: .5, ease: 'power2.out',
      scrollTrigger: { trigger: item, start: 'top 89%', once: true }
    });
  });

  const banca = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: '.banca-art', start: 'top bottom', end: 'bottom top', scrub: .7 }
  });
  banca.fromTo('.banca-screen', { y: 20, rotation: 8 }, { y: -16, rotation: 1 }, 0)
    .fromTo('.banca-logo', { x: 8, rotation: -13 }, { x: -10, rotation: -3 }, 0);
}

function depthMotion(gsap, desktop) {
  const intensity = desktop ? 1 : .42;
  const scene = trigger => ({ trigger, start: 'top bottom', end: 'bottom top', scrub: .55 });
  gsap.fromTo('.projection-light', { x: -25 * intensity }, {
    x: 42 * intensity, ease: 'none', scrollTrigger: scene('.design-showcase')
  });

  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: scene('.recital-art') })
    .fromTo('.recital-backing', { y: -27 * intensity, rotation: -13 }, { y: 18 * intensity, rotation: -6 }, 0)
    .fromTo('.recital-photo', { y: 25 * intensity, scale: 1.065 }, { y: -20 * intensity, scale: 1.085 }, 0)
    .fromTo('.recital-zine', { y: 27 * intensity, rotation: -14 }, { y: -16 * intensity, rotation: -7 }, 0);

  if (!desktop) {
    gsap.utils.toArray('.project-visual').forEach(visual => {
      gsap.fromTo(visual.querySelector('img'), { y: 9 }, { y: -9, ease: 'none', scrollTrigger: scene(visual) });
    });
  }

  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: scene('.footer-art') })
    .fromTo('.footer-shadow', { y: -20 * intensity, rotation: -13 }, { y: 24 * intensity, rotation: -7 }, 0)
    .fromTo('.footer-ticket', { y: 24 * intensity, rotation: 10 }, { y: -20 * intensity, rotation: 3 }, 0)
    .fromTo('.footer-tape', { x: 25 * intensity, rotation: 28 }, { x: -16 * intensity, rotation: 15 }, 0)
    .fromTo('.footer-halftone', { y: 38 * intensity }, { y: -27 * intensity }, 0);
}

function caseMotion(gsap, desktop) {
  const figure = document.querySelector('.case-image');
  const image = figure.querySelector('img');
  gsap.fromTo(image, { y: desktop ? 24 : 9, scale: .98 }, {
    y: desktop ? -20 : -8, scale: 1.015, ease: 'none',
    scrollTrigger: { trigger: figure, start: 'top bottom', end: 'bottom top', scrub: .55 }
  });
}

function smoothScroll(gsap, ScrollTrigger, loadLenis) {
  const events = new AbortController();
  let lenis;
  const tick = time => lenis?.raf(time * 1000);

  function anchorClick(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const link = event.target.closest('a[href^="#"]:not(.skip)');
    if (!link?.hash || link.target) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
    const padding = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    lenis.scrollTo(scrollY + target.getBoundingClientRect().top - padding);
  }

  const ready = window.Lenis ? Promise.resolve() : loadLenis();
  ready.then(() => {
    if (events.signal.aborted || !window.Lenis) return;
    lenis = new window.Lenis({ lerp: .105, syncTouch: false, autoToggle: true, stopInertiaOnNavigate: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(tick);
    document.addEventListener('click', anchorClick, { signal: events.signal });
  }).catch(() => {});

  return {
    scrollTo(top, immediate) {
      if (lenis) lenis.scrollTo(top, { immediate });
      else window.scrollTo({ top, behavior: immediate ? 'instant' : 'smooth' });
    },
    destroy() {
      events.abort();
      gsap.ticker.remove(tick);
      lenis?.destroy();
    }
  };
}

function skillsCollage(gsap, ScrollTrigger) {
  const art = document.querySelector('.skills-art');
  const sheet = art.querySelector('.skills-paper');
  const samples = [...art.querySelectorAll('.skills-sample')];
  const rows = gsap.utils.toArray('.skills-list li');
  let active = -1;
  let transition;

  function activate(index) {
    if (active === index) return;
    active = index;
    transition?.kill();
    gsap.set(samples, { autoAlpha: 0 });
    transition = gsap.timeline({ defaults: { duration: .47, ease: 'power3.out' } })
      .fromTo(samples[index], {
        x: index % 2 ? -32 : 32, rotation: index % 2 ? -9 : 7, autoAlpha: 1, clipPath: 'inset(0 0 100% 0)'
      }, { x: 0, rotation: 0, autoAlpha: 1, clipPath: 'inset(0 0 0% 0)' }, 0)
      .to(sheet, { rotation: index % 2 ? -4 : -11, x: index % 2 ? 11 : 0 }, 0);
  }

  art.classList.add('is-moving');
  const context = gsap.context(self => {
    self.add('activate', activate);
    rows.forEach((row, index) => {
      ScrollTrigger.create({
        trigger: row, start: 'top 64%', end: 'bottom 64%',
        onEnter: () => self.activate(index), onEnterBack: () => self.activate(index)
      });
    });
    self.activate(Math.max(0, rows.findLastIndex(row => row.getBoundingClientRect().top < innerHeight * .64)));
  }, art);

  return () => {
    context.revert();
    art.classList.remove('is-moving');
  };
}

function setupGallery(gsap, scroller) {
  const stage = document.querySelector('[data-gallery]');
  const viewport = stage.querySelector('.gallery-window');
  const track = stage.querySelector('.work-track');
  const cards = [...track.children];
  const controls = stage.querySelector('.gallery-controls');
  const meter = stage.querySelector('.gallery-meter span');
  const count = stage.querySelector('.gallery-count');
  const buttons = [...stage.querySelectorAll('[data-step]')];
  const listeners = new AbortController();
  let current = 0;

  stage.classList.add('gallery-motion');
  controls.hidden = false;

  const distance = () => Math.max(1, track.scrollWidth - viewport.clientWidth);
  const maxIndex = cards.length - 1;
  const positions = () => cards.map(card => Math.min(card.offsetLeft - cards[0].offsetLeft, distance()) / distance());

  function update(trigger) {
    const progress = trigger.progress;
    const stops = positions();
    current = stops.reduce((closest, stop, index) =>
      Math.abs(stop - progress) <= Math.abs(stops[closest] - progress) ? index : closest, 0);
    meter.style.transform = `scaleX(${progress})`;
    const positionLabel = `${String(current + 1).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
    if (count.value !== positionLabel) count.value = positionLabel;
    buttons[0].setAttribute('aria-disabled', String(current === 0));
    buttons[1].setAttribute('aria-disabled', String(current === maxIndex));
  }

  const tween = gsap.to(track, {
    x: () => -distance(),
    ease: 'none',
    scrollTrigger: {
      id: 'trabalhos',
      trigger: stage,
      start: () => `top top+=${document.querySelector('.masthead').offsetHeight + 10}`,
      end: () => `+=${distance()}`,
      pin: true,
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate: update,
      onRefresh: update
    }
  });

  function show(index, behavior) {
    const { start, end } = tween.scrollTrigger;
    const top = start + (end - start) * positions()[index];
    const target = Math.min(Math.ceil(top), Math.floor(end - 1));
    if (scroller) scroller.scrollTo(target, behavior === 'instant');
    else window.scrollTo({ top: target, behavior });
  }

  cards.forEach(card => {
    gsap.fromTo(card.querySelector('.project-visual img'), { xPercent: -3, yPercent: 1 }, {
      xPercent: 3, yPercent: -1, ease: 'none',
      scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left right', end: 'right left', scrub: .5 }
    });
  });

  const listenerOptions = { signal: listeners.signal };
  buttons.forEach(button => button.addEventListener('click', () => {
    if (button.getAttribute('aria-disabled') === 'true') return;
    show(current + Number(button.dataset.step), 'smooth');
  }, listenerOptions));

  track.addEventListener('focusin', event => {
    const card = event.target.closest('.project');
    if (!card) return;
    const control = event.target.getBoundingClientRect();
    const frame = viewport.getBoundingClientRect();
    if (control.left < frame.left || control.right > frame.right) show(cards.indexOf(card), 'instant');
  }, listenerOptions);

  update(tween.scrollTrigger);
  return () => {
    listeners.abort();
    stage.classList.remove('gallery-motion');
    controls.hidden = true;
  };
}

function magneticButtons(gsap) {
  const handlers = new AbortController();
  const options = { signal: handlers.signal };
  const targets = gsap.utils.toArray('[data-magnetic] > span');

  for (const label of targets) {
    const button = label.parentElement;
    const x = gsap.quickTo(label, 'x', { duration: .32 });
    const y = gsap.quickTo(label, 'y', { duration: .32 });
    button.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse') return;
      const bounds = button.getBoundingClientRect();
      x((event.clientX - bounds.left - bounds.width / 2) * .08);
      y((event.clientY - bounds.top - bounds.height / 2) * .16);
    }, options);
    button.addEventListener('pointerleave', () => { x(0); y(0); }, options);
  }

  return () => handlers.abort();
}

export function initMotion(gsap, ScrollTrigger, loadLenis) {
  if (!gsap || !ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  const media = gsap.matchMedia();
  media.add({
    desktop: '(min-width: 1000px) and (min-height: 640px)',
    collage: '(min-width: 1100px)',
    finePointer: '(any-hover: hover) and (any-pointer: fine)',
    animate: '(prefers-reduced-motion: no-preference)'
  }, ({ conditions }) => {
    if (!conditions.animate) return;
    if (document.querySelector('.case-main')) {
      caseMotion(gsap, conditions.desktop);
      return;
    }

    const scroller = conditions.desktop && conditions.finePointer ? smoothScroll(gsap, ScrollTrigger, loadLenis) : null;
    heroMotion(gsap, conditions.desktop);
    editorialMotion(gsap, conditions.desktop);
    depthMotion(gsap, conditions.desktop);
    const stopGallery = conditions.desktop ? setupGallery(gsap, scroller) : null;
    const stopCollage = conditions.collage ? skillsCollage(gsap, ScrollTrigger) : null;
    const stopMagnets = conditions.finePointer ? magneticButtons(gsap) : null;
    return () => {
      stopGallery?.();
      stopCollage?.();
      stopMagnets?.();
      scroller?.destroy();
    };
  });

  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
