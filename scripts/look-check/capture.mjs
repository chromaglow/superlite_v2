// Drives a headless Chromium over a served build and records what each page looks like.
import { chromium } from "playwright-core";
import { createServer } from "node:http";
import { readFile, readdir, stat } from "node:fs/promises";
import { learnCurve } from "./lib.mjs";
import { extname, join, normalize, relative, sep } from "node:path";

export const SIZES = [{ width: 1280, height: 900 }, { width: 390, height: 844 }];

const FLAGS = [
  "--disable-lcd-text", // whole-pixel gray text edges, whatever the layer
  "--force-color-profile=srgb",
  "--disable-gpu",
  "--hide-scrollbars",
  "--disable-partial-raster", // always redraw in full, so focus rings come out the same
  "--blink-settings=imageAnimationPolicy=2", // GIFs hold their first frame
];
export const launch = () => chromium.launch({ headless: true, args: FLAGS });

// ── A tiny static server, so a build folder can be checked directly ──
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript", ".svg": "image/svg+xml", ".json": "application/json", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif", ".woff2": "font/woff2", ".pdf": "application/pdf" };
export async function serve(root, port = 0) {
  const server = createServer(async (req, res) => {
    try {
      let file = normalize(join(root, decodeURIComponent(new URL(req.url, "http://x").pathname)));
      if (file !== normalize(root) && !file.startsWith(normalize(root + sep))) throw 0;
      if ((await stat(file)).isDirectory()) file = join(file, "index.html");
      const body = await readFile(file);
      res.writeHead(200, { "content-type": TYPES[extname(file).toLowerCase()] ?? "application/octet-stream" }).end(body);
    } catch { res.writeHead(404).end("not found"); }
  });
  await new Promise((ok, no) => server.once("error", no).listen(port, "127.0.0.1", ok));
  return { url: `http://127.0.0.1:${server.address().port}`, close: () => { server.closeAllConnections(); server.close(); } };
}

/** Every built page in a dist folder, as addresses such as /about/. */
export async function listPages(dist) {
  const files = await readdir(dist, { recursive: true });
  return files.filter((f) => extname(f) === ".html")
    .map((f) => "/" + relative(".", f).split(sep).join("/").replace(/(^|\/)index\.html$/, "$1")).sort();
}

export const slug = (path) => path.replace(/^\/|\/$/g, "").replace(/[^a-z0-9]+/gi, "-") || "home";

