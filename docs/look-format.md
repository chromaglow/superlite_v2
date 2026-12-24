# The look: files, format and how to use them

The site's colours and type come from one saved look. Pages name roles, never colours or fonts.

## The two files

| File | What it is |
|---|---|
| `src/theme/look.json` | The recipe. The only place a colour or type choice is kept |
| `src/theme/look.css` | Generated from it. Never edited by hand |

**Publish writes these two and nothing else, together, in one commit.** The paths are exported as `LOOK_FILES.recipe` and `LOOK_FILES.css`.

## The module

`src/theme/look.mjs` does everything. It is plain JavaScript with no file access, no Node APIs and no network, so the site build, the tests and the admin Worker run the same code. It imports Fournée's engine from `src/theme/fournee/mise.mjs`, so a bundler picks that up by itself.

| Export | What it does |
|---|---|
| `LOOK_FILES` | `{ recipe, css }`, the two repo paths |
| `validateLook(input)` | `{ ok, errors, look }`. `input` is an object or JSON text. `errors` is a list of plain sentences. `look` is the tidied look when `ok`, otherwise `null` |
| `lookCss(look)` | The full text of `look.css`. Throws if the look is not valid |
| `serializeLook(look)` | The exact text of `look.json`. Throws if the look is not valid |
| `modeRecipe(look, mode)` | A standard Fournée recipe for one mode, to open in the panel |
| `withRecipe(look, mode, recipe)` | A new look with the panel's `steps.recipe()` put into one mode. Colours change in that mode only; type, spec and Sprinkles are shared, so they change for both |
| `checkLook(look)` | Fournée's readability and type checks: `[{ mode, id, label, level, detail }]`, failures only. They warn, they do not block |
| `htmlAttrs(look, mode)` | The attributes a page's `<html>` needs |
| `fontPreloads(look, page?)` | The font files to preload. `page` is `'work-with-me'` or left out |

`mode` is `'dark'` or `'light'`.

## The recipe

Shortened: each mode shows only two of its colours. The full one is `src/theme/look.json`.

```json
{
  "format": "ezrashively-look/1",
  "name": "Black and white",
  "modes": {
    "dark":  { "scheme": "Dark",  "colors": { "bg": "#000000", "text": "#FFFFFF" } },
    "light": { "scheme": "Light", "colors": { "bg": "#FFFFFF", "text": "#000000" } }
  },
  "fontdant": { "faces": { "display": "inter", "text": "inter", "mono": "jetbrains-mono" } },
  "standard": null,
  "sprinkles": true
}
```

- **A Fournée recipe holds one set of colours, and this site needs two.** So this file holds both, and `modeRecipe` hands out a normal Fournée recipe for either.
- `dark` is the main site and the top strip of Work With Me. `light` is the rest of Work With Me. They are names of places: a look may put light colours in `dark`.
- `colors` needs the eleven core roles: `bg surface border text muted accent accent-text button button-text progress-fill progress-track`. Status, series and tag roles are optional; Fournée's are filled in and saved.
- A mode may also have `overrides` (calculated roles pinned by hand) and `fills` (gradients), as in Fournée.
- Calculated roles, such as `text-secondary`, are accepted in `colors` because the panel includes them, then dropped and worked out again.
- `fontdant` may have `mode`, `scaling`, `faces`, `fit`, `dials` and `roles`. Faces must be in Fournée's library. Added fonts and extension roles are refused.

## What validation refuses

It refuses, it does not repair. An unknown key anywhere, or a value that is not exactly a `#RRGGBB` colour, a known name, or a plain number or size, is an error. No text from the recipe other than those reaches the CSS: the look's name is not written into it. The name is up to 80 letters, numbers, spaces and simple punctuation, because the file is public. The input may be at most 64 KB.

An error can repeat part of an unknown key, so show errors as text, never as HTML.

## Publishing, step by step

1. Take the look the page was opened with, and the panel's `steps.recipe()` for the mode being edited. In Fournée 1.8.1 that leaves out calculated roles the person pinned by hand, so set `recipe.frosting.overrides = steps.frosting().draft().overrides` first.
2. `withRecipe(look, mode, recipe)`, then `validateLook(...)`. Stop on errors and show them.
3. Write `serializeLook(look)` to `LOOK_FILES.recipe` and `lookCss(look)` to `LOOK_FILES.css` in one commit. Never take CSS from the browser.

The same look always gives the same bytes. `npm run look:check` fails if `look.css` does not match `look.json`.

## Previewing a look on a page

Add `<style>` with `lookCss(look)` at the end of `<head>`, and set `htmlAttrs(look, mode)` on `<html>`. It replaces the built look completely, both modes.

