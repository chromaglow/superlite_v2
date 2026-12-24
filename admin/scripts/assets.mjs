// Gathers the Worker's private files:
//   assets/_admin      the panel as the site keeps it, and this folder's own page code
//   assets/_practice   a built copy of the site, only while publishing goes to a practice branch
//
//   node scripts/assets.mjs                    refreshes _admin and leaves a packed practice copy as it is
//   node scripts/assets.mjs <built site>       also packs that folder as the practice copy
//   node scripts/assets.mjs --deploy           what wrangler runs: stops if a practice copy is needed and missing
import { cpSync, existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { lookCss } from '../../src/theme/look.mjs';

const admin = join(dirname(fileURLToPath(import.meta.url)), '..');
const panel = join(admin, '../src/theme/panel');

// Cloudflare's free plan (developers.cloudflare.com/workers/platform/limits/#static-assets).
export const LIMITS = { files: 20_000, bytes: 25 * 1024 * 1024 };
const NOT_PAGES = /^(CNAME|\..*)$/;   // for GitHub Pages, or hidden

export async function gather({ out = join(admin, 'assets'), site, branch = configuredBranch(), deploy = false, limits = LIMITS } = {}) {
  if (!existsSync(join(panel, 'panel-files.json'))) throw new Error('src/theme/panel is missing. Run "npm run theme:update" in the site folder first.');
  const own = join(out, '_admin'), practice = join(out, '_practice');

  rmSync(own, { recursive: true, force: true });
  mkdirSync(own, { recursive: true });
  cpSync(panel, join(own, 'panel'), { recursive: true });
  writeFileSync(join(own, 'admin.css'), `${readFileSync(join(admin, 'client/admin.css'), 'utf8')}\n${panelColours()}`);
  await build({
    entryPoints: [join(admin, 'client/admin.js')],
    outfile: join(own, 'admin.js'),
    bundle: true, format: 'esm', target: 'es2022', minify: true, legalComments: 'none', logLevel: 'warning',
  });

  const live = branch === 'main';
  if (live || site) rmSync(practice, { recursive: true, force: true });
  if (!live && site) {
    if (!existsSync(join(site, 'index.html'))) throw new Error(`There is no built site in ${site}. Run "npm run build" in the site folder, then give its "dist" folder.`);
    check(filesIn(site), site, limits);   // before copying hundreds of megabytes
    cpSync(site, practice, { recursive: true, filter: (from) => from === site || !NOT_PAGES.test(relative(site, from)) });
  }
  if (deploy && !live && !existsSync(join(practice, 'index.html'))) {
    throw new Error(`Publishing goes to the practice branch "${branch}", so the admin needs a practice copy of the site. Run "npm run pack -- <folder of the built site>" first.`);
  }
  const files = filesIn(out);
  check(files, out, limits);
  return { files: files.length, practice: existsSync(practice) };
}

/* The panel's controls wear one fixed look (client/panel-look.json), whatever is being tried on the page: a draft nobody
   can read must not take away the controls that put it right. The few places in the panel that show the draft get it back. */
const SHOWS_THE_DRAFT = '.fd-pal__preview, .mise-cmpx, .mise-spec__sample, .mise-pass__sample, .mise-pointmenu__sw';

export function panelColours() {
  const css = lookCss(JSON.parse(readFileSync(join(admin, 'client/panel-look.json'), 'utf8')));
  const own = /\[data-theme="dark"\] \{\n([^}]*)\}/.exec(css)[1].match(/--fr-[a-z0-9-]+: [^;]+;/g);
  const roles = own.map((line) => line.slice(5, line.indexOf(':')));
  // A look can also give a colour a gradient, under the same name with "-fill". The controls have none.
  const names = [...roles, ...roles.map((role) => `${role}-fill`)];
  return [
    `:root { ${names.map((name) => `--page-${name}: var(--fr-${name});`).join(' ')} }`,
    `[data-fournee-panel] { ${own.join(' ')} ${roles.map((role) => `--fr-${role}-fill: none;`).join(' ')} }`,
    `:is(${SHOWS_THE_DRAFT}) { ${names.map((name) => `--fr-${name}: var(--page-${name});`).join(' ')} color: var(--fr-text); }`,
  ].join('\n') + '\n';
}

function filesIn(folder) {
  return readdirSync(folder, { recursive: true }).flatMap((name) => {
    const about = lstatSync(join(folder, name));
    if (about.isSymbolicLink()) throw new Error(`${name} is a link to somewhere else, so it is not packed. Replace it with the file itself.`);
    return about.isFile() ? [{ name, bytes: about.size }] : [];
  });
}

function check(files, folder, limits) {
  if (files.length > limits.files) throw new Error(`${folder} has ${files.length} files. Cloudflare's free plan allows ${limits.files}.`);
  const big = files.filter((file) => file.bytes > limits.bytes);
  if (big.length) {
    throw new Error(`Too big for Cloudflare, which allows ${limits.bytes / 1024 / 1024} MB a file:\n${big.map((f) => `  ${f.name} (${(f.bytes / 1024 / 1024).toFixed(1)} MB)`).join('\n')}`);
  }
}

function configuredBranch() {
  const text = readFileSync(join(admin, 'wrangler.jsonc'), 'utf8').replace(/^\s*\/\/.*$/gm, '');
  const branch = JSON.parse(text).vars?.GITHUB_BRANCH;
  if (typeof branch !== 'string' || !branch) throw new Error('wrangler.jsonc does not say which branch the admin publishes to (GITHUB_BRANCH).');
  return branch;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const folder = args.find((arg) => !arg.startsWith('--'));
  try {
    const { files, practice } = await gather({ site: folder && resolve(folder), deploy: args.includes('--deploy') });
    console.log(`${files} files, ${practice ? 'with' : 'without'} a practice copy of the site.`);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}
