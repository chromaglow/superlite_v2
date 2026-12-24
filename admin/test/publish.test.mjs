// Publish, conflicts, undo and the draft, against the fake GitHub.
import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { Response } from 'miniflare';
import { lookCss, serializeLook } from '../../src/theme/look.mjs';
import { BRANCH, CSS, LOOK, ORIGIN, REPO, TOKEN, loudLook, lookWith, startAdmin, startLook } from './fakes.mjs';

let admin, github;
beforeEach(async () => { admin = await startAdmin(); ({ github } = admin); });
afterEach(() => admin.stop());

const state = async () => (await admin.ask('/_admin/api/state')).json();
const refused = async (response, status, code) => {
  const body = await response.json();
  assert.deepEqual([response.status, body.error], [status, code], body.message);
  assert.equal(github.writes().length, 0, 'something was written to GitHub');
  return body;
};

test('publish writes exactly the two look files, in one commit, with CSS made by the Worker', async () => {
  const before = github.head();
  const look = lookWith('#FF8800');
  const response = await admin.change('publish', { look, base: (await state()).base });
  assert.equal(response.status, 200);
  const { commit, base } = await response.json();

  assert.equal(github.head(), commit);
  const made = github.commits.get(commit);
  assert.deepEqual(made.parents, [before]);
  assert.match(made.message, /^Look: published from the admin, \d{4}-\d\d-\d\d \d\d:\d\d UTC$/);
  for (const who of [made.author, made.committer]) assert.match(who.email, /\.invalid$/);
  const was = github.filesAt(before), is = github.filesAt(commit);
  assert.deepEqual(Object.keys(is).filter((path) => is[path] !== was[path]).sort(), [CSS, LOOK]);
  assert.deepEqual(Object.keys(is), Object.keys(was));
  assert.equal(is[LOOK], serializeLook(look));
  assert.equal(is[CSS], lookCss(look));
  assert.equal((await state()).base, base);

  assert.deepEqual(github.writes().map((r) => `${r.method} ${r.path}`), [
    `POST /repos/${REPO}/git/trees`, `POST /repos/${REPO}/git/commits`, `PATCH /repos/${REPO}/git/refs/heads/${BRANCH}`,
  ]);
  assert.equal(github.writes()[2].body.force, false);
});

test('a branch with a slash in its name works, and no other branch moves', async () => {
  const other = await startAdmin({ settings: { GITHUB_BRANCH: 'look/try-1' } });
  try {
    other.github.refs.set('look/try-1', other.github.head());
    const { base } = await (await other.ask('/_admin/api/state')).json();
    const before = other.github.head();
    assert.equal((await other.change('publish', { look: loudLook, base })).status, 200);
    assert.notEqual(other.github.head('look/try-1'), before);
    assert.equal(other.github.head(), before);
  } finally { await other.stop(); }
});

test('refused: the look changed since the page was opened', async () => {
  const { base } = await state();
  github.commitFiles(BRANCH, { [LOOK]: serializeLook(loudLook), [CSS]: lookCss(loudLook) }, 'Look: from another window');
  const body = await refused(await admin.change('publish', { look: lookWith('#FF8800'), base }), 409, 'changed');
  assert.match(body.message, /changed since you opened/);
});

test('refused: only the stylesheet was changed by hand meanwhile', async () => {
  const { base } = await state();
  github.commitFiles(BRANCH, { [CSS]: '/* by hand */' }, 'hand edit');
  await refused(await admin.change('publish', { look: lookWith('#FF8800'), base }), 409, 'changed');
});

test('an unrelated commit does not get in the way, not even at the last moment', async () => {
  const { base } = await state();
  github.commitFiles(BRANCH, { 'README.md': 'new words' }, 'words');
  let slips = 1;
  github.beforeMove = () => { if (slips-- > 0) github.commitFiles(BRANCH, { 'CNAME': 'y' }, 'more words'); };
  const response = await admin.change('publish', { look: lookWith('#FF8800'), base });
  assert.equal(response.status, 200);
  const files = github.filesAt(github.head());
  assert.deepEqual([files['README.md'], files.CNAME, files[LOOK]], ['new words', 'y', serializeLook(lookWith('#FF8800'))]);
});

