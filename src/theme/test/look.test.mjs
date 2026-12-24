import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { LOOK_FILES, checkLook, fontPreloads, htmlAttrs, lookCss, modeRecipe, serializeLook, validateLook, withRecipe } from "../look.mjs";

const at = (path) => new URL(path, import.meta.url);
const text = (path) => readFileSync(at(path), "utf8").replaceAll("\r\n", "\n");
const today = () => JSON.parse(text("../look.json"));
const loud = () => JSON.parse(text("./loud.json"));
const block = (css, selector) => {
  const start = css.indexOf(`${selector} {`);
  assert.ok(start >= 0, `no ${selector} block`);
  return css.slice(start, css.indexOf("}", start));
};
const refused = (change, expected) => {
  const look = today();
  change(look);
  const result = validateLook(look);
  assert.equal(result.ok, false);
  assert.equal(result.look, null);
  assert.match(result.errors.join("\n"), expected);
  assert.throws(() => lookCss(look));
  assert.throws(() => serializeLook(look));
};

test("the saved look is valid, and both files match it exactly", () => {
  assert.deepEqual(validateLook(today()).errors, []);
  assert.equal(LOOK_FILES.recipe, "src/theme/look.json");
  assert.equal(LOOK_FILES.css, "src/theme/look.css");
  assert.equal(serializeLook(today()), text("../look.json"));
  assert.equal(lookCss(today()), text("../look.css"));
});

test("JSON text is accepted, and tidying twice changes nothing", () => {
  const { look } = validateLook(text("../look.json"));
  assert.deepEqual(validateLook(look).look, look);
  assert.equal(lookCss(look), lookCss(today()));
});

test("anything that is not a look is refused", () => {
  for (const input of [null, undefined, 7, [], "", "not json", "[]", {}, { colors: {} }]) assert.equal(validateLook(input).ok, false);
  assert.equal(validateLook(" ".repeat(70_000)).ok, false);
  assert.equal(validateLook({ ...today(), name: "x".repeat(70_000) }).ok, false);
});

test("colours must be plain hex, for known roles, with every core role present", () => {
  refused((l) => (l.modes.dark.colors.bg = "red"), /bg/);
  refused((l) => (l.modes.dark.colors.bg = "#000"), /bg/);
  refused((l) => (l.modes.light.colors.text = "#000000;}body{display:none"), /text/);
  refused((l) => (l.modes.dark.colors.sparkle = "#FFFFFF"), /sparkle/);
  refused((l) => delete l.modes.dark.colors.muted, /muted/);
  refused((l) => delete l.modes.light, /light/);
  refused((l) => (l.modes.sepia = l.modes.dark), /sepia/);
  refused((l) => (l.modes.dark.scheme = "dark;"), /scheme/);
  refused((l) => (l.modes.dark.overrides = { bg: "#111111" }), /bg/);
  refused((l) => (l.modes.dark.fills = { bg: { stops: ["#000000", "url(x)"], angle: 90, space: "oklab" } }), /stops/);
});

test("CSS cannot be smuggled in through any type setting", () => {
  const nasty = "1rem;}body{background:url(https://evil.example)}";
  refused((l) => (l.fontdant.dials.steps.xs = nasty), /xs/);
  refused((l) => (l.fontdant.dials.steps.nope = "1rem"), /nope/);
  refused((l) => (l.fontdant.dials.weights = { bold: "700;}" }), /bold/);
  refused((l) => (l.fontdant.scaling = "1;}"), /scaling/);
  refused((l) => (l.fontdant.scaling = 9), /scaling/);
  refused((l) => (l.fontdant.faces.text = "Comic Sans"), /Comic Sans|text/);
  refused((l) => (l.fontdant.faces.text = "constructor"), /text/);
  refused((l) => (l.fontdant.mode = "__proto__"), /mode/);
  refused((l) => (l.fontdant.roles.body = { tracking: "em" }), /tracking/);
  for (const field of ["size", "weight", "leading", "tracking", "case", "face", "color"]) {
    refused((l) => (l.fontdant.roles.body = { [field]: nasty }), new RegExp(field));
  }
  refused((l) => (l.fontdant.roles.body = { tnum: "yes" }), /tnum/);
  refused((l) => (l.fontdant.roles["body;}"] = { leading: 1.5 }), /body/);
  refused((l) => (l.fontdant.fonts = { evil: { files: [{ src: "https://evil.example/x.woff2" }] } }), /fonts/);
  refused((l) => (l.fontdant.extensions = { roles: [] }), /extensions/);
});

test("unknown keys are refused at every level", () => {
  refused((l) => (l.css = "body{}"), /css/);
  refused((l) => (l.format = "ezrashively-look/9"), /format/);
  refused((l) => (l.modes.dark.css = "x"), /css/);
  refused((l) => (l.fontdant.dials.css = "x"), /css/);
  refused((l) => (l.sprinkles = "yes"), /sprinkles/);
  refused((l) => (l.standard = "a;b"), /standard/);
  const polluted = text("../look.json").replace('"standard"', '"__proto__": {"x": 1}, "standard"');
  assert.equal(validateLook(polluted).ok, false);
});

