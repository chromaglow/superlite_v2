// What a request must look like before it may change anything.
import { Refusal } from './respond.js';

const MAX_BYTES = 256 * 1024;

export async function readChange(request, settings, allowedKeys) {
  const url = new URL(request.url);
  if (request.headers.get('origin') !== url.origin || url.host !== settings.ADMIN_HOST
    || request.headers.get('sec-fetch-site') !== 'same-origin') {
    throw new Refusal(403, 'cross-site', 'This change did not come from the admin page, so it was refused.');
  }
  if (!/^application\/json(;\s*charset=utf-8)?$/i.test(request.headers.get('content-type') ?? '')) {
    throw new Refusal(415, 'not-json', 'The admin only accepts its own kind of message.');
  }
  let body;
  try {
    body = JSON.parse(await readLimited(request));
  } catch (error) {
    if (error instanceof Refusal) throw error;
    throw new Refusal(400, 'not-json', 'That message could not be read.');
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Refusal(400, 'bad-message', 'That message could not be read.');
  // Refused, not ignored: a file path or a stylesheet sent along with a look must never look accepted.
  const extra = Object.keys(body).filter((key) => !allowedKeys.includes(key));
  if (extra.length) throw new Refusal(400, 'unexpected-field', 'That message had something in it the admin does not accept.');
  return body;
}

async function readLimited(request) {
  if (!request.body) return '';
  const reader = request.body.getReader();
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let size = 0;
  let text = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return text + decoder.decode();
    size += value.byteLength;
    if (size > MAX_BYTES) {
      await reader.cancel();
      throw new Refusal(413, 'too-big', 'That look is too big to save.');
    }
    text += decoder.decode(value, { stream: true });
  }
}
