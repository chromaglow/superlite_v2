// Puts a test look on a copy of a finished build:   npm run look:loud [-- <recipe.json> <built folder> <copy>]
// Whatever still shows black, white or Inter in the copy is not taking its look from the recipe. Never publish the copy.
import { cpSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { lookCss } from "../look.mjs";

const here = (path) => fileURLToPath(new URL(path, import.meta.url));
const [recipe = here("./loud.json"), dist = here("../../../dist"), out = here("../../../.astro/dist-loud")] = process.argv.slice(2).map((path) => resolve(path));

const style = `<style>${lookCss(readFileSync(recipe, "utf8"))}</style>`;
rmSync(out, { recursive: true, force: true });
cpSync(dist, out, { recursive: true });
let pages = 0;
for (const file of readdirSync(out, { recursive: true }).filter((name) => name.endsWith(".html"))) {
  const html = readFileSync(join(out, file), "utf8");
  if (!html.includes("</head>")) continue;
  writeFileSync(join(out, file), html.replace("</head>", () => `${style}</head>`));
  pages++;
}
console.log(`${pages} pages in the test look: ${out}`);