// ── Runs in the page before any of its own code ──
function prepare() {
  const sheet = new CSSStyleSheet();
  sheet.replaceSync("*,*::before,*::after{transition:none!important;animation:none!important;caret-color:transparent!important;scroll-behavior:auto!important}" +
    // Chromium shrinks photos from whichever cached copy it has, so they vary from run to
    // run. Drawing them straight from the original pixels is exact and still shows any change.
    "img{image-rendering:pixelated!important}");
  document.adoptedStyleSheets = [sheet];

  const noLetters = new CSSStyleSheet();
  noLetters.replaceSync("*{-webkit-text-fill-color:transparent!important}");

  // Watch timers: lets us wait for an intro to finish, and hold a "Copied!" tip on screen.
  const LC = (window.__lc = { pending: new Set(), hold: false });
  const set = window.setTimeout.bind(window), clear = window.clearTimeout.bind(window);
  window.setTimeout = (fn, ms = 0, ...args) => {
    if (LC.hold && ms >= 500) return 0;
    const id = set(() => { LC.pending.delete(id); typeof fn === "function" ? fn(...args) : (0, eval)(fn); }, ms);
    if (ms <= 10000) LC.pending.add(id); // longer ones are idle flourishes, not page setup
    return id;
  };
  window.clearTimeout = (id) => { LC.pending.delete(id); clear(id); };

  // Never touch the real clipboard, and never hand a phone link to the computer.
  Object.defineProperty(navigator, "clipboard", { value: { writeText: async () => {} } });
  window.addEventListener("click", (e) => { if (e.target.closest?.('a[href^="tel:"],a[href^="mailto:"]')) e.preventDefault(); });

  LC.letters = (show) => { document.adoptedStyleSheets = show ? [sheet] : [sheet, noLetters]; };

  // ── The recorder: one record per displayed element ──
  LC.collect = (tagText) => {
    const probe = document.createElement("i");
    probe.style.display = "none";
    document.documentElement.append(probe);
    const seenColours = (LC.colours ??= new Map());
    const rgba = (value) => {
      if (!seenColours.has(value)) {
        probe.style.color = "";
        probe.style.color = `color(from ${value} srgb r g b / alpha)`;
        const m = getComputedStyle(probe).color.match(/^color\(srgb (\S+) (\S+) (\S+?)(?: \/ (\S+))?\)$/);
        if (!probe.style.color || !m) throw new Error("Cannot read colour: " + value);
        const n = m.slice(1).map((v) => (v === undefined ? 1 : v === "none" ? 0 : +v));
        seenColours.set(value, [...n.slice(0, 3).map((v) => +(Math.min(1, Math.max(0, v)) * 255).toFixed(3)), +n[3].toFixed(4)]);
      }
      return seenColours.get(value);
    };
    const round = (n) => Math.round(n * 100) / 100;
    const els = [];
    const SKIP = /^(script|style|link|meta|title|head|template|noscript|base)$/;
    const SHAPES = /^(path|line|circle|rect|polygon|polyline|ellipse|text|use)$/;
    const MEDIA = /^(img|video|canvas|iframe|picture|object)$/;

    const walk = (el, k, fixed) => {
      const s = getComputedStyle(el), tag = el.localName;
      fixed ||= s.position === "fixed" || s.position === "sticky";
      const dx = fixed ? 0 : scrollX, dy = fixed ? 0 : scrollY;
      const box = (r) => [round(r.left + dx), round(r.top + dy), round(r.width), round(r.height)];
      const rect = el.getBoundingClientRect();
      const texts = [...el.childNodes].filter((n) => n.nodeType === 3 && n.data.trim());
      const e = {
        k, tag, cls: el.getAttribute("class") ?? "", t: texts.map((n) => n.data.replace(/\s+/g, " ").trim()).join(" | "),
        vis: s.visibility === "visible" && (rect.width > 0 || rect.height > 0),
        pos: s.position, fx: fixed, r: box(rect), op: +s.opacity, c: rgba(s.webkitTextFillColor), bg: rgba(s.backgroundColor), bgi: s.backgroundImage,
        bw: [s.borderTopWidth, s.borderRightWidth, s.borderBottomWidth, s.borderLeftWidth],
        bs: [s.borderTopStyle, s.borderRightStyle, s.borderBottomStyle, s.borderLeftStyle],
        bc: [s.borderTopColor, s.borderRightColor, s.borderBottomColor, s.borderLeftColor].map(rgba),
        br: [s.borderTopLeftRadius, s.borderTopRightRadius, s.borderBottomRightRadius, s.borderBottomLeftRadius].join(" "),
        sh: s.boxShadow, flt: [s.filter, s.backdropFilter, s.mixBlendMode].join(" "),
        ol: s.outlineStyle === "none" ? null : { w: s.outlineWidth, s: s.outlineStyle, o: s.outlineOffset, c: rgba(s.outlineColor) },
        td: s.textDecorationLine === "none" ? null : { w: s.textDecorationThickness, s: `${s.textDecorationLine} ${s.textDecorationStyle}`, o: s.textUnderlineOffset, c: rgba(s.textDecorationColor) },
        ff: s.fontFamily, fs: s.fontSize, fw: s.fontWeight, fst: s.fontStyle, lh: s.lineHeight, ls: s.letterSpacing, tt: s.textTransform, ts: s.textShadow,
        attrs: ["href", "alt", "title", "aria-label", "placeholder"].filter((a) => el.hasAttribute(a)).map((a) => `${a}=${el.getAttribute(a)}`).join(" "),
        lines: [],
      };
      if (texts.length) {
        const range = document.createRange();
        for (const n of texts) { range.selectNodeContents(n); for (const r of range.getClientRects()) if (r.width) e.lines.push(box(r)); }
        if (tagText && e.vis) el.setAttribute("data-lc-text", "");
      }
      if (el instanceof SVGElement && SHAPES.test(tag)) {
        const paint = (v, o) => { if (v === "none" || /^url/.test(v)) return undefined; const c = rgba(v); return [c[0], c[1], c[2], c[3] * +o]; };
        // A reused icon draws in the text colour of the place it is used.
        e.fill = tag === "use" ? rgba(s.color) : paint(s.fill, s.fillOpacity);
        e.stroke = parseFloat(s.strokeWidth) > 0 ? paint(s.stroke, s.strokeOpacity) : undefined;
        if (e.stroke) e.sw = s.strokeWidth;
      }
      if (MEDIA.test(tag)) e.media = true;
      if (s.display === "list-item") { const m = getComputedStyle(el, "::marker"); e.marker = { c: rgba(m.color), s: `${s.listStyleType} ${m.fontSize} ${m.fontWeight}` }; }
      e.pseudo = ["::before", "::after"].flatMap((which) => {
        const p = getComputedStyle(el, which);
        if (p.content === "none" || p.content === "normal" || p.display === "none") return [];
        return [{ which, op: +p.opacity, c: rgba(p.color), bg: rgba(p.backgroundColor), rest: [p.content, p.width, p.height, p.fontSize, p.fontWeight, p.lineHeight, p.letterSpacing, p.borderTopWidth, p.borderTopColor, p.borderBottomWidth, p.borderBottomColor, p.backgroundImage].join(" ") }];
      });
      if (!e.pseudo.length) delete e.pseudo;
      els.push(e);
      (LC.nodes ??= new Map()).set(k, el);
      const count = {};
      for (const child of el.children) {
        const name = child.localName;
        if (child === probe || SKIP.test(name) || getComputedStyle(child).display === "none") continue;
        count[name] = (count[name] ?? 0) + 1;
        walk(child, `${k}>${name}:${count[name]}`, fixed);
      }
    };
    LC.nodes = new Map();
    const root = document.documentElement;
    walk(root, "html", false);
    probe.remove();
    const rs = getComputedStyle(root), sel = getComputedStyle(document.body, "::selection");
    return {
      els,
      scroll: [scrollX, scrollY],
      page: {
        title: document.title,
        description: document.querySelector('meta[name="description"]')?.content ?? "",
        "size of page": `${root.scrollWidth} x ${root.scrollHeight}`,
        "color scheme (scrollbars, form controls)": rs.colorScheme,
        "browser bar colour": document.querySelector('meta[name="theme-color"]')?.content ?? "",
        "scrollbar colour": rs.scrollbarColor,
        "text selection": `${sel.color} on ${sel.backgroundColor}`,
      },
    };
  };
}

