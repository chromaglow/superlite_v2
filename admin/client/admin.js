// Runs on every page of the private copy: the toast button, the drawer with Fournée's panel, the draft,
// Publish and the earlier looks. It paints with the same code the site is built with, so the colours and type are
// what gets published. Only quiet text differs while the panel is open: same shade, slightly thinner letters.
import { htmlAttrs, lookCss, modeRecipe, withRecipe } from '../../src/theme/look.mjs';
import { api } from './api.js';
import { buildDrawer } from './drawer.js';

const PANEL = '/_admin/panel/';
const FONTS = '/fonts/library';
const OPEN_KEY = 'look-admin.open';
const WATCH_KEY = 'look-admin.watch';
const POLL_MS = 5000;
const GIVE_UP_MS = 15 * 60_000;

const html = document.documentElement;
const mode = html.dataset.theme === 'light' || (!html.dataset.theme && /^\/work-with-me\/?$/.test(location.pathname)) ? 'light' : 'dark';
const attrsBefore = new Map();
const sheet = Object.assign(document.createElement('style'), { id: 'look-preview' });
document.head.append(sheet);

let state = null;       // what the Worker says: published look, its base, the draft
let steps = null;       // the mounted panel
let draft = null;       // the look being edited, or null when it is the published one
let saveTimer = 0;
let mounting = 0;
let publishing = false;

const drawer = buildDrawer({
  onOpen() {
    sessionStorage.setItem(OPEN_KEY, '1');
    mount();
  },
  onClose() {
    sessionStorage.removeItem(OPEN_KEY);
    flushDraft();
    unmount();
    paint(state?.look);
  },
});

start();

async function start() {
  try {
    state = await api('state');
  } catch (error) {
    drawer.say(error.message, { bad: true });
    if (sessionStorage.getItem(OPEN_KEY)) drawer.open({ focus: false });
    return;
  }
  drawer.where.textContent = state.practice
    ? `This is the practice copy, not the live site. Publish saves to the branch “${state.branch}”; visitors see no change.`
    : 'Publish changes the live site.';
  paint(state.look);
  if (sessionStorage.getItem(OPEN_KEY) && !drawer.isOpen()) drawer.open({ focus: false });
  else if (drawer.isOpen()) mount();
  const watching = sessionStorage.getItem(WATCH_KEY);
  if (watching) watch(watching).catch((error) => drawer.say(error.message, { bad: true, link: error.link }));
}

/** Puts a whole look on the page, both modes, the way the built site would. */
function paint(look) {
  for (const [name, value] of attrsBefore) value === null ? html.removeAttribute(name) : html.setAttribute(name, value);
  attrsBefore.clear();
  sheet.textContent = look ? lookCss(look) : '';
  if (!look) return;
  for (const [name, value] of Object.entries(htmlAttrs(look, mode))) {
    attrsBefore.set(name, html.getAttribute(name));
    html.setAttribute(name, value);
  }
}

/** Takes the panel's live values off the page. */
function unmount() {
  mounting += 1;
  steps?.destroy();
  steps = null;
  drawer.panel.replaceChildren();
  for (const name of [...html.style]) if (name.startsWith('--fr-')) html.style.removeProperty(name);
  const live = document.getElementById('fontdant-live');
  if (live) live.textContent = '';
}

let panelFiles = null;
function loadPanel() {
  panelFiles ??= new Promise((resolve, reject) => {
    const script = Object.assign(document.createElement('script'), { src: `${PANEL}load-panel.js`, onload: resolve, onerror: () => reject(new Error('The panel did not load. Reload the page.')) });
    document.head.append(script);
  }).then(() => window.FourneePanel.load(PANEL));
  panelFiles.catch(() => { panelFiles = null; });
  return panelFiles;
}

