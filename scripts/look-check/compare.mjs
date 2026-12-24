// Compare a served build to the baseline. Exit code 0: the same. 1: different. 2: could not run.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { capturePage, launch, listPages, serve, slug, smoothingCurve } from "./capture.mjs";
import { comparePixels, compareSnapshots, over, textZones } from "./lib.mjs";
import { BASELINE, HERE, inParallel, options, recorder } from "./run.mjs";

const usage = `Usage: node compare.mjs --url <served build>     (or --dist <built site folder>)
  --page <name>      only this page, such as home, about or work/amazon (repeatable); the report says it is partial
  --out <folder>     where the report goes (default: report/ next to this script)`;
const opt = options({ page: { type: "string", multiple: true }, out: { type: "string" } }, usage);
if (!opt.url === !opt.dist) { console.error(usage); process.exit(2); }

const index = await readFile(join(BASELINE, "index.json"), "utf8").then(JSON.parse, () => null);
if (!index) { console.error("No baseline yet. See README.md."); process.exit(2); }
if (index.recorder !== (await recorder())) { console.error("capture.mjs has changed since the baseline was made. Put it back, or make the baseline again from the same commit (see README.md)."); process.exit(2); }
const wanted = opt.page?.map((p) => (p === "home" ? "/" : `/${p.replace(/^\/|\/$/g, "")}/`.replace("//", "/")));
const unknown = wanted?.filter((p) => !index.pages.includes(p)) ?? [];
if (unknown.length) { console.error(`Not in the baseline: ${unknown.join(", ")}`); process.exit(2); }
const pages = wanted ?? index.pages;

const OUT = resolve(opt.out ?? join(HERE, "report"));
const server = opt.dist ? await serve(resolve(opt.dist)) : null;
const base = server?.url ?? opt.url.replace(/\/+$/, "");
const results = [], linked = new Set();
try {
  await fetch(base).catch(() => { throw new Error(`Nothing is answering at ${base}`); });
  await rm(join(OUT, "pictures"), { recursive: true, force: true });
  await mkdir(join(OUT, "pictures"), { recursive: true });
  await inParallel(pages.flatMap((path) => index.sizes.map((size) => ({ path, size }))), launch, async (job, browser) => {
    if (browser.version() !== index.browser) throw new Error(`The baseline was made with Chromium ${index.browser}, this is ${browser.version()}. Run npm install in this folder.`);
    const result = await comparePage(browser, job.path, job.size);
    results.push(result);
    console.log(`${result.count ? "DIFFERENT" : "same     "} ${job.path} at ${job.size.width}${result.count ? `: ${result.count}` : ""}`);
  });
} catch (e) { console.error(e.message); process.exitCode = 2; }
finally { server?.close(); }

/** The colour this paint gives on its background, before any see-through cover. */
function compositeText({ paint: { before: { c, fade }, bg } }) {
  return over([c[0], c[1], c[2], c[3] * fade], [...bg, 1]).slice(0, 3);
}

async function comparePage(browser, path, size) {
  const id = `${slug(path)}@${size.width}`, dir = join(BASELINE, id);
  const before = JSON.parse(await readFile(join(dir, "record.json"), "utf8"));
  const now = new Map();
  const after = await capturePage(browser, base, path, size, async (name, png) => { now.set(name, png); }, before);
  const result = { path, size: size.width, id, count: 0, diffs: [], notes: [], pictures: [] };
  const add = (state, list) => { for (const d of list) result.diffs.push({ state, ...d }); };
  if (after.missing) { add("page", [{ k: "page", field: "page", before: "loads", after: "missing" }]); result.count = 1; return result; }
  for (const l of after.rest.page.links.split(" ")) linked.add(l);

  const rest = compareSnapshots(before.rest, after.rest);
  add("at rest", rest.diffs);
  result.notes = rest.notes;
  const known = new Set(rest.diffs.map((d) => `${d.k} ${d.field} ${d.after}`));

  // Rebuild each state in full from what changed, then compare it the same way.
  const full = (record, state) => {
    const gone = new Set(state.removed), changed = new Map(state.changed.map((e) => [e.k, e]));
    const els = record.rest.els.filter((e) => !gone.has(e.k)).map((e) => changed.get(e.k) ?? e);
    const had = new Set(record.rest.els.map((e) => e.k));
    return { page: {}, els: [...els, ...state.changed.filter((e) => !had.has(e.k))] };
  };
  const A = new Map(before.states.map((s) => [s.name, s])), B = new Map(after.states.map((s) => [s.name, s]));
  const zones = new Map([["full", textZones(before.rest, after.rest, rest.diffs)]]);
  for (const [name, a] of A) {
    const b = B.get(name);
    if (!b) { add(name, [{ k: name, field: "state", before: "works", after: "could not be reached" }]); continue; }
    if (!!a.unreachable !== !!b.unreachable || a.said !== b.said)
      add(name, [{ k: name, field: "state", before: JSON.stringify({ unreachable: !!a.unreachable, said: a.said }), after: JSON.stringify({ unreachable: !!b.unreachable, said: b.said }) }]);
    const x = full(before, a), y = full(after, b), { diffs } = compareSnapshots(x, y);
    add(name, diffs.filter((d) => !known.has(`${d.k} ${d.field} ${d.after}`)));
    zones.set(name, textZones(x, y, diffs, { scroll: a.scroll, clip: a.clip, width: size.width }));
  }
  for (const name of B.keys()) if (!A.has(name)) add(name, [{ k: name, field: "state", before: "did not exist", after: "exists" }]);
  for (const p of after.problems) if (!before.problems.includes(p)) add("loading", [{ k: "page", field: "problem", before: "none", after: p }]);

  for (const list of zones.values()) for (const z of list)
    z.curve = await smoothingCurve(browser, z.paint, { text: compositeText(z), bg: z.paint.bg });

  let n = 0;
  for (const [name, file] of Object.entries(before.files)) {
    const png = now.get(name);
    if (!png) { add(name, [{ k: name, field: "picture", before: "taken", after: "could not be taken" }]); continue; }
    const old = await readFile(join(dir, file)), px = comparePixels(old, png, zones.get(name) ?? []);
    if (!px.count) { if (px.smoothing) result.pictures.push({ state: name, count: 0, smoothing: px.smoothing }); continue; }
    const stem = `${id}-${String(n++).padStart(2, "0")}`;
    await writeFile(join(OUT, "pictures", `${stem}-before.png`), old);
    await writeFile(join(OUT, "pictures", `${stem}-after.png`), png);
    await writeFile(join(OUT, "pictures", `${stem}-diff.png`), px.diff);
    result.pictures.push({ state: name, stem, count: px.count, smoothing: px.smoothing, maxLevel: px.maxLevel, box: px.box, sizeChanged: px.sizeChanged });
  }
  result.count = result.diffs.length + result.pictures.filter((p) => p.count).length;
  return result;
}

