// Shared by baseline.mjs and compare.mjs: options, and working through every page.
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { parseArgs } from "node:util";
import { availableParallelism } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const HERE = dirname(fileURLToPath(import.meta.url));
/** LOOK_BASELINE names a second baseline folder, so the first one stays as it is. */
export const BASELINE = process.env.LOOK_BASELINE ? resolve(process.env.LOOK_BASELINE) : join(HERE, "baseline");

/** Identifies the recording script, so a record is only ever compared with its own kind. */
export const recorder = async () =>
  createHash("sha256").update((await readFile(join(HERE, "capture.mjs"), "utf8")).replace(/\r/g, "")).digest("hex").slice(0, 12);

export function options(extra, usage) {
  try {
    const { values } = parseArgs({ options: { url: { type: "string" }, dist: { type: "string" }, help: { type: "boolean" }, ...extra } });
    if (values.help) { console.log(usage); process.exit(0); }
    return values;
  } catch (e) { console.error(`${e.message}\n\n${usage}`); process.exit(2); }
}

/** Run `work(job, browser)` over `jobs`, several at a time across a few browsers. */
export async function inParallel(jobs, launch, work) {
  const queue = [...jobs], lanes = Math.max(2, Math.min(16, Math.floor(availableParallelism() * 0.7)));
  const browsers = await Promise.all(Array.from({ length: Math.ceil(lanes / 4) }, launch));
  try {
    await Promise.all(Array.from({ length: lanes }, async (_, i) => { while (queue.length) await work(queue.shift(), browsers[i % browsers.length]); }));
  } finally { await Promise.all(browsers.map((b) => b.close())); }
}
