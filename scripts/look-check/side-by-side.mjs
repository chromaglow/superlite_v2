// Makes the owner's page: today's site beside the new one, the loud test look, and a close-up of the header words.
import { spawnSync } from "node:child_process";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { launch, listPages, serve, SIZES } from "./capture.mjs";
import { HERE } from "./run.mjs";
import { changedPages, readWords } from "./words.mjs";

const usage = `Usage: node side-by-side.mjs --old <today's built folder> --new <new built folder>
  --out <folder>   where the page goes (default: reports/side-by-side next to this script; git ignores it)
  --post <name>    which post to show, as its folder name under /thinking/`;
const { values: opt } = parseArgs({ options: { old: { type: "string" }, new: { type: "string" }, out: { type: "string" }, post: { type: "string" } } });
if (!opt.old || !opt.new) { console.error(usage); process.exit(2); }

const root = join(HERE, "../.."), oldDist = resolve(opt.old), newDist = resolve(opt.new);
const out = resolve(opt.out ?? join(HERE, "reports", "side-by-side")), pictures = join(out, "pictures"), loudDist = join(out, "dist-loud");
await rm(pictures, { recursive: true, force: true });
await mkdir(pictures, { recursive: true });

const inBoth = new Set(await listPages(oldDist));
const posts = (await listPages(newDist)).filter((p) => /^\/thinking\/.+/.test(p) && inBoth.has(p));
const wantedPost = opt.post ? `/thinking/${opt.post.replace(/^\/?(thinking\/)?|\/$/g, "")}/` : posts.at(-1);
if (!posts.includes(wantedPost)) { console.error(`That post is not in both builds: ${wantedPost}`); process.exit(2); }
const PAGES = [["home", "/", "Home"], ["about", "/about/", "About"], ["post", wantedPost, "A post"], ["work-with-me", "/work-with-me/", "Work With Me"]];
const [DESKTOP, PHONE] = SIZES;

const made = spawnSync(process.execPath, [join(root, "src/theme/test/loud.mjs"), join(root, "src/theme/test/loud.json"), newDist, loudDist], { stdio: "inherit", windowsHide: true });
if (made.status) process.exit(2);

// Which pages say something new, so the page can list them.
const [oldWords, newWords] = [await readWords(oldDist), await readWords(newDist)];
const changed = changedPages(oldWords, newWords);

const sites = { today: await serve(oldDist), new: await serve(newDist), loud: await serve(loudDist) };
const browser = await launch();

async function open(site, path, size) {
  const context = await browser.newContext({ viewport: size, deviceScaleFactor: 1, reducedMotion: "reduce", colorScheme: "light" });
  const page = await context.newPage();
  await page.goto(sites[site].url + path, { waitUntil: "load" });
  await page.addStyleTag({ content: "*,*::before,*::after{transition:none!important;animation:none!important;caret-color:transparent!important}" });
  await page.evaluate(async () => {
    for (const img of document.images) img.loading = "eager";
    for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight) { scrollTo(0, y); await new Promise(requestAnimationFrame); }
    scrollTo(0, 0);
    await Promise.all([...document.images].filter((i) => i.getAttribute("src")).map((i) => i.decode().catch(() => {})));
    await document.fonts.ready;
  });
  // The name on Work With Me draws itself in; wait until it has finished.
  if (path === "/work-with-me/") await page.waitForTimeout(6000);
  return { page, context };
}

try {
  for (const [name, path] of PAGES) {
    for (const site of ["today", "new", "loud"]) {
      for (const size of SIZES) {
        const { page, context } = await open(site, path, size);
        await page.screenshot({ path: join(pictures, `${name}-${site}-${size.width}.png`), fullPage: true });
        await context.close();
      }
    }
    console.log(`pictured ${path}`);
  }
  // Close-ups of the gray header words: the desktop menu bar, and the opened phone menu.
  for (const site of ["today", "new"]) {
    const desktop = await open(site, "/about/", DESKTOP);
    const nav = await desktop.page.locator("header a", { hasText: /^\s*(Home|About|Resume)\s*$/ }).evaluateAll((links) => {
      const r = links.filter((a) => a.getClientRects().length).map((a) => a.getBoundingClientRect());
      const x = Math.min(...r.map((b) => b.left)) - 4, y = Math.min(...r.map((b) => b.top));
      return { x, y, width: Math.min(260, Math.max(...r.map((b) => b.right)) - x + 4), height: Math.max(...r.map((b) => b.bottom)) - y };
    });
    await desktop.page.screenshot({ path: join(pictures, `zoom-bar-${site}.png`), clip: nav });
    await desktop.context.close();
    const phone = await open(site, "/about/", PHONE);
    await phone.page.click("header button[aria-expanded]");
    await phone.page.mouse.move(0, PHONE.height - 1);
    const menu = await phone.page.locator("header a", { hasText: /^\s*(Home|About|Resume)\s*$/ }).evaluateAll((links) => {
      const r = links.filter((a) => a.getClientRects().length).map((a) => a.getBoundingClientRect());
      const top = Math.min(...r.map((b) => b.top));
      return { x: Math.min(...r.map((b) => b.left)), y: top, width: 130, height: Math.max(...r.map((b) => b.bottom)) - top };
    });
    await phone.page.screenshot({ path: join(pictures, `zoom-menu-${site}.png`), clip: menu });
    await phone.context.close();
  }
} finally {
  await browser.close();
  for (const site of Object.values(sites)) site.close();
  await rm(loudDist, { recursive: true, force: true });
}

