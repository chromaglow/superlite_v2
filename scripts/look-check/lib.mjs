// Pure comparison logic: no browser, no files. Colours are [r, g, b, a] with
// r, g, b from 0 to 255 kept UNROUNDED and a from 0 to 1.
import { PNG } from "pngjs";

// ── Fixed limits. These are the definition of "the same", not settings. ──
// Turning "white at 70%" (178.5) into a real colour can only land on 178 or 179,
// so half a level is all that rounding can explain. One whole level is a change.
const COLOUR_ROUNDING = 0.5 + 0.02;
// A screenshot pixel is already rounded once on each side, so there it is one level.
const PIXEL_ROUNDING = 1;
// A soft letter edge must land where the browser's own smoothing curve puts it, give
// or take this many levels (each side of the comparison is rounded once or twice).
const CURVE_ROUNDING = 2;
// Positions are stored to 1/100 px; this only absorbs that storage rounding.
const POSITION_ROUNDING = 0.011;

const SIDES = ["top", "right", "bottom", "left"];

/** Paint colour `top` over colour `under`, both with alpha. */
export function over(top, under) {
  const a = top[3] + under[3] * (1 - top[3]);
  if (a === 0) return [0, 0, 0, 0];
  const mix = (i) => (top[i] * top[3] + under[i] * under[3] * (1 - top[3])) / a;
  return [mix(0), mix(1), mix(2), a];
}

export function sameColour(a, b) {
  if (!a || !b) return a === b;
  return [0, 1, 2].every((i) => Math.abs(a[i] - b[i]) <= COLOUR_ROUNDING);
}

const parentKey = (k) => (k.includes(">") ? k.slice(0, k.lastIndexOf(">")) : null);

/**
 * The colours a visitor sees for every visible element: its own colour painted on
 * each ancestor's background in turn, faded by each ancestor's opacity on the way up.
 */
export function effective(snapshot) {
  const byKey = new Map(snapshot.els.map((e) => [e.k, e]));
  const body = byKey.get("html>body:1"), html = byKey.get("html");
  const canvas = over(html?.bg[3] ? html.bg : body?.bg ?? [0, 0, 0, 0], [255, 255, 255, 1]);
  const chains = new Map();
  const chainOf = (k) => {
    if (!chains.has(k)) {
      const e = byKey.get(k), up = parentKey(k);
      chains.set(k, e ? [e, ...(up ? chainOf(up) : [])] : up ? chainOf(up) : []);
    }
    return chains.get(k);
  };
  const out = new Map();
  for (const e of snapshot.els) {
    const chain = chainOf(e.k);
    const fade = chain.reduce((n, x) => n * x.op, 1);
    if (!e.vis || fade === 0) continue;
    const seen = (colour) => {
      let acc = colour;
      for (const x of chain) {
        acc = over(acc, x.bg);
        acc = [acc[0], acc[1], acc[2], acc[3] * x.op];
      }
      return over(acc, canvas).slice(0, 3);
    };
    const clear = [0, 0, 0, 0];
    const eff = { el: e, fade, background: seen(clear) };
    if (e.t) eff.text = seen(e.c);
    if (e.fill) eff.fill = seen(e.fill);
    if (e.stroke) eff.stroke = seen(e.stroke);
    if (e.ol) eff.outline = seen(e.ol.c);
    if (e.td) eff.underline = seen(e.td.c);
    if (e.marker) eff.marker = seen(e.marker.c);
    eff.borders = SIDES.map((_, i) =>
      parseFloat(e.bw[i]) > 0 && !/none|hidden/.test(e.bs[i]) ? seen(e.bc[i]) : null);
    eff.pseudo = (e.pseudo ?? []).map((p) => {
      const fadeIn = (c) => [c[0], c[1], c[2], c[3] * p.op];
      return { ...p, text: seen(fadeIn(over(p.c, p.bg))), background: seen(fadeIn(p.bg)) };
    });
    out.set(e.k, eff);
  }
  return out;
}

const show = (c) => (Array.isArray(c) ? `rgb(${c.map((n) => +n.toFixed(2)).join(", ")})` : String(c ?? "none"));
const near = (a, b) => a.length === b.length && a.every((n, i) => Math.abs(n - b[i]) <= POSITION_ROUNDING);

