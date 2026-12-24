// The settings drawer: its markup, its width and opening/closing. Sizes and keys follow Fournée's app reference.
const WIDTH = 840;
const MIN = 560;
const KEEP_VISIBLE = 48;
const clamp = (width) => Math.round(Math.max(Math.min(MIN, innerWidth), Math.min(width, innerWidth - KEEP_VISIBLE)));

const TOAST = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" transform="rotate(-14 12 12)" d="M5.5 10.6C3.4 10.4 2.6 8 3.7 6.2 5 4.1 8.3 3 12 3s7 1.1 8.3 3.2c1.1 1.8.3 4.2-1.8 4.4v8.9a1.5 1.5 0 0 1-1.5 1.5H7a1.5 1.5 0 0 1-1.5-1.5z"/></svg>';

export function buildDrawer({ onOpen, onClose }) {
  const root = document.createElement('div');
  root.className = 'la-root';
  root.dataset.fourneePanel = '';
  root.innerHTML = `
    <button type="button" class="la-open" title="Fournee settings" aria-label="Fournee settings" aria-haspopup="dialog" aria-expanded="false" aria-controls="la-drawer">${TOAST}</button>
    <div class="la-drawer" id="la-drawer" role="dialog" aria-labelledby="la-title" hidden>
      <div class="la-edge" role="separator" aria-orientation="vertical" tabindex="0" title="Drag to resize · double-click to reset" aria-label="Drag to resize the settings panel. Double-click to reset."></div>
      <header class="la-head">
        <h2 id="la-title" tabindex="-1">Fournee settings</h2>
        <button type="button" class="la-close" aria-label="Close settings">✕</button>
      </header>
      <div class="la-body">
        <p class="la-where" data-where></p>
        <div class="la-notice" data-notice hidden></div>
        <section aria-labelledby="la-look"><h3 id="la-look">Look</h3><div data-panel></div></section>
        <section aria-labelledby="la-earlier"><h3 id="la-earlier">Earlier looks</h3>
          <p>Pick one to see it on this page. Nothing changes for visitors until you publish it.</p>
          <ol class="la-earlier" data-earlier></ol></section>
      </div>
      <p class="la-status" data-status role="status"></p>
    </div>`;
  document.body.append(root);

  const $ = (selector) => root.querySelector(selector);
  const [button, drawer, edge, title] = ['.la-open', '.la-drawer', '.la-edge', '#la-title'].map($);
  let width = WIDTH;
  const setWidth = (value) => {
    width = clamp(value);
    root.style.setProperty('--la-width', `${width}px`);
    edge.setAttribute('aria-valuenow', String(width));
  };

  const open = ({ focus = true } = {}) => {
    if (!drawer.hidden) return;
    drawer.hidden = false;
    button.setAttribute('aria-expanded', 'true');
    if (focus) title.focus();
    onOpen();
  };
  const close = () => {
    if (drawer.hidden) return;
    drawer.hidden = true;
    button.setAttribute('aria-expanded', 'false');
    button.focus();
    onClose();
  };

  button.addEventListener('click', () => (drawer.hidden ? open() : close()));
  $('.la-close').addEventListener('click', close);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !event.defaultPrevented) close();
  });
  edge.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    edge.setPointerCapture(event.pointerId);
    drawer.dataset.dragging = '';
  });
  edge.addEventListener('pointermove', (event) => { if ('dragging' in drawer.dataset) setWidth(innerWidth - event.clientX); });
  for (const end of ['pointerup', 'pointercancel']) edge.addEventListener(end, () => { delete drawer.dataset.dragging; });
  edge.addEventListener('dblclick', () => setWidth(WIDTH));
  edge.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 160 : 40;
    const next = { ArrowLeft: width + step, ArrowRight: width - step, Home: MIN, End: innerWidth, Enter: WIDTH }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setWidth(next);
  });
  addEventListener('resize', () => setWidth(width));
  setWidth(WIDTH);

  return {
    root,
    open,
    isOpen: () => !drawer.hidden,
    panel: $('[data-panel]'),
    where: $('[data-where]'),
    notice: $('[data-notice]'),
    earlier: $('[data-earlier]'),
    say(text, { bad = false, link } = {}) {
      const status = $('[data-status]');
      status.replaceChildren(text);
      status.toggleAttribute('data-bad', bad);
      if (link) {
        const a = Object.assign(document.createElement('a'), { href: link, textContent: 'See the build', target: '_blank', rel: 'noopener noreferrer' });
        status.append(' ', a);
      }
    },
  };
}
