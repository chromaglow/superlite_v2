// Nobody but the owner gets anything, on any address, in any way we could think of.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { after, before, test } from 'node:test';
import { SignJWT, exportSPKI } from 'jose';
import { AUD, EMAIL, ORIGIN, TOKEN, adminDir, fakeLogins, goodSettings, packSmallSite, startAdmin, startLook } from './fakes.mjs';

const base = `${'0'.repeat(40)}.${'0'.repeat(40)}`;
const POST = { method: 'POST', headers: { origin: ORIGIN, 'sec-fetch-site': 'same-origin', 'content-type': 'application/json' } };
const ROUTES = [
  ['/'], ['/work-with-me/'], ['/posts/anything/'], ['/favicon.svg'], ['/does-not-exist'], ['/about/'], ['/about'], ['/fonts/library/inter/a.woff2'], ['/_astro/pic.webp'], ['/_practice/index.html'], ['/_practice/about/index.html'], ['/', { method: 'HEAD' }], ['/', { method: 'OPTIONS' }], ['/', { method: 'POST', body: 'x' }],
  ['/_admin/admin.js'], ['/_admin/admin.css'], ['/_admin/panel/steps.js'], ['/_admin/panel/panel-files.json'], ['/_admin/nothing'], ['/_admin'], ['/_admin/'],
  ['/_admin/api/state'], ['/_admin/api/history'], [`/_admin/api/earlier?commit=${'0'.repeat(40)}`], [`/_admin/api/status?commit=${'0'.repeat(40)}`], ['/_admin/api/nothing'],
  ['/_admin/api/publish', { ...POST, body: { look: startLook, base } }],
  ['/_admin/api/restore', { ...POST, body: { commit: '0'.repeat(40), base } }],
  ['/_admin/api/draft', { ...POST, body: { look: startLook, base } }],
  ['/_admin/api/draft/clear', { ...POST, body: {} }],
];

let logins, admin, assets;
before(async () => {
  logins = await fakeLogins();
  assets = await packSmallSite('login');   // the practice files are really there to be refused
  admin = await startAdmin({ logins, assets, site: () => { throw new Error('the site was fetched for a stranger'); } });
});
after(() => admin.stop());

test('this list covers every route the Worker has', () => {
  const source = readFileSync(`${adminDir}/src/index.js`, 'utf8');
  const routes = [...source.matchAll(/'(GET|POST) (\/_admin\/api\/[a-z/]+)'/g)].map(([, method, path]) => `${method} ${path}`);
  assert.ok(routes.length >= 8);
  for (const route of routes) assert.ok(ROUTES.some(([path, o]) => `${o?.method ?? 'GET'} ${path.split('?')[0]}` === route), `${route} is not in the list`);
});

const now = Math.floor(Date.now() / 1000);
const b64 = (value) => Buffer.from(JSON.stringify(value)).toString('base64url');
const claims = { iss: 'https://fake-team.cloudflareaccess.com', aud: [AUD], email: EMAIL, type: 'app', sub: 'user-1', iat: now - 10, exp: now + 3600 };
const STRANGERS = {
  'no login': () => null,
  'not a token at all': () => 'hello',
  'wrong email': () => logins.sign({ email: 'someone@example.com' }),
  'the right email with something after it': () => logins.sign({ email: `${EMAIL}.evil.example` }),
  'a list of emails with the right one in it': () => logins.sign({ email: [EMAIL] }),
  'no email': () => logins.sign({ email: undefined }),
  'expired': () => logins.sign({ iat: now - 7200, nbf: now - 7200, exp: now - 60 }),
  'no expiry': () => logins.sign({ exp: undefined }),
  'not valid yet': () => logins.sign({ nbf: now + 600 }),
  'wrong audience': () => logins.sign({ aud: ['b'.repeat(64)] }),
  'no audience': () => logins.sign({ aud: undefined }),
  'another team': () => logins.sign({ iss: 'https://other-team.cloudflareaccess.com' }),
  'forged signature': () => logins.sign({}, { key: logins.forgedKey }),
  'forged signature under an unknown key name': () => logins.sign({}, { key: logins.forgedKey, header: { kid: 'mine' } }),
  'a real token with its contents changed': async () => {
    const [head, , signature] = (await logins.sign({ email: 'someone@example.com' })).split('.');
    return [head, b64(claims), signature].join('.');
  },
  'no signature (alg none)': () => `${b64({ alg: 'none' })}.${b64(claims)}.`,
  'the public key used as a password (HS256)': async () => new SignJWT(claims).setProtectedHeader({ alg: 'HS256', kid: 'team-key' })
    .sign(new TextEncoder().encode(await exportSPKI(logins.realPublic))),
  'the team-wide session': () => logins.sign({ type: 'org' }),
  'a service key': () => logins.sign({ common_name: 'robot.access', sub: '' }),
};

