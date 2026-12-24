// The site's look: checks a recipe and turns it into CSS. Format and use: docs/look-format.md.
// No file access, Node APIs or network here: the site build, the tests and the admin Worker all run this same file.
import { FontdantCheck, FontdantEmit, FontdantFonts, FontdantLibrary, FontdantTokens, FrostingColor, FrostingFills, FrostingTokens, KitchenSprinkles, MiseApply } from "./fournee/mise.mjs";

export const LOOK_FILES = { recipe: "src/theme/look.json", css: "src/theme/look.css" };

const FORMAT = "ezrashively-look/1";
const MODES = ["dark", "light"];
const FONT_BASE = "/fonts/library";
const MAX_BYTES = 64 * 1024;

const CALCULATED = FrostingTokens.roles.filter((role) => role.calc).map((role) => role.name);
const PICKED = FrostingTokens.roles.filter((role) => !role.calc).map((role) => role.name);
const CORE = FrostingTokens.roles.filter((role) => !role.calc && role.group === "core").map((role) => role.name);
const ROLES = [...PICKED, ...CALCULATED];
const STYLES = FontdantCheck.resolve({}).styles.map((style) => style.name);
const STEPS = FontdantTokens.stepOrder;
const WEIGHTS = Object.keys(FontdantTokens.weights).filter((key) => key !== "about");
const TYPE_MODES = Object.keys(FontdantTokens.modes);
const FACES = ["display", "text", "mono"];

// Same as frosting/tokens.json "derived". Fournée's bundle leaves them out, and they must be worked out in each mode.
const DERIVED = {
  "accent-soft": "color-mix(in srgb, var(--fr-accent) 12%, var(--fr-bg))",
  "accent-faint": "color-mix(in srgb, var(--fr-accent) 8%, var(--fr-bg))",
  "control-border": "color-mix(in srgb, var(--fr-muted) 80%, var(--fr-bg))",
  "scrim": "rgb(14 13 12 / .5)",
  "tip-bg": "var(--fr-text)",
  "tip-text": "var(--fr-bg)",
  "focus-ring": "var(--fr-accent)",
};

// Quiet text: [what it lies on, its gray]. The gray is a role, or a role mixed with this much of another.
const QUIET = {
  "text-secondary": ["bg", "text-secondary"],
  "text-muted": ["bg", "muted"],
  "text-soft": ["bg", "text", 25, "muted"],
  "text-faint": ["bg", "muted", 83.3333, "bg"],
  "text-ghost": ["bg", "muted", 50, "bg"],
  "panel-text-soft": ["surface", "text", 28.75, "muted"],
  "panel-text-faint": ["surface", "muted", 69, "surface"],
  "panel-text-ghost": ["surface", "muted", 51.7, "surface"],
};

/* ── checking ── */

