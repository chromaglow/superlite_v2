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
// The look has two sets of colours and the panel shows one. This is the other one, which this page cannot show.
const other = mode === 'dark'
  ? { mode: 'light', name: 'Work With Me', here: 'the dark pages', path: '/work-with-me/' }
  : { mode: 'dark', name: 'the dark pages', here: 'Work With Me', path: '/' };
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
    colours: { store: window.FrostingStore.createStore(store, published.colours), target: html, siteColours: false },   // no "web address" box: the page may only talk to itself (connect-src in src/site.js)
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
  const words = [old ? 'The published look changed after you started this draft. Publishing the draft replaces it.' : 'You are looking at a draft from an earlier visit.'];
  const parts = [];
  if (changesOther(draft)) {
    if (JSON.stringify(draft) === JSON.stringify(withOther(state.look, draft))) words[0] = 'You have a draft, but it changes nothing on this page.';
    words.push(`It also changes ${other.name}, which you cannot see from here.`.replace('also ', words[0].startsWith('You have') ? '' : 'also '));
    parts.push(
      action(`See ${other.name}`, async () => { await saveDraftNow(); location.href = other.path; }),
      action(`Drop only ${other.name}`, async () => {
        await saveDraftNow();
        const rest = withOther(draft, state.look);
        await keepDraft(JSON.stringify(rest) === JSON.stringify(state.look) ? null : rest, state.draft.base);
        await mount();
      }),
    );
  }
  drawer.notice.append(
    line(words.join(' ')),
    ...parts,
    action('Drop the draft', async () => {
      await api('draft/clear', {});
      state.draft = null;
      await mount();
    }),
  );
}

/* ── the colours this page cannot show ── */

const sameJson = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const changesOther = (look) => !sameJson(look.modes[other.mode], state.look.modes[other.mode]);
/** `look`, with the colours this page cannot show taken from `from`. */
const withOther = (look, from) => ({ ...look, modes: { ...look.modes, [other.mode]: from.modes[other.mode] } });

async function keepDraft(look, base) {
  await api(look ? 'draft' : 'draft/clear', look ? { look, base } : {});
  state.draft = look && { look, base };
  draft = look;
}

/** Publish sends both sets of colours. When the draft holds some this page cannot show, the person says what goes. */
function askAboutOther(look) {
  const shared = ['fontdant', 'standard', 'sprinkles'].some((part) => !sameJson(look[part], state.look[part]));
  const dialog = document.createElement('dialog');
  dialog.className = 'la-ask';
  dialog.setAttribute('aria-labelledby', 'la-ask-title');
  dialog.innerHTML = `<h3 id="la-ask-title">Your draft also changes ${other.name}</h3>
    <p>You cannot see those changes from this page. What should be published?</p>
    ${shared ? '<p>Fonts, text sizes and other shared settings are changed too. They go out everywhere either way.</p>' : ''}
    <div class="la-ask__acts"><button type="button" class="la-button" value="here">Only ${other.here}</button>
    <button type="button" class="la-button" value="both">Both</button>
    <button type="button" class="la-button" value="">Cancel</button></div>`;
  return new Promise((resolve) => {
    dialog.addEventListener('click', (event) => { if (event.target.matches('button')) dialog.close(event.target.value); });
    dialog.addEventListener('keydown', (event) => event.stopPropagation());   // Esc closes this question, not the drawer
    dialog.addEventListener('close', () => { dialog.remove(); resolve(dialog.returnValue); });
    drawer.root.append(dialog);
    dialog.showModal();
  });
}

/* ── publishing ── */

async function publish() {
  let kept = null;   // the other colours, when they stay behind as a draft
  if (changesOther(currentLook())) {
    const answer = await askAboutOther(currentLook());
    if (!answer) throw new Error('you cancelled.');
    if (answer === 'here') kept = currentLook();
  }
  publishing = true;
  clearTimeout(saveTimer);
  saveTimer = 0;
  try {
    const look = kept ? withOther(currentLook(), state.look) : currentLook();
    drawer.say('Publishing…');
    const done = await save('publish', { look, base: state.base });
    published(look, done);
    if (kept) await keepOther(withOther(look, kept));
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

/** Publishing clears the draft, so what stays behind is saved again. The look is out by now: a failure here is only about the draft. */
async function keepOther(look) {
  state.draft = { look, base: state.base };
  draft = look;
  settled = fingerprint(look);
  notice();
  try {
    await keepDraft(look, state.base);
  } catch {
    settled = '';
    drawer.say(`Published. The draft for ${other.name} is still on this page but was not saved.`, { bad: true });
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
