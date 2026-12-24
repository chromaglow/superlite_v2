// The practice copy: a build packed into the Worker, shown instead of the live site until publishing is live.
import assert from 'node:assert/strict';
import { existsSync, symlinkSync } from 'node:fs';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { gather } from '../scripts/assets.mjs';
import { adminDir, packSmallSite, smallSite, startAdmin, writeSite } from './fakes.mjs';

let assets, admin;
before(async () => {
  assets = await packSmallSite('practice');
  admin = await startAdmin({ assets, site: () => { throw new Error('the live site was fetched'); } });
});
after(() => admin.stop());
const text = async (path, options) => (await admin.ask(path, options)).text();

test('pages, fonts and pictures come from the packed copy, with the panel, private and never stored', async () => {
  const home = await admin.ask('/');
  const html = await home.text();
  assert.equal(home.status, 200);
  assert.match(html, /Practice home[\s\S]*src="\/_admin\/admin\.js"/);
  assert.match(html, /id="abs" href="\/about\/"/);
  assert.match(await text('/about/'), /Practice about/);
  for (const [path, type, body] of [['/fonts/library/inter/a.woff2', 'font/woff2', 'font'], ['/_astro/pic.webp', 'image/webp', 'picture'], ['/with%20space/%C3%A9.webp', 'image/webp', 'odd name']]) {
    const file = await admin.ask(path);
    assert.deepEqual([file.status, file.headers.get('content-type'), await file.text()], [200, type, body]);
    assert.equal(file.headers.get('cache-control'), 'no-store');
    assert.match(file.headers.get('x-robots-tag'), /noindex/);
  }
  assert.ok(admin.outgoing.every(({ url }) => !url.includes('ezrashively.com')));
});

test('"/about" goes to "/about/"; a page that is not there is a 404; nothing can be changed', async () => {
  const slashless = await admin.ask('/about');
  assert.deepEqual([slashless.status, slashless.headers.get('location')], [302, '/about/']);
  for (const path of ['/nope', '/nope/', '/about/nope.webp', '/index.html/', '/About/']) assert.equal((await admin.ask(path)).status, 404, path);
  assert.equal((await admin.ask('/', { method: 'POST', body: 'x' })).status, 405);
  const head = await admin.ask('/', { method: 'HEAD' });
  assert.deepEqual([head.status, await head.text()], [200, '']);
});

test('path tricks find nothing, and hidden files are not even packed', async () => {
  for (const path of ['/_practice/', '/_practice/index.html', '/_practice/_practice/index.html', '//about/', '/about//', '//evil.example/', '//evil.example', '/..%2f_admin/admin.js', '/%2e%2e%2f_admin%2fadmin.js',
    '/about/..%2f..%2f_admin/admin.js', '/..%5c_admin%5cadmin.js', '/%252e%252e/_admin/admin.js', '/about%2findex.html', '/a%00b', '/%', '/%ff', '/.nojekyll', '/CNAME', '/.secret/', '/%2esecret/index.html', '/wrangler.jsonc']) {
    const response = await admin.ask(path);
    const body = await response.text();
    assert.ok([400, 404].includes(response.status), `${path} gave ${response.status}`);
    assert.ok(!/Practice|hidden/.test(body), path);
  }
  for (const name of ['CNAME', '.nojekyll', '.secret']) assert.ok(!existsSync(join(assets, '_practice', name)), name);
});

test('publishing to the live branch: the live site is shown, even with a copy lying around', async () => {
  const asked = [];
  const { Response } = await import('miniflare');
  const live = await startAdmin({ assets, settings: { GITHUB_BRANCH: 'main' }, site: (r) => { asked.push(r.url); return new Response('<html><head></head><body>Live</body></html>', { headers: { 'content-type': 'text/html' } }); } });
  try {
    assert.match(await (await live.ask('/about/')).text(), /Live/);
    assert.deepEqual(asked, ['https://ezrashively.com/about/']);
  } finally { await live.stop(); }
});

test('packing: never for the live branch, needed for a practice deploy, kept by a plain refresh', async () => {
  const site = writeSite('packing-site', smallSite), out = join(adminDir, '.build/packing-assets');
  const packed = () => existsSync(join(out, '_practice/index.html'));
  await gather({ out, site, branch: 'look-practice' });
  assert.ok(packed());
  await gather({ out, branch: 'look-practice', deploy: true });
  assert.ok(packed());
  await gather({ out, site, branch: 'main', deploy: true });
  assert.ok(!packed());
  await assert.rejects(gather({ out, branch: 'look-practice', deploy: true }), /needs a practice copy/);
  await assert.rejects(gather({ out, site: join(site, 'nowhere'), branch: 'look-practice' }), /no built site/);
});

test('packing stops, in plain words, past Cloudflare’s free limits or at a link out of the folder', async (t) => {
  const site = writeSite('limits-site', smallSite), out = join(adminDir, '.build/limits-assets');
  const pack = (limits) => gather({ out, site, branch: 'look-practice', limits });
  await assert.rejects(pack({ files: 5, bytes: 1e6 }), /has \d+ files\. Cloudflare's free plan allows 5/);
  await assert.rejects(pack({ files: 100, bytes: 100 }), /Too big for Cloudflare[\s\S]*index\.html/);
  try {
    symlinkSync(join(adminDir, 'src'), join(site, 'out'), 'junction');
  } catch { return t.skip('links cannot be made here'); }
  await assert.rejects(pack(), /is a link to somewhere else/);
});