/** Compare two snapshots of one page state. `diffs` fail the check, `notes` do not. */
export function compareSnapshots(before, after) {
  const A = effective(before), B = effective(after);
  const diffs = [], notes = [];
  for (const name of new Set([...Object.keys(before.page), ...Object.keys(after.page)])) {
    if (before.page[name] !== after.page[name])
      diffs.push({ k: "page", field: name, before: show(before.page[name]), after: show(after.page[name]) });
  }
  for (const [k, a] of A) {
    const b = B.get(k), x = a.el, y = b?.el;
    const where = { k, cls: x.cls, text: x.t.slice(0, 60) };
    if (!b) { diffs.push({ ...where, field: "element", before: "visible", after: "missing or invisible" }); continue; }
    const plain = (field, p, q) => { if (p !== q) diffs.push({ ...where, field, before: show(p), after: show(q) }); };
    const colour = (field, p, q) => { if (!sameColour(p, q)) diffs.push({ ...where, field, before: show(p), after: show(q) }); };
    const note = (field, p, q) => { if (p !== q) notes.push({ ...where, field, before: show(p), after: show(q) }); };

    plain("wording", x.t, y.t);
    plain("link or label", x.attrs ?? "", y.attrs ?? "");
    if (!near(x.r, y.r)) plain("position or size", x.r.join(" "), y.r.join(" "));
    colour("background", a.background, b.background);
    plain("background image", x.bgi, y.bgi);
    plain("shadow", x.sh, y.sh);
    plain("filter", x.flt, y.flt);
    plain("corner radius", x.br, y.br);
    SIDES.forEach((side, i) => {
      const p = a.borders[i], q = b.borders[i];
      if (!p && !q) return;
      if (!p || !q || x.bw[i] !== y.bw[i] || x.bs[i] !== y.bs[i] || !sameColour(p, q))
        diffs.push({ ...where, field: `border ${side}`, before: p ? `${x.bw[i]} ${x.bs[i]} ${show(p)}` : "none", after: q ? `${y.bw[i]} ${y.bs[i]} ${show(q)}` : "none" });
    });
    const line = (o) => (o ? [o.w, o.s, o.o].join(" ") : "none");
    if (line(x.ol) !== line(y.ol) || !sameColour(a.outline, b.outline))
      diffs.push({ ...where, field: "focus outline", before: `${line(x.ol)} ${show(a.outline)}`, after: `${line(y.ol)} ${show(b.outline)}` });
    if (line(x.td) !== line(y.td) || !sameColour(a.underline, b.underline))
      diffs.push({ ...where, field: "underline", before: `${line(x.td)} ${show(a.underline)}`, after: `${line(y.td)} ${show(b.underline)}` });
    colour("fill", a.fill, b.fill);
    colour("stroke", a.stroke, b.stroke);
    plain("stroke width", x.sw, y.sw);
    if (x.media || y.media) {
      if (Math.abs(a.fade - b.fade) > 0.002) plain("picture opacity", a.fade, b.fade);
    }

    const type = [["font size", "fs"], ["font weight", "fw"], ["font style", "fst"], ["line height", "lh"], ["letter spacing", "ls"], ["capitals", "tt"]];
    if (x.t || y.t) {
      colour("text colour", a.text, b.text);
      plain("text shadow", x.ts, y.ts);
      for (const [field, f] of type) plain(field, x[f], y[f]);
      if (x.fonts && y.fonts) plain("font rendered", x.fonts.join(" + "), y.fonts.join(" + "));
      if (x.lines.length !== y.lines.length || x.lines.some((l, i) => !near(l, y.lines[i])))
        plain("line breaks", JSON.stringify(x.lines), JSON.stringify(y.lines));
    } else for (const [field, f] of type) note(`${field} (no text of its own)`, x[f], y[f]);
    if (x.marker || y.marker) {
      colour("list marker colour", a.marker, b.marker);
      plain("list marker", x.marker?.s, y.marker?.s);
    }
    plain("before/after count", a.pseudo.length, b.pseudo.length);
    a.pseudo.forEach((p, i) => {
      const q = b.pseudo[i];
      if (!q) return;
      colour(`${p.which} colour`, p.text, q.text);
      colour(`${p.which} background`, p.background, q.background);
      plain(`${p.which} style`, p.rest, q.rest);
    });
    note("font stack", x.ff, y.ff);
    note("own opacity", x.op, y.op);
    note("own colour", show(x.c), show(y.c));
  }
  for (const [k, b] of B) if (!A.has(k))
    diffs.push({ k, cls: b.el.cls, text: b.el.t.slice(0, 60), field: "element", before: "missing or invisible", after: "visible" });
  return { diffs, notes };
}

/**
 * Text whose paint changed but whose visible colour did not, such as white at 60% that
 * became #999999. The browser smooths letters by how light their own colour is, so their
 * edges move slightly. Each zone says where that text is in the picture and which two
 * paints to expect. Text painted the same way as before gets no zone, so no allowance,
 * and neither does text that failed any other check.
 * `view` is the picture's corner on the page: { scroll: [x, y], clip: { x, y } }.
 */
export function textZones(before, after, diffs, view = {}) {
  const bad = new Set(diffs.map((d) => d.k));
  const A = effective(before), B = effective(after), zones = [];
  const [sx, sy] = view.scroll ?? [0, 0], cx = view.clip?.x ?? 0, cy = view.clip?.y ?? 0;
  const veils = [...A.values()].filter(({ el }) => el.pos === "fixed" && el.bg[3] > 0 && el.r[0] <= 0 && el.r[1] <= 0 && el.r[2] >= (view.width ?? 1e9));
  for (const [k, a] of A) {
    const b = B.get(k);
    if (!a.text || !b?.text || bad.has(k)) continue;
    const paint = { before: { c: a.el.c, fade: a.fade }, after: { c: b.el.c, fade: b.fade }, bg: a.background };
    if (JSON.stringify(paint.before) === JSON.stringify(paint.after)) continue;
    // Text under a see-through cover, such as the lightbox backdrop, is seen through it.
    const through = (colour) => veils.reduce((c, v) => (k.startsWith(v.el.k) ? c : over([v.el.bg[0], v.el.bg[1], v.el.bg[2], v.el.bg[3] * v.fade], [...c, 1]).slice(0, 3)), colour);
    const dx = (a.el.fx ? 0 : sx) + cx, dy = (a.el.fx ? 0 : sy) + cy;
    for (const [x, y, w, h] of a.el.lines)
      zones.push({ rect: [x - dx, y - dy, x - dx + w, y - dy + h], text: through(a.text), bg: through(a.background), paint });
  }
  return zones;
}

