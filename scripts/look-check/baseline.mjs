// Record how the site looks. Run once on the build everything later is judged by.
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { SIZES, capturePage, launch, listPages, serve, slug } from "./capture.mjs";
import { BASELINE, inParallel, options, recorder } from "./run.mjs";

const usage = "Usage: node baseline.mjs --dist <built site folder> [--commit <sha>] [--replace]";
const opt = options({ commit: { type: "string" }, replace: { type: "boolean" } }, usage);
if (!opt.dist) { console.error(usage); process.exit(2); }
if ((await readdir(BASELINE).catch(() => [])).length && !opt.replace) {
  console.error("A baseline already exists. Add --replace only if the site is meant to look different from now on.");
  process.exit(2);
}

const dist = resolve(opt.dist);
const pages = await listPages(dist);
if (!pages.length) { console.error("No built pages in that folder."); process.exit(2); }
await rm(BASELINE, { recursive: true, force: true });

const server = await serve(dist);
let version;
const jobs = pages.flatMap((path) => SIZES.map((size) => ({ path, size })));
const totals = { records: 0, states: 0, pictures: 0 }, problems = [];
try {
  await inParallel(jobs, launch, async ({ path, size }, browser) => {
    version = browser.version();
    const dir = join(BASELINE, `${slug(path)}@${size.width}`);
    await mkdir(dir, { recursive: true });
    let n = 0;
    const files = {};
    const record = await capturePage(browser, server.url, path, size, async (name, png) => {
      files[name] = `${String(n++).padStart(3, "0")}.png`;
      await writeFile(join(dir, files[name]), png);
    });
    if (record.missing) throw new Error(`${path} did not load`);
    await writeFile(join(dir, "record.json"), JSON.stringify({ ...record, files }));
    totals.records++; totals.states += record.states.length; totals.pictures += n;
    for (const p of record.problems) problems.push(`${path} at ${size.width}: ${p}`);
    console.log(`${path} at ${size.width}: ${record.rest.els.length} elements, ${record.states.length} states, ${n} pictures`);
  });
  await writeFile(join(BASELINE, "index.json"), JSON.stringify({ commit: opt.commit ?? null, browser: version, recorder: await recorder(), pages, sizes: SIZES, totals, problems }, null, 2));
} finally { server.close(); }
console.log(`\nBaseline saved: ${pages.length} pages at ${SIZES.length} sizes, ${totals.states} states, ${totals.pictures} pictures.`);
if (problems.length) console.log("Already wrong on this build (recorded, so the same again is not a difference):\n  " + problems.join("\n  "));
