export const swipeGalleryQuery = '(max-width: 999px), (max-height: 639px), (hover: none)';

export function closestProject(stops, position) {
  return stops.reduce((closest, stop, index) =>
    Math.abs(stop - position) <= Math.abs(stops[closest] - position) ? index : closest, 0);
}

export function projectControls(stage, total) {
  const controls = stage.querySelector('.gallery-controls');
  const meter = controls.querySelector('.gallery-meter span');
  const count = controls.querySelector('.gallery-count');
  const buttons = [...controls.querySelectorAll('[data-step]')];

  return {
    buttons,
    render(index, progress) {
      meter.style.transform = `scaleX(${progress})`;
      const label = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
      if (count.value !== label) count.value = label;
      buttons[0].setAttribute('aria-disabled', String(index === 0));
      buttons[1].setAttribute('aria-disabled', String(index === total - 1));
    }
  };
}

export function setupSwipeGallery() {
  const stage = document.querySelector('[data-gallery]');
  const viewport = stage.querySelector('.gallery-window');
  const cards = [...stage.querySelectorAll('.work-track > .project')];
  const { buttons, render } = projectControls(stage, cards.length);
  const swipe = matchMedia(swipeGalleryQuery);
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;

  function canSwipe() {
    return swipe.matches && !stage.classList.contains('gallery-motion');
  }

  function stops() {
    const start = cards[0].offsetLeft;
    return cards.map(card => card.offsetLeft - start);
  }

  function update() {
    if (!canSwipe()) return;
    const positions = stops();
    current = closestProject(positions, viewport.scrollLeft);
    const progress = viewport.scrollLeft / Math.max(1, positions.at(-1));
    render(current, Math.max(0, Math.min(1, progress)));
  }

  function goTo(index) {
    const positions = stops();
    viewport.scrollTo({
      left: positions[Math.max(0, Math.min(cards.length - 1, index))],
      behavior: reducedMotion.matches ? 'instant' : 'smooth'
    });
  }

  function adapt() {
    if (swipe.matches) {
      viewport.tabIndex = 0;
      update();
    } else {
      viewport.removeAttribute('tabindex');
      viewport.scrollLeft = 0;
    }
  }

  stage.querySelector('.gallery-controls').hidden = false;
  stage.addEventListener('gallery-mode', adapt);
  viewport.addEventListener('scroll', update, { passive: true });
  swipe.addEventListener('change', adapt);
  if ('ResizeObserver' in window) new ResizeObserver(update).observe(viewport);
  buttons.forEach(button => button.addEventListener('click', () => {
    if (canSwipe() && button.getAttribute('aria-disabled') !== 'true') goTo(current + Number(button.dataset.step));
  }));
  viewport.addEventListener('keydown', event => {
    if (!canSwipe() || event.target !== viewport) return;
    const target = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: cards.length - 1 }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    goTo(target);
  });
  adapt();
}