const PRESSABLE = "a[href], button, summary, input, select, textarea, [role=button], [tabindex='0']";

/**
 * Record one page at one size.
 * `shoot(name, buffer)` receives each screenshot. `plan` is the baseline's record: when
 * given, the same close-ups are taken, so both sides have the same pictures.
 */
export async function capturePage(browser, base, path, size, shoot, plan) {
  const context = await browser.newContext({ viewport: size, deviceScaleFactor: 1, colorScheme: "light", reducedMotion: "reduce", locale: "en-US", timezoneId: "UTC" });
  try {
    await context.addInitScript(prepare);
    const page = await context.newPage();
    const problems = [];
    page.on("pageerror", (e) => problems.push(`script error: ${e.message}`));
    page.on("response", (r) => { if (r.status() >= 400) problems.push(`${r.status()} ${short(r.url(), base)}`); });
    page.on("requestfailed", (r) => { if (r.failure()?.errorText !== "net::ERR_ABORTED") problems.push(`failed: ${short(r.url(), base)}`); });

    // A redirect page leaves at once, so record where it points and stop it from leaving.
    let redirect = null;
    await page.route((u) => u.href.startsWith(base) && u.pathname === encodeURI(path), async (route) => {
      const res = await route.fetch();
      const html = await res.text();
      const m = html.match(/<meta[^>]+http-equiv=["']?refresh["']?[^>]*>/i);
      if (m) redirect = m[0];
      await route.fulfill({ response: res, body: m ? html.replace(m[0], "") : html });
    });

    const response = await page.goto(base + path, { waitUntil: "load" });
    if (response.status() >= 400) return { missing: true, problems };
    await settle(page);

    const cdp = await context.newCDPSession(page);
    const states = [], shots = [];
    const collect = (withFonts) => page.evaluate((f) => window.__lc.collect(f), withFonts);
    // A picture only counts once two in a row are identical.
    const picture = async (name, options = {}) => {
      shots.push(name);
      let last = await page.screenshot(options);
      for (let i = 0; i < 12; i++) {
        const next = await page.screenshot(options);
        if (Buffer.compare(last, next) === 0) return shoot(name, next);
        last = next;
      }
      throw new Error(`${path} at ${size.width}: the picture "${name}" never stops changing`);
    };

    const rest = await collect(true);
    rest.page.redirect = redirect;
    rest.page.links = await page.evaluate(() => [...new Set([...document.querySelectorAll("a[href]")].map((a) => a.href).filter((h) => h.startsWith(location.origin)).map((h) => new URL(h).pathname))].sort().join(" "));
    await addFonts(cdp, rest);
    await picture("full", { fullPage: true });

    const restByKey = new Map(rest.els.map((e) => [e.k, JSON.stringify({ ...e, fonts: undefined })]));
    const record = async (name, extra = {}) => {
      const now = await collect(false);
      const changed = now.els.filter((e) => restByKey.get(e.k) !== JSON.stringify(e));
      const keys = new Set(now.els.map((e) => e.k));
      const state = { name, ...extra, scroll: now.scroll, changed, removed: [...restByKey.keys()].filter((k) => !keys.has(k)) };
      states.push(state);
      return now;
    };
    const planned = plan && new Set(plan.shots);
    const drawn = new Set();
    // One close-up per kind of element on a page; computed styles cover every single one.
    const closeUp = async (name, k, kind, state) => {
      if (plan ? !planned.has(name) : drawn.has(kind)) return;
      drawn.add(kind);
      const clip = await page.evaluate((key) => {
        const r = window.__lc.nodes.get(key).getBoundingClientRect(), x = Math.max(0, Math.floor(r.left - 12)), y = Math.max(0, Math.floor(r.top - 12));
        return { x, y, width: Math.min(innerWidth, Math.ceil(r.right + 12)) - x, height: Math.min(innerHeight, Math.ceil(r.bottom + 12)) - y };
      }, k);
      if (clip.width <= 0 || clip.height <= 0) return;
      state.clip = clip;
      // A focus ring crosses letters, so draw it without them. The letters' own colour
      // and type in this state are in the computed record.
      if (/focus/.test(name)) await page.evaluate(() => window.__lc.letters(false));
      await picture(name, { clip });
      await page.evaluate(() => window.__lc.letters(true));
    };

    const tabThrough = async (prefix, within) => {
      await page.evaluate(() => { document.activeElement?.blur?.(); scrollTo(0, 0); });
      const order = [];
      for (let i = 0; i < 400; i++) {
        await page.keyboard.press("Tab");
        const at = await page.evaluate(() => {
          const el = document.activeElement;
          if (!el || el === document.body || el === document.documentElement) return null;
          el.scrollIntoView({ block: "center" });
          window.__lc.collect(false);
          for (const [k, n] of window.__lc.nodes) if (n === el) return { k, kind: "focus " + el.localName + " " + el.className };
          return { k: "?", kind: "?" };
        });
        if (!at || order.includes(at.k)) break;
        order.push(at.k);
        if (within && !within(at.k)) continue;
        const name = `${prefix} ${at.k}`;
        await record(name);
        await closeUp(name, at.k, at.kind, states.at(-1));
      }
      rest.page[`${prefix} order`] = order.join(" ");
      await page.evaluate(() => { document.activeElement?.blur?.(); scrollTo(0, 0); });
    };
    const hoverAll = async (prefix, within) => {
      const targets = await page.evaluate((selector) => {
        window.__lc.collect(false);
        return [...window.__lc.nodes].filter(([, n]) => n.matches(selector) && n.getClientRects().length && getComputedStyle(n).visibility === "visible")
          .map(([k, n]) => ({ k, kind: "hover " + n.localName + " " + n.className }));
      }, PRESSABLE);
      for (const { k, kind } of targets) {
        if (within && !within(k)) continue;
        const point = await page.evaluate((key) => {
          const el = window.__lc.nodes.get(key);
          el.scrollIntoView({ block: "center" });
          for (const r of el.getClientRects()) for (const [fx, fy] of [[0.5, 0.5], [0.1, 0.5], [0.9, 0.5], [0.5, 0.1], [0.5, 0.9]]) {
            const x = r.left + r.width * fx, y = r.top + r.height * fy, hit = document.elementFromPoint(x, y);
            if (hit && el.contains(hit)) return { x, y };
          }
          return null;
        }, k);
        const name = `${prefix} ${k}`;
        if (!point) { states.push({ name, unreachable: true, changed: [], removed: [] }); continue; }
        await page.mouse.move(point.x, point.y);
        await record(name);
        await closeUp(name, k, kind, states.at(-1));
      }
      await page.mouse.move(0, 0);
      await page.evaluate(() => scrollTo(0, 0));
    };
    // Phone links copy the number and say so; hold that message on screen.
    const copyAll = async (prefix, within) => {
      const keys = await page.evaluate(() => { window.__lc.collect(false); return [...window.__lc.nodes].filter(([, n]) => n.matches('a[href^="tel:"]')).map(([k]) => k); });
      const chosen = keys.filter((k) => !within || within(k));
      for (const [i, k] of chosen.entries()) {
        if (i) await startAgain(prefix.startsWith("menu"));
        await page.evaluate((key) => { const lc = window.__lc; lc.collect(false); lc.hold = true; const n = lc.nodes.get(key); n.scrollIntoView({ block: "center" }); n.click(); }, k);
        await page.waitForFunction(() => /Copied!/.test(document.body.innerText), null, { timeout: 1500 }).catch(() => {});
        const name = `${prefix} ${k}`;
        const now = await record(name);
        states.at(-1).said = now.els.filter((e) => e.t === "Copied!").length;
        await picture(name);
      }
      return chosen.length > 0;
    };
    const startAgain = async (withMenu) => {
      await page.reload({ waitUntil: "load" });
      await settle(page);
      if (withMenu) await openMenu();
    };
    const openMenu = () => page.evaluate(() => {
      const b = document.querySelector('header button[aria-expanded]');
      if (!b || !b.getClientRects().length) return false;
      b.click();
      return b.getAttribute("aria-expanded") === "true";
    });

    if (!redirect) {
      await tabThrough("focus");
      await hoverAll("hover");
      const hasHeader = rest.els.some((e) => e.tag === "header");
      if ((await copyAll("copied")) && hasHeader) await startAgain();

      if (hasHeader) {
        await page.evaluate(() => scrollTo(0, 420));
        await record("scrolled");
        await picture("scrolled");
        await page.evaluate(() => scrollTo(0, 0));
      }

      if (await openMenu()) {
        const isNew = (k) => !restByKey.has(k) || k.startsWith("html>body:1>header");
        await record("menu open");
        await picture("menu open");
        await tabThrough("menu focus", isNew);
        await hoverAll("menu hover", isNew);
        await copyAll("menu copied", (k) => k.startsWith("html>body:1>header"));
        await startAgain();
      }

      const pictures = await page.evaluate(() => {
        const all = [...document.querySelectorAll("[data-lightbox], article img")];
        all[0]?.scrollIntoView({ block: "center" });
        all[0]?.click();
        return all.length;
      });
      if (pictures) {
        await ready(page);
        await record("lightbox");
        await picture("lightbox");
        const isButton = (k) => /button/.test(k) && !/header/.test(k);
        await hoverAll("lightbox hover", isButton);
        if (pictures > 1) {
          await page.keyboard.press("ArrowRight");
          await ready(page);
          await record("lightbox second picture");
          await picture("lightbox second picture");
        }
      }
    }
    return { path, size, rest, states, shots, problems: [...new Set(problems)].sort() };
  } finally { await context.close(); }
}

const short = (url, base) => (url.startsWith(base) ? url.slice(base.length) : url);

/** Wait for pictures and fonts, and for every short timer (such as an intro) to run out. */
async function settle(page) {
  await page.evaluate(async () => {
    for (const img of document.images) img.loading = "eager";
    for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight) { scrollTo(0, y); await new Promise(requestAnimationFrame); }
    scrollTo(0, 0);
  });
  await page.waitForFunction(() => window.__lc.pending.size === 0, null, { timeout: 30000 });
  await ready(page);
}
async function ready(page) {
  await page.evaluate(async () => {
    await Promise.all([...document.images].filter((i) => i.getAttribute("src")).map((i) => i.decode().catch(() => {})));
    await document.fonts.ready;
    const broken = [...document.fonts].filter((f) => f.status === "error").map((f) => f.family);
    if (broken.length) throw new Error("Fonts failed to load: " + broken.join(", "));
    await new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok)));
  });
}

