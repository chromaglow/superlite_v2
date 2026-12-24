// Every response leaves through here, so none can miss the "private, never stored" headers.

const ALWAYS = {
  'cache-control': 'no-store',
  'x-robots-tag': 'noindex, nofollow, noarchive',
  'x-content-type-options': 'nosniff',
  'x-frame-options': 'DENY',
  'referrer-policy': 'no-referrer',
  'cross-origin-opener-policy': 'same-origin',
  'cross-origin-resource-policy': 'same-origin',
  'strict-transport-security': 'max-age=31536000',
};
const LOCKED = "default-src 'none'; style-src 'unsafe-inline'; img-src 'self' data:; font-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'";

export function send(body, { status = 200, type = 'text/plain; charset=utf-8', csp = LOCKED, headers = {} } = {}) {
  return new Response(body, { status, headers: { ...ALWAYS, 'content-security-policy': csp, 'content-type': type, ...headers } });
}
export const json = (data, status = 200) => send(JSON.stringify(data), { status, type: 'application/json; charset=utf-8' });

/** A refusal the page can show: `code` for the client, `message` in plain words. */
export class Refusal extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export function log(event, details = {}) {
  console.log(JSON.stringify({ event, ...details }));
}
