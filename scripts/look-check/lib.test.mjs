import test from "node:test";
import assert from "node:assert/strict";
import { PNG } from "pngjs";
import { effective, sameColour, compareSnapshots, comparePixels, learnCurve, textZones } from "./lib.mjs";

const BLACK = [0, 0, 0, 1], WHITE = [255, 255, 255, 1], CLEAR = [0, 0, 0, 0];
const grey = (n) => [n, n, n, 1];

function el(k, over = {}) {
  return {
    k, tag: k.split(">").pop().split(":")[0], cls: "", vis: true, t: "", r: [0, 0, 100, 20], op: 1,
    c: WHITE, bg: CLEAR, bgi: "none", bw: [0, 0, 0, 0], bs: ["none", "none", "none", "none"],
    bc: [WHITE, WHITE, WHITE, WHITE], br: "0px", ol: null, td: null, ff: "Inter", fs: "16px",
    fw: "400", fst: "normal", lh: "24px", ls: "normal", tt: "none", lines: [], fonts: ["Inter"], ...over,
  };
}
const snap = (...els) => ({ page: {}, els: [el("html", { bg: BLACK }), ...els] });
const text = (over) => el("html>p:1", { t: "Hello", lines: [[0, 0, 40, 20]], ...over });
const fields = (a, b) => compareSnapshots(a, b).diffs.map((d) => d.field);

test("white at 60% opacity on black is #999999", () => {
  const s = snap(text({ op: 0.6 }));
  assert.deepEqual(effective(s).get("html>p:1").text.map(Math.round), [153, 153, 153]);
});

test("opacity on several ancestors multiplies, over the nearest background", () => {
  const s = snap(el("html>div:1", { op: 0.5, bg: [200, 0, 0, 1] }), el("html>div:1>p:1", { t: "x", op: 0.5 }));
  // text: half white, half red inside the group; the group is then halved over black
  assert.deepEqual(effective(s).get("html>div:1>p:1").text, [113.75, 63.75, 63.75]);
});

test("moving from opacity to the matching real colour is not a difference", () => {
  assert.deepEqual(fields(snap(text({ op: 0.6 })), snap(text({ c: grey(153) }))), []);
  assert.deepEqual(fields(snap(text({ op: 0.7 })), snap(text({ c: grey(179) }))), []); // 178.5 rounds either way
  assert.deepEqual(fields(snap(text({ op: 0.7 })), snap(text({ c: grey(178) }))), []);
});

test("a change of one level is a difference", () => {
  assert.equal(sameColour(grey(153), grey(154)), false);
  assert.deepEqual(fields(snap(text({ op: 0.6 })), snap(text({ c: grey(154) }))), ["text colour"]);
  assert.deepEqual(fields(snap(text()), snap(text({ bg: grey(1) }))).includes("background"), true);
});

test("type changes are caught", () => {
  assert.deepEqual(fields(snap(text()), snap(text({ fs: "17px" }))), ["font size"]);
  assert.deepEqual(fields(snap(text()), snap(text({ fonts: ["Arial"] }))), ["font rendered"]);
  assert.deepEqual(fields(snap(text()), snap(text({ lines: [[0, 0, 30, 20], [0, 20, 10, 20]] }))), ["line breaks"]);
});

test("font stack and raw colour changes with the same result are notes", () => {
  const r = compareSnapshots(snap(text({ op: 0.6 })), snap(text({ c: grey(153), ff: "Inter Variable" })));
  assert.equal(r.diffs.length, 0);
  assert.ok(r.notes.some((n) => n.field === "font stack"));
});

test("a colour nobody sees is not a difference, a missing element is", () => {
  assert.deepEqual(fields(snap(el("html>div:1")), snap(el("html>div:1", { c: grey(3) }))), []);
  assert.deepEqual(fields(snap(text()), snap()), ["element"]);
  assert.deepEqual(fields(snap(text()), snap(text({ op: 0 }))), ["element"]);
});

