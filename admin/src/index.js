// The private look admin. One door: settings, then login, then (and only then) routing.
import { checkLogin } from './access.js';
import { LIVE_BRANCH, readSettings } from './config.js';
import { draftStore } from './drafts.js';
import { GitHub } from './github.js';
import { readChange } from './guard.js';
import { makeLook } from './look.js';
import { checked, previewEarlier, publishLook, publishStatus, restoreLook } from './publish.js';
import { Refusal, json, log, send } from './respond.js';
import { sitePage } from './site.js';

export { Drafts } from './drafts.js';

export default {
  async fetch(request, env) {
    try {
      const { settings, bad } = readSettings(env);
      if (!settings) {
        log('refused', { why: 'settings', bad });
        return send('This admin is not set up yet.', { status: 503 });
      }
      const login = await checkLogin(request, settings);
      if (!login.ok) {
        log('refused', { why: login.why });
        return send('Not allowed.', { status: 403 });
      }
      if (new URL(request.url).host !== settings.ADMIN_HOST) return send('Not allowed.', { status: 403 });
      return await route(request, env, settings);
    } catch (error) {
      if (error instanceof Refusal) {
        return new URL(request.url).pathname.startsWith('/_admin/')
          ? json({ error: error.code, message: error.message }, error.status)
          : send(error.message, { status: error.status });
      }
      log('crashed', { name: error?.name, at: String(error?.stack ?? '').split('\n')[1]?.trim() });
      return send('Something went wrong. Reload the page to see which look is published.', { status: 500 });
    }
  },
};

const API = {
  'GET /_admin/api/state': async ({ env, settings }) => {
    const github = new GitHub(settings);
    const [published, draft] = await Promise.all([github.head().then((id) => github.lookAt(id)), draftStore(env).read()]);
    const made = makeLook(safeParse(published.json));
    return json({
      practice: settings.GITHUB_BRANCH !== LIVE_BRANCH,
      branch: settings.GITHUB_BRANCH,
      base: published.base,
      look: made.look ?? null,
      problem: made.problem ?? null,
      draft,
    });
  },

  'POST /_admin/api/draft': async ({ request, env, settings }) => {
    const { look, base } = await readChange(request, settings, ['look', 'base']);
    const draft = { look: checked(look).look, base: typeof base === 'string' ? base.slice(0, 81) : null, saved: new Date().toISOString() };
    await draftStore(env).write(draft);
    return json({ saved: draft.saved });
  },

  'POST /_admin/api/draft/clear': async ({ request, env, settings }) => {
    await readChange(request, settings, []);
    await draftStore(env).clear();
    return json({ cleared: true });
  },

  'POST /_admin/api/publish': async ({ request, env, settings }) => {
    const body = await readChange(request, settings, ['look', 'base']);
    const result = await publishLook(new GitHub(settings), body);
    // The look is saved by now: a draft that lingers is no reason to say it was not.
    await draftStore(env).clear().catch(() => log('draft-not-cleared'));
    return json(result);
  },

  'POST /_admin/api/restore': async ({ request, settings }) => json(
    await restoreLook(new GitHub(settings), await readChange(request, settings, ['commit', 'base'])),
  ),

  'GET /_admin/api/history': async ({ settings }) => json({ looks: await new GitHub(settings).history() }),

  'GET /_admin/api/earlier': async ({ url, settings }) => json(await previewEarlier(new GitHub(settings), url.searchParams.get('commit'))),

  'GET /_admin/api/status': async ({ url, settings }) => json(await publishStatus(new GitHub(settings), url.searchParams.get('commit'))),
};

async function route(request, env, settings) {
  const url = new URL(request.url);
  if (url.pathname.startsWith('/cdn-cgi/')) throw new Refusal(404, 'not-found', 'There is nothing here.');
  if (!/^\/+_admin(\/|$)/i.test(decodePath(url.pathname))) return sitePage(request, settings, env.ASSETS);

  const handler = Object.hasOwn(API, `${request.method} ${url.pathname}`) ? API[`${request.method} ${url.pathname}`] : null;
  if (handler) return handler({ request, env, settings, url });
  if (url.pathname.startsWith('/_admin/api/')) throw new Refusal(404, 'not-found', 'There is nothing here.');
  return panelFile(request, env, url);
}

async function panelFile(request, env, url) {
  if (request.method !== 'GET' && request.method !== 'HEAD') throw new Refusal(405, 'read-only', 'This file can only be read.');
  if (!/^\/_admin\/[\w.\/-]+$/.test(url.pathname)) throw new Refusal(404, 'not-found', 'There is nothing here.');
  const file = await env.ASSETS.fetch(new Request(url.origin + url.pathname, { method: request.method }));
  if (file.status !== 200) {
    await file.body?.cancel();
    throw new Refusal(404, 'not-found', 'There is nothing here.');
  }
  return send(file.body, { type: file.headers.get('content-type') ?? 'application/octet-stream' });
}

function decodePath(path) {
  try {
    return decodeURIComponent(path);
  } catch {
    throw new Refusal(400, 'bad-address', 'That address could not be read.');
  }
}

function safeParse(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
