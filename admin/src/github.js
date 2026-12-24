// Everything the admin does on GitHub: read the two look files, commit those two files, list and watch.
// The key goes to api.github.com and nowhere else, and never into a log line or an error message.
import { CSS_FILE, LOOK_FILE } from './look.js';
import { Refusal, log } from './respond.js';

const API = 'https://api.github.com';
export const COMMIT_ID = /^[0-9a-f]{40}$/;

// GitHub would otherwise sign the commit with the account's own address, in a public repository.
const AUTHOR = { name: 'Look admin', email: 'look-admin@ezrashively.invalid' };

export class GitHub {
  constructor(settings) {
    this.repo = `/repos/${settings.GITHUB_REPO}`;
    this.branch = settings.GITHUB_BRANCH;
    this.key = settings.GITHUB_TOKEN;
  }

  async call(what, path, { method = 'GET', body, allow = [] } = {}) {
    let response;
    try {
      response = await fetch(API + this.repo + path, {
        method,
        redirect: 'manual',   // following one could carry the key to another address
        signal: AbortSignal.timeout(15_000),
        headers: {
          accept: 'application/vnd.github+json',
          authorization: `Bearer ${this.key}`,
          'user-agent': 'look-admin',
          'x-github-api-version': '2022-11-28',
          ...(body ? { 'content-type': 'application/json' } : {}),
        },
        body: body ? JSON.stringify(body) : undefined,
      });
    } catch {
      log('github-unreachable', { what });
      throw new Refusal(502, 'github-down', 'GitHub did not answer. Reload the page to see which look is published, then try again.');
    }
    if (response.ok) return { status: response.status, data: await response.json() };
    await response.body?.cancel();
    if (allow.includes(response.status)) return { status: response.status, data: null };
    log('github-refused', { what, status: response.status });
    if (response.status === 401) throw new Refusal(502, 'github-key', 'GitHub no longer accepts the admin’s key. It has probably expired and needs replacing.');
    if (response.status === 403 || response.status === 429) throw new Refusal(502, 'github-key', 'GitHub refused: the admin’s key may not do this, or it has been used too often. Try again in a few minutes.');
    if (response.status === 404) throw new Refusal(502, 'github-missing', 'GitHub could not find the project, the branch or the look files this admin is set up for.');
    throw new Refusal(502, 'github-down', 'GitHub had a problem. Try again in a minute.');
  }

  async head() {
    const { data } = await this.call('read the branch', `/git/ref/heads/${this.branch.split('/').map(encodeURIComponent).join('/')}`);
    return commitId(data?.object?.sha);
  }

  async file(path, commit) {
    const { data } = await this.call('read a look file', `/contents/${path}?ref=${commit}`);
    if (data?.type !== 'file' || data.encoding !== 'base64') throw new Refusal(502, 'github-missing', 'The look file on GitHub is not an ordinary file.');
    const bytes = Uint8Array.from(atob(data.content.replace(/\s/g, '')), (c) => c.charCodeAt(0));
    return { text: new TextDecoder().decode(bytes), id: commitId(data.sha) };
  }

  /** Both look files at one commit. `base` changes when either file does, so a hand edit counts too. */
  async lookAt(commit) {
    const [look, css] = await Promise.all([this.file(LOOK_FILE, commit), this.file(CSS_FILE, commit)]);
    return { json: look.text, css: css.text, base: `${look.id}.${css.id}` };
  }

  /** One commit with exactly the two look files. @returns the commit id, or null if the branch moved meanwhile */
  async commitLook(head, { json, css }, message) {
    const parent = await this.call('read the last commit', `/git/commits/${head}`);
    const tree = await this.call('write the files', '/git/trees', {
      method: 'POST',
      body: {
        base_tree: commitId(parent.data?.tree?.sha),
        tree: [
          { path: LOOK_FILE, mode: '100644', type: 'blob', content: json },
          { path: CSS_FILE, mode: '100644', type: 'blob', content: css },
        ],
      },
    });
    const person = { ...AUTHOR, date: new Date().toISOString() };
    const commit = await this.call('write the commit', '/git/commits', {
      method: 'POST',
      body: { message, tree: commitId(tree.data?.sha), parents: [head], author: person, committer: person },
    });
    const id = commitId(commit.data?.sha);
    // force:false makes GitHub itself refuse if anyone else committed since `head` was read.
    try {
      const moved = await this.call('move the branch', `/git/refs/heads/${this.branch.split('/').map(encodeURIComponent).join('/')}`, {
        method: 'PATCH', body: { sha: id, force: false }, allow: [409, 422],
      });
      return moved.data ? id : null;
    } catch (error) {
      // An error here can still mean the branch moved, so look before saying anything.
      const now = await this.head().catch(() => null);
      if (now === id) return id;
      if (now === head) throw error;
      throw new Refusal(502, 'unsure', 'GitHub stopped answering while the look was being saved, so it may or may not be published. Reload the page to see.');
    }
  }

  async history() {
    const { data } = await this.call('list earlier looks', `/commits?sha=${encodeURIComponent(this.branch)}&path=${encodeURIComponent(LOOK_FILE)}&per_page=50`);
    return data.map((entry) => ({
      commit: commitId(entry.sha),
      date: entry.commit?.committer?.date ?? null,
      title: String(entry.commit?.message ?? '').split('\n')[0].slice(0, 120),
    }));
  }

  /** What became of a commit: the run of the site's own publishing job. */
  commitLink(commit) {
    return `https://github.com${this.repo.slice(6)}/commit/${commit}`;
  }

  async runFor(commit) {
    const { data } = await this.call('check the publishing job', `/actions/runs?head_sha=${commit}&event=push&per_page=20`);
    const run = (data.workflow_runs ?? []).find((r) => r.path?.split('@')[0] === '.github/workflows/deploy.yml');
    if (!run) return null;
    let failedAt = null;
    if (run.status === 'completed' && run.conclusion !== 'success') {
      const jobs = await this.call('read the publishing job', `/actions/runs/${Number(run.id)}/jobs?per_page=20`);
      const job = (jobs.data.jobs ?? []).find((j) => j.conclusion && j.conclusion !== 'success' && j.conclusion !== 'skipped');
      failedAt = job?.steps?.find((s) => s.conclusion === 'failure')?.name ?? job?.name ?? null;
    }
    return { done: run.status === 'completed', result: run.conclusion, failedAt, link: `https://github.com${this.repo.slice(6)}/actions/runs/${Number(run.id)}` };
  }
}

function commitId(value) {
  if (typeof value !== 'string' || !COMMIT_ID.test(value)) throw new Refusal(502, 'github-down', 'GitHub sent an answer the admin could not read.');
  return value;
}
