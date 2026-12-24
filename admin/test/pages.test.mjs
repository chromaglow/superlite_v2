// The private copy of the site: only that site, links stay inside, nothing indexed or stored.
import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { Response } from 'miniflare';
import { cssProblem } from '../src/css-check.js';
import { lookCss } from '../../src/theme/look.mjs';
import { ORIGIN, loudLook, startAdmin, startLook } from './fakes.mjs';

const page = `<!DOCTYPE html><script type="module">let own = 1</script><html data-theme="dark"><head><meta name="robots" content="index"><meta http-equiv="refresh" content="0;url=https://trip.ezrashively.com/">
<link rel="stylesheet" href="https://ezrashively.com/_astro/a.css"></head><body>
<a id="abs" href="https://ezrashively.com/about/?a=1#x">a</a><a id="www" href="//www.ezrashively.com/lab/">b</a><a id="rel" href="/thinking/">c</a>
<a id="out" href="https://example.com/">d</a><a id="sub" href="https://trip.ezrashively.com/">e</a><a id="mail" href="mailto:x">f</a>
<a id="trick" href="https://ezrashively.com.evil.example/">g</a><a id="slashes" href="https://ezrashively.com//evil.example/">h</a>
<img srcset="https://ezrashively.com/a.webp 1x, https://ezrashively.com/b.webp 2x" src="https://ezrashively.com/a.webp"></body></html>`;

let admin, seen;
before(async () => {
  admin = await startAdmin({
    settings: { GITHUB_BRANCH: 'main' },
    site(request) {
      seen = { url: request.url, headers: Object.fromEntries(request.headers), method: request.method };
      const { pathname } = new URL(request.url);
      if (pathname === '/inside') return new Response(null, { status: 301, headers: { location: 'https://ezrashively.com/about/' } });
      if (pathname === '/outside') return new Response(null, { status: 302, headers: { location: 'https://evil.example/' } });
      if (pathname === '/pic.svg') return new Response('<svg/>', { headers: { 'content-type': 'image/svg+xml', 'cache-control': 'public, max-age=600', 'set-cookie': 'a=b', 'access-control-allow-origin': '*' } });
      if (pathname === '/gone/') return new Response(page, { status: 404, headers: { 'content-type': 'text/html' } });
      return new Response(page, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'max-age=600' } });
    },
  });
});
after(() => admin.stop());

test('a page arrives with the panel, marked private, and its links stay inside', async () => {
  const response = await admin.ask('/work-with-me/');
  const html = await response.text();
  assert.equal(response.status, 200);
  assert.equal(seen.url, 'https://ezrashively.com/work-with-me/');
  assert.match(html, /<script type="module" src="\/_admin\/admin\.js"><\/script><\/head>/);
  assert.match(html, /<meta name="robots" content="noindex, nofollow">/);
  assert.ok(!html.includes('content="index"') && !html.includes('http-equiv'));
  const link = (id) => new RegExp(`id="${id}" href="([^"]*)"([^>]*)`).exec(html).slice(1);
  assert.equal(link('abs')[0], '/about/?a=1#x');
  assert.equal(link('www')[0], '/lab/');
  assert.equal(link('rel')[0], '/thinking/');
  assert.equal(link('slashes')[0], '/evil.example/');
  for (const id of ['out', 'sub', 'trick']) assert.match(link(id)[1], /target="_blank" rel="noopener noreferrer"/);
  assert.match(html, /srcset="\/a\.webp 1x, \/b\.webp 2x" src="\/a\.webp"/);
  assert.match(html, /href="\/_astro\/a\.css"/);
});

test('only the scripts that came with the page, and the panel, may run', async () => {
  const response = await admin.ask('/');
  const rules = response.headers.get('content-security-policy');
  const nonce = /'nonce-([\w-]+)'/.exec(rules)[1];
  assert.ok((await response.text()).includes(`<script type="module" nonce="${nonce}">`));
  const script = /script-src ([^;]*)/.exec(rules)[1];
  assert.equal(script, `'nonce-${nonce}' ${ORIGIN}/_astro/ ${ORIGIN}/_admin/`);
  for (const rule of ["default-src 'none'", "connect-src 'self'", "frame-ancestors 'none'", "base-uri 'none'", "form-action 'none'"]) assert.ok(rules.includes(rule), rule);
  assert.notEqual(/'nonce-([\w-]+)'/.exec((await admin.ask('/')).headers.get('content-security-policy'))[1], nonce);
});

