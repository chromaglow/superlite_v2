# superlite_v2 — Claude Context

## Project

Personal site for Ezra Shively Stjärna. A consulting/portfolio page built in Astro, deployed to GitHub Pages at https://ezrashively.com (the site root, since 2026-06-10).

Design principle: **Great design is invisible.**

---

## Status

`/work-with-me` page is **complete and built**. Hosted independently by Ezra (not via the GitHub Pages deploy pipeline for this repo).

### What's done
- `src/types/config.ts` — `WorkWithMePageContent` and `ServiceItem` types added
- `src/config.ts` — `workWithMePageContent` export with all approved copy, correct service order (AI adoption → Operations → Design research), `<br>` tags in service descriptions, `background` field with `<br>` breaks
- `src/pages/work-with-me.astro` — standalone page, custom layout (no `Layout.astro`), no nav bar, matches `ezra-site-mockup.html` exactly
- `navBarLinks` in `src/config.ts` — "Work With Me" link added, appears in nav on all other pages

### What works
- Full page renders correctly and matches the mockup
- SVG name animation: letters fade in center-out with stagger, content fades in at midpoint
- Dot flicker (i, j, ä-dots): fires post-intro using `setAttribute('opacity')` — DEPTH=80, SPEED_MS=5000, INTERVAL=15000 (all mockup values, do not change)
- Copy-to-clipboard on desktop for both the CTA phone number and the small header phone icon
- Mobile responsive layout

### Next session — NAV
The nav on other pages now has 6 items including "Work With Me" (the longest label). On mobile the nav uses `justify-between` — 6 items is likely too tight. **Do not touch nav layout until next session.** The /work-with-me page itself intentionally has no nav bar — that's correct by design.

---

## Design Reference

`ezra-site-mockup.html` at the project root is the **locked final design** for the `/work-with-me` page. Iterate from this, do not replace it without discussion.

Key design decisions from the mockup:
- White hero section with SVG name animation, black content section below, `1px` divider between
- Content column: `max-width: 680px`, centered, `padding: 120px 48px 160px`
- No nav bar on this page — the name SVG IS the header. Phase 02 will use a custom layout, not `Layout.astro`
- No em dashes anywhere in copy — use colons, commas, or split into sentences instead
- Sentence breaks in service descriptions are intentional `<br>` tags, not browser wrapping
- `text-wrap: pretty` on body copy to prevent orphan words

### Colors
- Background: `#000` (black section), `#fff` (hero)
- Body copy: `#999`
- Muted labels: `#666`
- Dimmer labels: `#444`
- Hairline rules: `#1a1a1a` / `#222`

### Typography
- Name: Format 1452, rendered as SVG paths (not a font dependency)
- Body: `system-ui, -apple-system, sans-serif` — final font TBD (candidates: Fraunces, Atkinson Hyperlegible)
- Intro principle: `28px`, `font-weight: 300`
- Service titles: `18px`, `font-weight: 400`
- Service body: `14px`, `color: #666`, `line-height: 1.8`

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
- **Deploy**: `npm run build` then `git push` — GitHub Actions handles the rest. Vercel is NOT connected.
- **Layout.astro** wraps all existing pages — `/work-with-me` uses its own standalone layout (no Layout.astro, no nav bar by design)
- `WorkWithMePageContent` type uses `opening: string[]` (array of beats) and `services: ServiceItem[]`

---

## What NOT to Change Without Discussion

- The `opacity="0"` attributes on SVG paths in the name animation
- The flicker mechanism (`setAttribute` not `style.opacity`)
- The approved copy — any wording changes need explicit approval
- The service order: AI adoption → Operations → Design research