test("a name is plain words: no address, link or markup can ride into the public repo", () => {
  for (const name of ["", "  ", "x".repeat(81), "me@example.com", "https://example.com", "C:/folder", "<b>x</b>", "*/ body{} /*", "two\nlines"]) refused((l) => (l.name = name), /name/);
  for (const name of ["Look 2, warmer", "Café (evening)", "Ezra's look"]) assert.equal(validateLook({ ...today(), name }).ok, true, name);
});

test("the look's name never reaches the CSS, and the CSS loads only this site's fonts", () => {
  const css = lookCss({ ...today(), name: "Another name" });
  assert.equal(css, lookCss(today()));
  for (const look of [today(), loud()]) {
    const out = lookCss(look);
    for (const [, url] of out.matchAll(/url\(([^)]*)\)/g)) assert.match(url, /^"\/fonts\/library\/[a-z0-9-]+\/[a-z0-9-]+\.woff2"$/);
    assert.doesNotMatch(out, /@import|<|https?:|color-scheme|prefers-color-scheme/);
  }
});

test("each mode says whether its ground is light, for things with a version per ground such as a logo", () => {
  const dark = (look) => block(lookCss(look), ':root,\n[data-theme="dark"]');
  assert.match(dark(today()), /--site-if-light: initial;/);
  assert.match(block(lookCss(today()), '[data-theme="light"]'), /--site-if-light: ;/);
  assert.match(dark(loud()), /--site-if-light: ;/);
});