for (const [name, make] of Object.entries(STRANGERS)) {
  test(`refused on every route: ${name}`, async () => {
    const login = await make();
    for (const [path, options] of ROUTES) {
      const response = await admin.ask(path, { ...options, login });
      assert.equal(response.status, 403, `${options?.method ?? 'GET'} ${path}`);
      const text = await response.text();
      assert.ok(text === 'Not allowed.' || options?.method === 'HEAD', path);
      assert.equal(response.headers.get('cache-control'), 'no-store');
      assert.match(response.headers.get('x-robots-tag'), /noindex/);
    }
    assert.equal(admin.github.requests.length, 0, 'GitHub was asked something for a stranger');
  });
}

test('the same strangers are refused every route when the admin shows the live site', async () => {
  const live = await startAdmin({ logins, assets, settings: { GITHUB_BRANCH: 'main' }, site: () => { throw new Error('the site was fetched for a stranger'); } });
  try {
    for (const make of Object.values(STRANGERS)) {
      const login = await make();
      for (const [path, options] of ROUTES) assert.equal((await live.ask(path, { ...options, login })).status, 403, path);
    }
    assert.ok(live.outgoing.every(({ url }) => url.endsWith('/cdn-cgi/access/certs')));
  } finally { await live.stop(); }
});

test('the login only counts in the header Cloudflare sets', async () => {
  const token = await logins.sign();
  for (const headers of [{ cookie: `CF_Authorization=${token}` }, { authorization: `Bearer ${token}` }, { 'cf-access-authenticated-user-email': EMAIL }]) {
    assert.equal((await admin.ask('/_admin/api/state', { login: null, headers })).status, 403);
  }
});

test('the owner gets in, however the address is capitalised', async () => {
  assert.equal((await admin.ask('/_admin/api/state')).status, 200);
  assert.equal((await admin.ask('/_admin/api/state', { login: await logins.sign({ email: 'Owner@Example.com' }) })).status, 200);
});

test('a second address for the same Worker is refused even with a good login', async () => {
  for (const origin of ['https://ezrashively-admin.someone.workers.dev', 'https://ezrashively.com']) {
    assert.equal((await admin.ask('/_admin/api/state', { origin })).status, 403);
  }
});

const SPOILED = {
  ADMIN_HOST: [undefined, ''],
  ACCESS_TEAM_DOMAIN: [undefined, '', 'evil.example', 'fake-team.cloudflareaccess.com.evil.example', 'evil.example/fake-team.cloudflareaccess.com'],
  ACCESS_AUD: [undefined, '', 'short'],
  ALLOWED_EMAIL: [undefined, '', '*', '@example.com', `${EMAIL}, other@example.com`],
  GITHUB_TOKEN: [undefined, '', '  '],
  GITHUB_REPO: [undefined, '', '../../user', 'a/b/c'],
  GITHUB_BRANCH: [undefined, '', '../main', 'a b'],
};
for (const [name, values] of Object.entries(SPOILED)) {
  test(`with ${name} missing or malformed, every route is refused, even for the owner`, async () => {
    for (const value of values) {
      const broken = await startAdmin({ logins, assets, settings: { [name]: value } });
      try {
        for (const [path, options] of value === undefined ? ROUTES : ROUTES.slice(-4)) {
          const response = await broken.ask(path, options);
          assert.equal(response.status, 503, `${name}=${value} ${path}`);
          assert.ok(!(await response.text()).includes(name));
        }
        assert.equal(broken.outgoing.length, 0);
      } finally {
        await broken.stop();
      }
    }
  });
}

test('when the login keys cannot be fetched, nobody gets in', async () => {
  const dark = await startAdmin({ logins: { ...logins, jwks: null } });
  try {
    assert.equal((await dark.ask('/_admin/api/state')).status, 403);
  } finally {
    await dark.stop();
  }
});

test('the committed config: no second address, no private values, aimed at the live site since the owner said yes', () => {
  const text = readFileSync(`${adminDir}/wrangler.jsonc`, 'utf8');
  const config = JSON.parse(text.replace(/^\s*\/\/.*$/gm, ''));
  assert.equal(config.workers_dev, false);
  assert.equal(config.preview_urls, false);
  assert.equal(config.assets.run_worker_first, true);
  assert.match(config.build.command, /--deploy$/);
  assert.equal(config.vars.GITHUB_BRANCH, 'main');
  assert.equal(config.observability.logs.invocation_logs, false);
  assert.equal(config.observability.traces.enabled, false);
  const secret = ['ACCESS_TEAM_DOMAIN', 'ACCESS_AUD', 'ALLOWED_EMAIL', 'GITHUB_TOKEN'];
  assert.deepEqual(config.secrets.required, secret);
  assert.deepEqual([...Object.keys(config.vars), ...secret].sort(), Object.keys(goodSettings).sort());
  assert.ok(!text.includes('@') && !/account_id/.test(text));
});

test('the GitHub key and login tokens stay out of the log', () => {
  const text = admin.logs.join('');
  assert.match(text, /"event":"refused"/);
  assert.ok(!text.includes(TOKEN) && !text.includes('eyJ') && !text.includes(EMAIL));
});
