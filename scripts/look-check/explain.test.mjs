import assert from "node:assert/strict";
import { test } from "node:test";
import { fitsTouchingLetters } from "./explain.mjs";

const gray = (level) => [level, level, level].map(Math.round);
const touching = (p, q, s) => [gray(255 * s * (p + q - p * q)), gray(255 * s * (p + q - s * p * q))];

test("two touching letters are explained, whatever share of the pixel each covers", () => {
  for (const s of [0.5, 0.6, 0.8]) for (const [p, q] of [[0.5, 0.5], [0.3, 0.7], [0.6, 0.6]]) assert.ok(fitsTouchingLetters(...touching(p, q, s)), `${s} ${p} ${q}`);
});

test("a darker, coloured or much brighter pixel is not", () => {
  assert.ok(!fitsTouchingLetters(gray(146), gray(141)));
  assert.ok(!fitsTouchingLetters([90, 90, 90], [95, 90, 90]));
  assert.ok(!fitsTouchingLetters(gray(60), gray(80)));
});

test("ink where there was plain background, or beyond the brightest quiet text, is not", () => {
  assert.ok(!fitsTouchingLetters(gray(0), gray(5)));
  assert.ok(!fitsTouchingLetters(gray(230), gray(240)));
});