const NAME = /^(?=.*\S)[\p{L}\p{M}\p{N} ,.'’&()-]{1,80}$/u; // it is saved in a public repo, so no addresses or links
const HEX = /^#[0-9a-f]{6}$/i;
const NUMBER = String.raw`\d{1,3}(?:\.\d{1,8})?`;
const SIZE = new RegExp(`^(?:${NUMBER}r?em|clamp\\(${NUMBER}rem, ?${NUMBER}rem \\+ ${NUMBER}vw, ?${NUMBER}rem\\))$`);
const TRACKING = /^(?:0|-?(?:\d(?:\.\d{1,4})?|\.\d{1,4})em)$/;

const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const isIn = (list) => (value) => typeof value === "string" && list.includes(value);
const isBoolean = (value) => typeof value === "boolean";
const isBetween = (min, max) => (value) => typeof value === "number" && value >= min && value <= max;
const isMatch = (pattern) => (value) => typeof value === "string" && pattern.test(value);
const isWeight = (value) => isIn(WEIGHTS)(value) || (Number.isInteger(value) && value >= 100 && value <= 900);
const isStop = (value) => isMatch(HEX)(value) || (typeof value === "string" && value.startsWith("role:") && ROLES.includes(value.slice(5)));
const perMode = (check) => (value) => (isObject(value) ? Object.keys(value).length > 0 && Object.entries(value).every(([key, v]) => TYPE_MODES.includes(key) && check(v)) : check(value));

const ROLE_FIELDS = {
  size: perMode((value) => isIn(STEPS)(value) || isMatch(SIZE)(value)),
  weight: isWeight,
  leading: perMode(isBetween(0.5, 4)),
  tracking: perMode(isMatch(TRACKING)),
  face: perMode(isIn(FACES)),
  case: isIn(["upper", "lower", "capitalize", "none"]),
  italic: isBoolean,
  tnum: isBoolean,
  color: (value) => isIn(ROLES)(value) || isMatch(HEX)(value),
};

/** Walks a value against a plain description of it, collecting one sentence per problem. */
function inspect(errors) {
  const say = (where, problem) => errors.push(`${where}: ${problem}`);
  const shown = (key) => String(key).slice(0, 40);
  return {
    say,
    /** An object with only these keys. Returns whether it is worth looking inside. */
    keys(value, where, allowed, required = []) {
      if (!isObject(value)) return say(where, "should be a group of settings"), false;
      for (const key of Object.keys(value)) if (!allowed.includes(key)) say(`${where}.${shown(key)}`, "is not a known setting");
      for (const key of required) if (!Object.hasOwn(value, key)) say(`${where}.${key}`, "is missing");
      return true;
    },
    /** Every known entry passes the check. */
    each(value, where, allowed, check, expected, required = []) {
      if (!this.keys(value, where, allowed, required)) return;
      for (const key of allowed) if (Object.hasOwn(value, key) && !check(value[key])) say(`${where}.${key}`, expected);
    },
  };
}

function inspectMode(mode, where, look) {
  if (!look.keys(mode, where, ["scheme", "colors", "overrides", "fills"], ["scheme", "colors"])) return;
  if (!["Dark", "Light"].includes(mode.scheme)) look.say(`${where}.scheme`, "should be Dark or Light");
  look.each(mode.colors, `${where}.colors`, ROLES, isMatch(HEX), "should be a colour like #1A2B3C", CORE);
  if (mode.overrides !== undefined) look.each(mode.overrides, `${where}.overrides`, CALCULATED, isMatch(HEX), "should be a colour like #1A2B3C");
  if (mode.fills !== undefined && look.keys(mode.fills, `${where}.fills`, ROLES)) {
    for (const role of ROLES.filter((name) => Object.hasOwn(mode.fills, name))) {
      const fill = mode.fills[role], at = `${where}.fills.${role}`;
      if (!look.keys(fill, at, ["stops", "angle", "space"], ["stops"])) continue;
      if (!Array.isArray(fill.stops) || fill.stops.length < 2 || fill.stops.length > 3 || !fill.stops.every(isStop)) look.say(`${at}.stops`, "should be two or three colours or roles");
      if (fill.angle !== undefined && !isBetween(0, 360)(fill.angle)) look.say(`${at}.angle`, "should be 0 to 360");
      if (fill.space !== undefined && !["oklab", "oklch"].includes(fill.space)) look.say(`${at}.space`, "should be oklab or oklch");
    }
  }
}

function inspectType(type, where, look) {
  if (!look.keys(type, where, ["mode", "scaling", "faces", "fit", "dials", "roles"])) return;
  if (type.mode !== undefined && !isIn(TYPE_MODES)(type.mode)) look.say(`${where}.mode`, `should be ${TYPE_MODES.join(" or ")}`);
  const [min, max] = FontdantTokens.scalingRange;
  if (type.scaling !== undefined && !isBetween(min, max)(type.scaling)) look.say(`${where}.scaling`, `should be a number from ${min} to ${max}`);
  if (type.faces !== undefined) look.each(type.faces, `${where}.faces`, FACES, isIn(Object.keys(FontdantLibrary.fonts)), "is not a font in Fournée's library");
  if (type.fit !== undefined) look.each(type.fit, `${where}.fit`, FACES, isBoolean, "should be true or false");
  if (type.dials !== undefined && look.keys(type.dials, `${where}.dials`, ["steps", "weights"])) {
    if (type.dials.steps !== undefined) look.each(type.dials.steps, `${where}.dials.steps`, STEPS, isMatch(SIZE), "should be a size like 1rem");
    if (type.dials.weights !== undefined) look.each(type.dials.weights, `${where}.dials.weights`, WEIGHTS, isBetween(100, 900), "should be a number from 100 to 900");
  }
  if (type.roles !== undefined && look.keys(type.roles, `${where}.roles`, STYLES)) {
    for (const name of STYLES.filter((style) => Object.hasOwn(type.roles, style))) {
      const at = `${where}.roles.${name}`;
      if (!look.keys(type.roles[name], at, Object.keys(ROLE_FIELDS))) continue;
      for (const [field, check] of Object.entries(ROLE_FIELDS)) {
        if (Object.hasOwn(type.roles[name], field) && !check(type.roles[name][field])) look.say(`${at}.${field}`, "is not an allowed value");
      }
    }
  }
}

/** The known keys, in one order. */
const pick = (source, keys, change = (value) => value) =>
  Object.fromEntries(keys.filter((key) => source && Object.hasOwn(source, key) && source[key] !== undefined).map((key) => [key, change(source[key])]));
const compact = (group) => Object.fromEntries(Object.entries(group).filter(([, value]) => !isObject(value) || Object.keys(value).length));
const upper = (hex) => hex.toUpperCase();

/** The same look always gives the same text. Optional roles are written out, because the panel sends them all back. */
function tidy(input) {
  const mode = ({ scheme, colors, overrides, fills }) =>
    compact({ scheme, colors: pick({ ...FrostingTokens[scheme.toLowerCase()], ...colors }, PICKED, upper), overrides: pick(overrides, CALCULATED, upper), fills: FrostingFills.clean(fills, ROLES) });
  const type = input.fontdant;
  return {
    format: FORMAT,
    name: input.name,
    modes: { dark: mode(input.modes.dark), light: mode(input.modes.light) },
    fontdant: compact({
      ...pick(type, ["mode", "scaling"]),
      faces: pick(type.faces, FACES),
      fit: pick(type.fit, FACES),
      dials: compact({ steps: pick(type.dials?.steps, STEPS), weights: pick(type.dials?.weights, WEIGHTS) }),
      roles: compact(pick(type.roles, STYLES, (role) => pick(role, Object.keys(ROLE_FIELDS)))),
    }),
    standard: input.standard ?? null,
    sprinkles: input.sprinkles ?? true,
  };
}

export function validateLook(input) {
  const fail = (...errors) => ({ ok: false, errors, look: null });
  let source = input;
  try {
    const text = typeof input === "string" ? input : JSON.stringify(input);
    if (typeof text !== "string") return fail("The look is empty.");
    if (new TextEncoder().encode(text).length > MAX_BYTES) return fail("The look is too large.");
    source = JSON.parse(text);
  } catch {
    return fail("The look is not readable JSON.");
  }
  const errors = [], look = inspect(errors);
  if (!look.keys(source, "look", ["format", "name", "modes", "fontdant", "standard", "sprinkles"], ["format", "name", "modes", "fontdant"])) return fail(...errors);
  if (source.format !== FORMAT) look.say("look.format", `should be ${FORMAT}`);
  if (!isMatch(NAME)(source.name)) look.say("look.name", "should be up to 80 letters, numbers, spaces and , . ' & ( ) -");
  if (source.standard != null && !isMatch(/^[a-z0-9-]{2,40}$/)(source.standard)) look.say("look.standard", "is not a standard's name");
  if (source.sprinkles !== undefined && !isBoolean(source.sprinkles)) look.say("look.sprinkles", "should be true or false");
  if (look.keys(source.modes, "look.modes", MODES, MODES)) {
    for (const mode of MODES) if (Object.hasOwn(source.modes, mode)) inspectMode(source.modes[mode], `look.modes.${mode}`, look);
  }
  inspectType(source.fontdant, "look.fontdant", look);
  return errors.length ? fail(...errors) : { ok: true, errors, look: tidy(source) };
}

function valid(input) {
  const { ok, errors, look } = validateLook(input);
  if (!ok) throw new Error(`This look can't be used:\n${errors.join("\n")}`);
  return look;
}

function assertMode(mode) {
  if (!MODES.includes(mode)) throw new Error("The mode should be dark or light.");
}

export const serializeLook = (input) => `${JSON.stringify(valid(input), null, 2)}\n`;

/* ── to and from the panel ── */

const recipeOf = (look, mode) => {
  const { scheme, colors, overrides, fills } = look.modes[mode];
  return MiseApply.clean({ name: look.name, client: look.name, scheme, frosting: { colors, overrides, fills }, fontdant: look.fontdant, standard: look.standard, sprinkles: look.sprinkles });
};

export function modeRecipe(input, mode) {
  assertMode(mode);
  return recipeOf(valid(input), mode);
}

/** Not validated here: what comes back from a browser goes through validateLook next. */
export function withRecipe(input, mode, recipe) {
  assertMode(mode);
  const look = valid(input);
  const { colors, overrides, fills } = recipe?.frosting ?? {};
  return {
    ...look,
    modes: { ...look.modes, [mode]: { scheme: recipe?.scheme, colors, ...(overrides && { overrides }), ...(fills && { fills }) } },
    fontdant: recipe?.fontdant ?? {},
    standard: recipe?.standard ?? null,
    sprinkles: recipe?.sprinkles ?? true,
  };
}

/* ── CSS ── */

/* The site started in Inter, with Google's copy of it. While Inter is the text face, three things stay as they were then:
   Work With Me in the system font, italics slanted by the browser, and letter shapes that ignore the text size. */
const inStartingFace = (look) => FontdantFonts.facesOf(look.fontdant).text === "inter";

const levels = (hex) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));