test("both modes are complete, and a strip can take the other mode", () => {
  const css = lookCss(today());
  const dark = block(css, ':root,\n[data-theme="dark"]');
  const light = block(css, '[data-theme="light"]');
  assert.match(dark, /--fr-bg: #000000;/);
  assert.match(dark, /--fr-text-secondary: #CCCCCC;/);
  assert.match(light, /--fr-muted: #595959;/);
  const names = (part) => [...part.matchAll(/(--fr-[\w-]+):/g)].map((m) => m[1]).sort();
  assert.deepEqual(names(dark), names(light));
  for (const role of ["scrim", "focus-ring", "control-border", "accent-soft"]) assert.ok(names(dark).includes(`--fr-${role}`), role);
});

const DARK = ':root,\n[data-theme="dark"]';
const quiet = (part, name) => part.match(new RegExp(`--site-${name}: ([^;]+);`))?.[1];

test("quiet text is the text colour, see-through, whenever its gray lies between the ground and the text", () => {
  const css = lookCss(today()), dark = block(css, DARK);
  const share = (name) => Number(quiet(dark, name).match(/^color-mix\(in srgb, var\(--fr-text\) ([\d.]+)%, transparent\)$/)[1]);
  // How see-through each was on the site before the look (docs/look-audit.md).
  const was = { "text-muted": 60, "text-secondary": 80, "text-soft": 70, "text-faint": 50, "text-ghost": 30, "panel-text-soft": 70, "panel-text-faint": 40, "panel-text-ghost": 30 };
  for (const [name, percent] of Object.entries(was)) assert.ok(Math.abs(share(name) - percent) < 0.15, `${name}: ${share(name)}`);
  assert.match(dark, /--fr-muted: #999999;/);
});

test("quiet text follows the muted role, and is a solid colour when see-through text cannot make that colour", () => {
  const look = today();
  look.modes.dark.colors.muted = "#808080";
  assert.match(quiet(block(lookCss(look), DARK), "text-muted"), /\) 50\.\d+%, transparent/);
  look.modes.dark.colors.muted = "#88AACC";
  const tinted = block(lookCss(look), DARK);
  assert.equal(quiet(tinted, "text-muted"), "var(--fr-muted)");
  assert.equal(quiet(tinted, "text-faint"), "color-mix(in srgb, var(--fr-muted) 83.3333%, var(--fr-bg))");
  look.modes.dark.colors.muted = "#000000";
  assert.equal(quiet(block(lookCss(look), DARK), "text-muted"), "var(--fr-muted)");
});

test("over a gradient ground quiet text is solid", () => {
  const look = today();
  look.modes.dark.fills = { bg: { stops: ["#000000", "#333333"], angle: 90, space: "oklab" } };
  const dark = block(lookCss(look), DARK);
  assert.equal(quiet(dark, "text-muted"), "var(--fr-muted)");
  assert.match(quiet(dark, "panel-text-faint"), /transparent/);
});

test("more contrast works quiet text out again from its own gray", () => {
  const css = lookCss(today());
  const more = css.slice(css.indexOf("@media (prefers-contrast: more)"));
  const now = quiet(block(more, DARK), "text-muted");
  assert.match(now, /transparent|--fr-muted/);
  assert.notEqual(now, quiet(block(css, DARK), "text-muted"));
});

test("while the panel sets live colours on the page, quiet text is solid, so it follows every one of them", () => {
  const live = block(lookCss(today()), ':root[style*="--fr-"]');
  assert.equal(quiet(live, "text-muted"), "var(--fr-muted)");
  assert.equal(quiet(live, "text-secondary"), "var(--fr-text-secondary)");
  assert.doesNotMatch(live, /transparent/);
  assert.equal([...live.matchAll(/--site-[\w-]+:/g)].length, 8);
});

test("a gradient in one mode does not leak into the other", () => {
  const look = today();
  look.modes.dark.fills = { bg: { stops: ["#000000", "role:accent"], angle: 90, space: "oklab" } };
  const css = lookCss(look);
  assert.match(block(css, ':root,\n[data-theme="dark"]'), /--fr-bg-fill: linear-gradient/);
  assert.match(block(css, '[data-theme="light"]'), /--fr-bg-fill: none;/);
  assert.match(css, /forced-colors: active[^]*--fr-bg-fill: none/);
});

test("the panel gets a normal recipe and its answer goes back into one mode", () => {
  const recipe = modeRecipe(today(), "light");
  assert.equal(recipe.scheme, "Light");
  assert.equal(recipe.frosting.colors.bg, "#FFFFFF");
  recipe.frosting.colors.bg = "#FAF3E0";
  recipe.fontdant.faces.text = "lora";
  recipe.client = "Anything";
  const next = withRecipe(today(), "light", recipe);
  assert.deepEqual(validateLook(next).errors, []);
  assert.equal(next.modes.light.colors.bg, "#FAF3E0");
  assert.deepEqual(next.modes.dark, validateLook(today()).look.modes.dark);
  assert.equal(next.fontdant.faces.text, "lora");
  assert.equal(modeRecipe(next, "dark").fontdant.faces.text, "lora");
  assert.throws(() => modeRecipe(today(), "sepia"));
  assert.throws(() => withRecipe(today(), "sepia", recipe));
});

test("a recipe opened and put back unchanged gives the same files", () => {
  for (const mode of ["dark", "light"]) {
    const same = withRecipe(today(), mode, modeRecipe(today(), mode));
    assert.equal(serializeLook(same), serializeLook(today()));
    assert.equal(lookCss(same), lookCss(today()));
  }
});

test("bad values from the panel are still refused after going back in", () => {
  const recipe = modeRecipe(today(), "dark");
  recipe.frosting.colors.bg = "url(x)";
  assert.equal(validateLook(withRecipe(today(), "dark", recipe)).ok, false);
});

test("Work With Me keeps the system font while the site is in Inter, and follows any other face", () => {
  assert.match(lookCss(today()), /--site-wwm-family: system-ui, -apple-system, sans-serif;/);
  assert.match(lookCss(loud()), /--site-wwm-family: var\(--fd-face-text\);/);
  assert.deepEqual(fontPreloads(today()), ["/fonts/library/inter/inter-latin-wght.woff2"]);
  assert.deepEqual(fontPreloads(today(), "work-with-me"), []);
  assert.ok(fontPreloads(loud(), "work-with-me").some((url) => url.includes("/lora/")));
});

test("Inter keeps the browser's slanted italic; other faces use their own", () => {
  assert.doesNotMatch(lookCss(today()), /inter-latin-wght-italic/);
  assert.match(lookCss(loud()), /lora[\w-]*italic/);
});

test("every font file the CSS and preloads name is in public/", () => {
  for (const look of [today(), loud()]) {
    const urls = [...lookCss(look).matchAll(/url\("([^"]+)"\)/g)].map((m) => m[1]).concat(fontPreloads(look));
    for (const url of urls) assert.ok(existsSync(at(`../../../public${url}`)), url);
  }
});

test("the page attributes carry the mode, and the dense setting when chosen", () => {
  assert.deepEqual(htmlAttrs(today(), "dark"), { "data-theme": "dark" });
  const look = today();
  look.fontdant.mode = "dense";
  assert.deepEqual(htmlAttrs(look, "light"), { "data-theme": "light", "data-fd-mode": "dense" });
});

test("no readability failure in either mode; only the two known type warnings", () => {
  const problems = checkLook(today());
  assert.deepEqual(problems.filter((p) => p.level === "hard"), []);
  assert.deepEqual(problems.map((p) => p.id), ["T10"]);
  assert.match(problems[0].detail, /heading-md leading 1.4/);
  const look = today();
  look.modes.dark.colors.muted = "#222222";
  assert.ok(checkLook(look).some((p) => p.mode === "dark" && p.level === "hard"));
});

test("every ready-made look in the panel can be published", async () => {
  for (const name of ["readability", "gallery", "fd-gallery"]) await import(`../panel/${name}.js`);
  const type = globalThis.FontdantGallery.PRESETS;
  assert.ok(type.length > 10);
  for (const { name, standard, ...fontdant } of type) {
    const open = modeRecipe(today(), "dark");
    const recipe = globalThis.KitchenRecipe.clean({ ...open, fontdant }, { colors: open.frosting.colors });
    assert.deepEqual(validateLook(withRecipe(today(), "dark", recipe)).errors, [], name);
  }
});
