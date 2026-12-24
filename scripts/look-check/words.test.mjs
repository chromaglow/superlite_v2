// What counts as a page's words and picture descriptions.
import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { changedPages, readWords } from "./words.mjs";

const page = (body, head = "") => `<!doctype html><html><head><title>T</title>${head}</head><body>${body}</body></html>`;

async function build(pages) {
  const dir = await mkdtemp(join(tmpdir(), "words-"));
  for (const [path, html] of Object.entries(pages)) {
    await mkdir(join(dir, path), { recursive: true });
    await writeFile(join(dir, path, "index.html"), html);
  }
  return dir;
}

test("reads words and descriptions, and not styling or scripts", async () => {
  const one = await build({ "": page('<p style="color:red">Hello <b>there</b></p><img src="data:," alt="A pug"><script>var x = 1</script>') });
  const two = await build({ "": page('<p class="big">Hello\n  <b>there</b></p><img src="data:," alt="A pug"><style>p{}</style>') });
  try {
    const a = await readWords(one), b = await readWords(two);
    assert.equal(a.get("/").visible, "Hello there");
    assert.deepEqual(a.get("/").described, ["alt: A pug"]);
    assert.deepEqual(changedPages(a, b), []);
  } finally { await Promise.all([one, two].map((d) => rm(d, { recursive: true, force: true }))); }
});

test("lists pages whose words or descriptions changed, and pages only in one build", async () => {
  const one = await build({ a: page("<p>Old words</p>"), b: page('<img src="data:," alt="IMG_1.jpg">'), c: page("<p>Same</p>") });
  const two = await build({ a: page("<p>New words</p>"), b: page('<img src="data:," alt="A pug">'), c: page("<p>Same</p>"), d: page("<p>Extra</p>") });
  try {
    assert.deepEqual(changedPages(await readWords(one), await readWords(two)), [
      { path: "/a/", words: true, descriptions: false },
      { path: "/b/", words: false, descriptions: true },
      { path: "/d/", words: true, descriptions: true },
    ]);
  } finally { await Promise.all([one, two].map((d) => rm(d, { recursive: true, force: true }))); }
});