test('another look landing at the last moment wins; ours is refused and overwrites nothing', async () => {
  const { base } = await state();
  let slips = 1;
  github.beforeMove = () => { if (slips-- > 0) github.commitFiles(BRANCH, { [LOOK]: serializeLook(loudLook), [CSS]: lookCss(loudLook) }, 'Look: theirs'); };
  const response = await admin.change('publish', { look: lookWith('#FF8800'), base });
  assert.deepEqual([response.status, (await response.json()).error], [409, 'changed']);
  assert.equal(github.filesAt(github.head())[LOOK], serializeLook(loudLook));
});

test('refused: no base, or one that is not a base', async () => {
  for (const base of [undefined, null, '', 'latest', github.head(), { $ne: 1 }]) {
    await refused(await admin.change('publish', { look: loudLook, base }), 400, 'no-base');
  }
});

test('refused: the look that is already published', async () => {
  await refused(await admin.change('publish', { look: startLook, base: (await state()).base }), 409, 'same');
});

test('refused: a file path, a branch, a message or a stylesheet sent along', async () => {
  const { base } = await state();
  for (const extra of [{ path: '.github/workflows/deploy.yml' }, { files: { 'CNAME': 'evil.example' } }, { branch: 'main' }, { message: 'hi' }, { css: 'body{display:none}' }, { repo: 'a/b' }]) {
    await refused(await admin.change('publish', { look: loudLook, base, ...extra }), 400, 'unexpected-field');
  }
  await refused(await admin.change('publish', `{"look":${JSON.stringify(loudLook)},"base":"${base}","__proto__":{"css":"x"}}`), 400, 'unexpected-field');
});

test('refused: things that are not a look', async () => {
  const { base } = await state();
  for (const look of [undefined, null, 'x', 7, [], {}, [startLook], JSON.stringify(startLook), { name: 'x' }, { ...startLook, format: 'other/1' }, { ...startLook, path: LOOK },
    { ...startLook, modes: { dark: startLook.modes.dark } }]) {
    await refused(await admin.change('publish', { look, base }), 422, 'bad-look');
  }
});

test('refused: extra CSS hidden in any value of a look', async () => {
  const { base } = await state();
  const NASTY = ['#000000;} body{display:none} :root{--x:1', '#000000; background: url(https://evil.example/x)', 'red', '</style><script>alert(1)</script>', 'url(https://evil.example/x)',
    '\\3c script', 'var(--fr-text)', '1rem;}@import "https://evil.example/x.css";', '/* */', '#00000\u0000', '1rem\n}'];
  const places = [];
  const walk = (node, path) => {
    for (const key of Object.keys(node)) {
      if (node[key] && typeof node[key] === 'object') walk(node[key], [...path, key]);
      else places.push([...path, key]);
    }
  };
  const full = structuredClone(startLook);
  full.modes.dark.fills = { button: { stops: ['#FFFFFF', 'role:accent'], angle: 90, space: 'oklab' } };
  full.modes.dark.overrides = { 'text-secondary': '#CCCCCC' };
  full.fontdant.mode = 'reading';
  full.fontdant.fit = { text: true };
  full.fontdant.dials.weights = { bold: 700 };
  walk(full, []);
  assert.ok(places.length > 60);

  const change = (path, value) => {
    const look = structuredClone(full);
    path.slice(0, -1).reduce((node, key) => node[key], look)[path.at(-1)] = value;
    return look;
  };
  for (const path of places) {
    for (const value of [NASTY[0], NASTY[1]]) await refused(await admin.change('publish', { look: change(path, value), base }), 422, 'bad-look');
  }
  for (const value of NASTY) {
    for (const path of [['modes', 'dark', 'colors', 'accent'], ['fontdant', 'dials', 'steps', 'xs'], ['fontdant', 'faces', 'text'], ['fontdant', 'roles', 'eyebrow', 'tracking']]) {
      await refused(await admin.change('publish', { look: change(path, value), base }), 422, 'bad-look');
    }
    const look = structuredClone(startLook);
    look.modes.dark.colors[value] = '#000000';
    await refused(await admin.change('publish', { look, base }), 422, 'bad-look');
  }
  for (const add of [{ fonts: { x: { files: [{ src: 'https://evil.example/x.woff2' }] } } }, { extensions: { roles: [{ name: 'x', size: '1rem;}' }] } }, { styles: {} }]) {
    await refused(await admin.change('publish', { look: { ...startLook, fontdant: { ...startLook.fontdant, ...add } }, base }), 422, 'bad-look');
  }
});

