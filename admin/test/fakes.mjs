// Stand-ins for everything the Worker talks to. The Worker itself is the real one, run in Cloudflare's own
// local runtime; each request it sends out is answered here, so nothing reaches the network.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { SignJWT, exportJWK, generateKeyPair } from 'jose';
import { Miniflare, Response, convertV4MiniflareOptions } from 'miniflare';
import { gather } from '../scripts/assets.mjs';
import { lookCss, serializeLook } from '../../src/theme/look.mjs';

export const adminDir = join(dirname(fileURLToPath(import.meta.url)), '..');
export const HOST = 'admin.ezrashively.com';   // only ever a label in a request to the local runtime; never looked up
export const ORIGIN = `https://${HOST}`;
export const TEAM = 'fake-team.cloudflareaccess.com';
export const AUD = 'a'.repeat(64);
export const EMAIL = 'owner@example.com';
export const TOKEN = 'fake-github-key-0123456789';
export const REPO = 'someone/some-site';
export const BRANCH = 'look-practice';
export const LOOK = 'src/theme/look.json';
export const CSS = 'src/theme/look.css';

export const startLook = JSON.parse(readFileSync(join(adminDir, '..', LOOK), 'utf8'));
export const loudLook = JSON.parse(readFileSync(join(adminDir, '../src/theme/test/loud.json'), 'utf8'));
/** The starting look with one colour changed. */
export const lookWith = (accent) => {
  const look = structuredClone(startLook);
  look.modes.dark.colors.accent = accent;
  return look;
};

const sha = (type, body) => createHash('sha1').update(`${type} ${Buffer.byteLength(body)}\0`).update(body).digest('hex');
const answer = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json' } });

/** A small in-memory GitHub with real object ids, real parent checks and a log of what was asked. */
export class FakeGitHub {
  constructor() {
    this.commits = new Map();
    this.trees = new Map();
    this.refs = new Map();
    this.runs = new Map();
    this.requests = [];
    this.beforeMove = null;   // lets a test slip a commit in at the worst moment
    this.fail = null;         // (method, path) → status, to break one call
    this.clock = Date.parse('2026-12-01T10:00:00Z');
    this.commitFiles(BRANCH, { [LOOK]: serializeLook(startLook), [CSS]: lookCss(startLook), 'README.md': 'hello', 'CNAME': 'x' }, 'Start');
  }

  commitFiles(branch, changes, message, extra = {}) {
    const parent = this.refs.get(branch) ?? null;
    const files = { ...(parent ? this.filesAt(parent) : {}), ...changes };
    const id = this.addCommit(this.addTree(files), parent ? [parent] : [], message, extra);
    this.refs.set(branch, id);
    return id;
  }

  addTree(files) {
    const id = sha('tree', JSON.stringify(files));
    this.trees.set(id, files);
    return id;
  }

  addCommit(tree, parents, message, extra = {}) {
    this.clock += 3_600_000;
    const date = new Date(this.clock).toISOString();
    const id = sha('commit', JSON.stringify([tree, parents, message, date]));
    this.commits.set(id, { tree, parents, message, date, ...extra });
    return id;
  }

  filesAt(commit) { return this.trees.get(this.commits.get(commit).tree); }
  head(branch = BRANCH) { return this.refs.get(branch); }
  writes() { return this.requests.filter((r) => r.method !== 'GET'); }

  log(branch, path) {
    const list = [];
    for (let id = this.refs.get(branch); id; id = this.commits.get(id).parents[0]) {
      const parent = this.commits.get(id).parents[0];
      if (this.filesAt(id)[path] !== (parent ? this.filesAt(parent)[path] : undefined)) list.push(id);
    }
    return list;
  }

