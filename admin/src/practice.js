// The practice copy: a build of the practice branch, packed into the Worker's own files at deploy time.
// Used instead of the live site until the admin publishes to the live branch. Nothing here leaves the Worker.
import { Refusal } from './respond.js';

// Where scripts/assets.mjs puts it. Asking for this address itself finds nothing: it is looked up inside itself.
const FOLDER = '/_practice';

const nowhere = () => new Refusal(404, 'not-found', 'There is no such page in the practice copy.');

export async function practiceFile(pathname, method, assets) {
  const path = FOLDER + safePath(pathname);
  const file = await read(path.endsWith('/') ? `${path}index.html` : path, method, assets);
  if (file) return { status: 200, type: file.headers.get('content-type'), body: file.body };
  // "/about" goes to "/about/", as on the live site.
  if (!path.endsWith('/') && await read(`${path}/index.html`, 'HEAD', assets)) return { location: `${path.slice(FOLDER.length)}/` };
  throw nowhere();
}

/** The path with every part checked and encoded afresh, so nothing in it can climb out of the folder. */
function safePath(pathname) {
  const parts = pathname.slice(1).split('/').map((part) => {
    try {
      return decodeURIComponent(part);
    } catch {
      throw nowhere();
    }
  });
  const folder = parts.at(-1) === '' ? parts.pop() ?? '' : null;
  if (parts.some((part) => part === '' || part.startsWith('.') || /[\\/\0]/.test(part))) throw nowhere();
  return ['', ...parts.map(encodeURIComponent), ...(folder === null ? [] : [''])].join('/');
}

async function read(path, method, assets) {
  const file = await assets.fetch(new Request(`https://files.invalid${path}`, { method }));
  if (file.status === 200) return file;
  await file.body?.cancel();
  return null;
}