/** How much of the text colour, laid over the ground, gives this gray, from 0 to 1. Null when none does. */
function shareOfText(gray, ground, text) {
  const reach = text.map((level, i) => level - ground[i]);
  const length = reach.reduce((sum, d) => sum + d * d, 0);
  if (!length) return null;
  const share = reach.reduce((sum, d, i) => sum + d * (gray[i] - ground[i]), 0) / length;
  const fits = gray.every((level, i) => Math.abs(ground[i] + share * reach[i] - level) <= 1);
  return fits && share > 0 && share < 1 ? share : null;
}

const solidQuiet = ([, role, percent, other]) => (other ? `color-mix(in srgb, var(--fr-${role}) ${percent}%, var(--fr-${other}))` : `var(--fr-${role})`);

/* Browsers draw letters in a see-through white heavier than the same letters in a solid gray. The site's quiet text has
   always been see-through, so it is painted that way wherever that gives the look's gray, to within a level, and solid elsewhere.
   A gradient ground has no one colour to work from, so text on it is solid. */
function quietText(colours, fills = {}) {
  return Object.fromEntries(Object.entries(QUIET).map(([name, mix]) => {
    const [ground, role, percent = 100, other = role] = mix;
    const [a, b] = [levels(colours[role]), levels(colours[other])];
    const gray = a.map((level, i) => (level * percent + b[i] * (100 - percent)) / 100);
    const share = fills[ground] ? null : shareOfText(gray, levels(colours[ground]), levels(colours.text));
    return [`--site-${name}`, share === null ? solidQuiet(mix) : `color-mix(in srgb, var(--fr-text) ${Number((share * 100).toFixed(2))}%, transparent)`];
  }));
}