  async handle(request) {
    const url = new URL(request.url);
    const text = request.method === 'GET' ? '' : await request.text();
    const body = text ? JSON.parse(text) : null;
    this.requests.push({ method: request.method, path: url.pathname + url.search, body, auth: request.headers.get('authorization') });
    const broken = this.fail?.(request.method, url.pathname);
    if (broken) return answer({ message: `broken ${TOKEN}` }, broken);
    if (request.headers.get('authorization') !== `Bearer ${TOKEN}`) return answer({ message: 'Bad credentials' }, 401);
    const prefix = `/repos/${REPO}`;
    if (!url.pathname.startsWith(prefix)) return answer({ message: 'Not Found' }, 404);
    const path = decodeURIComponent(url.pathname.slice(prefix.length));
    const missing = answer({ message: 'Not Found' }, 404);
    let m;

    if ((m = /^\/git\/ref\/heads\/(.+)$/.exec(path)) && request.method === 'GET') {
      const id = this.refs.get(m[1]);
      return id ? answer({ ref: `refs/heads/${m[1]}`, object: { type: 'commit', sha: id } }) : missing;
    }
    if ((m = /^\/git\/commits\/(\w+)$/.exec(path)) && request.method === 'GET') {
      const commit = this.commits.get(m[1]);
      return commit ? answer({ sha: m[1], tree: { sha: commit.tree }, message: commit.message }) : missing;
    }
    if ((m = /^\/contents\/(.+)$/.exec(path)) && request.method === 'GET') {
      const commit = this.commits.get(url.searchParams.get('ref'));
      const content = commit && this.trees.get(commit.tree)[m[1]];
      return content === undefined ? missing : answer({ type: 'file', encoding: 'base64', sha: sha('blob', content), content: Buffer.from(content).toString('base64').replace(/.{60}/g, '$&\n') });
    }
    if (path === '/git/trees' && request.method === 'POST') {
      const files = { ...this.trees.get(body.base_tree) };
      for (const entry of body.tree) files[entry.path] = entry.content;
      return answer({ sha: this.addTree(files) }, 201);
    }
    if (path === '/git/commits' && request.method === 'POST') {
      return answer({ sha: this.addCommit(body.tree, body.parents, body.message, { author: body.author, committer: body.committer }) }, 201);
    }
    if ((m = /^\/git\/refs\/heads\/(.+)$/.exec(path)) && request.method === 'PATCH') {
      this.beforeMove?.();
      if (!body.force && this.commits.get(body.sha).parents[0] !== this.refs.get(m[1])) return answer({ message: 'Update is not a fast forward' }, 422);
      this.refs.set(m[1], body.sha);
      return answer({ object: { sha: body.sha } });
    }
    if (path === '/commits' && request.method === 'GET') {
      return answer(this.log(url.searchParams.get('sha'), url.searchParams.get('path')).map((id) => {
        const commit = this.commits.get(id);
        return { sha: id, commit: { message: commit.message, committer: { date: commit.date } } };
      }));
    }
    if (path === '/actions/runs' && request.method === 'GET') {
      const run = this.runs.get(url.searchParams.get('head_sha'));
      return answer({ workflow_runs: run ? [{ id: 7, path: '.github/workflows/other.yml', status: 'completed', conclusion: 'success' }, { id: 42, path: '.github/workflows/deploy.yml', ...run }] : [] });
    }
    if (path === '/actions/runs/42/jobs') {
      return answer({ jobs: [{ name: 'build', conclusion: 'failure', steps: [{ name: 'Checkout', conclusion: 'success' }, { name: 'Build Site', conclusion: 'failure' }] }] });
    }
    return missing;
  }
}

/** The team's login keys, and forged ones. */
export async function fakeLogins() {
  const real = await generateKeyPair('RS256', { extractable: true });
  const forged = await generateKeyPair('RS256', { extractable: true });
  const jwks = { keys: [{ ...(await exportJWK(real.publicKey)), kid: 'team-key', alg: 'RS256', use: 'sig' }] };
  const sign = (claims = {}, { key = real.privateKey, header = {} } = {}) => {
    const now = Math.floor(Date.now() / 1000);
    const all = { iss: `https://${TEAM}`, aud: [AUD], email: EMAIL, type: 'app', sub: 'user-1', iat: now - 10, nbf: now - 10, exp: now + 3600, ...claims };
    for (const name of Object.keys(all)) if (all[name] === undefined) delete all[name];
    return new SignJWT(all).setProtectedHeader({ alg: 'RS256', kid: 'team-key', ...header }).sign(key);
  };
  return { jwks, sign, forgedKey: forged.privateKey, realPublic: real.publicKey };
}

