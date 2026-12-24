// Puts the loud test look on a copy of a build and lists everything that stays as it was: any colour or font
// that is the same with and without the loud look is not coming from the recipe.
import { spawnSync } from "node:child_process";
import { mkdir, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { capturePage, launch, listPages, serve, slug, SIZES } from "./capture.mjs";
import { HERE, inParallel } from "./run.mjs";

const usage = `Usage: node loud-scan.mjs --dist <built site folder>
  --out <folder>   where the report and pictures go (default: reports/loud next to this script)
  --part <i/n>     only the i-th of n slices of the pages, to keep each run short`;
const { values: opt } = parseArgs({ options: { dist: { type: "string" }, out: { type: "string" }, part: { type: "string" } } });
if (!opt.dist) { console.error(usage); process.exit(2); }
const [part, parts] = (opt.part ?? "1/1").split("/").map(Number);
const dist = resolve(opt.dist), out = resolve(opt.out ?? join(HERE, "reports", "loud"));
const loudDist = join(out, `dist-loud-${part}`), shots = join(out, "pictures");
await mkdir(shots, { recursive: true });

const made = spawnSync(process.execPath, [join(HERE, "../../src/theme/test/loud.mjs"), join(HERE, "../../src/theme/test/loud.json"), dist, loudDist], { stdio: "inherit", windowsHide: true });
if (made.status) process.exit(2);

const pages = (await listPages(dist)).filter((_, i) => i % parts === part - 1);
const plain = await serve(dist), loud = await serve(loudDist);
const found = new Map(), problems = [];
let views = 0, checked = 0;

// Every visible painted thing in a snapshot, as "element + property" -> value.
function paints(els) {
  const byKey = new Map(els.map((e) => [e.k, e])), list = new Map();
  const faded = (k) => { let o = 1; for (let at = k; at; at = at.includes(">") ? at.slice(0, at.lastIndexOf(">")) : "") o *= byKey.get(at)?.op ?? 1; return o; };
  for (const e of els) {
    if (!e.vis || />(defs|mask|clippath)[:>]/i.test(e.k) || faded(e.k) === 0) continue;
    const add = (property, value) => list.set(`${e.k} ${property}`, { e, property, value: JSON.stringify(value) });
    const seen = (c) => c && c[3] > 0;
    if (e.t && seen(e.c)) add("text colour", e.c);
    if (e.t && e.fonts) add("font", e.fonts);
    if (seen(e.bg)) add("background", e.bg);
    e.bc.forEach((c, i) => { if (seen(c) && parseFloat(e.bw[i]) > 0 && e.bs[i] !== "none") add(`border ${i}`, c); });
    if (seen(e.fill)) add("icon fill", e.fill);
    if (seen(e.stroke)) add("icon line", e.stroke);
    if (e.td && seen(e.td.c)) add("underline", e.td.c);
    if (e.ol && seen(e.ol.c)) add("focus ring", e.ol.c);
    if (e.marker) add("list marker", e.marker.c);
    for (const p of e.pseudo ?? []) { if (seen(p.bg)) add(`${p.which} background`, p.bg); }
    if (e.sh !== "none" && !/^(rgba\(0, 0, 0, 0\)[^,]*(, |$))+$/.test(e.sh)) add("shadow", e.sh);
  }
  return list;
}
const full = (record, state) => {
  const gone = new Set(state.removed), changed = new Map(state.changed.map((e) => [e.k, e]));
  const had = new Set(record.rest.els.map((e) => e.k));
  return [...record.rest.els.filter((e) => !gone.has(e.k)).map((e) => changed.get(e.k) ?? e), ...state.changed.filter((e) => !had.has(e.k))];
};

try {
  await inParallel(pages.flatMap((path) => SIZES.map((size) => ({ path, size }))), launch, async ({ path, size }, browser) => {
    const id = `${slug(path)}@${size.width}`;
    const before = await capturePage(browser, plain.url, path, size, async () => {});
    const after = await capturePage(browser, loud.url, path, size, async (name, png) => { if (name === "full") await writeFile(join(shots, `${id}.png`), png); }, before);
    views++;
    for (const p of after.problems) problems.push(`${path} at ${size.width}: ${p}`);
    const states = [["at rest", before.rest.els, after.rest.els]];
    for (const a of before.states) {
      const b = after.states.find((s) => s.name === a.name);
      if (b) states.push([a.name.replace(/ html.*$/, ""), full(before, a), full(after, b)]);
      else problems.push(`${path} at ${size.width}: state not reached with the loud look: ${a.name}`);
    }
    for (const [state, x, y] of states) {
      const old = paints(x);
      for (const [key, now] of paints(y)) {
        checked++;
        if (old.get(key)?.value !== now.value) continue;
        const { e, property, value } = now;
        const id = `${property} | ${value} | <${e.tag} class="${e.cls}"> ${e.t.slice(0, 50)}`;
        const at = found.get(id) ?? { property, value, tag: e.tag, cls: e.cls, text: e.t.slice(0, 50), k: e.k, pages: new Set(), states: new Set() };
        at.pages.add(path); at.states.add(state);
        found.set(id, at);
      }
    }
    console.log(`checked ${path} at ${size.width}`);
  });
} finally { plain.close(); loud.close(); await rm(loudDist, { recursive: true, force: true }); }

const list = [...found.values()].map((f) => ({ ...f, pages: [...f.pages].sort(), states: [...f.states].sort() }));
await writeFile(join(out, `unchanged-${part}.json`), JSON.stringify({ part, parts, pages, views, checked, problems, list }, null, 1));
console.log(`\n${views} page views, ${checked} painted things checked, ${list.length} kinds unchanged, ${problems.length} problems.`);
for (const f of list) console.log(`- ${f.property} ${f.value} <${f.tag} class="${f.cls.slice(0, 80)}"> ${f.text} [${f.pages.length} pages: ${f.pages.slice(0, 3).join(" ")}; ${f.states.slice(0, 4).join(", ")}]`);
