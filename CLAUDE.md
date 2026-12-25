# superlite_v2 — Claude Context

## Project

Personal site for Ezra Shively Stjärna. A consulting/portfolio page built in Astro, deployed to GitHub Pages at https://ezrashively.com (the site root, since 2026-06-10).

Design principle: **Great design is invisible.**

---

## Status

Read `docs/NOW.md` first: where things stand and what is next. `HANDOFF.md` is out of date.

As of 2026-12-24:

- The rebuild on Fournee is **live**: `main` holds it, and a push to `main` publishes the site.
- The private admin page is online at `admin.ezrashively.com`. It publishes to `main`.
- `/work-with-me` is part of this repo's GitHub Pages build like every other page. `collab-deploy/` is an old separate copy that the build does not use.

---

## The look: colour and type

Colour and type come **only** from `src/theme/look.json`, through roles. Never type a colour, font or font size into a page. Pages name roles (`text-muted`, `bg-surface`, `fd-body`) or the `--site-*` variables. The full format and rules are in `docs/look-format.md`; what each old value became is in `docs/look-audit.md`.

| File | What it is |
|---|---|
| `src/theme/look.json` | The recipe: a `dark` set of colours (main site and the Work With Me name strip), a `light` set (the rest of Work With Me) and shared type |
| `src/theme/look.css` | Generated from the recipe. Never edit it |
| `src/theme/site.css` | Hand-written shades worked out from roles |
| `src/styles/work-with-me.css` | Work With Me's own text sizes. Single size steps in the recipe do not move them |
| `src/theme/fournee/`, `src/theme/panel/`, `public/fonts/library/` | Copies of Fournee. Never edit them |

Outside the recipe on purpose: logos, photos, the tab icon and the name drawing's shapes.

### Change it

1. Edit `src/theme/look.json`.
2. `npm run look:build` (writes `look.css`).
3. `npm run look:check` (stops if the two files disagree or the recipe is not valid; readability warnings only warn).
4. `npm run look:test` (needs `npm install` in `scripts/look-check` once).
5. `npm run build`.
6. Commit `look.json` and `look.css` together.

`npm run look:loud` puts a deliberately wild look on a copy of `dist`, to spot anything that does not follow the recipe. Never publish it.

To upgrade Fournee: `npm run theme:update` (copies from a Fournee checkout beside this repo), then check, test and build as above, and redeploy the admin.

Build output stays inside the repo (or use a separate worktree). Building to a folder outside the repo moves the contents of `.astro/` away.

### The admin page

`admin/` is a private Cloudflare Worker for `admin.ezrashively.com`, behind a login for the owner only. It shows the site with the Fournee panel, keeps a draft, publishes `look.json` and `look.css` in one commit, and lists earlier looks. Setup and use: `admin/README.md`.

- **Publish changes the live site.** `GITHUB_BRANCH` in `admin/wrangler.jsonc` is `main`, so each publish is a commit on `main`. Pull before you work.
- **To practise without touching the site,** set it to another branch and pack a copy of the site: see `admin/README.md`.
- **After any change in `src/theme`, deploy the admin again.** It carries its own copy of the code that makes the style sheet. An old copy writes an old style sheet, and the build's "Check the look" step then fails.

### The look check

`scripts/look-check/` compares a new build with a saved record of an old one, page by page. Details: its `README.md`.

```
npm run build
node scripts/look-check/compare.mjs --dist dist
```

- The first record (`scripts/look-check/baseline/`) is the old site at `e5a2b8b`. Since the approved word changes were merged, it reports thousands of differences that are only new words.
- The record to judge the look by is the old site with the new words (`5ab3164`), kept in `scripts/look-check/reports/baseline-post-fixes`. Name it with `LOOK_BASELINE`:

```
LOOK_BASELINE=scripts/look-check/reports/baseline-post-fixes node scripts/look-check/compare.mjs --dist dist
```

- **Expected result: DIFFERENT**, with no difference in words, colour, position or type, and about 1037 recorded picture pixels in the see-through gray letters. Nearly all are where two letters touch; 4 are unexplained. **Never loosen the check to make it pass.** Anything beyond those pixels is a real difference.
- Both records live only on the computer that made them (git ignores them).
- `node scripts/look-check/side-by-side.mjs --old <old build> --new <new build>` makes the owner's side by side page.

---

## Personal project

This is the owner's personal project. The task tracker stays local (sync off, no organisation remote). Nothing from it is shared with any organisation, and no organisation service (chat, issue tracker, drive, registry, dashboard) is used. The repo is public: no email addresses, account ids, tokens or local folder paths in new files or commit messages.

---

## Design Reference

`ezra-site-mockup.html` is the old mockup of `/work-with-me`. Its words, colours and sizes are out of date: `src/` is the reference. Do not restore anything from it without discussion.

Key design decisions that still hold:
- The name strip is dark and the content below it is light, with a `1px` divider between
- Content column: `max-width: 680px`, centered
- No nav bar on this page — the name SVG IS the header. It uses its own layout, not `Layout.astro`
- No em dashes anywhere in copy — use colons, commas, or split into sentences instead
- Sentence breaks in service descriptions are intentional `<br>` tags, not browser wrapping
- `text-wrap: pretty` on body copy to prevent orphan words

