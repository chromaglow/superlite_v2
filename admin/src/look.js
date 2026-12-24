// The one place in the Worker that knows the look's format (docs/look-format.md). The rules and the CSS come
// from the same module the site itself is built with.
import { LOOK_FILES, lookCss, serializeLook, validateLook } from '../../src/theme/look.mjs';
import { cssProblem } from './css-check.js';

export const LOOK_FILE = 'src/theme/look.json';
export const CSS_FILE = 'src/theme/look.css';
if (LOOK_FILES.recipe !== LOOK_FILE || LOOK_FILES.css !== CSS_FILE) throw new Error('The look files moved: check docs/look-format.md before changing these two paths.');

/** @returns {{ look: object, json: string, css: string } | { problem: string }} */
export function makeLook(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return { problem: 'it is not a look.' };
  const { ok, errors, look } = validateLook(input);
  if (!ok) return { problem: errors.slice(0, 5).join(' ') || 'it is not a look.' };
  const css = lookCss(look);
  const problem = cssProblem(css);
  return problem ? { problem } : { look, json: serializeLook(look), css };
}