if (process.exitCode !== 2) {
  const known = new Set(index.pages.map((p) => p.replace(/\/$/, "")));
  const dist = opt.dist && !wanted ? await listPages(resolve(opt.dist)) : [];
  const extra = wanted ? [] : [...new Set([...dist, ...[...linked].filter((l) => l && !/\.[a-z0-9]+$/i.test(l))].map((p) => p.replace(/\/$/, "")))].filter((p) => !known.has(p));
  results.sort((a, b) => a.path.localeCompare(b.path) || b.size - a.size);
  const bad = results.filter((r) => r.count), total = bad.reduce((n, r) => n + r.count, 0) + extra.length;
  const soft = results.reduce((n, r) => n + r.pictures.reduce((m, p) => m + p.smoothing, 0), 0);
  const line = total
    ? `DIFFERENT: ${total} differences on ${bad.length} of ${results.length} page views.`
    : `SAME: 0 differences across ${results.length} page views.`;
  const cell = (v) => String(v).replace(/\|/g, "\\|").replace(/\s+/g, " ").slice(0, 140);
  const md = ["# Look check", "", line, "", `Baseline commit: ${index.commit ?? "not given"}. ${wanted ? `PARTIAL: only ${pages.join(", ")}.` : `All ${pages.length} pages at ${index.sizes.map((s) => s.width).join(" and ")} wide.`}`, `Pixels on letter edges that moved exactly as text smoothing predicts (allowed): ${soft}.`, ""];
  if (extra.length) md.push("## Pages that are not in the baseline", "", ...extra.map((p) => `- ${p || "/"}`), "");
  for (const r of bad) {
    md.push(`## ${r.path} at ${r.size}`, "");
    if (r.diffs.length) {
      md.push("| Where | What | Before | After | Element |", "|---|---|---|---|---|");
      for (const d of r.diffs.slice(0, 40)) md.push(`| ${cell(d.state)} | ${cell(d.field)} | ${cell(d.before)} | ${cell(d.after)} | ${cell(`${d.text ? `"${d.text}" ` : ""}${d.k}`)} |`);
      if (r.diffs.length > 40) md.push("", `${r.diffs.length - 40} more in report.json.`);
      md.push("");
    }
    for (const p of r.pictures.filter((x) => x.count)) md.push(`- ${p.state}: ${p.count} pixels differ, by up to ${p.maxLevel} levels${p.sizeChanged ? ", and the picture is a different size" : ""}. [before](pictures/${p.stem}-before.png) · [after](pictures/${p.stem}-after.png) · [diff](pictures/${p.stem}-diff.png)`);
    md.push("");
  }
  await writeFile(join(OUT, "report.md"), md.join("\n"));
  await writeFile(join(OUT, "report.json"), JSON.stringify({ line, total, partial: !!wanted, baseline: index.commit, extra, results }, null, 1));
  console.log(`\n${wanted ? "PARTIAL, not proof. " : ""}${line}\nReport: ${join(OUT, "report.md")}`);
  process.exitCode = total ? 1 : 0;
}