async function mount() {
  if (!state) return;
  unmount();
  const turn = mounting;
  if (!state.look) {
    drawer.say(`The published look could not be read: ${state.problem}`, { bad: true });
    return;
  }
  drawer.say('Opening the panel…');
  try {
    await loadPanel();
  } catch (error) {
    drawer.say(error.message, { bad: true });
    return;
  }
  if (turn !== mounting || !drawer.isOpen()) return;

  draft = state.draft?.look ?? null;
  notice();
  paint(draft ?? state.look);
  const holder = document.createElement('div');   // fresh each time: the panel leaves listeners on its container
  drawer.panel.replaceChildren(holder);
  const store = panelStore();
  const published = panelValues(state.look);
  steps = window.KitchenSteps.mount(holder, {
    colours: { store: window.FrostingStore.createStore(store, published.colours), target: html },
    type: { store: window.FontdantPanel.createStore(store, published.type), client: 'ezrashively.com', baseUrl: FONTS, metricsUrl: `${PANEL}metrics.js` },
    sprinkles: window.KitchenSprinkles.store(store),
    name: state.look.name, client: 'ezrashively.com',
    // Plain colours only: the panel copies whatever is in here into the recipe's colours, pins and gradients included.
    designColors: () => Object.fromEntries(Object.entries(published.colours).filter(([, value]) => /^#[0-9a-f]{6}$/i.test(value))),
    updates: false,
    publishFor: state.practice ? 'you' : 'everyone',
    onChange: changed,
  });
  await steps.ready;
  if (turn !== mounting) return;
  settled = fingerprint(currentLook());
  drawer.say(draft ? 'Your draft is back. Visitors do not see it until you publish.' : 'This is the published look. Changes show here as you make them.');
  listEarlier();
}

/* ── between the panel's own shapes and the site's look ── */

function panelValues(look) {
  const recipe = modeRecipe(look, mode);
  const { colors } = window.KitchenRecipe.toLook(recipe);
  if (recipe.standard) colors.standard = recipe.standard;
  return { colours: colors, type: recipe.fontdant, sprinkles: recipe.sprinkles };
}

function currentLook() {
  const recipe = steps.recipe();
  // The panel leaves hand-pinned colours out of the recipe it hands over.
  const { overrides } = steps.frosting().draft();
  if (overrides && Object.keys(overrides).length) recipe.frosting.overrides = { ...overrides };
  return withRecipe(draft ?? state.look, mode, recipe);
}

/** The storage the panel thinks it has. Its first "published" write is colours, so that is where Publish happens:
 *  if it fails, the panel itself says "Not published" and keeps its unpublished dot. */
function panelStore() {
  const published = panelValues(state.look);
  const now = draft ? panelValues(draft) : published;
  const values = {
    theme: published.colours, draft: now.colours,
    type: published.type, 'type.draft': now.type,
    sprinkles: published.sprinkles, 'sprinkles.draft': now.sprinkles,
  };
  const kept = (key) => (key === 'favorites' || key === 'type.favorites' ? `look-admin.${key}` : null);   // saved palettes: this browser only
  return {
    get: async (key) => (kept(key) ? localStorage.getItem(kept(key)) : key in values ? JSON.stringify(values[key]) : null),
    set: async (key, text) => {
      if (kept(key)) return localStorage.setItem(kept(key), text);
      if (key === 'theme') await publish();
      values[key] = JSON.parse(text);
    },
  };
}

/* ── the draft ── */

let settled = '';
const fingerprint = (look) => JSON.stringify(look);

function changed() {
  if (!steps || publishing) return;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(saveDraft, 700);
}

function flushDraft() {
  if (!saveTimer) return;
  clearTimeout(saveTimer);
  saveDraft();
}

async function saveDraft() {
  saveTimer = 0;
  if (!steps || publishing) return;
  try {
    const look = currentLook();
    const print = fingerprint(look);
    if (print === settled) return;
    settled = print;
    const base = state.draft?.base ?? state.base;
    state.draft = { look, base };
    draft = look;
    await api('draft', { look, base });
    if (steps && draft === look) paint(look);   // the panel moves only its own variables; the rest of the look's CSS follows here
    if (!publishing) drawer.say('Draft kept. Visitors do not see it until you publish.');
  } catch (error) {
    settled = '';
    drawer.say(`This draft was not kept: ${error.message}`, { bad: true });
  }
}

function notice() {
  drawer.notice.replaceChildren();
  drawer.notice.hidden = !draft;
  if (!draft) return;
  const old = state.draft.base && state.draft.base !== state.base;
  drawer.notice.append(
    line(old ? 'The published look changed after you started this draft. Publishing the draft replaces it.' : 'You are looking at a draft from an earlier visit.'),
    action('Drop the draft', async () => {
      await api('draft/clear', {});
      state.draft = null;
      await mount();
    }),
  );
}

/* ── publishing ── */

async function publish() {
  publishing = true;
  clearTimeout(saveTimer);
  saveTimer = 0;
  try {
    const look = currentLook();
    drawer.say('Publishing…');
    const done = await save('publish', { look, base: state.base });
    published(look, done);
    await watch(done.commit);
  } finally {
    publishing = false;
  }
}

/** Sends a look to be saved. When nobody can say whether it was, this page stops there instead of guessing:
 *  the panel would call any error "Not published". */
async function save(path, body) {
  try {
    return await api(path, body);
  } catch (error) {
    if (error.code !== 'unsure') throw error;
    const message = 'It is not known whether this look was saved. Reload the page to see which look is published.';
    unmount();
    state = null;
    drawer.earlier.replaceChildren();
    drawer.notice.hidden = false;
    drawer.notice.replaceChildren(line(message), action('Reload the page', () => location.reload()));
    drawer.say(message, { bad: true });
    throw new Error(message);
  }
}

function published(look, { base, commit }) {
  state = { ...state, look, base, draft: null };
  draft = null;
  settled = fingerprint(look);
  sessionStorage.setItem(WATCH_KEY, commit);
  notice();
  listEarlier();
}

/** Follows a saved look until it is live. Throws only when the site's build failed: not being able to check is no failure. */
async function watch(commit) {
  const started = Date.now();
  for (;;) {
    let answer;
    try {
      answer = await api(`status?commit=${commit}`);
    } catch {
      drawer.say('The look is saved. Whether it is live yet could not be checked. Reload the page to check again.', { bad: true });
      return;
    }
    const { state: now, message, link } = answer;
    drawer.say(message, { bad: now === 'failed', link });
    if (now !== 'publishing') sessionStorage.removeItem(WATCH_KEY);
    if (now === 'failed') throw Object.assign(new Error(message), { link });
    if (now !== 'publishing') return;
    if (Date.now() - started > GIVE_UP_MS) {
      drawer.say('The look is saved, but still not live after 15 minutes. Look at the build to see why.', { bad: true, link });
      return;
    }
    await new Promise((resolve) => { setTimeout(resolve, POLL_MS); });
  }
}

/* ── earlier looks ── */

const when = (date) => new Date(date).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });

