(() => {
  const root = document.documentElement;
  const opening = document.querySelector('.opening');
  const replay = document.querySelector('[data-replay-opening]');
  const skip = opening.querySelector('.opening-skip');
  const count = opening.querySelector('.opening-count');
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const images = [...document.querySelectorAll('[data-opening-asset]')];
  let current;

  function dismiss(focus) {
    if (!current) return;
    cancelAnimationFrame(current.frame);
    current = null;
    opening.classList.add('is-leaving');
    document.dispatchEvent(new Event('portfolio-opening-reveal'));
    if (focus) replay.focus({ preventScroll: true });
    window.setTimeout(() => {
      if (!current) root.classList.remove('has-opening');
    }, 560);
  }

  function start() {
    if (current || !motion.matches) return;
    const run = { frame: 0, ready: 0 };
    current = run;
    const startTime = performance.now();
    const tasks = [document.fonts?.ready, ...images.map(image => image.decode())];
    opening.classList.remove('is-leaving');
    root.classList.add('has-opening');
    opening.style.setProperty('--opening-progress', '0');
    count.textContent = '000';

    try { sessionStorage.setItem('lv-opening-seen', '1'); } catch {}
    tasks.forEach(task => Promise.resolve(task).catch(() => {}).finally(() => { run.ready++; }));

    function draw(now) {
      if (current !== run) return;
      const elapsed = now - startTime;
      const progress = elapsed >= 2900 ? 1 : Math.min(run.ready / tasks.length, elapsed / 1170);
      opening.style.setProperty('--opening-progress', String(progress));
      count.textContent = String(Math.floor(progress * 100)).padStart(3, '0');
      if (progress === 1) window.setTimeout(() => { if (current === run) dismiss(document.activeElement === skip); }, 130);
      else run.frame = requestAnimationFrame(draw);
    }

    run.frame = requestAnimationFrame(draw);
  }

  replay.hidden = !motion.matches;
  replay.addEventListener('click', start);
  skip.addEventListener('click', () => dismiss(true));
  document.addEventListener('keydown', event => {
    if (current && event.key === 'Escape') dismiss(true);
    if (current && event.key === 'Tab') {
      event.preventDefault();
      skip.focus();
    }
  });
  motion.addEventListener('change', () => {
    replay.hidden = !motion.matches;
    if (!motion.matches && current) {
      dismiss(false);
      root.classList.remove('has-opening');
    }
  });

  if (root.classList.contains('has-opening')) start();
})();
