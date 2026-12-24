// Every shade and type setting in docs/look-audit.md, worked out by a real browser from the saved look and compared with
// what the site showed before. Needs scripts/look-check installed:   node src/theme/test/audit.browser.mjs
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { lookCss } from "../look.mjs";

const at = (path) => new URL(path, import.meta.url);
const read = (path) => readFileSync(at(path), "utf8");
const { chromium } = createRequire(at("../../../scripts/look-check/package.json"))("playwright-core");

// Role or variable, and the level from 0 to 255 seen on the site (audit sections 1 and 2). A list is red, green, blue.
const DARK = {
  "--fr-bg": 0, "--fr-surface": 12.75, "--fr-border": 51, "--fr-text": 255, "--fr-text-secondary": 204, "--fr-muted": 153,
  "--fr-button": 255, "--fr-button-text": 0, "--fr-progress-track": [54, 65, 83], "--fr-accent": [142, 197, 255], "--fr-accent-text": [142, 197, 255],
  "--site-line-faint": 25.5, "--site-line-quiet": 30.6, "--site-line-soft": 61.2, "--site-line-soft-hover": 76.5,
  "--site-tip-bg": 51, "--site-scrim": [0, 0, 0, 0.9],
  "--site-post-text": 255, "--site-post-link": 255, "--site-box-line": 255, "--site-pugs-call-text": 255,
};
// Quiet text is see-through, so it is measured as seen on its ground: the page, or a panel.
const PAGE_TEXT = { "--site-text-secondary": 204, "--site-text-muted": 153, "--site-text-soft": 178.5, "--site-text-faint": 127.5, "--site-text-ghost": 76.5 };
const PANEL_TEXT = { "--site-panel-text-soft": 182.325, "--site-panel-text-faint": 109.65, "--site-panel-text-ghost": 85.425 };
const LIGHT = {
  "--fr-bg": 255, "--fr-text": 0, "--fr-muted": 89, "--fr-border": 221,
  "--site-icon-quiet": 165.75, "--site-icon-mid": 127.5, "--site-tip-bg": 204,
};

// Class, extra style, then size / line height, weight, spacing, capitals (audit section 6).
const INTER = "Inter fd-";
const MAIN = [
  ["fd-heading-xl", "", 30, 36, 700], ["fd-metric", "", 24, 32, 700], ["fd-heading-md", "", 20, 28, 600],
  ["fd-heading-md", "font-weight:var(--fd-weight-bold)", 20, 28, 700], ["fd-heading-sm", "", 18, 28, 600],
  ["fd-body", "", 16, 24, 400], ["fd-body", "font-weight:var(--fd-weight-emph)", 16, 24, 500], ["fd-body", "font-weight:var(--fd-weight-bold)", 16, 24, 700],
  ["fd-ui--nav", "", 16, 24, 400], ["fd-body-sm", "", 14, 20, 400], ["fd-body-sm", "font-weight:var(--fd-weight-bold)", 14, 20, 700],
  ["fd-body-sm", "line-height:1.625", 14, 22.75, 400], ["fd-ui", "", 14, 20, 600], ["fd-ui--button", "", 14, 20, 600],
  ["fd-ui--button", "font-weight:var(--fd-weight-emph)", 14, 20, 500], ["fd-caption", "", 12, 16, 400], ["fd-caption", "line-height:1.5", 12, 18, 400],
  ["fd-eyebrow", "", 12, 16, 400, 1.2, "uppercase"], ["fd-display", "", 48, 48, 400],
];
const SYSTEM = "system-ui";
const WORK = [
  ["fd-heading-lg", "", 28, 37.8, 300, -0.28], ["fd-heading-xl", "", 32, "normal", 300, -0.64], ["fd-heading-sm", "", 18, 23.4, 400, -0.18],
  ["fd-body", "", 15, 26.25, 400], ["fd-body-sm", "", 14, 25.2, 400], ["fd-ui--nav", "", 15, "normal", 400],
  ["fd-eyebrow", "", 13, "normal", 400, 1.56, "uppercase"], ["fd-eyebrow", "font-weight:var(--fd-weight-title)", 13, "normal", 600, 1.56, "uppercase"],
  ["fd-caption", "", 13, "normal", 400, 0.78], ["fd-caption", "font-size:var(--fd-step-xs);letter-spacing:0", 12, "normal", 400],
];
const WORK_PHONE = [["fd-heading-lg", "", 22, 29.7, 300, -0.22], ["fd-heading-xl", "", 24, "normal", 300, -0.48], ["fd-body", "", 15, 26.25, 400]];

const theme = `${read("../fournee/fontdant.css")}\n${lookCss(read("../look.json"))}\n${read("../site.css")}`;
const work = `${theme}\n${read("../../styles/work-with-me.css").replace(/@import[^;]*;/, "")}`;

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
let checked = 0;
const wrong = [];
const near = (a, b, slack) => (typeof b === "string" ? a === b : Math.abs(parseFloat(a) - b) <= slack);
const expect = (ok, where, today, now) => (checked++, ok || wrong.push(`${where}: was ${today}, now ${now}`));

