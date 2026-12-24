// Settings. Anything missing or malformed means no settings at all, and the Worker refuses everything.

// Fixed here on purpose: a setting could be changed into an open proxy.
export const SITE_ORIGIN = 'https://ezrashively.com';

// The only branch the live site is built from (.github/workflows/deploy.yml).
export const LIVE_BRANCH = 'main';

const RULES = {
  ADMIN_HOST: /^[a-z0-9.-]+(:\d+)?$/,
  ACCESS_TEAM_DOMAIN: /^[a-z0-9-]+\.cloudflareaccess\.com$/,
  ACCESS_AUD: /^[0-9a-f]{64}$/,
  ALLOWED_EMAIL: /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/,
  GITHUB_TOKEN: /^[\x21-\x7e]{20,}$/,
  GITHUB_REPO: /^[A-Za-z0-9-]+\/[A-Za-z0-9._-]+$/,
  GITHUB_BRANCH: /^(?!.*\.\.)[A-Za-z0-9][A-Za-z0-9._/-]*$/,
};

/** @returns {{ settings: object } | { bad: string[] }} the names, never the values, of what is wrong */
export function readSettings(env) {
  const settings = {};
  const bad = [];
  for (const [name, rule] of Object.entries(RULES)) {
    const value = typeof env[name] === 'string' ? env[name].trim() : '';
    if (rule.test(value)) settings[name] = value;
    else bad.push(name);
  }
  return bad.length ? { bad } : { settings };
}