While someone drags a colour, the panel sets `--fr-*` on `<html>`. The page's own mode follows live. Quiet text turns solid for as long as `<html>` has any `--fr-*` in its `style`, so it follows every change at once and the preview has nothing to do. The panel sets them as soon as it opens, so **while the panel is open, quiet letters look slightly thinner than they will when published**. The shade is the same. The dark strip on Work With Me belongs to the other mode, so it does not move, which is right.

## The CSS

- Dark colours are on `:root` and `[data-theme="dark"]`, light ones on `[data-theme="light"]`. The mode is set in the page. The visitor's system setting is never read.
- **A strip in the other mode:** put `data-theme="dark"` on it, and paint its own `background` and `color`, because an inherited `color` is already worked out.
- **Things with a version per ground, such as a logo:** each mode sets `--site-if-light`. `var(--site-if-light) x` is `x` on a light background and nothing on a dark one. The Army of Me logo in `about.astro` is the example. It comes with `lookCss`, so a preview must repaint that after a background change; `--fr-*` alone does not move it.
- **Quiet text is see-through.** Browsers draw letters in see-through white heavier than in the matching solid gray, and the site's quiet text has always been see-through. So for each mode `lookCss` works out how much of the text colour over the background gives the look's gray, to within one level of 255: `#999999` on black becomes white at 60%. If no amount gives that gray (a tinted one, or a gradient background), the text gets the solid colour.
  - The roles (`--fr-muted` and the rest) stay solid, for borders, fills, icons and Work With Me. Only `--site-text-*` and `--site-panel-text-*` are see-through, and they are for words, with any underline or icon that takes the words' colour.
  - Where two letters touch, the shared pixel is a little brighter than when the whole word was dimmed.
- `color-scheme` is not set, because the site has none today and it would change scrollbars and focus rings.
- Visitors who ask their system for more contrast get Fournée's slightly stronger quiet gray.

## The hand-written part

`src/theme/site.css` holds what is calculated from the roles (`--site-*`), apart from quiet text, which `look.mjs` works out. `src/styles/work-with-me.css` holds that page's own type sizes. Publish never touches either.

**While the text face is Inter, three things stay as they were before Fournée:** Work With Me uses the system font, italics are slanted by the browser, and letter shapes ignore the text size. Choose any other text face and all three follow it.

## Using it in a page

| Page | Styles | In the page |
|---|---|---|
| With the shared layout | `src/styles/global.css` | `<html {...htmlAttrs(look, "dark")}>`, and `<FontPreloads />` in `<head>` |
| Work With Me | `src/styles/work-with-me.css` | `<html data-page="work-with-me" {...htmlAttrs(look, "light")}>`, and `<FontPreloads page="work-with-me" />` in `<head>` |

- `look` is `import look from "../theme/look.json"`. `FontPreloads` is `src/theme/FontPreloads.astro`.
- **Colour:** `text-muted hover:text-text`, `bg-surface`, `border-border`, `text-site-text-soft`. Every role and `--site-*` variable the site uses has a Tailwind name in `global.css`. For words, use these classes rather than `color: var(--fr-muted)`, which is always solid.
- **Type:** Fontdant's classes, such as `fd-body`. Tailwind's `font-medium`, `font-semibold` and `font-bold` follow the look's weights and can adjust one.
- **Focus rings:** a quiet link that used `opacity-60` gets `site-dim-ring`. For another strength, set `--site-ring`. The variants are explained in `site.css`.
- **Gradients:** a look may have one. To show it, paint `background-image: var(--fr-bg-fill, none)` with the colour.

## The panel and the fonts

- **Panel:** `src/theme/panel/`. The site never imports it, so it is not in the build. Load it with `FourneePanel.load()` from `load-panel.js`. `FOURNEE_VERSION` is beside it.
- **Fonts:** `public/fonts/library/<font>/`, all of Fournée's library, so any face can be published. Served at `/fonts/library`, which is the panel's `baseUrl`. A visitor downloads only the faces in use.

## Commands

| Command | What it does |
|---|---|
| `npm run look:build` | Writes `look.css` from `look.json` |
| `npm run look:check` | Validates the look, compares the two files, lists readability warnings |
| `npm run look:test` | Runs the tests, then measures every shade and type setting in a browser (needs `scripts/look-check` installed) |
| `npm run look:loud` | Puts the loud test look (`src/theme/test/loud.json`) on a copy of `dist`, in `.astro/dist-loud`. Never publish it |
| `npm run theme:update` | Copies a newer Fournée in from a checkout beside this repo |
