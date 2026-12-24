// Publish and undo. Both end in the same place: a checked look, CSS made here from it, two files, one commit.
import { COMMIT_ID } from './github.js';
import { LIVE_BRANCH } from './config.js';
import { makeLook } from './look.js';
import { Refusal, log } from './respond.js';

const BASE_ID = /^[0-9a-f]{40}\.[0-9a-f]{40}$/;
const stamp = (date) => `${date.toISOString().slice(0, 16).replace('T', ' ')} UTC`;

export async function publishLook(github, { look, base }) {
  return commit(github, checked(look), base, `Look: published from the admin, ${stamp(new Date())}`);
}

export async function restoreLook(github, { commit: from, base }) {
  const entry = await earlier(github, from);
  const { json } = await github.lookAt(entry.commit);
  const when = entry.date ? stamp(new Date(entry.date)) : entry.commit.slice(0, 7);
  return commit(github, checked(parse(json)), base, `Look: back to the look of ${when}, ${stamp(new Date())}`);
}

export async function previewEarlier(github, from) {
  const entry = await earlier(github, from);
  const { json } = await github.lookAt(entry.commit);
  return { ...entry, look: checked(parse(json)).look };
}

/** Only commits in the look file's own history on this branch: GitHub would also serve one from anybody's fork. */
async function earlier(github, id) {
  if (typeof id !== 'string' || !COMMIT_ID.test(id)) throw new Refusal(400, 'bad-commit', 'That is not one of the earlier looks.');
  const entry = (await github.history()).find((e) => e.commit === id);
  if (!entry) throw new Refusal(404, 'bad-commit', 'That is not one of the earlier looks.');
  return entry;
}

function parse(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;   // refused by makeLook
  }
}

export function checked(input) {
  const made = makeLook(input);
  if (made.problem) throw new Refusal(422, 'bad-look', `This look was refused: ${made.problem}`);
  return made;
}

async function commit(github, made, base, message) {
  if (typeof base !== 'string' || !BASE_ID.test(base)) throw new Refusal(400, 'no-base', 'The admin lost track of which look you started from. Reload the page.');
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const head = await github.head();
    const now = await github.lookAt(head);
    if (now.base !== base) throw new Refusal(409, 'changed', 'The published look changed since you opened this page, so nothing was published. Reload to see the newest look; your draft is kept.');
    if (now.json === made.json && now.css === made.css) throw new Refusal(409, 'same', 'This is already the published look, so there was nothing to publish.');
    const id = await github.commitLook(head, made, message);
    if (id) {
      log('published', { commit: id });
      return { commit: id, base: await baseOf(made) };
    }
    // Someone committed something else in between. Look again: if the look itself is untouched, go on.
  }
  throw new Refusal(409, 'busy', 'The project is being changed by something else right now. Nothing was published. Try again in a minute.');
}

/** The base GitHub will report for this look. Worked out here, so that nothing can fail once the look is saved. */
async function baseOf({ json, css }) {
  const ids = await Promise.all([json, css].map(async (text) => {
    const body = new TextEncoder().encode(text);
    const hash = await crypto.subtle.digest('SHA-1', await new Blob([`blob ${body.length}\0`, body]).arrayBuffer());
    return [...new Uint8Array(hash)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
  }));
  return ids.join('.');
}

/** @returns {{ state: 'practice'|'publishing'|'live'|'failed'|'unknown', message: string, link?: string }} */
export async function publishStatus(github, id) {
  if (!COMMIT_ID.test(id ?? '')) throw new Refusal(400, 'bad-commit', 'That is not something the admin published.');
  if (github.branch !== LIVE_BRANCH) {
    return { state: 'practice', message: `Saved to the practice branch “${github.branch}”. The live site has not changed.` };
  }
  let run;
  try {
    run = await github.runFor(id);
  } catch (error) {
    if (!(error instanceof Refusal)) throw error;
    // The look is saved by now. Not being able to follow the build is no reason to say it failed.
    return { state: 'unknown', message: 'Saved to GitHub, but the admin could not check the build. The site usually changes within a few minutes.', link: github.commitLink(id) };
  }
  if (!run) return { state: 'publishing', message: 'Saved. Waiting for the site to start building.' };
  if (!run.done) return { state: 'publishing', message: 'Publishing. The site is being built; this takes about a minute and a half.', link: run.link };
  if (run.result === 'success') return { state: 'live', message: 'Live. A browser that had the site open can show the old look for up to 10 minutes.', link: run.link };
  if (run.result === 'cancelled') return { state: 'failed', message: 'Not live: the build was cancelled, usually because something newer was published.', link: run.link };
  return { state: 'failed', message: `Not live: the build failed${run.failedAt ? ` at “${run.failedAt}”` : ''}. The site still shows the look from before.`, link: run.link };
}
