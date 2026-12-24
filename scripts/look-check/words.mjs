// The words and picture descriptions of a built site, and which pages differ between two builds.
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { launch, listPages, serve } from "./capture.mjs";

/** Runs in the page. Every run of text, hidden ones too, and everything read out in place of a picture or control. */
function collect() {
  const tidy = (s) => (s ?? "").replace(/\s+/g, " ").trim();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const visible = [];
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.parentElement.closest("script,style,noscript,template") && tidy(node.data)) visible.push(tidy(node.data));
  }
  const described = [];
  for (const el of document.querySelectorAll("[alt],[aria-label],[title],[placeholder]"))
    for (const name of ["alt", "aria-label", "title", "placeholder"]) if (el.hasAttribute(name)) described.push(`${name}: ${tidy(el.getAttribute(name))}`);
  for (const meta of document.querySelectorAll('meta[name="description"],meta[property$="title"],meta[property$="description"],meta[property$="alt"],meta[name$="title"],meta[name$="description"]'))
    described.push(`${meta.getAttribute("name") ?? meta.getAttribute("property")}: ${tidy(meta.content)}`);
  return { title: tidy(document.title), visible: visible.join(" "), described };
}

/** A map from page address to its { title, visible, described }. Scripts are off, so this is what was built. */
export async function readWords(dist) {
  const server = await serve(resolve(dist));
  const browser = await launch();
  try {
    const context = await browser.newContext({ javaScriptEnabled: false });
    await context.route("**/*", (route) => (route.request().resourceType() === "document" ? route.continue() : route.abort()));
    const page = await context.newPage(), words = new Map();
    for (const path of await listPages(resolve(dist))) {
      // A redirect page would carry us elsewhere, so its HTML is read without being followed.
      const html = await (await fetch(server.url + path)).text();
      await page.setContent(html.replace(/<meta[^>]+http-equiv=["']?refresh[^>]*>/gi, ""), { waitUntil: "domcontentloaded" });
      words.set(path, await page.evaluate(collect));
    }
    return words;
  } finally {
    await browser.close();
    server.close();
  }
}

export function changedPages(before, after) {
  return [...new Set([...before.keys(), ...after.keys()])].sort().flatMap((path) => {
    const a = before.get(path), b = after.get(path);
    const words = !a || !b || a.title !== b.title || a.visible !== b.visible;
    const descriptions = !a || !b || JSON.stringify(a.described) !== JSON.stringify(b.described);
    return words || descriptions ? [{ path, words, descriptions }] : [];
  });
}

// node words.mjs <build> <build>     exit code 0: same words on every page. 1: they differ.
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [one, two] = process.argv.slice(2);
  if (!one || !two) { console.error("Usage: node words.mjs <built folder> <built folder>"); process.exit(2); }
  const a = await readWords(one), b = await readWords(two), changed = changedPages(a, b);
  const count = [...b.values()].reduce((n, p) => n + p.described.filter((d) => d.startsWith("alt: ")).length, 0);
  for (const c of changed) console.log(`${c.path}  ${[c.words && "words", c.descriptions && "descriptions"].filter(Boolean).join(", ")}`);
  console.log(`${changed.length} of ${new Set([...a.keys(), ...b.keys()]).size} pages differ (${count} picture descriptions in the second build).`);
  process.exitCode = changed.length ? 1 : 0;
}