/** Writes a folder of files, and says where it is. */
export function writeSite(name, files) {
  const folder = join(adminDir, '.build', name);
  rmSync(folder, { recursive: true, force: true });
  for (const [path, content] of Object.entries(files)) {
    mkdirSync(dirname(join(folder, path)), { recursive: true });
    writeFileSync(join(folder, path), content);
  }
  return folder;
}

export const smallSite = {
  'index.html': '<!doctype html><html data-theme="dark"><head><title>Practice home</title></head><body><a id="abs" href="https://ezrashively.com/about/">a</a></body></html>',
  'about/index.html': '<!doctype html><html><head></head><body>Practice about</body></html>',
  'fonts/library/inter/a.woff2': 'font', '_astro/pic.webp': 'picture', '_astro/page.js': 'let a', 'with space/é.webp': 'odd name',
  'CNAME': 'ezrashively.com', '.nojekyll': '', '.secret/index.html': 'hidden',
};

/** The Worker's own files with a small practice copy packed in. */
export async function packSmallSite(name) {
  const out = join(adminDir, '.build', `${name}-assets`);
  rmSync(out, { recursive: true, force: true });
  await gather({ out, site: writeSite(`${name}-site`, smallSite), branch: BRANCH });
  return out;
}

const bundle = build({
  entryPoints: [join(adminDir, 'src/index.js')], bundle: true, write: false, format: 'esm', target: 'es2024', external: ['cloudflare:workers'],
}).then((result) => result.outputFiles[0].text);

export const goodSettings = {
  ADMIN_HOST: HOST, ACCESS_TEAM_DOMAIN: TEAM, ACCESS_AUD: AUD, ALLOWED_EMAIL: EMAIL,
  GITHUB_TOKEN: TOKEN, GITHUB_REPO: REPO, GITHUB_BRANCH: BRANCH,
};

export async function startAdmin({ settings = {}, site, assets = join(adminDir, 'assets'), logins, port, github = new FakeGitHub() } = {}) {
  logins ??= await fakeLogins();
  const bindings = { ...goodSettings, ...settings };
  for (const name of Object.keys(bindings)) if (bindings[name] === undefined) delete bindings[name];
  const outgoing = [];
  const logs = [];
  const mf = new Miniflare(convertV4MiniflareOptions({
    modules: [{ type: 'ESModule', path: 'index.js', contents: await bundle }],
    compatibilityDate: '2026-12-17',
    port,
    bindings,
    durableObjects: { DRAFTS: { className: 'Drafts', useSQLite: true } },
    assets: {
      directory: assets, binding: 'ASSETS',
      routerConfig: { invoke_user_worker_ahead_of_assets: true, has_user_worker: true },
      assetConfig: { html_handling: 'none', not_found_handling: 'none' },
    },
    handleStructuredLogs: ({ message }) => logs.push(message),
    async outboundService(request) {
      const url = new URL(request.url);
      outgoing.push({ url: request.url, headers: Object.fromEntries(request.headers) });
      if (url.host === TEAM && url.pathname === '/cdn-cgi/access/certs') return logins.jwks ? answer(logins.jwks) : new Response('down', { status: 500 });
      if (url.origin === 'https://api.github.com') return github.handle(request);
      if (url.origin === 'https://ezrashively.com' && site) return site(request);
      return new Response(`the tests do not know ${url.host}`, { status: 599 });
    },
  }));
  await mf.ready;

  const token = await logins.sign();
  /** One request, logged in unless told otherwise. */
  const ask = (path, { method = 'GET', headers = {}, body, login = token, origin = ORIGIN } = {}) => mf.dispatchFetch(origin + path, {
    method, redirect: 'manual', body: body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body),
    headers: { ...(login ? { 'cf-access-jwt-assertion': login } : {}), ...headers },
  });
  /** A change sent the way the admin page sends it. */
  const change = (path, body, options = {}) => ask(`/_admin/api/${path}`, {
    method: 'POST', body, ...options, headers: { origin: ORIGIN, 'sec-fetch-site': 'same-origin', 'content-type': 'application/json', ...options.headers },
  });
  return { mf, github, logins, outgoing, logs, ask, change, stop: () => mf.dispose() };
}
