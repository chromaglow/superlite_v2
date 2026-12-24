// A second pair of eyes on the finished stylesheet, separate from the recipe rules: if a value ever slips past
// those, nothing that could load, run or hide something reaches the live site.

const FONT_FILE = /^\/fonts\/library\/[a-z0-9-]+\/[A-Za-z0-9._-]+\.woff2$/;
const AT_RULES = new Set(['font-face', 'media']);

/** @returns {string | null} what is wrong, in plain words */
export function cssProblem(css) {
  if (typeof css !== 'string' || !css.trim()) return 'its stylesheet came out empty.';
  if (css.length > 256 * 1024) return 'its stylesheet came out too big.';
  const code = css.replace(/\/\*[\s\S]*?\*\//g, ' ');
  if (/[^\t\n\r\x20-\x7e]/.test(code) || /[<\\`]/.test(code) || code.includes('/*')) return 'its stylesheet has characters that do not belong there.';
  for (const [, name] of code.matchAll(/@([a-z-]+)/gi)) {
    if (!AT_RULES.has(name.toLowerCase())) return 'its stylesheet has a rule that does not belong there.';
  }
  // Every url( must be one of the site's own font files.
  const urls = [...code.matchAll(/url\(\s*(["']?)([^"')]*)\1\s*\)/gi)];
  if (urls.length !== (code.match(/url\s*\(/gi) ?? []).length || urls.some(([, , file]) => !FONT_FILE.test(file))) {
    return 'its stylesheet points at a file that is not one of the site’s fonts.';
  }
  if (/(image-set|expression|element|paint|src)\s*\(|javascript:|https?:|behavior\s*:|-moz-binding/i.test(code)) return 'its stylesheet has a value that does not belong there.';
  let depth = 0;
  for (const c of code) {
    if (c === '{') depth += 1;
    if (c === '}') depth -= 1;
    if (depth < 0 || depth > 2) return 'its stylesheet is not closed properly.';
  }
  return depth === 0 ? null : 'its stylesheet is not closed properly.';
}
