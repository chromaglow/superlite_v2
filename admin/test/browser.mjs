// Opens the admin in a real browser over local copies of Home, a post and Work With Me, and uses it.
//   node test/browser.mjs [folder of a built site]     pictures go to .build/
import assert from 'node:assert/strict';
import { existsSync, mkdirSync } from 'node:fs';
import { createServer } from 'node:net';
import { join, resolve } from 'node:path';
import { Response } from 'miniflare';
import { chromium } from 'playwright-core';
import { lookCss, serializeLook } from '../../src/theme/look.mjs';
import { CSS, LOOK, adminDir, fakeLogins, folderSite, startAdmin, startLook } from './fakes.mjs';

const dist = resolve(process.argv[2] ?? join(adminDir, '../dist'));
if (!existsSync(join(dist, 'index.html'))) throw new Error(`No built site in ${dist}. Run "npm run build" in the site folder first.`);
const shots = join(adminDir, '.build');
mkdirSync(shots, { recursive: true });

const built = folderSite(dist), shared = folderSite(join(adminDir, '../public'));
const unconverted = new Set();
async function site(request) {
  let response = await built(request);
  if (response.status === 404) response = await shared(request);   // fonts added since that build
  if (!response.headers.get('content-type').startsWith('text/html') || response.status !== 200) return response;
  const html = await response.text();
  if (/<html[^>]*data-theme/.test(html)) return new Response(html, response);
  // A page that does not paint from roles yet: give this copy the least that lets a look show on it.
  const { pathname } = new URL(request.url);
  unconverted.add(pathname);
  const mode = pathname.startsWith('/work-with-me') ? 'light' : 'dark';
  return new Response(html.replace(/<html/, `<html data-theme="${mode}"`).replace(/([;{])color:#000\b/g, '$1color:var(--fr-text)').replace('</head>', `<style>${lookCss(startLook)}
    body { background: var(--fr-bg) !important; color: var(--fr-text) !important }
    body *:not(.la-root, .la-root *, [data-fournee-panel], [data-fournee-panel] *) { color: inherit } p a { color: var(--fr-accent-text) !important }</style></head>`), { headers: { 'content-type': 'text/html' } });
}

const port = await new Promise((done) => { const s = createServer().listen(0, '127.0.0.1', () => { const { port: p } = s.address(); s.close(() => done(p)); }); });
const logins = await fakeLogins();
const admin = await startAdmin({ logins, site, port, settings: { ADMIN_HOST: `127.0.0.1:${port}` } });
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
  const shown = await page.evaluate(() => { const el = document.querySelector('[data-test-spot]'); return new Promise((r) => setTimeout(() => r(getComputedStyle(el).color), 400)); });
  const [r, g, b] = colour.slice(1).match(/../g).map((h) => parseInt(h, 16));
  assert.equal(shown, `rgb(${r}, ${g}, ${b})`, 'the thing on the page did not change colour');
  await page.keyboard.press('Escape');
}

const PAGES = [
  { name: 'home', path: '/', mode: 'dark', colour: '#FFC0DD', role: 'text', on: 'h1, h2, h3, p, a, span' },
  { name: 'post', path: '/thinking/2026-12-21-a-take-apart-brain-from-my-own-mri/', mode: 'dark', colour: '#FFB000', role: 'accent-text', on: 'main a, p a, a' },
  { name: 'work-with-me', path: '/work-with-me/', mode: 'light', colour: '#7A0040', role: 'text', on: 'p, h1, h2, h3, a, div, span' },
];

try {
  const { context, page } = await newVisit();
  for (const { name, path, mode, colour, role: wears, on } of PAGES) {
    await page.goto(origin + path);
    await page.waitForSelector('.la-open');
    assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), mode);
    const draftBefore = await role(page, wears);
    if (!(await page.locator('.la-drawer').isVisible())) await page.click('.la-open');
    await ready(page);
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
  assert.equal(await role(again.page, 'accent-text'), PAGES[1].colour);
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
  await said(again.page, 'practice branch');
  const saved = JSON.parse(admin.github.filesAt(admin.github.head())[LOOK]);
  assert.equal(saved.modes.dark.colors.text, PAGES[0].colour);
  assert.equal(saved.modes.dark.colors['accent-text'], PAGES[1].colour);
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

  problems.splice(0, problems.length, ...problems.filter((p) => !/status of 409/.test(p) && !(unconverted.size && /fonts\.googleapis\.com/.test(p))));
  assert.deepEqual(problems, []);
  console.log('ok  no console errors, nothing blocked, nothing asked of another address');
  if (unconverted.size) console.log(`note: not painting from roles yet, so the copy was helped along: ${[...unconverted].join(' ')}`);
} catch (error) {
  for (const context of browser.contexts()) for (const page of context.pages()) await page.screenshot({ path: join(shots, 'failed.png') }).catch(() => {});
  console.error(error);
  console.error('problems:', problems.slice(0, 10));
  process.exitCode = 1;
} finally {
  await browser.close();
  await admin.stop();
}
