// Opens the admin in a real browser over a packed build of the site, and uses it on Home, a post and Work With Me.
//   node test/browser.mjs [folder of a built site]     pictures go to .build/
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { createServer } from 'node:net';
import { join, resolve } from 'node:path';
import { chromium } from 'playwright-core';
import { lookCss, serializeLook } from '../../src/theme/look.mjs';
import { gather } from '../scripts/assets.mjs';
import { CSS, LOOK, adminDir, fakeLogins, loudLook, startAdmin, startLook } from './fakes.mjs';

const dist = resolve(process.argv[2] ?? join(adminDir, '../dist'));
if (!existsSync(join(dist, 'index.html'))) throw new Error(`No built site in ${dist}. Run "npm run build" in the site folder first.`);
const shots = join(adminDir, '.build');
mkdirSync(shots, { recursive: true });

// The Worker's own files with this build packed in as the practice copy, exactly as for a deploy.
const assets = join(shots, 'browser-assets');
await gather({ out: assets, site: dist, branch: 'look-practice' });

const port = await new Promise((done) => { const s = createServer().listen(0, '127.0.0.1', () => { const { port: p } = s.address(); s.close(() => done(p)); }); });
const logins = await fakeLogins();
const admin = await startAdmin({ logins, assets, port, settings: { ADMIN_HOST: `127.0.0.1:${port}` } });
const origin = `http://127.0.0.1:${port}`;
const browser = await chromium.launch({ headless: true });
const problems = [];

async function newVisit() {
  const context = await browser.newContext({ viewport: { width: 1600, height: 1000 }, extraHTTPHeaders: { 'cf-access-jwt-assertion': await logins.sign() } });
  context.setDefaultTimeout(10_000);
  const page = await context.newPage();
  page.on('console', (m) => { if (m.type() === 'error') problems.push(`${page.url()}: ${m.text()}`); });
  page.on('pageerror', (e) => problems.push(`${page.url()}: ${e.stack}`));
  page.on('request', (r) => { if (!r.url().startsWith(origin) && !/^(data|blob):/.test(r.url())) problems.push(`asked another address: ${r.url()}`); });
  return { context, page };
}
const ready = (page) => page.waitForFunction(() => /draft is back|published look/i.test(document.querySelector('[data-status]')?.textContent ?? ''));
const said = (page, text) => page.waitForFunction((t) => document.querySelector('[data-status]').textContent.includes(t), text);
const role = (page, name) => page.evaluate((n) => getComputedStyle(document.documentElement).getPropertyValue(`--fr-${n}`).trim().toUpperCase(), name);

/** Right-clicks a piece of the page that wears a role and types a new colour for it. */
async function recolour(page, selector, name, colour) {
  await page.waitForFunction(() => !document.getAnimations().some((a) => a.playState === 'running' && a.effect?.getComputedTiming().iterations !== Infinity));   // intros
  const spot = await page.evaluate(([s, value]) => {
    const probe = document.createElement('i');
    probe.style.color = value;
    document.body.append(probe);
    const wanted = getComputedStyle(probe).color;
    probe.remove();
    for (const el of document.querySelectorAll(s)) {
      if (el.closest('.la-root') || getComputedStyle(el).color !== wanted || ![...el.childNodes].some((n) => n.nodeType === 3 && n.nodeValue.trim())) continue;
      el.scrollIntoView({ block: 'center', behavior: 'instant' });
      const box = [...el.getClientRects()].find((r) => r.width > 4 && r.height > 4 && r.left + 3 < innerWidth - 850);
      if (!box) continue;
      const at = [box.left + 3, box.top + box.height / 2];
      const hit = document.elementFromPoint(...at);
      if (hit === el) { el.dataset.testSpot = ''; return at; }
    }
    return null;
  }, [selector, await role(page, name)]);
  assert.ok(spot, `nothing on ${page.url()} wears ${name}`);
  await page.mouse.move(...spot);
  await page.waitForSelector('.mise-pointlabel', { state: 'visible' });
  await page.mouse.click(...spot, { button: 'right' });
  const choice = page.locator(`[data-pointrole="${name}"]`);
  const picker = page.locator('[data-fr-picker]');
  await choice.or(picker).first().waitFor();
  if (await choice.count()) await choice.click();
  await picker.waitFor();
  const field = picker.locator('input[type="text"]').first();
  await field.fill(colour);
  await field.press('Enter');
  await page.waitForFunction(([n, c]) => getComputedStyle(document.documentElement).getPropertyValue(`--fr-${n}`).trim().toUpperCase() === c, [name, colour]);
  await page.mouse.move(2, 500);   // off any hover colour
  const shown = await page.evaluate(() => { const el = document.querySelector('[data-test-spot]'); return new Promise((r) => setTimeout(() => r(getComputedStyle(el).color), 400)); });
  const [r, g, b] = colour.slice(1).match(/../g).map((h) => parseInt(h, 16));
  assert.equal(shown, `rgb(${r}, ${g}, ${b})`, 'the thing on the page did not change colour');
  await page.keyboard.press('Escape');
}