test("borders, outlines, icons and pictures are checked", () => {
  const b = { bw: [1, 0, 0, 0], bs: ["solid", "none", "none", "none"] };
  assert.deepEqual(fields(snap(text(b)), snap(text({ ...b, bc: [grey(254), WHITE, WHITE, WHITE] }))), ["border top"]);
  assert.deepEqual(fields(snap(text()), snap(text({ ol: { w: "2px", s: "solid", o: "0px", c: WHITE } }))), ["focus outline"]);
  const svg = (o) => el("html>path:1", { fill: WHITE, ...o });
  assert.deepEqual(fields(snap(svg({ op: 0.5 })), snap(svg({ op: 0.4 }))), ["fill"]);
  const img = (o) => el("html>img:1", { media: true, ...o });
  assert.deepEqual(fields(snap(img()), snap(img({ op: 0.6 }))), ["picture opacity"]);
});

test("page-level settings are checked", () => {
  const a = snap(text()), b = snap(text());
  a.page = { scheme: "normal" }; b.page = { scheme: "dark" };
  assert.deepEqual(fields(a, b), ["scheme"]);
});

function png(w, h, at) {
  const p = new PNG({ width: w, height: h });
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const v = at(x, y), i = (y * w + x) * 4;
    p.data[i] = p.data[i + 1] = p.data[i + 2] = v; p.data[i + 3] = 255;
  }
  return PNG.sync.write(p);
}
// A made-up smoothing curve: ink of 0.5 becomes 0.4, and the ends stay put.
const curve = [[0, 0], [0.5, 0.4], [1, 1]];
const zone = [{ rect: [0, 0, 10, 10], text: [200, 200, 200], bg: [0, 0, 0], curve }];

test("pixels: one level passes, two levels fail", () => {
  const a = png(10, 10, () => 100);
  assert.equal(comparePixels(a, png(10, 10, () => 101), []).count, 0);
  assert.equal(comparePixels(a, png(10, 10, () => 102), []).count, 100);
});

test("pixels: a letter edge passes only where the curve puts it", () => {
  const a = png(20, 10, () => 100), line = (at, v) => png(20, 10, (x) => (x === at ? v : 100));
  assert.equal(comparePixels(a, line(5, 80), zone).count, 0);
  assert.equal(comparePixels(a, line(5, 80), zone).smoothing, 10);
  assert.equal(comparePixels(a, line(5, 88), zone).count, 10); // smoothed too little
  assert.equal(comparePixels(a, line(5, 120), zone).count, 10); // the wrong way
  assert.equal(comparePixels(a, line(15, 80), zone).count, 10); // outside the text
});

test("pixels: solid ink and plain background get no allowance", () => {
  assert.equal(comparePixels(png(10, 10, () => 200), png(10, 10, () => 203), zone).count, 100);
  assert.equal(comparePixels(png(10, 10, () => 0), png(10, 10, () => 4), zone).count, 100);
});

test("pixels: a different size is a difference", () => {
  const r = comparePixels(png(10, 10, () => 0), png(10, 12, () => 0), []);
  assert.equal(r.sizeChanged, true);
  assert.equal(r.count, 20);
});

test("a smoothing curve is learned from two pictures of the same text", () => {
  const got = learnCurve(png(3, 1, (x) => x * 100), png(3, 1, (x) => [0, 80, 200][x]), zone[0]);
  assert.deepEqual(got.map(([, q]) => q), [0, 0.4, 1]);
});

test("only text whose paint changed, and nothing else about it, gets a zone", () => {
  const faded = snap(text({ op: 0.6 })), real = snap(text({ c: grey(153) }));
  assert.equal(textZones(faded, faded, []).length, 0);
  assert.equal(textZones(faded, real, [{ k: "html>p:1" }]).length, 0);
  const [z] = textZones(faded, real, [], { scroll: [0, 5], clip: { x: 2, y: 1 } });
  assert.deepEqual(z.rect, [-2, -6, 38, 14]);
});