test('everything is private and never stored: pages, pictures, panel files, answers, errors', async () => {
  for (const path of ['/', '/pic.svg', '/gone/', '/inside', '/outside', '/_admin/admin.js', '/_admin/admin.css', '/_admin/api/state', '/_admin/nothing', '/_admin/api/nothing']) {
    const { headers } = await admin.ask(path);
    assert.equal(headers.get('cache-control'), 'no-store', path);
    assert.match(headers.get('x-robots-tag'), /noindex/, path);
    assert.equal(headers.get('x-content-type-options'), 'nosniff', path);
    assert.ok(headers.get('content-security-policy'), path);
    assert.equal(headers.get('set-cookie'), null);
    assert.equal(headers.get('access-control-allow-origin'), null);
  }
});

test('it cannot be used to fetch anything but the site', async () => {
  for (const path of ['//evil.example/', '//evil.example/%2e%2e/', '/https://evil.example/', '/@evil.example/', '/\\evil.example/', '/?url=https://evil.example/', '/.evil.example', '/:80/']) {
    seen = null;
    await admin.ask(path);
    if (seen) assert.equal(new URL(seen.url).origin, 'https://ezrashively.com', path);
  }
  const hosts = new Set(admin.outgoing.map(({ url }) => new URL(url).host));
  assert.deepEqual([...hosts].filter((h) => !['ezrashively.com', 'api.github.com', 'fake-team.cloudflareaccess.com'].includes(h)), []);
});

test('redirects: followed inside the copy, refused when they leave', async () => {
  const inside = await admin.ask('/inside');
  assert.deepEqual([inside.status, inside.headers.get('location')], [302, '/about/']);
  const outside = await admin.ask('/outside');
  assert.deepEqual([outside.status, outside.headers.get('location')], [502, null]);
});

test('nothing about the visitor is passed on to the site', async () => {
  await admin.ask('/about/?secret=1', { headers: { cookie: 'CF_Authorization=x', authorization: 'Bearer x', 'x-forwarded-for': '1.2.3.4' } });
  assert.equal(seen.url, 'https://ezrashively.com/about/');
  for (const name of ['cookie', 'authorization', 'cf-access-jwt-assertion', 'x-forwarded-for']) assert.equal(seen.headers[name], undefined, name);
});

test('the copy can only be read', async () => {
  for (const method of ['POST', 'PUT', 'DELETE', 'PATCH']) assert.equal((await admin.ask('/', { method, body: 'x' })).status, 405);
  assert.equal((await admin.ask('/_admin/admin.js', { method: 'POST', body: 'x' })).status, 405);
  const head = await admin.ask('/', { method: 'HEAD' });
  assert.deepEqual([head.status, await head.text()], [200, '']);
});

test('no way round the admin’s own addresses, and none out of its folder', async () => {
  for (const path of ['/%5fadmin/admin.js', '/_ADMIN/admin.js', '//_admin/admin.js', '/_admin/..%2f..%2fpackage.json', '/cdn-cgi/access/certs']) {
    seen = null;
    const response = await admin.ask(path);
    assert.equal(response.status, 404, path);
    assert.equal(seen, null, `${path} was passed to the site`);
  }
});

test('the second check of the stylesheet passes real looks and stops anything that loads or hides', () => {
  for (const look of [startLook, loudLook]) assert.equal(cssProblem(lookCss(look)), null);
  const good = lookCss(startLook);
  for (const bad of ['', '@import "x.css";', '@import url(/fonts/library/a/b.woff2);', 'a{background:url(https://evil.example/x)}', 'a{background:url(//evil.example/x)}', 'a{background:url(/fonts/library/../../x.woff2)}',
    'a{background:url(data:text/html,x)}', 'a{background:URL("https://evil.example")}', 'a{background:image-set("https://evil.example" 1x)}', '</style><script>', 'a{color:\\75rl(x)}', '}', 'a{', 'a{b:c}/*', '@namespace x;', 'a{x:expression(1)}']) {
    assert.ok(cssProblem(bad ? good + bad : bad), bad);
  }
});