const PAGES = [
  { name: 'home', path: '/', mode: 'dark', colour: '#FFC0DD', role: 'text', on: 'h1, h2, h3, p, a, span' },
  { name: 'post', path: '/thinking/2026-12-21-a-take-apart-brain-from-my-own-mri/', mode: 'dark', colour: '#FFB000', role: 'muted', on: 'time, p, span, a, div, li' },
  { name: 'work-with-me', path: '/work-with-me/', mode: 'light', colour: '#7A0040', role: 'text', on: 'p, h1, h2, h3, a, div, span' },
];

try {
  const { context, page } = await newVisit();
  for (const { name, path, mode, colour, role: wears, on } of PAGES) {
    await page.goto(origin + path);
    await page.waitForSelector('.la-open');
    assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), mode);
    const draftBefore = await role(page, wears);
    if (name === 'home') await page.click('.la-open');   // on the next pages it opens again by itself
    await ready(page);
    assert.match(await page.locator('[data-where]').textContent(), /This is the practice copy, not the live site/);
    const loaded = await page.evaluate(async () => {
      await document.fonts.ready;
      const pictures = [...document.images].filter((p) => p.getAttribute('src'));
      for (const p of pictures) p.loading = 'eager';
      await Promise.all(pictures.map((p) => p.complete || new Promise((r) => { p.onload = p.onerror = r; })));
      return { pictures: pictures.length, broken: pictures.filter((p) => !p.naturalWidth).map((p) => p.src), fonts: [...document.fonts].filter((f) => f.status === 'loaded').length, bad: [...document.fonts].filter((f) => f.status === 'error').length };
    });
    assert.deepEqual([loaded.broken, loaded.bad], [[], 0]);
    assert.ok(loaded.fonts > 0 && (name === 'work-with-me' || loaded.pictures > 0), JSON.stringify(loaded));
    await page.screenshot({ path: join(shots, `${name}-open.png`) });
    await recolour(page, on, wears, colour);
    await said(page, 'Draft kept');
    await page.screenshot({ path: join(shots, `${name}-draft.png`) });
    assert.equal(admin.github.writes().length, 0, 'a draft reached GitHub');

    // Closed, the page shows the published look again; opened, the draft is back.
    await page.click('.la-close');
    assert.equal(await role(page, wears), (startLook.modes[mode].colors[wears]).toUpperCase());
    await page.click('.la-open');
    await said(page, 'draft is back');
    assert.equal(await role(page, wears), colour);
    console.log(`ok  ${name}: panel, right-click recolour (${wears} ${draftBefore} to ${colour}), draft, preview`);
  }

  // Another visit altogether: the draft is still there, with the changes from all three pages.
  await context.close();
  const again = await newVisit();
  await again.page.goto(origin + '/');
  await again.page.click('.la-open');
  await said(again.page, 'draft is back');
  assert.equal(await role(again.page, 'text'), PAGES[0].colour);
  assert.equal(await role(again.page, 'muted'), PAGES[1].colour);
  console.log('ok  the draft survives a new visit');

  // The drawer stays open while walking around the copy.
  await again.page.evaluate(() => { location.href = '/about/'; });
  await again.page.waitForURL('**/about/');
  await ready(again.page);
  assert.equal(await role(again.page, 'text'), PAGES[0].colour);
  console.log('ok  the draft follows from page to page');

  // Pin a calculated colour by hand in the panel: it must come through publish and undo.
  const PIN = '#12AB34';
  const swatch = again.page.locator('[data-hex="text-secondary"]');
  await swatch.fill(PIN);
  await swatch.press('Enter');
  await again.page.locator('[data-usecalc="text-secondary"]').waitFor();
  await said(again.page, 'Draft kept');

  // Publish through the panel's own button.
  await again.page.click('[data-toppub]');
  await again.page.click('[data-pubgo]');
  await again.page.locator('.la-ask').getByRole('button', { name: 'Both' }).click();
  await said(again.page, 'practice branch');
  const saved = JSON.parse(admin.github.filesAt(admin.github.head())[LOOK]);
  assert.equal(saved.modes.dark.colors.text, PAGES[0].colour);
  assert.equal(saved.modes.dark.colors.muted, PAGES[1].colour);
  assert.equal(saved.modes.light.colors.text, PAGES[2].colour);
  assert.deepEqual(saved.modes.dark.overrides, { 'text-secondary': PIN });
  await again.page.screenshot({ path: join(shots, 'published.png') });
  console.log('ok  publish, both modes in one commit');

  // Undo: look at the first look, then put it back.
  const see = again.page.getByRole('button', { name: 'See it' });
  await see.waitFor();
  assert.equal(await again.page.getByText('Add a font').filter({ visible: true }).count(), 0);
  await see.click();
  await said(again.page, 'earlier look');
  assert.equal(await again.page.getByRole('heading', { name: 'Look', exact: true }).filter({ visible: true }).count(), 0);
  assert.equal(await role(again.page, 'text'), '#FFFFFF');
  await again.page.screenshot({ path: join(shots, 'earlier.png') });
  await again.page.getByRole('button', { name: 'Publish this look' }).click();
  await said(again.page, 'practice branch');
  assert.equal(admin.github.filesAt(admin.github.head())[LOOK], serializeLook(startLook));
  console.log('ok  undo: preview, then publish the earlier look');

  await see.nth(1).waitFor();   // now two earlier looks: the newest of them is the one with the pinned colour
  await see.first().click();
  await said(again.page, 'earlier look');
  assert.equal(await role(again.page, 'text-secondary'), PIN);
  await again.page.getByRole('button', { name: 'Publish this look' }).click();
  await said(again.page, 'practice branch');
  assert.deepEqual(JSON.parse(admin.github.filesAt(admin.github.head())[LOOK]), saved);
  await again.page.locator('[data-usecalc="text-secondary"]').waitFor();
  console.log('ok  a calculated colour pinned by hand survives publish and undo');

  // Somebody else publishes while this page is open: refused, in words, and the draft stays.
  await ready(again.page).catch(() => {});
  await recolour(again.page, 'h1, h2, h3, p, a, span', 'text', '#EEEEEE');
  await said(again.page, 'Draft kept');

  // A published look with a pin, a gradient and a chosen standard: small changes on top of it keep all three.
  const rich = structuredClone(startLook);
  rich.standard = 'wcag22-aa';
  rich.modes.dark.overrides = { 'text-secondary': PIN };
  rich.modes.dark.fills = { button: { stops: ['#FFFFFF', '#DDDDDD'], angle: 90 } };
  admin.github.commitFiles('look-practice', { [LOOK]: serializeLook(rich), [CSS]: lookCss(rich) }, 'Look: rich');
  await again.page.evaluate(() => fetch('/_admin/api/draft/clear', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' }));
  await again.page.reload();
  await ready(again.page);
  await recolour(again.page, 'h1, h2, h3, p, a, span', 'text', '#EEEEEE');
  await said(again.page, 'Draft kept');
  await again.page.click('[data-toppub]');
  await again.page.click('[data-pubgo]');
  await said(again.page, 'practice branch');
  const after = JSON.parse(admin.github.filesAt(admin.github.head())[LOOK]);
  assert.equal(after.modes.dark.colors.text, '#EEEEEE');
  assert.deepEqual([after.standard, after.modes.dark.overrides, after.modes.dark.fills], [rich.standard, rich.modes.dark.overrides, JSON.parse(serializeLook(rich)).modes.dark.fills]);
  console.log('ok  changes on top of a look with a pin, a gradient and a standard keep them');
  await recolour(again.page, 'h1, h2, h3, p, a, span', 'text', '#DDDDDE');
  await said(again.page, 'Draft kept');
  admin.github.commitFiles('look-practice', { [LOOK]: serializeLook({ ...startLook, name: 'Theirs' }) }, 'Look: theirs');
  const head = admin.github.head();
  await again.page.click('[data-toppub]');
  await again.page.click('[data-pubgo]');
  await again.page.waitForFunction(() => /Not published: The published look changed/.test(document.querySelector('[data-pubflash]').textContent));
  assert.equal(admin.github.head(), head);
  console.log('ok  a stale page is refused, and says so');

  // The look is saved, and then something between the page and the admin breaks: never "Not published".
  const never = async (page) => assert.deepEqual(await page.locator('.la-root :not(:has(*))').filter({ hasText: /Not published|Nothing was published/, visible: true }).allTextContents(), []);
  const reopen = async () => { await again.page.reload(); await ready(again.page); };
  const publishNow = async (colour) => {
    await recolour(again.page, 'h1, h2, h3, p, a, span', 'text', colour);
    await said(again.page, 'Draft kept');
    await again.page.click('[data-toppub]');
    await again.page.click('[data-pubgo]');
  };
  const savedText = () => JSON.parse(admin.github.filesAt(admin.github.head())[LOOK]).modes.dark.colors.text;
  const clearDraft = () => again.page.evaluate(() => fetch('/_admin/api/draft/clear', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' }));

  await clearDraft();
  await reopen();
  await again.page.route('**/_admin/api/status*', (route) => route.abort());
  await publishNow('#ABCDEF');
  await said(again.page, 'The look is saved.');
  await again.page.waitForFunction(() => !document.querySelector('[data-pubgo]')?.disabled || document.querySelector('.mise-pubsheet')?.hidden);
  await never(again.page);
  assert.equal(savedText(), '#ABCDEF');
  await again.page.unroute('**/_admin/api/status*');
  console.log('ok  saved, then the check on it is lost: says it is saved');

  for (const [path, lose, colour] of [
    ['publish', (route) => route.fulfill({ status: 502, contentType: 'text/html', body: '<h1>Bad gateway</h1>' }), '#FEDCBA'],
    ['publish', (route) => route.abort(), '#ABCABC'],
    ['restore', (route) => route.abort(), null],
  ]) {
    await reopen();
    const before = admin.github.head();
    await again.page.route(`**/_admin/api/${path}`, async (route) => {
      // Sent on by the test, so with the header the browser itself would have added.
      const answer = await route.fetch({ headers: { ...await route.request().allHeaders(), 'sec-fetch-site': 'same-origin' } });
      if (!answer.ok()) problems.push(`${path} was refused: ${answer.status()} ${await answer.text()}`);
      await lose(route);
    });
    if (path === 'publish') await publishNow(colour);
    else {
      await see.first().click();
      await said(again.page, 'earlier look');
      await again.page.getByRole('button', { name: 'Publish this look' }).click();
    }
    await said(again.page, 'It is not known whether');
    await never(again.page);
    assert.notEqual(admin.github.head(), before);
    if (colour) assert.equal(savedText(), colour);
    await again.page.unroute(`**/_admin/api/${path}`);
    await again.page.getByRole('button', { name: 'Reload the page' }).click();
    await ready(again.page);
    assert.equal(await role(again.page, 'text'), savedText().toUpperCase());
  }
  console.log('ok  saved, but the answer is lost: says it is not known, and a reload shows the truth');

  // Every page of the build: with a draft that changes every colour, no text and no ground keeps its published colour.
  const every = readdirSync(dist, { recursive: true }).map((f) => f.replaceAll('\\', '/')).filter((f) => /(^|\/)index\.html$/.test(f))
    .filter((f) => !/http-equiv="refresh"/.test(readFileSync(join(dist, f), 'utf8')))   // only sends you to another site
    .map((f) => `/${f.slice(0, -10)}`);
  await again.page.evaluate(() => fetch('/_admin/api/draft/clear', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' }));
  const { base } = await again.page.evaluate(async () => (await fetch('/_admin/api/state')).json());
  const colours = (page) => page.evaluate(() => [...document.querySelectorAll('body, body *')].filter((el) => !el.closest('.la-root, svg, noscript, script, style')).map((el) => {
    const style = getComputedStyle(el);
    const text = [...el.childNodes].some((n) => n.nodeType === 3 && n.nodeValue.trim()) && el.getClientRects().length;
    return { what: `${el.tagName.toLowerCase()}.${el.getAttribute('class') ?? ''} ${el.textContent.trim().slice(0, 30)}`, text: text ? style.color : null, ground: style.backgroundColor === 'rgba(0, 0, 0, 0)' ? null : style.backgroundColor };
  }));
  const kept = [];
  await again.page.evaluate(() => sessionStorage.removeItem('look-admin.open'));
  for (const path of every) {
    const { page } = again;
    await page.goto(origin + path);
    await page.waitForFunction(() => document.querySelector('[data-where]')?.textContent);
    const plain = await colours(page);
    await page.evaluate((body) => fetch('/_admin/api/draft', { method: 'POST', headers: { 'content-type': 'application/json' }, body }), JSON.stringify({ look: loudLook, base }));
    await page.reload();
    await page.click('.la-open');
    await said(page, 'draft is back');
    const painted = await colours(page);
    assert.equal(painted.length, plain.length, path);
    painted.forEach((now, i) => { for (const k of ['text', 'ground']) if (now[k] && now[k] === plain[i][k]) kept.push(`${path} ${k} ${now[k]} ${now.what}`); });
    await page.evaluate(() => { sessionStorage.removeItem('look-admin.open'); return fetch('/_admin/api/draft/clear', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' }); });
  }
  // The white tiles behind company logos are part of the logos.
  assert.deepEqual(kept.filter((line) => !/ ground rgb\(255, 255, 255\) img\./.test(line)), []);
  console.log(`ok  recolouring reaches every text and ground on all ${every.length} pages`);

  // A logo with a version per ground follows a background change while the panel is open.
  await again.page.goto(`${origin}/about/`);
  await again.page.click('.la-open');
  await ready(again.page);
  const logo = () => again.page.evaluate(() => getComputedStyle(document.querySelector('img[src*="army-of-me"]')).backgroundImage.slice(0, 4));
  assert.equal(await logo(), 'none');
  for (const [colour, shows] of [['#FAFAF0', 'url('], ['#101010', 'none']]) {
    await again.page.locator('[data-hex="bg"]').fill(colour);
    await again.page.locator('[data-hex="bg"]').press('Enter');
    await again.page.waitForFunction((want) => getComputedStyle(document.querySelector('img[src*="army-of-me"]')).backgroundImage.startsWith(want), shows);
  }
  console.log('ok  the logo on About switches with the background, without a reload');

  // A look nobody could read, on the page being changed: the panel keeps its own colours, and what shows the draft shows it.
  await again.page.goto(`${origin}/work-with-me/`);
  await ready(again.page);
  const wears = (selector, property) => again.page.evaluate(([s, p]) => getComputedStyle(document.querySelector(s))[p], [selector, property]);
  const controls = [['.la-drawer', 'backgroundColor'], ['.la-drawer', 'color'], ['[data-hex="bg"]', 'backgroundColor'], ['[data-hex="bg"]', 'color'], ['.la-status', 'color']];
  const look = () => Promise.all(controls.map(([s, p]) => wears(s, p)));
  const calm = await look();
  for (const [name, colour] of [['bg', '#6D6D6D'], ['text', '#B40404']]) {
    await again.page.locator(`[data-hex="${name}"]`).fill(colour);
    await again.page.locator(`[data-hex="${name}"]`).press('Enter');
  }
  await again.page.waitForFunction(() => getComputedStyle(document.documentElement).getPropertyValue('--fr-text').trim().toUpperCase() === '#B40404');
  assert.deepEqual(await look(), calm, 'the panel took on the draft');
  const shows = await again.page.evaluate(() => ['fd-pal__preview', 'mise-pointmenu__sw'].map((name) => {
    const box = Object.assign(document.createElement('div'), { className: name });
    document.querySelector('.la-body').append(box);
    const style = getComputedStyle(box), seen = [style.getPropertyValue('--fr-bg').trim().toUpperCase(), style.color];
    box.remove();
    return seen;
  }));
  assert.deepEqual(shows, [['#6D6D6D', 'rgb(180, 4, 4)'], ['#6D6D6D', 'rgb(180, 4, 4)']]);
  const spot = await again.page.evaluate(() => { const r = document.querySelector('main p, p').getBoundingClientRect(); return [20, Math.min(innerHeight - 40, Math.max(r.top, 600))]; });
  await again.page.mouse.click(...spot, { button: 'right' });
  const pop = again.page.locator('[data-fr-picker]');
  await pop.or(again.page.locator('[data-pointrole="bg"]')).first().waitFor();
  if (!await pop.count()) await again.page.locator('[data-pointrole="bg"]').click();
  await pop.waitFor();
  assert.deepEqual([await wears('.fr-pick', 'backgroundColor') === 'rgb(109, 109, 109)', await wears('.fr-pick__title', 'color') === 'rgb(180, 4, 4)'], [false, false]);
  const { height } = await pop.boundingBox();
  assert.ok(height < 420, `the colour picker is ${height} pixels tall`);
  await again.page.screenshot({ path: join(shots, 'unreadable-draft.png') });
  await again.page.keyboard.press('Escape');
  console.log('ok  the panel stays readable while the page wears a look nobody can read');

  // A draft made on Work With Me does not go out unseen from Home.
  {
    const { page } = again;
    const look = () => JSON.parse(admin.github.filesAt(admin.github.head())[LOOK]);
    const draftNow = () => page.evaluate(async () => (await (await fetch('/_admin/api/state')).json()).draft?.look ?? null);
    const set = async (name, colour) => {
      await page.locator(`[data-hex="${name}"]`).fill(colour);
      await page.locator(`[data-hex="${name}"]`).press('Enter');
      await said(page, 'Draft kept');
    };
    const publish = async () => { await page.click('[data-toppub]'); await page.click('[data-pubgo]'); };
    const ask = page.locator('.la-ask');
    const go = async (path) => { await page.goto(origin + path); await ready(page); };
    admin.github.commitFiles('look-practice', { [LOOK]: serializeLook(startLook), [CSS]: lookCss(startLook) }, 'Look: start again');
    await clearDraft();
    await go('/work-with-me/');
    await set('bg', '#6D6D6D');
    await go('/');
    const note = page.locator('[data-notice]');
    assert.match(await note.textContent(), /changes nothing on this page\. It changes Work With Me/);
    await set('muted', '#B3B3B3');

    const before = admin.github.head();
    await publish();
    await ask.waitFor();
    await page.screenshot({ path: join(shots, 'ask.png') });
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => /Not published: you cancelled/.test(document.querySelector('[data-pubflash]').textContent));
    assert.ok(await page.locator('.la-drawer').isVisible());
    assert.equal(admin.github.head(), before);
    await page.click('[data-pubgo]');
    await ask.getByRole('button', { name: 'Only the dark pages' }).click();
    await said(page, 'practice branch');
    assert.deepEqual([look().modes.dark.colors.muted, look().modes.light.colors.bg], ['#B3B3B3', startLook.modes.light.colors.bg]);
    assert.equal((await draftNow()).modes.light.colors.bg, '#6D6D6D');
    assert.match(await note.textContent(), /Work With Me/);

    await go('/');   // the part left behind is still there on the next visit
    await page.screenshot({ path: join(shots, 'other-draft.png') });
    await set('text', '#EEEEEE');
    await go('/');
    assert.match(await note.textContent(), /It also changes Work With Me/);
    await note.getByRole('button', { name: 'Drop only Work With Me' }).click();
    await page.waitForFunction(() => !document.querySelector('[data-notice]').textContent.includes('Work With Me'));
    await ready(page);
    const rest = await draftNow();
    assert.deepEqual([rest.modes.dark.colors.text, rest.modes.light.colors.bg], ['#EEEEEE', startLook.modes.light.colors.bg]);
    await publish();   // nothing hidden is left, so no question
    await said(page, 'practice branch');
    assert.equal(await ask.count(), 0);
    assert.equal(look().modes.dark.colors.text, '#EEEEEE');

    await set('text', '#DDDDDD');   // and the other way round: a dark draft, seen from Work With Me
    await go('/work-with-me/');
    await note.getByRole('button', { name: 'See the dark pages' }).click();
    await page.waitForURL(`${origin}/`);
    await ready(page);
    assert.equal(await role(page, 'text'), '#DDDDDD');
    console.log('ok  a draft for pages out of sight is named, and Publish asks before sending it');
  }

  // Build a look from a picture. The "web address" box stays away: the page may not ask another address for anything.
  {
    const { page } = again;
    await clearDraft();
    await page.goto(origin + '/');
    await ready(page);
    await page.locator('[data-drop]').waitFor();
    assert.ok(await page.locator('[data-site]').isHidden());
    const buffer = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" fill="#fff"/><rect x="40" y="40" width="120" height="120" fill="#C82E23"/></svg>');
    await page.locator('[data-file]').setInputFiles({ name: 'mark.svg', mimeType: 'image/svg+xml', buffer });
    await said(page, 'Draft kept');
    await page.locator('[data-varpick]').first().waitFor();
    assert.match(await page.locator('[data-found]').innerHTML(), /#C82E23/i);
    await page.screenshot({ path: join(shots, 'picture.png') });
    await clearDraft();
    console.log('ok  a look is built from a picture');
  }

  problems.splice(0, problems.length, ...problems.filter((p) => !/status of (409|502)|ERR_FAILED/.test(p)));
  assert.deepEqual(problems, []);
  assert.ok(!admin.outgoing.some(({ url }) => new URL(url).host.endsWith('ezrashively.com')), 'the live site was fetched');
  console.log('ok  no console errors, nothing blocked, nothing asked of another address');
} catch (error) {
  for (const context of browser.contexts()) for (const page of context.pages()) await page.screenshot({ path: join(shots, 'failed.png') }).catch(() => {});
  console.error(error);
  console.error('problems:', problems.slice(0, 10));
  process.exitCode = 1;
} finally {
  await browser.close();
  await admin.stop();
}