/** How much ink a pixel holds, 0 to 1, or null if it is not a blend of this text and background. */
function ink(p, i, zone) {
  let dot = 0, len = 0;
  for (let c = 0; c < 3; c++) { const d = zone.text[c] - zone.bg[c]; dot += (p[i + c] - zone.bg[c]) * d; len += d * d; }
  if (!len) return null;
  const t = dot / len;
  for (let c = 0; c < 3; c++)
    if (Math.abs(p[i + c] - (zone.bg[c] + t * (zone.text[c] - zone.bg[c]))) > PIXEL_ROUNDING + 0.5) return null;
  return t;
}

/** Learn how smoothing differs between two paints from pictures of the same sample text. */
export function learnCurve(before, after, zone) {
  const a = PNG.sync.read(before), b = PNG.sync.read(after), at = new Map();
  for (let i = 0; i < a.data.length; i += 4) {
    const p = ink(a.data, i, zone), q = ink(b.data, i, zone);
    if (p === null || q === null) continue;
    const key = Math.round(p * 255);
    if (!at.has(key)) at.set(key, []);
    at.get(key).push(q);
  }
  return [...at].sort((x, y) => x[0] - y[0]).map(([p, q]) => [p / 255, q.sort((x, y) => x - y)[q.length >> 1]]);
}

function follow(curve, p) {
  let i = curve.findIndex((c) => c[0] >= p);
  if (i === 0) return curve[0][1];
  if (i < 0) return curve.at(-1)[1];
  const [x0, y0] = curve[i - 1], [x1, y1] = curve[i];
  return y0 + ((p - x0) / (x1 - x0)) * (y1 - y0);
}

/** Is this change exactly what the smoothing curve predicts? */
function isSmoothing(p, q, zone) {
  if (p === null || q === null || !zone.curve?.length) return false;
  const slack = CURVE_ROUNDING / Math.max(...[0, 1, 2].map((c) => Math.abs(zone.text[c] - zone.bg[c])));
  if (Math.abs(q - follow(zone.curve, p)) <= slack) return true;
  // Where two letters touch, each is smoothed on its own and then they are stacked.
  for (let first = 0.02; first < p; first += 0.02) {
    const second = 1 - (1 - p) / (1 - first);
    if (Math.abs(q - (1 - (1 - follow(zone.curve, first)) * (1 - follow(zone.curve, second)))) <= slack) return true;
  }
  return false;
}

/** Compare two PNG buffers. Returns the count of real differences and a diff image. */
export function comparePixels(before, after, zones = []) {
  if (Buffer.compare(before, after) === 0) return { count: 0, smoothing: 0, sizeChanged: false };
  const a = PNG.sync.read(before), b = PNG.sync.read(after);
  const w = Math.max(a.width, b.width), h = Math.max(a.height, b.height);
  const sizeChanged = a.width !== b.width || a.height !== b.height;
  const diff = new PNG({ width: w, height: h });
  let count = 0, smoothing = 0, maxLevel = 0, box = null;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const o = (y * w + x) * 4;
    diff.data[o + 3] = 255;
    const inA = x < a.width && y < a.height, inB = x < b.width && y < b.height;
    let bad = !(inA && inB);
    if (!bad) {
      const i = (y * a.width + x) * 4, j = (y * b.width + x) * 4;
      const level = Math.max(...[0, 1, 2].map((c) => Math.abs(a.data[i + c] - b.data[j + c])));
      const dim = Math.round((a.data[i] + a.data[i + 1] + a.data[i + 2]) / 12);
      diff.data[o] = diff.data[o + 1] = diff.data[o + 2] = dim;
      if (level > PIXEL_ROUNDING) {
        const soft = zones.some((z) => {
          if (x < z.rect[0] - 1 || x > z.rect[2] + 1 || y < z.rect[1] - 1 || y > z.rect[3] + 1) return false;
          return isSmoothing(ink(a.data, i, z), ink(b.data, j, z), z);
        });
        if (soft) smoothing++; else { bad = true; maxLevel = Math.max(maxLevel, level); }
      }
    }
    if (bad) {
      count++;
      diff.data[o] = 255; diff.data[o + 1] = 0; diff.data[o + 2] = 80;
      box = box ? [Math.min(box[0], x), Math.min(box[1], y), Math.max(box[2], x), Math.max(box[3], y)] : [x, y, x, y];
    }
  }
  return { count, smoothing, maxLevel, box, sizeChanged, diff: count ? PNG.sync.write(diff) : undefined };
}
