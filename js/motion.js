function heroMotion(gsap, desktop) {
  const hero = document.querySelector('.film-hero');
  const words = [...hero.querySelectorAll('.film-word')];
  const text = words.map(word => word.textContent.trim());
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  let reveal;
  let wave;

  words.forEach((word, index) => {
    const value = word.querySelector('span');
    word.setAttribute('role', 'button');
    word.setAttribute('aria-label', `Cena ${text[index].replace('.', '')}`);
    word.setAttribute('aria-pressed', String(index === 0));
    word.tabIndex = 0;
    value.setAttribute('aria-hidden', 'true');
    value.replaceChildren(...Array.from(text[index], letter => {
      const glyph = document.createElement('span');
      glyph.className = 'film-letter';
      glyph.textContent = letter;
      return glyph;
    }));
  });

  function select(word, repeat = false) {
    if (!repeat && hero.dataset.scene === word.dataset.shot) return;
    if (reveal?.isActive()) {
      if (!repeat) {
        reveal.eventCallback('onComplete', () => {
          if (word.matches(':hover')) select(word);
        });
        return;
      }
      reveal.eventCallback('onComplete', null).progress(1);
    }
    hero.dataset.scene = word.dataset.shot;
    words.forEach(item => item.setAttribute('aria-pressed', String(item === word)));
    wave?.progress(1).kill();
    wave = gsap.fromTo(word.querySelectorAll('.film-letter'),
      { yPercent: 32, scaleY: .68, opacity: .66, filter: 'blur(3px)' },
      { yPercent: 0, scaleY: 1, opacity: 1, filter: 'blur(0px)', duration: .53, stagger: .029, ease: 'power3.out' }
    );
  }

  words.forEach(word => {
    word.addEventListener('pointerenter', event => {
      if (desktop && event.pointerType === 'mouse') select(word);
    }, options);
    word.addEventListener('click', () => select(word, true), options);
    word.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      select(word, true);
    }, options);
  });

  function enter() {
    if (scrollY > 125) return;
    reveal?.eventCallback('onComplete', null).progress(1).kill();
    wave?.progress(1).kill();
    const letters = hero.querySelectorAll('.film-letter');
    const lines = hero.querySelectorAll('.film-word > span');
    reveal = gsap.timeline({ defaults: { ease: 'power3.out' } })
      .fromTo('.film-curtain', { scaleY: 1 }, { scaleY: 0, duration: .85 }, 0)
      .fromTo('.film-portrait img', { xPercent: 17, scale: 1.105, opacity: .31 }, { xPercent: 0, scale: 1, opacity: 1, duration: 1.04 }, 0)
      .fromTo(lines, { clipPath: 'inset(-30% -20% 100% -20%)' }, { clipPath: 'inset(-30% -20% -12% -20%)', duration: .74, stagger: .15 }, .07)
      .fromTo(letters, { yPercent: 84, rotation: 6, opacity: .47, filter: 'blur(6px)' },
        { yPercent: 0, rotation: 0, opacity: 1, filter: 'blur(0px)', duration: .74, stagger: .035 }, .09)
      .fromTo('.film-bottom', { y: 18, opacity: .4 }, { y: 0, opacity: 1, duration: .43 }, .58);
  }

  document.addEventListener('portfolio-opening-reveal', enter, options);
  if (!document.documentElement.classList.contains('has-opening') && !hero.dataset.entered && !location.hash) enter();
  hero.dataset.entered = 'true';

  const scene = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: .55 }
  });
  scene.to('.film-landscape', { y: desktop ? 103 : 44, scale: 1.13 }, 0)
    .to('.film-type', { x: desktop ? -105 : -32, y: desktop ? -82 : -30 }, 0)
    .to('.film-portrait', { y: desktop ? 75 : 24 }, 0)
    .to('.film-title', { y: desktop ? -71 : -25 }, 0);

  return () => {
    listeners.abort();
    reveal?.kill();
    wave?.kill();
    hero.dataset.scene = 'design';
    words.forEach((word, index) => {
      const value = word.querySelector('span');
      word.removeAttribute('role');
      word.removeAttribute('aria-label');
      word.removeAttribute('aria-pressed');
      word.removeAttribute('tabindex');
      value.removeAttribute('aria-hidden');
      value.textContent = text[index];
    });
  };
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
}

function depthMotion(gsap, desktop) {
  const intensity = desktop ? 1 : .43;
  const scene = trigger => ({ trigger, start: 'top bottom', end: 'bottom top', scrub: .55 });
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: scene('.design-floor') })
    .fromTo('.design-backdrop', { y: 39 * intensity }, { y: -37 * intensity }, 0)
    .fromTo('.design-stack', { y: -22 * intensity }, { y: 23 * intensity }, 0);

  if (!desktop) {
    gsap.utils.toArray('.project-visual').forEach(visual => {
      gsap.fromTo(visual.querySelector('img'), { y: 9 }, { y: -9, ease: 'none', scrollTrigger: scene(visual) });
    });
  }

  gsap.fromTo('.quote-panel', { y: 19 * intensity }, {
    y: -13 * intensity, ease: 'none', scrollTrigger: scene('.contact')
  });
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
    const stopHero = heroMotion(gsap, conditions.desktop);
    editorialMotion(gsap, conditions.desktop);
    depthMotion(gsap, conditions.desktop);
    const stopGallery = conditions.desktop ? setupGallery(gsap, scroller) : null;
    const stopCollage = conditions.collage ? skillsCollage(gsap, ScrollTrigger) : null;
    const stopMagnets = conditions.finePointer ? magneticButtons(gsap) : null;
    return () => {
      stopHero();
      stopGallery?.();
      stopCollage?.();
      stopMagnets?.();
      scroller?.destroy();
    };
  });

  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