async function listEarlier() {
  let looks;
  try {
    ({ looks } = await api('history'));
  } catch (error) {
    drawer.earlier.replaceChildren(row(line(`The list could not be read: ${error.message}`)));
    return;
  }
  drawer.earlier.replaceChildren(...looks.map((entry, i) => (i === 0
    ? row(line(`${when(entry.date)} (published now)`), small(entry.title))
    : row(line(when(entry.date)), small(entry.title), action('See it', () => seeEarlier(entry))))));
}

async function seeEarlier(entry) {
  await saveDraftNow();
  const { look } = await api(`earlier?commit=${entry.commit}`);
  unmount();
  paint(look);
  drawer.notice.hidden = false;
  drawer.notice.replaceChildren(
    line(`This is the look from ${when(entry.date)}. Only you see it.`),
    action('Publish this look', async () => {
      drawer.say('Publishing…');
      const done = await save('restore', { commit: entry.commit, base: state.base });
      const keep = state.draft;
      published(look, done);
      state.draft = keep;   // going back does not throw away a draft
      await mount();
      await watch(done.commit);
    }),
    action('Back', mount),
  );
  drawer.notice.scrollIntoView({ block: 'nearest' });
  drawer.say('Showing an earlier look.');
}

async function saveDraftNow() {
  if (!saveTimer) return;
  clearTimeout(saveTimer);
  await saveDraft();
}

/* ── small pieces of the drawer ── */

const line = (text) => Object.assign(document.createElement('p'), { textContent: text });
const small = (text) => Object.assign(document.createElement('p'), { textContent: text, className: 'la-small' });
const row = (...parts) => {
  const li = document.createElement('li');
  li.append(...parts);
  return li;
};
function action(label, run) {
  const button = Object.assign(document.createElement('button'), { type: 'button', textContent: label, className: 'la-button' });
  button.addEventListener('click', async () => {
    button.disabled = true;
    try {
      await run();
    } catch (error) {
      drawer.say(error.message, { bad: true, link: error.link });
    } finally {
      button.disabled = false;
    }
  });
  return button;
}
