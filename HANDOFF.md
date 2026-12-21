# Session Handoff — superlite_v2

**Last updated:** 2026-12-21
**Project:** `C:\dev\GitHub\superlite_v2` (GitHub `ezrashivelystjarna/superlite_v2`, live at https://ezrashively.com)
**Read this first when resuming.**

## Where things stand (2026-12-21)

- **Live and level with `main` at `8898ac4`.** The last two pushes: the brain-print Lab post (`cc5773b`) and the lock-file fix (`8898ac4`). Both deployed green.
- **Every push to `main` goes live** through GitHub Actions to GitHub Pages in about 1.5 minutes. Push only with Ezra's yes.
- **Post text is written in Ezra's tool, Autoblog MCP** (`C:\dev\GitHub\autoblog-mcp`). Its Lab publish (`docs/LAB-PUBLISH.md` there) writes the post folder here, builds and pushes. All 25 Lab posts and the Valentine post are in his voice (Dec 2026). This repo is the source of truth for live post text.
- **The facts record** in Autoblog MCP lists what on this site still differs from his checked facts. Run `node scripts/facts.mjs list` there. For this site it's mainly the resume PDF: the NU Research title and dates.
- `_for-ezra/` in this folder is untracked on purpose: Ezra's own working files. Leave it out of commits.

## Build and check

```powershell
npm ci
npm run build
```

- `npm ci` must pass: `package-lock.json` has to stay in step with `package.json`. When it breaks, run `npm install --package-lock-only`, check what moved, and commit only the lock.
- `npm run build` runs `astro check` (must show 0 errors) and then `astro build` (34 pages as of 2026-12-21).
- To compare a build with the live one, diff `dist/` page by page, ignoring the hashed `/_astro/` file names.

## Gotchas

- **CI runs `npm install`, not `npm ci`** (`.github/workflows/deploy.yml`). The live build can still pick newer versions than the lock. Switching it to `npm ci` is a one-line change, but it changes the live deploy, so it waits for Ezra's yes.
- **No `/superlite_v2/` base path.** The site moved to the domain root on 2026-06-10.
- **Work in a git worktree** for anything that might sit unpushed, so `main` and `_for-ezra/` stay untouched.
- **Fresh domains:** don't look up a new subdomain from Ezra's PC before its DNS record exists. His provider caches the miss.

---

## Earlier handoff (2026-06-07)

## Current State of the Site

All major work is complete and committed. The site is a fully integrated personal + consulting site. Deploy via `npm run build` then push to GitHub (Actions handles Pages), or drag `dist/` to Cloudflare.

The `/work-with-me` consulting page also has its own standalone deploy at `collab-deploy/` — drag that folder to Cloudflare separately. It is NOT part of the GitHub Pages pipeline.

---

## What Changed — 2026-06-07

### 1. Work With Me SVG — Letter Spacing Applied
**File:** `src/pages/work-with-me.astro`

- `viewBox` updated: `0 0 593.557 66.462` → `-21.2 0 636.0 66.462`
- All 23 path elements received `transform="translate(dx, 0)"` — outward letter spread matching `Codex/share.html`
- Formula: `shift = (formPos[letter] - 296.8) × 0.075`
- CSS width: `width: min(557px, 88vw)` — matches codex share page visual size exactly
- **Do not change translate values, viewBox, or CSS width** — they are locked to match share.html

### 2. Navigation — Full Overhaul
**File:** `src/layouts/Layout.astro`

**Desktop (≥ 640px):**
- Removed profile photo (was `identity.logo` avatar — no longer in nav)
- Social icons removed from nav header entirely
- Nav links now flush-left, "Home" has no left padding to align with page content below
- Single clean row: Home · About · Resume · Work With Me · The Lab · Thinking

**Mobile (< 640px):**
- Replaced always-visible single-row nav (was crowded with 6 items) with hamburger menu
- Hamburger button (☰) toggles to (✕) on tap
- Dropdown renders all 6 nav links stacked vertically + social icons at bottom
- Implemented with ~15 lines of vanilla JS, no dependencies

### 3. Nav Link Order
**File:** `src/config.ts` → `navBarLinks`

New order (left → right on desktop, top → bottom in mobile dropdown):
1. Home
2. About
3. Resume
4. Work With Me
5. The Lab
6. Thinking

### 4. Name Heading — Format 1452 Typeface
**Files:** `src/pages/index.astro`, `src/pages/about.astro`

- Replaced `<h1 class="font-bold text-3xl mb-1">` text on both pages
- Replaced with inline SVG of full name "Ezra Shively-Stjärna" in Format 1452 typeface
- Path data sourced from `Ezra.svg` (user-supplied, on Desktop)
- Static display (no animation — animation is a hero-only feature of work-with-me and codex)
- `fill="currentColor"` — inherits white from body CSS
- `max-width: 290px; width: 100%; height: auto` — sits slightly smaller than text-3xl was

---

## Architecture

```
src/
  config.ts              — ALL page content. Edit copy here, not in .astro files.
  types/config.ts        — TypeScript types for all config exports
  layouts/
    Layout.astro          — Main layout (sticky nav + footer). Used by all pages except work-with-me.
  pages/
    index.astro           — Home page
    about.astro           — About page
    work-with-me.astro    — Consulting page (standalone layout, no nav bar by design)
    lab.astro             — The Lab (projects)
    thinking/
      index.astro         — Thinking index
      [id].astro          — Individual post
    work/
      amazon.astro        — Work case study
  components/
    ResumeItem.astro
    SocialLinkBox.astro
    Link.astro

collab-deploy/            — Standalone deploy of /work-with-me for Cloudflare drag-and-drop
  index.html              — Built work-with-me page (copy from dist/work-with-me/index.html after build)
  favicon.svg
  profile.jpg
```

---

## Deploy Instructions

### Main site (GitHub Pages)
```
npm run build
git add -A && git commit -m "..."
git push
```
GitHub Actions deploys automatically from `dist/`.

### Collab page (Cloudflare)
```
npm run build
# Copy dist/work-with-me/index.html → collab-deploy/index.html
# Drag collab-deploy/ folder to Cloudflare dashboard
```

---

## Open Items / Future Work

- **Nav on mobile:** Hamburger is implemented and working. No known issues.
- **Social links:** Removed from desktop nav header. Still present in mobile dropdown and on About page Connect section. Consider adding a minimal footer with social links for desktop.
- **`identity.logo` image:** Still referenced in `config.ts` and used on Home page (circular photo in hover tooltip). Nav avatar removed but file still in use.
- **No em dashes anywhere in copy** — use colons, commas, or split sentences instead (locked rule).

---

## Key Rules (do not break)

- All page copy lives in `src/config.ts` — never hardcode in `.astro` files
- `work-with-me.astro` has no nav bar by design — the SVG name IS the header
- SVG path `opacity="0"` attributes on work-with-me — prevents flash on load
- Flicker animation uses `setAttribute('opacity')` NOT `el.style.opacity`
- work-with-me SVG translate values and viewBox are locked to match share.html
- No em dashes in copy

---

*Resume with: read HANDOFF.md → check `src/config.ts` for content → check `src/layouts/Layout.astro` for nav*