async function colours(where, selector, table, ground, solid = false) {
  const found = await page.evaluate(([selector, names]) => names.map((name) => {
    const probe = document.querySelector(selector).appendChild(document.createElement("i"));
    probe.style.color = `var(${name})`;
    const value = getComputedStyle(probe).color;
    probe.remove();
    const numbers = value.replace(/^color\(srgb/, "").match(/[\d.]+/g).map(Number);
    return value.startsWith("color(srgb") ? [...numbers.slice(0, 3).map((n) => n * 255), numbers[3] ?? 1] : [...numbers.slice(0, 3), numbers[3] ?? 1];
  }), [selector, Object.keys(table)]);
  Object.entries(table).forEach(([name, today], index) => {
    let seen = found[index];
    if (ground !== undefined) {
      expect(solid ? seen[3] === 1 : seen[3] < 1, `${where} ${name}`, solid ? "solid" : "see-through", seen.join(" "));
      seen = [...seen.slice(0, 3).map((level) => level * seen[3] + ground * (1 - seen[3])), 1];
    }
    const then = Array.isArray(today) ? [...today, 1].slice(0, 4) : [today, today, today, 1];
    expect(then.every((level, i) => Math.abs(level - seen[i]) <= (i === 3 ? 0.001 : 0.5)), `${where} ${name}`, then.join(" "), seen.join(" "));
  });
}

async function type(where, table, family) {
  const found = await page.evaluate((rows) => rows.map(([name, style]) => {
    const probe = document.body.appendChild(document.createElement("p"));
    probe.className = name;
    probe.style.cssText = style;
    const s = getComputedStyle(probe);
    const out = [s.fontSize, s.lineHeight, s.fontWeight, s.letterSpacing === "normal" ? "0" : s.letterSpacing, s.textTransform, s.fontFamily, s.fontVariantNumeric, s.fontStyle];
    probe.remove();
    return out;
  }), table);
  table.forEach(([name, style, size, leading, weight, tracking = 0, capitals = "none"], index) => {
    const [s, l, w, t, c, f, digits, slant] = found[index];
    const ok = near(s, size, 0.001) && near(l, leading, 0.001) && near(w, weight, 0) && near(t, tracking, 0.001) && c === capitals && f.replace(/^"/, "").startsWith(family) && digits === "normal" && slant === "normal";
    expect(ok, `${where} .${name} ${style}`, [size, leading, weight, tracking, capitals, family].join(" "), found[index].join(" "));
  });
}

const show = (html, css) => page.setContent(`<!doctype html>${html.replace("<head>", `<head><style>${css}</style>`)}`);

await show('<html data-theme="dark"><head></head><body><div id="strip" data-theme="light"></div></body></html>', theme);
await colours("main site", "body", DARK);
await colours("light strip in a dark page", "#strip", LIGHT);
await colours("main site text", "body", PAGE_TEXT, 0);
await colours("main site panel text", "body", PANEL_TEXT, 13);
await type("main site", MAIN, INTER);

// Trying colours in the panel: it sets them on <html>, and quiet text must follow each one at once.
const live = (values) => page.evaluate((values) => {
  document.documentElement.removeAttribute("style");
  for (const [name, value] of Object.entries(values)) document.documentElement.style.setProperty(name, value);
}, values);
await live({ "--fr-muted": "#64C832" });
await colours("trying a new quiet colour", "body", { "--site-text-muted": [100, 200, 50], "--site-text-ghost": [50, 100, 25] }, 0, true);
await live({ "--fr-bg": "#FFFFFF", "--fr-text": "#000000", "--fr-muted": "#646464" });
await colours("trying a light ground", "body", { "--site-text-muted": 100, "--site-text-soft": 75, "--site-text-ghost": 177.5 }, 255, true);
await live({});
await colours("after closing the panel", "body", PAGE_TEXT, 0);

// The visitor's system setting changes nothing.
await page.emulateMedia({ colorScheme: "light" });
await colours("main site, light system", "body", DARK);
await page.emulateMedia({ colorScheme: "dark" });

await page.setViewportSize({ width: 1280, height: 800 });
await show('<html data-theme="light" data-page="work-with-me"><head></head><body><div id="strip" data-theme="dark"></div></body></html>', work);
await colours("Work With Me", "body", LIGHT);
await colours("dark strip in Work With Me", "#strip", DARK);
await type("Work With Me", WORK, SYSTEM);
await page.setViewportSize({ width: 390, height: 800 });
await type("Work With Me on a phone", WORK_PHONE, SYSTEM);

// Focus rings: a quiet link made with opacity, as before, against one made with a colour.
await page.setViewportSize({ width: 400, height: 200 });
const ring = async (before, after, css = "") => {
  const shots = [];
  for (const link of [before, after]) {
    await show(`<html data-theme="dark"><head></head><body style="background:#000;margin:40px">${link}</body></html>`, `${theme} a{display:inline-block;padding:8px 20px;font-size:0;height:20px;transition:color .15s,opacity .15s}${css}`);
    await page.keyboard.press("Tab");
    await page.waitForTimeout(250);
    shots.push(await page.screenshot());
  }
  return shots[0].equals(shots[1]);
};
expect(await ring('<a href="#" style="color:#fff;opacity:.6">x</a>', '<a href="#" class="site-dim-ring" style="--c:0">x</a>', ".site-dim-ring:not(:focus-visible){color:var(--fr-muted)}"), "focus ring on a quiet link", "dimmed", "different");
expect(
  await ring('<a href="#" style="color:#fff;opacity:.8;border:1px solid rgb(255 255 255/.3)">x</a>', '<a href="#" class="site-dim-ring site-dim-ring--edge" style="--site-ring:.8;--site-ring-edge:var(--site-line-soft-hover);border:1px solid">x</a>'),
  "focus ring on a bordered button", "dimmed", "different");
expect(!(await ring('<a href="#" style="color:#fff;opacity:.6">x</a>', '<a href="#" style="color:#999">x</a>')), "control: a plain gray link", "a visibly different ring", "the same");

await browser.close();
console.log(wrong.length ? `${wrong.length} of ${checked} differ:\n  ${wrong.join("\n  ")}` : `All ${checked} values match today's site.`);
process.exit(wrong.length ? 1 : 0);
