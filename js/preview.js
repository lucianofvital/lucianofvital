const projectOrigin = 'https://lucianofvital.github.io';
const widePreview = matchMedia('(min-width: 700px)');

function icon(name) {
  const url = new URL(`../assets/icons.svg#${name}`, import.meta.url);
  return `<svg class="icon" aria-hidden="true" focusable="false"><use href="${url.href}"></use></svg>`;
}

function createDialog() {
  const dialog = document.createElement('dialog');
  dialog.className = 'project-preview';
  dialog.setAttribute('aria-labelledby', 'site-preview-title');
  dialog.setAttribute('data-lenis-prevent', '');
  dialog.innerHTML = `
    <div class="preview-header">
      <div>
        <h2 class="preview-title display" id="site-preview-title"></h2>
        <p class="preview-address"></p>
      </div>
      <form method="dialog">
        <button class="button button-outline" autofocus>${icon('close')} Fechar</button>
      </form>
    </div>
    <div class="preview-tools">
      <div class="preview-modes" role="group" aria-label="Visualização do projeto">
        <button class="preview-desktop" type="button" data-mode="desktop" aria-pressed="false">${icon('monitor')} Computador</button>
        <button type="button" data-mode="mobile" aria-pressed="false">${icon('phone')} Celular</button>
        <button type="button" data-mode="capture" aria-pressed="false">${icon('image')} Captura</button>
      </div>
      <a class="text-link" href="" target="_blank" rel="noopener noreferrer" data-open-external>${icon('external')} Abrir em nova aba</a>
    </div>
    <div class="preview-screen grain">
      <figure class="preview-still" hidden>
        <img alt="">
        <figcaption></figcaption>
      </figure>
      <div class="preview-status" role="status" hidden>Carregando o site…</div>
    </div>
  `;
  document.body.append(dialog);
  return dialog;
}

export function setupWebsitePreview() {
  const links = [...document.querySelectorAll('[data-site-preview]')].filter(link => {
    const { origin } = new URL(link.href);
    return origin === projectOrigin && origin !== location.origin;
  });
  if (!links.length || typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) return;

  const dialog = createDialog();
  const title = dialog.querySelector('h2');
  const address = dialog.querySelector('.preview-address');
  const modes = [...dialog.querySelectorAll('button[data-mode]')];
  const screen = dialog.querySelector('.preview-screen');
  const figure = screen.querySelector('figure');
  const poster = figure.querySelector('img');
  const caption = figure.querySelector('figcaption');
  const status = screen.querySelector('[role="status"]');
  const external = dialog.querySelector('[data-open-external]');
  let opener;
  let frame;
  let timeout;
  let loading = false;

  function choose(mode) {
    const still = mode === 'capture';
    screen.dataset.mode = mode;
    figure.hidden = !still;
    if (frame) frame.hidden = still;
    status.hidden = !loading || still;
    modes.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.mode === mode)));
  }

  function show(link) {
    const { hostname, pathname } = new URL(link.href);
    opener = link;
    title.textContent = link.dataset.name;
    address.textContent = hostname + pathname.replace(/\/$/, '');
    external.href = link.href;
    poster.src = link.dataset.shot;
    poster.alt = `Captura de ${link.dataset.name}`;
    caption.textContent = 'Captura da versão publicada';

    const preview = document.createElement('iframe');
    preview.title = `Site de ${link.dataset.name}`;
    preview.setAttribute('sandbox', 'allow-scripts allow-same-origin');
    preview.referrerPolicy = 'no-referrer';
    preview.src = link.href;
    frame = preview;
    loading = true;
    status.textContent = 'Carregando o site…';

    preview.addEventListener('load', () => {
      if (frame !== preview) return;
      clearTimeout(timeout);
      loading = false;
      status.hidden = true;
    }, { once: true });

    timeout = window.setTimeout(() => {
      if (frame !== preview) return;
      status.textContent = 'Carregamento lento. A captura também está disponível.';
    }, 9_000);

    screen.append(preview);
    choose(widePreview.matches ? 'desktop' : 'mobile');
    dialog.showModal();
  }

  for (const link of links) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(link);
    });
  }

  modes.forEach(button => button.addEventListener('click', () => choose(button.dataset.mode)));
  widePreview.addEventListener('change', ({ matches }) => {
    if (!matches && dialog.open && screen.dataset.mode === 'desktop') choose('mobile');
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const { top, right, bottom, left } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    clearTimeout(timeout);
    frame?.remove();
    frame = undefined;
    loading = false;
    opener?.focus({ preventScroll: true });
  });
}
