// Gathers the files the Worker serves under /_admin/: the panel as the site keeps it, and this folder's own page code.
import { cpSync, copyFileSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const admin = join(dirname(fileURLToPath(import.meta.url)), '..');
const panel = join(admin, '../src/theme/panel');
const out = join(admin, 'assets/_admin');

if (!existsSync(join(panel, 'panel-files.json'))) {
  console.error('src/theme/panel is missing. Run "npm run theme:update" in the site folder first.');
  process.exit(1);
}
rmSync(join(admin, 'assets'), { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(panel, join(out, 'panel'), { recursive: true });
copyFileSync(join(admin, 'client/admin.css'), join(out, 'admin.css'));
await build({
  entryPoints: [join(admin, 'client/admin.js')],
  outfile: join(out, 'admin.js'),
  bundle: true, format: 'esm', target: 'es2022', minify: true, legalComments: 'none', logLevel: 'warning',
});
