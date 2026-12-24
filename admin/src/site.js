// The private copy of the site: takes a page of ezrashively.com, or of the practice copy, and adds the panel to it.
import { LIVE_BRANCH, SITE_ORIGIN } from './config.js';
import { practiceFile } from './practice.js';
import { Refusal, send } from './respond.js';

const SITE_HOSTS = new Set([new URL(SITE_ORIGIN).host, `www.${new URL(SITE_ORIGIN).host}`]);
const LINKS = ['href', 'src', 'poster', 'data', 'action'];

export async function sitePage(request, settings, assets) {
  if (request.method !== 'GET' && request.method !== 'HEAD') throw new Refusal(405, 'read-only', 'This page can only be looked at.');
  // Joined as text, not resolved: resolving "//other.example/" would leave the site.
  const target = new URL(SITE_ORIGIN + new URL(request.url).pathname);
  if (target.origin !== SITE_ORIGIN) throw new Refusal(400, 'not-the-site', 'That is not a page of the site.');

  const { status = 200, type = 'application/octet-stream', body, location } = settings.GITHUB_BRANCH === LIVE_BRANCH
    ? await liveFile(target)
    : await practiceFile(target.pathname, request.method, assets);
  if (location) return send(null, { status: 302, headers: { location } });

  const shown = request.method === 'HEAD' ? null : body;
  if (!/^text\/html\b/i.test(type)) return send(shown, { status, type });

  const nonce = crypto.randomUUID();
  const page = send(shown, { status, type: 'text/html; charset=utf-8', csp: pageRules(new URL(request.url).origin, nonce) });
  return shown ? addPanel(page, target, nonce) : page;
}

async function liveFile(target) {
  let upstream;
  try {
    // Nothing of the visitor's request is passed on: no login token, no cookie, no query.
    upstream = await fetch(target, { redirect: 'manual', signal: AbortSignal.timeout(20_000), headers: { 'user-agent': 'look-admin' } });
  } catch {
    throw new Refusal(502, 'site-down', 'The live site did not answer.');
  }

  if (upstream.status >= 300 && upstream.status < 400) {
    await upstream.body?.cancel();
    const inside = insidePath(upstream.headers.get('location'), target);
    if (!inside) throw new Refusal(502, 'leaves-the-site', 'That address leads away from the site, so the admin does not follow it.');
    return { location: inside };
  }

  return { status: upstream.status, type: upstream.headers.get('content-type') ?? undefined, body: upstream.body };
}

// Only scripts that were in the page when it arrived, and the panel's own files, may run.
const pageRules = (origin, nonce) => [
  "default-src 'none'",
  `script-src 'nonce-${nonce}' ${origin}/_astro/ ${origin}/_admin/`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "media-src 'self'",
  "font-src 'self' data:",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ');

/** A link to the site itself, as a path inside this copy; null when it goes elsewhere. */
export function insidePath(link, from) {
  let url;
  try {
    url = new URL(link, from);
  } catch {
    return null;
  }
  if (!/^https?:$/.test(url.protocol) || !SITE_HOSTS.has(url.host)) return null;
  return url.pathname.replace(/^\/{2,}/, '/') + url.search + url.hash;
}

function addPanel(page, target, nonce) {
  return new HTMLRewriter()
    .on('*', {
      element(el) {
        for (const name of LINKS) {
          const value = el.getAttribute(name);
          if (!value || !/^\s*(https?:)?\/\//i.test(value)) continue;
          const inside = insidePath(value, target);
          if (inside) el.setAttribute(name, inside);
        }
        const srcset = el.getAttribute('srcset');
        if (srcset?.includes('//')) {
          el.setAttribute('srcset', srcset.split(/,\s+/).map((part) => {
            const [link, ...size] = part.trim().split(/\s+/);
            return [insidePath(link, target) ?? link, ...size].join(' ');
          }).join(', '));
        }
      },
    })
    .on('a[href]', {
      element(el) {
        // Links that really leave open beside the admin, so the draft page stays where it is.
        if (/^\s*(https?:)?\/\//i.test(el.getAttribute('href'))) {
          el.setAttribute('target', '_blank');
          el.setAttribute('rel', 'noopener noreferrer');
        }
      },
    })
    .on('script', { element(el) { el.setAttribute('nonce', nonce); } })
    .on('meta[http-equiv]', { element(el) { el.remove(); } })   // a refresh would leave the admin
    .on('meta[name="robots"]', { element(el) { el.remove(); } })
    .on('head', {
      element(el) {
        el.append('<meta name="robots" content="noindex, nofollow">'
          + '<link rel="stylesheet" href="/_admin/admin.css">'
          + '<script type="module" src="/_admin/admin.js"></script>', { html: true });
      },
    })
    .transform(page);
}