// The page wears the look itself: its colours and type are Fournée roles.
const look = await readFile(join(root, "src/theme/look.css"), "utf8");
await writeFile(join(out, "look.css"), look.replaceAll('url("/fonts/library/', 'url("fonts/'));
await cp(join(root, "src/theme/fournee/fontdant.css"), join(out, "fontdant.css"));
for (const face of ["inter"]) await cp(join(root, "public/fonts/library", face), join(out, "fonts", face), { recursive: true });

const figure = (file, caption, cls = "") => `<figure class="${cls}"><figcaption class="fd-caption">${caption}</figcaption><a href="pictures/${file}"><img src="pictures/${file}" alt="${caption}"></a></figure>`;
const pair = (name, width, what, cls) => `<h3 class="fd-heading-sm">${what}</h3><div class="pair ${cls}">${figure(`${name}-today-${width}.png`, "Today")}${figure(`${name}-new-${width}.png`, "New")}</div>`;
const sections = PAGES.map(([name, , title]) => `<section><h2 class="fd-heading-md">${title}</h2>
${pair(name, DESKTOP.width, "On a computer", "")}
${pair(name, PHONE.width, "On a phone", "phone")}</section>`).join("\n");
const loud = PAGES.map(([name, , title]) => `<h3 class="fd-heading-sm">${title}</h3><div class="loud">${figure(`${name}-loud-${DESKTOP.width}.png`, "On a computer")}${figure(`${name}-loud-${PHONE.width}.png`, "On a phone")}</div>`).join("\n");
const zoom = (what, key) => `<h3 class="fd-heading-sm">${what}</h3><div class="pair">${figure(`zoom-${key}-today.png`, "Today", "zoom")}${figure(`zoom-${key}-new.png`, "New", "zoom")}</div>`;

const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const list = (pages) => (pages.length ? `<ul>${pages.map((c) => `<li>${escape(c.path === "/" ? "Home" : (newWords.get(c.path)?.title ?? c.path))}</li>`).join("")}</ul>` : "<p>None.</p>");
const isPost = (c) => /^\/thinking\/.+/.test(c.path);
const worded = changed.filter((c) => isPost(c) && c.words), described = changed.filter((c) => isPost(c) && !c.words);
const others = changed.filter((c) => !isPost(c));
const newWordsSection = `<section id="new-words"><h2 class="fd-heading-md">Posts with new words</h2>
<h3 class="fd-heading-sm">New words (${worded.length})</h3>${list(worded)}
<h3 class="fd-heading-sm">Only new picture descriptions (${described.length})</h3>${list(described)}
<h3 class="fd-heading-sm">Other pages with new words (${others.length})</h3>${list(others)}</section>`;

await writeFile(join(out, "index.html"), `<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Today and new, side by side</title>
<link rel="stylesheet" href="fontdant.css">
<link rel="stylesheet" href="look.css">
<style>
  body { margin: 0 auto; max-width: 1100px; padding: 24px; background: var(--fr-bg); color: var(--fr-text); }
  nav { display: flex; flex-wrap: wrap; gap: 16px; }
  a { color: var(--fr-accent-text); }
  section { border-top: 1px solid var(--fr-border); margin-top: 40px; padding-top: 8px; }
  .pair, .loud { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; align-items: start; }
  .loud { grid-template-columns: 3fr 1fr; }
  .phone { max-width: 796px; }
  figure { margin: 0; min-width: 0; }
  figcaption { color: var(--fr-muted); margin-bottom: 4px; }
  img { display: block; max-width: 100%; border: 1px solid var(--fr-border); }
  .zoom img { width: 100%; image-rendering: pixelated; }
</style>
</head>
<body class="fd-body">
<h1 class="fd-heading-xl">Today and new, side by side</h1>
<p>Each pair is today's site on the left and the new one on the right. Click a picture to see it full size.</p>
<nav><a href="#new-words">Posts with new words</a>${PAGES.map(([name, , title]) => `<a href="#${name}">${title}</a>`).join("")}<a href="#words">Header words, close up</a><a href="#loud">Loud test look</a></nav>
${newWordsSection}
${PAGES.reduce((html, [name, , title]) => html.replace(`<section><h2 class="fd-heading-md">${title}</h2>`, `<section id="${name}"><h2 class="fd-heading-md">${title}</h2>`), sections)}
<section id="words"><h2 class="fd-heading-md">Header words, close up</h2>
<p>Same gray, enlarged. The new letters are painted see-through, as today, so they keep their weight. Across all the pages, about a thousand single pixels still differ, nearly all where two letters touch.</p>
${zoom("Menu bar on a computer", "bar")}
${zoom("Open menu on a phone", "menu")}</section>
<section id="loud"><h2 class="fd-heading-md">Loud test look (never published)</h2>
<p>The new site with a deliberately wild look, to show that colour and type now come from one place. Logos and photos keep their own colours.</p>
${loud}</section>
</body>
</html>
`);
console.log(`\nPage: ${join(out, "index.html")}`);