const lines = (values) => Object.entries(values).map(([name, value]) => `  ${name}: ${value};`).join("\n");
const rule = (selector, values) => `${selector} {\n${lines(values)}\n}`;
/* The build's CSS minifier keeps six digits of a number. A line height such as 1.42857143 would become 1.42857, and
   14px text would then sit on a line just under 20px. A sum of two short numbers comes through whole. */
const exactLeading = (text) => text.replace(/(--fd-[a-z-]+-leading: )(\d+\.\d+)(?=;)/g, (whole, name, number) => {
  const value = Number(number), short = Number(value.toPrecision(6)), rest = Number((value - short).toPrecision(3));
  return rest ? `${name}calc(${short} ${rest < 0 ? "-" : "+"} ${Math.abs(rest).toFixed(8)})` : whole;
});
const SELECTOR = { dark: ':root,\n[data-theme="dark"]', light: '[data-theme="light"]' };

export function lookCss(input) {
  const look = valid(input);
  const recipes = Object.fromEntries(MODES.map((mode) => [mode, recipeOf(look, mode)]));
  const filled = ROLES.filter((role) => MODES.some((mode) => recipes[mode].frosting.fills?.[role]));

  const colours = MODES.map((mode) => {
    const shown = KitchenSprinkles.effective(recipes[mode]);
    const values = Object.fromEntries(ROLES.map((role) => [`--fr-${role}`, shown[role]]));
    for (const [name, value] of Object.entries(DERIVED)) values[`--fr-${name}`] = value;
    Object.assign(values, FrostingColor.channelVars(shown, "fr"));
    // A switch for things with a version per ground, such as a logo: "var(--site-if-light) x" is x on a light ground, nothing on a dark one.
    values["--site-if-light"] = FrostingColor.isDark(shown.bg) ? "initial" : "";
    Object.assign(values, quietText(shown, recipes[mode].frosting.fills));
    for (const role of filled) values[`--fr-${role}-fill`] = "none";
    Object.assign(values, FrostingFills.declarations(recipes[mode].frosting.fills ?? {}, "fr"));
    return rule(SELECTOR[mode], values);
  });

  const contrast = MODES.map((mode) => {
    const { colors, fills } = recipes[mode].frosting;
    const { muted } = KitchenSprinkles.plain(colors).colors;
    return rule(SELECTOR[mode], { "--fr-muted": muted, ...quietText({ ...KitchenSprinkles.effective(recipes[mode]), muted }, fills) });
  });
  const flat = filled.length
    ? [`@media (forced-colors: active), (prefers-contrast: more), print {\n${rule(":root,\n[data-theme]", Object.fromEntries(filled.map((role) => [`--fr-${role}-fill`, "none"])))}\n}`]
    : [];

  const starting = inStartingFace(look);
  let type = FontdantEmit.css(look.fontdant, { baseUrl: FONT_BASE, display: "block" });
  if (starting) type = type.replace(/@font-face \{[^}]*\}\n?/g, (face) => (/font-family: "Inter fd-/.test(face) && /font-style: italic/.test(face) ? "" : face));

  return [
    "/* Generated from look.json by look.mjs. Do not edit: npm run look:build */",
    exactLeading(type.trim()),
    rule(":root", {
      "--site-wwm-family": starting ? "system-ui, -apple-system, sans-serif" : "var(--fd-face-text)",
      "--site-optical-sizing": starting ? "none" : "auto",
      // The dark strip's ground, readable from a light page: Work With Me paints it behind its intro.
      "--site-strip-bg": look.modes.dark.colors.bg,
    }),
    ...colours,
    `@media (prefers-contrast: more) {\n${contrast.join("\n")}\n}`,
    ...flat,
    // The panel puts the colours being tried on <html>. Solid grays are worked out from those, so they follow at once.
    rule(':root[style*="--fr-"]', Object.fromEntries(Object.entries(QUIET).map(([name, mix]) => [`--site-${name}`, solidQuiet(mix)]))),
  ].join("\n\n") + "\n";
}

/* ── for the pages ── */

export function htmlAttrs(input, mode) {
  assertMode(mode);
  const type = valid(input).fontdant.mode;
  return { "data-theme": mode, ...(type && type !== FontdantTokens.defaultMode && { "data-fd-mode": type }) };
}

/** Upright files of the faces a page shows. Code is on no page yet, so the mono face waits until it is used. */
export function fontPreloads(input, page) {
  const look = valid(input), faces = FontdantFonts.facesOf(look.fontdant);
  const slots = page === "work-with-me" ? (inStartingFace(look) ? [] : ["text"]) : ["display", "text"];
  return [...new Set(slots.flatMap((slot) => FontdantFonts.faceBlocks(faces[slot], slot, { baseUrl: FONT_BASE }).preloads))];
}

/** What Fournée's own checks find wrong. The page still works: these are for a person to weigh up. */
export function checkLook(input) {
  const look = valid(input);
  const colour = MODES.flatMap((mode) => {
    const { colors, fills } = recipeOf(look, mode).frosting;
    return [...FrostingColor.check(colors), ...FrostingFills.check(colors, fills)]
      .filter((result) => !result.ok)
      .map((result) => ({ mode, id: `${result.role} on ${result.against}`, label: result.label, level: "hard", detail: `${result.ratio}, needs ${result.min}` }));
  });
  const type = FontdantCheck.failures(look.fontdant).map(({ id, label, level, detail }) => ({ mode: "both", id, label, level, detail }));
  return [...colour, ...type];
}