test('refused: a change that did not come from the admin page itself', async () => {
  const { base } = await state();
  const body = { look: loudLook, base };
  for (const headers of [
    { origin: 'https://evil.example' }, { origin: 'null' }, { origin: '' }, { origin: 'https://ezrashively.com' }, { origin: `${ORIGIN}.evil.example` }, { origin: ORIGIN.replace('https', 'http') },
    { 'sec-fetch-site': 'cross-site' }, { 'sec-fetch-site': 'same-site' }, { 'sec-fetch-site': 'none' }, { 'sec-fetch-site': '' },
  ]) {
    for (const [path, sent] of [['publish', body], ['restore', { commit: github.head(), base }], ['draft', body], ['draft/clear', {}]]) {
      await refused(await admin.change(path, sent, { headers }), 403, 'cross-site');
    }
  }
  const bare = await admin.ask('/_admin/api/publish', { method: 'POST', body, headers: { 'content-type': 'application/json' } });
  await refused(bare, 403, 'cross-site');
  for (const type of ['text/plain', 'application/x-www-form-urlencoded', 'multipart/form-data', 'application/json-patch+json', '']) {
    await refused(await admin.change('publish', body, { headers: { 'content-type': type } }), 415, 'not-json');
  }
});

test('publishing by any other method than POST does nothing', async () => {
  for (const method of ['GET', 'PUT', 'PATCH', 'DELETE']) {
    const response = await admin.ask('/_admin/api/publish', { method, headers: { origin: ORIGIN, 'sec-fetch-site': 'same-origin' } });
    assert.equal(response.status, 404);
  }
  assert.equal(github.writes().length, 0);
});

test('refused: a message that is broken or huge', async () => {
  await refused(await admin.change('publish', '{"look":'), 400, 'not-json');
  await refused(await admin.change('publish', '[]'), 400, 'bad-message');
  await refused(await admin.change('publish', JSON.stringify({ look: 'x'.repeat(300 * 1024) })), 413, 'too-big');
});

test('undo: the list, a preview, and putting an earlier look back', async () => {
  const { base } = await state();
  await admin.change('publish', { look: loudLook, base });
  github.commitFiles(BRANCH, { 'README.md': 'x' }, 'not a look');
  const { looks } = await (await admin.ask('/_admin/api/history')).json();
  assert.deepEqual(looks.map((l) => l.title.slice(0, 5)), ['Look:', 'Start']);
  assert.ok(looks.every((l) => !Number.isNaN(Date.parse(l.date))));

  const writes = github.writes().length;
  const earlier = await (await admin.ask(`/_admin/api/earlier?commit=${looks[1].commit}`)).json();
  assert.equal(serializeLook(earlier.look), serializeLook(startLook));
  assert.equal(github.writes().length, writes, 'a preview wrote something');

  const response = await admin.change('restore', { commit: looks[1].commit, base: (await state()).base });
  assert.equal(response.status, 200);
  const { commit } = await response.json();
  assert.match(github.commits.get(commit).message, /^Look: back to the look of 2026-\d\d-\d\d \d\d:\d\d UTC, /);
  const files = github.filesAt(commit);
  assert.deepEqual([files[LOOK], files[CSS], files['README.md']], [serializeLook(startLook), lookCss(startLook), 'x']);
});

