// Sorts the differing pixels of a finished report. It explains, it does not judge: the check's own verdict stands, and
// this never changes a report or reports success or failure.
//   node scripts/look-check/explain.mjs [--out <report folder>]
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { PNG } from "pngjs";

// How strongly the old site showed its dimmed text, and the two grounds that text lies on (levels, 0 to 255).
const STRENGTHS = [0.3, 0.4, 0.5, 0.6, 0.7, 0.8];
const GROUNDS = [0, 13];
const ROUNDING = 2;

/**
 * Where two letters touch, both add ink to one pixel. If they cover it by p and q:
 *   the whole word dimmed at once:   strength * (p + q - pq)
 *   each letter see-through:         strength * (p + q - strength * pq)
 * So the pixel gets brighter by strength * (1 - strength) * pq. The picture shows p + q - pq but not p and q; pq is
 * largest when they are equal. A pixel fits if it got brighter by no more than that. It shows that touching letters can
 * make this change, not that nothing else could.
 */
export function fitsTouchingLetters(before, after) {
  if (new Set(before).size > 1 || new Set(after).size > 1 || after[0] <= before[0]) return false;
  return GROUNDS.some((ground) => STRENGTHS.some((strength) => {
    const full = strength * (255 - ground), ink = (before[0] - ground) / full;
    if (ink <= 0 || ink > 1 + 1 / full) return false;
    const each = 1 - Math.sqrt(1 - Math.min(1, ink));
    return after[0] - before[0] <= full * (1 - strength) * each * each + ROUNDING;
  }));
}

async function explain(folder) {
  const { line, results } = JSON.parse(await readFile(join(folder, "report.json"), "utf8"));
  let fits = 0, other = 0, most = 0;
  const unexplained = [], read = async (stem, kind) => PNG.sync.read(await readFile(join(folder, "pictures", `${stem}-${kind}.png`)));
  for (const page of results) for (const shot of page.pictures.filter((p) => p.count)) {
    if (shot.sizeChanged) { other += shot.count; unexplained.push(`${page.path} at ${page.size}, ${shot.state}: the picture is a different size (${shot.count} pixels)`); continue; }
    const [a, b, d] = await Promise.all(["before", "after", "diff"].map((kind) => read(shot.stem, kind)));
    for (let i = 0; i < d.data.length; i += 4) {
      if (d.data[i] !== 255 || d.data[i + 1] !== 0 || d.data[i + 2] !== 80) continue;
      const before = [...a.data.subarray(i, i + 3)], after = [...b.data.subarray(i, i + 3)];
      most = Math.max(most, ...before.map((level, c) => Math.abs(level - after[c])));
      // Focus close-ups are drawn without letters.
      if (!/focus/.test(shot.state) && fitsTouchingLetters(before, after)) { fits++; continue; }
      other++;
      unexplained.push(`${page.path} at ${page.size}, ${shot.state}: x ${(i / 4) % d.width}, y ${Math.floor(i / 4 / d.width)}, ${before.join(" ")} became ${after.join(" ")}`);
    }
  }
  const elements = results.reduce((n, page) => n + page.diffs.length, 0);
  console.log(`The check says: ${line}`);
  console.log(`${elements} differences in wording, colour, position or type.`);
  console.log(`${fits + other} pixels differ, by up to ${most} levels: ${fits} explained (two see-through letters touching), ${other} not.`);
  console.log("Explained means touching letters can make that change. It is not proof for each pixel.");
  for (const text of unexplained.slice(0, 40)) console.log(`  not explained: ${text}`);
  if (unexplained.length > 40) console.log(`  and ${unexplained.length - 40} more`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { values } = parseArgs({ options: { out: { type: "string", default: fileURLToPath(new URL("report", import.meta.url)) } } });
  await explain(values.out);
}
