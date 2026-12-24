// Copies Fournée into this repo with Fournée's own scripts:   npm run theme:update [-- <path to a Fournée checkout>]
//   src/theme/fournee/       the engine and base type stylesheet the site builds from
//   src/theme/panel/         the four-step panel, for the private admin. Nothing in the site imports it, so it is never shipped
//   public/fonts/library/    the whole font library, so any face the panel offers can be published
// Never edit the copies: change Fournée, then run this again. It rebuilds look.css at the end.
import { execFileSync } from "node:child_process";
import { copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const theme = dirname(fileURLToPath(import.meta.url));
const root = resolve(theme, "../..");
const fournee = resolve(process.argv[2] || process.env.FOURNEE_DIR || join(root, "..", "fournee"));
const run = (...args) => console.log(execFileSync(process.execPath, args, { encoding: "utf8", windowsHide: true }).trim());

if (!existsSync(join(fournee, "delivery/panel-files.json"))) {
  console.error("No Fournée checkout found beside this repo. Pass its path, or set FOURNEE_DIR.");
  process.exit(1);
}

run(join(fournee, "delivery/scripts/vendor-panel.mjs"), join(theme, "panel"));

const engine = join(theme, "fournee");
rmSync(engine, { recursive: true, force: true });
mkdirSync(engine, { recursive: true });
for (const file of ["delivery/dist/mise.mjs", "fontdant/dist/fontdant.css", "LICENSE", "NOTICE"]) copyFileSync(join(fournee, file), join(engine, basename(file)));
copyFileSync(join(theme, "panel/FOURNEE_VERSION"), join(engine, "FOURNEE_VERSION"));

const from = join(fournee, "fontdant/fonts");
const fonts = join(root, "public/fonts/library");
rmSync(fonts, { recursive: true, force: true });
const families = readdirSync(from, { withFileTypes: true }).filter((entry) => entry.isDirectory());
for (const { name } of families) {
  cpSync(join(from, name), join(fonts, name), { recursive: true, filter: (path) => basename(path) !== "source.json" });
}
console.log(`fonts: ${families.length} families`);

if (existsSync(join(theme, "look.json"))) run(join(theme, "cli.mjs"), "build");
console.log(`Fournée ${readFileSync(join(engine, "FOURNEE_VERSION"), "utf8").trim()}`);