### Colors and typography
See "The look" above. The name is Format 1452 drawn as SVG paths (not a font dependency). While the look's text face is Inter, Work With Me uses the system font.

### SVG Name Animation Rules (do not break these)
- All `<path>` elements have `opacity="0"` as an SVG attribute — prevents flash on load
- Flicker uses `setAttribute('opacity')`, NOT `el.style.opacity` — SVG paths require attribute, not CSS
- The `requestAnimationFrame` double-frame delay before intro starts must stay — removing it causes transitions to fire before reset paints
- Flicker `DEPTH` is `80` — this is the correct production value, do not change it

### SVG Name — Letter Spacing (matches codex share.html)
- `viewBox` is `-21.2 0 636.0 66.462` (expanded from original `0 0 593.557 66.462` to accommodate outward letter spread)
- Each `<path>` has a `transform="translate(dx, 0)"` that shifts it outward from center (x=296.8); formula: `(formPos[letter] - 296.8) × 0.075`
- CSS width: `width: min(557px, 88vw)` — matches codex share page exactly; do not change to a `max-width` pattern
- Do not remove or recalculate the translate values — they are locked to match share.html

---

**Where the two sections above no longer match the page** (they are locked, so they are kept as written until the owner says otherwise): `src/pages/work-with-me.astro` now has `viewBox="-21.2 0 620.07 66.462"` and `width: min(543px, 85.8vw)`, and it has no dot flicker and no `DEPTH` setting. The page is what is right; do not change it to match the old numbers.

---

## Approved Copy (site overhaul, December 23, 2026)

The approved wording is whatever is in `src/config.ts`. It was agreed line by line with Ezra, so do not reword it without his explicit yes. The older "locked copy" that used to be listed here is retired; do not restore it from history or from `ezra-site-mockup.html`.

The reasoning behind it (voice, facts, numbers, what was cut and why) is in `Web presence guide.md` in Ezra's `Resume project` folder, next to this repo on his computer. Read it before writing anything new.

### /work-with-me, in order
1. Label "Work With Me", principle "Great design is invisible.", the two-day-delay story, background, four method lines
2. Services (3): AI adoption, Operations, Design research
3. Phone, then Home / About / Resume links

### Other pages
- Thinking: "Writing on AI, trust and change." Essays live in full on Substack; `blogPageContent.essays` in `src/config.ts` makes the cards that link out. Pictures go in `src/assets/thinking/`.
- The Lab: "Things I build to find out." Builds are posts with `type: "project"`.
- Browser tab icon: the Army of Me mark on a dark square (`public/favicon.svg`, `public/apple-touch-icon.png`). If the icon changes, raise the `?v=` number in both places it is linked.

---

## Technical Rules

- **All page content** lives in `src/config.ts` exports — never hardcoded in `.astro` files
- **Types** in `src/types/config.ts` — follow existing patterns (`AboutPageContent`, `ResumeItem`)
- **Base path** is `/` (none). The site moved to ezrashively.com on 2026-06-10; never add `/superlite_v2/` to URLs or asset references
- **Deploy**: a push to `main` publishes the site through GitHub Actions. Run `npm run build` first. Pushing any other branch publishes nothing. Vercel is NOT connected.
- **Install** with `npm install`; `npm ci` fails on the current lock file
- **Layout.astro** wraps all existing pages — `/work-with-me` uses its own standalone layout (no Layout.astro, no nav bar by design)
- `WorkWithMePageContent` type uses `opening: string[]` (array of beats) and `services: ServiceItem[]`

---

## What NOT to Change Without Discussion

- The `opacity="0"` attributes on SVG paths in the name animation
- The flicker mechanism (`setAttribute` not `style.opacity`)
- The approved copy — any wording changes need explicit approval
- The service order: AI adoption → Operations → Design research

## Updating Fournee

This app carries a copy of Fournee (colour, type and the settings panel) in `src/theme/fournee/`, `src/theme/panel/`. Never edit those files: change Fournee, then update.

- **Update:** `npm run theme:update` (named in `package.json` under `fournee`).
- **Test after updating:** `npm run look:check && npm run look:test`.
- **Easiest:** from the Fournee checkout run `node scripts/upgrade-apps.mjs` and pick this app. It updates on a new branch in a temp worktree, runs the tests and commits; it never pushes.

Keep these true, or the next upgrade breaks (they all broke once on 2026-12-24):

1. The update script reads Fournee from `FOURNEE_DIR` first, and only falls back to the `fournee` folder beside this repo.
2. Updating leaves `FOURNEE_VERSION` (or `FOURNEE-VERSION.txt`) and `panel-files.json` in place. A build step that empties the panel folder must copy the panel in again.
3. The test command passes in a fresh checkout after installing dependencies; it builds anything else it needs itself.
4. If you change the build or test scripts, update the commands above and in `package.json`.

Full rules: `docs/app-reference.md` in the Fournee repo.