/** Ask the browser which font it really drew each piece of text with. */
async function addFonts(cdp, snapshot) {
  await cdp.send("DOM.enable");
  await cdp.send("CSS.enable");
  const { root } = await cdp.send("DOM.getDocument", { depth: 0 });
  const { nodeIds } = await cdp.send("DOM.querySelectorAll", { nodeId: root.nodeId, selector: "[data-lc-text]" });
  const withText = snapshot.els.filter((e) => e.t && e.vis);
  if (nodeIds.length !== withText.length) throw new Error("Text elements and font records do not line up");
  for (const [i, nodeId] of nodeIds.entries()) {
    const { fonts } = await cdp.send("CSS.getPlatformFontsForNode", { nodeId });
    // "Inter" and "Inter Variable" are two packagings of the same family.
    withText[i].fonts = [...new Set(fonts.map((f) => f.familyName.replace(/ Variable$/, "")))].sort();
  }
  await cdp.send("Runtime.evaluate", { expression: "document.querySelectorAll('[data-lc-text]').forEach((n) => n.removeAttribute('data-lc-text'))" });
  await cdp.send("CSS.disable");
  await cdp.send("DOM.disable");
}

/**
 * How the browser smooths letters when the same visible colour is painted another way,
 * such as white at 60% against #999999. Measured on sample text, not on the site.
 */
const curves = new Map();
export function smoothingCurve(browser, paint, zone) {
  const key = JSON.stringify(paint);
  if (!curves.has(key)) curves.set(key, (async () => {
    const page = await browser.newPage({ viewport: { width: 900, height: 420 }, deviceScaleFactor: 1 });
    try {
      const rgb = (c) => `rgb(${c.slice(0, 3).join(" ")} / ${c[3] ?? 1})`;
      const words = "The quick brown fox jumps over 13 lazy dogs & 24,680 pugs. SPHINX OF BLACK QUARTZ, JUDGE MY VOW! ";
      const draw = async ({ c, fade }) => {
        await page.setContent(`<body style="margin:0;background:${rgb(paint.bg)};color:${rgb(c)};font-family:system-ui">${[13, 14, 16, 19, 24, 31].map((size) => `<p style="margin:4px;opacity:${fade};font-size:${size}px">${words.repeat(2)}</p>`).join("")}`);
        return page.screenshot();
      };
      return learnCurve(await draw(paint.before), await draw(paint.after), zone);
    } finally { await page.close(); }
  })());
  return curves.get(key);
}