test('a calculated colour pinned by hand survives the draft, publish and undo', async () => {
  const pinned = structuredClone(startLook);
  pinned.modes.dark.overrides = { 'text-secondary': '#12AB34' };
  pinned.modes.light.overrides = { 'border-strong': '#34AB12' };
  const holds = (commit) => {
    const files = github.filesAt(commit), saved = JSON.parse(files[LOOK]);
    assert.deepEqual([saved.modes.dark.overrides, saved.modes.light.overrides], [pinned.modes.dark.overrides, pinned.modes.light.overrides]);
    assert.match(files[CSS], /--fr-text-secondary:\s*#12AB34/i);
    assert.match(files[CSS], /--fr-border-strong:\s*#34AB12/i);
  };
  const send = async (path, body) => {
    const response = await admin.change(path, { ...body, base: (await state()).base });
    assert.equal(response.status, 200);
    return (await response.json()).commit;
  };
  await send('draft', { look: pinned });
  assert.deepEqual((await state()).draft.look.modes.dark.overrides, pinned.modes.dark.overrides);
  const first = await send('publish', { look: pinned });
  holds(first);
  await send('publish', { look: loudLook });
  assert.ok(!/#12AB34/i.test(github.filesAt(github.head())[CSS]));
  holds(await send('restore', { commit: first }));
});

test('undo refuses a stale page, and a commit that is not one of the earlier looks', async () => {
  const { base } = await state();
  const first = github.head();
  const stray = github.addCommit(github.addTree({ [LOOK]: serializeLook(loudLook), [CSS]: 'x' }), [], 'from a fork');
  const unrelated = github.commitFiles(BRANCH, { 'README.md': 'x' }, 'not a look');
  for (const commit of [stray, unrelated]) {
    await refused(await admin.change('restore', { commit, base }), 404, 'bad-commit');
    assert.equal((await admin.ask(`/_admin/api/earlier?commit=${commit}`)).status, 404);
  }
  for (const commit of ['main', '../x', '', null, first.slice(0, 7), [first]]) await refused(await admin.change('restore', { commit, base }), 400, 'bad-commit');
  github.commitFiles(BRANCH, { [LOOK]: serializeLook(loudLook), [CSS]: lookCss(loudLook) }, 'Look: theirs');
  await refused(await admin.change('restore', { commit: first, base }), 409, 'changed');
});

test('an earlier look that would not pass today is refused, not published', async () => {
  const bad = github.commitFiles(BRANCH, { [LOOK]: '{"old":"format"}' }, 'Look: old');
  github.commitFiles(BRANCH, { [LOOK]: serializeLook(loudLook), [CSS]: lookCss(loudLook) }, 'Look: newer');
  await refused(await admin.change('restore', { commit: bad, base: (await state()).base }), 422, 'bad-look');
});

test('the draft is kept, never touches GitHub, and goes when it is published', async () => {
  const draft = lookWith('#FF8800');
  const { base } = await state();
  assert.equal((await admin.change('draft', { look: draft, base })).status, 200);
  assert.equal(serializeLook((await state()).draft.look), serializeLook(draft));
  assert.equal(github.writes().length, 0);
  await refused(await admin.change('draft', { look: { ...draft, css: 'x' }, base }), 422, 'bad-look');
  await admin.change('draft/clear', {});
  assert.equal((await state()).draft, null);
  await admin.change('draft', { look: draft, base });
  await admin.change('publish', { look: draft, base });
  assert.equal((await state()).draft, null);
});

test('a refused publish keeps the draft', async () => {
  const { base } = await state();
  await admin.change('draft', { look: lookWith('#FF8800'), base });
  github.commitFiles(BRANCH, { [CSS]: '/* by hand */' }, 'hand edit');
  assert.equal((await admin.change('publish', { look: lookWith('#FF8800'), base })).status, 409);
  assert.ok((await state()).draft);
});

test('after publishing on the practice branch it says the live site did not change', async () => {
  const body = await (await admin.ask(`/_admin/api/status?commit=${github.head()}`)).json();
  assert.equal(body.state, 'practice');
  assert.match(body.message, /live site has not changed/);
  assert.equal((await admin.ask('/_admin/api/status?commit=main')).status, 400);
});

test('on the live branch it says publishing, then live, or failed and where', async () => {
  const live = await startAdmin({ settings: { GITHUB_BRANCH: 'main' } });   // the fake GitHub's main
  try {
    const commit = live.github.head();
    live.github.refs.set('main', commit);
    const status = async () => (await live.ask(`/_admin/api/status?commit=${commit}`)).json();
    assert.equal((await status()).state, 'publishing');
    live.github.runs.set(commit, { status: 'in_progress', conclusion: null });
    assert.equal((await status()).state, 'publishing');
    live.github.runs.set(commit, { status: 'completed', conclusion: 'success' });
    assert.equal((await status()).state, 'live');
    live.github.runs.set(commit, { status: 'completed', conclusion: 'failure' });
    const failed = await status();
    assert.equal(failed.state, 'failed');
    assert.match(failed.message, /“Build Site”/);
    assert.equal(failed.link, `https://github.com/${REPO}/actions/runs/42`);
    live.github.runs.set(commit, { status: 'completed', conclusion: 'cancelled' });
    assert.equal((await status()).state, 'failed');
  } finally { await live.stop(); }
});

test('once the look is saved, nothing that goes wrong afterwards says it was not', async () => {
  // GitHub breaks down right after the branch moved.
  let { base } = await state();
  let moved = false;
  github.beforeMove = () => { moved = true; };
  github.fail = (method) => (moved && method === 'GET' ? 500 : 0);
  let response = await admin.change('publish', { look: loudLook, base });
  assert.equal(response.status, 200);
  const saved = await response.json();
  assert.equal(saved.commit, github.head());
  github.fail = null;
  assert.equal(saved.base, (await state()).base, 'the next publish would be called stale');

  // GitHub moves the branch but answers with an error.
  ({ base } = saved);
  moved = false;
  const handle = github.handle.bind(github);
  github.handle = async (request) => {
    const patch = request.method === 'PATCH';
    const answer = await handle(request);
    return patch ? new Response('{}', { status: 502 }) : answer;
  };
  response = await admin.change('publish', { look: lookWith('#FF8800'), base });
  assert.equal(response.status, 200);
  assert.equal((await response.json()).commit, github.head());

  // The same, and then it cannot be asked either: say that it is not known.
  base = (await state()).base;
  moved = false;
  github.fail = (method) => (moved && method === 'GET' ? 500 : 0);
  response = await admin.change('publish', { look: lookWith('#00FF88'), base });
  const body = await response.json();
  assert.deepEqual([response.status, body.error], [502, 'unsure']);
  assert.match(body.message, /may or may not be published/);
});

test('a published look is not called a failure because the key may not read the build', async () => {
  const live = await startAdmin({ settings: { GITHUB_BRANCH: 'main' } });
  try {
    const commit = live.github.head();
    live.github.refs.set('main', commit);
    for (const code of [401, 403, 404, 500]) {
      live.github.fail = (method, path) => (path.includes('/actions/') ? code : 0);
      const response = await live.ask(`/_admin/api/status?commit=${commit}`);
      const body = await response.json();
      assert.deepEqual([response.status, body.state], [200, 'unknown']);
      assert.match(body.message, /^Saved to GitHub/);
      assert.equal(body.link, `https://github.com/${REPO}/commit/${commit}`);
    }
  } finally { await live.stop(); }
});

test('when GitHub says no, the message is plain, nothing is half-published, and the key does not leak', async () => {
  const { base } = await state();
  const before = github.head();
  for (const [status, step] of [[401, '/git/trees'], [403, '/git/commits'], [404, '/git/ref/'], [500, '/git/refs/'], [302, '/contents/']]) {
    github.fail = (method, path) => (path.includes(step) ? status : 0);
    const response = await admin.change('publish', { look: loudLook, base });
    const text = await response.text();
    assert.equal(response.status, 502, `${status} at ${step}: ${text}`);
    assert.ok(!text.includes(TOKEN));
    assert.equal(github.head(), before);
  }
  assert.ok(!admin.logs.join('').includes(TOKEN));
});

test('the key is sent to GitHub and to nobody else', async () => {
  await state();
  for (const { url, headers } of admin.outgoing) {
    assert.equal(JSON.stringify(headers).includes(TOKEN), new URL(url).origin === 'https://api.github.com', url);
  }
});
