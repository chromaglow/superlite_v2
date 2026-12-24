# Look audit: every colour and font on the site, and what each becomes

This is the list the Fournée rebuild works from. It covers every colour, opacity and type value in the site's code, what a visitor really sees today, and the role or variable that replaces it. Nothing on the site was changed.

## What matters most

- **The pages are black, white and gray today, apart from a slate shade behind Lab pictures until they load. The blue set for post links never shows.** (The one blue link is on the `/trip-graphic` redirect page, which visitors leave at once.) One rule, `* { color: white }`, overrides every text colour class. Post text and post links are pure white, not `#b3b3b3` and blue as the code says. The live site has the same rule.
- **When that rule goes, dead colour classes wake up.** Delete them in the same change, or the post page arrows and a Pugs button will change.
- **Every gray is covered with no error above 0.25 of a level** (the check allows 0.5). Eight roles plus fourteen small variables do it.
- **Turning opacity into colour brightens focus rings.** One fix was tested and matches exactly: see "Focus rings".
- **The Pugs "Call or Text" button is white on white, so its words cannot be read.** That is how the site is now. It is kept, and reported as a bug.

## Decisions taken here

| Decision | Why |
|---|---|
| Post links and post text use `text`, through `--site-post-link` and `--site-post-text` | They render white today, and the same look comes first. Pointing them at `accent-text` or `text-secondary` later is a one-line change each |
| The accent is still set to the blue in the code (`#8EC5FF`), though nothing paints it | It was asked for as the starting accent, and passes every check on black |
| `surface` is the Pugs panel shade, not the slate behind Lab images | With slate as `surface`, quiet text on it fails (3.6, needs 4.5), and Fournée would move `text-secondary` from `#CCCCCC` to `#D5D5D5` |
| The slate behind Lab images uses `progress-track` ("the empty part of a progress bar") | It shows only until a picture loads. It is slightly blue, so no mix of the grays can make it |
| `border` is `#333333` | Every other thin line is an exact mix of it |
| Contact box edges use `text`, not `border` | They are pure white today. `border-opacity-30` does nothing |
| The unreadable Pugs button text stays | Existing behaviour. One variable, `--site-pugs-call-text`, fixes it later |

## 1. Recipe values

These are today's values. Fournée's own engine was run on both sets: **no failing colour check in either**.

| Role | Dark (main site, and the top strip of Work With Me) | Light (Work With Me) |
|---|---|---|
| `bg` | `#000000` | `#FFFFFF` |
| `surface` | `#0D0D0D` (today 12.75, so 0.25 off) | `#F5F5F5`, not used today |
| `border` | `#333333` | `#DDDDDD` |
| `text` | `#FFFFFF` | `#000000` |
| `text-secondary` | `#CCCCCC`. Calculated by Fournée; no override needed | `#2D2D2D`, calculated, not used today |
| `muted` | `#999999` | `#595959` |
| `accent`, `accent-text`, `progress-fill` | `#8EC5FF` (Tailwind blue-300), not painted today | `#006DE0`, not painted today. `#8EC5FF` on white is only 1.8 |
| `button` / `button-text` | `#FFFFFF` / `#000000` | `#000000` / `#FFFFFF`, not used today |
| `progress-track` | `#364153` (Tailwind gray-700) | `#DDDDDD`, not used today |

Status, series and tag roles are not used anywhere. Fournée's defaults are fine.

## 2. Grays that one role cannot hold

"Today" is the level from 0 to 255 that a visitor sees. "Result" was computed by Chromium from the values above. All mixes are `color-mix(in srgb, A n%, B)`, with roles written without `--fr-`.

### Dark

| Variable | Mix | Today | Result | Used for |
|---|---|---|---|---|
| `--site-text-soft` | `text 25%, muted` | 178.5 | 178.5 | Pugs text at 70% |
| `--site-text-faint` | `muted 83.3333%, bg` | 127.5 | 127.5 | Pugs labels at 50% |
| `--site-text-ghost` | `muted 50%, bg` | 76.5 | 76.5 | Pugs last line at 30% |
| `--site-panel-text-soft` | `text 28.75%, muted` | 182.325 | 182.325 | 70% on a Pugs panel |
| `--site-panel-text-faint` | `muted 69%, surface` | 109.65 | 109.6 | 40% on a Pugs panel |
| `--site-panel-text-ghost` | `muted 51.7%, surface` | 85.425 | 85.38 | 30% on a Pugs panel |
| `--site-line-faint` | `border 50%, bg` | 25.5 | 25.5 | Mobile menu line, Pugs cards |
| `--site-line-quiet` | `border 60%, bg` | 30.6 | 30.6 | About phone button edge |
| `--site-line-soft` | `text 5%, border` | 61.2 | 61.2 | About resume button edge |
| `--site-line-soft-hover` | `text 12.5%, border` | 76.5 | 76.5 | The same edge, hovered |

### Light

| Variable | Mix | Today | Result | Used for |
|---|---|---|---|---|
| `--site-icon-quiet` | `text 35%, bg` | 165.75 | 165.75 | Work With Me header icons |
| `--site-icon-mid` | `text 50%, bg` | 127.5 | 127.5 | Work With Me phone icon |

### Both modes

| Variable | Mix | Today | Result |
|---|---|---|---|
| `--site-tip-bg` | `text 20%, bg` | dark 51 (`#333`), light 204 (`#ccc`) | 51 and 204 |
| `--site-scrim` | `bg 90%, transparent` | black at 90% | black at 90% |

Fournée has `scrim`, `tip-bg` and `tip-text`, but they are fixed or flipped: its scrim is a brown-black at 50%, and its tip is white with black text. Use the site variables. The tip's text is `text` in both modes.

### Named pointers (no mixing)

`--site-post-text: text` · `--site-post-link: text` · `--site-box-line: text` · `--site-pugs-call-text: button`

**Where to declare them.** A variable made from `var(--fr-…)` is worked out on the element that declares it. Declared only on `:root`, it keeps the root's colours inside the dark strip of a light page. Declare the whole block on the root **and** on every element that switches mode. The same goes for Fontdant's role variables if a page changes their sizes.

## 3. Traps for whoever converts the pages

1. **Replace `* { color: white }` with `color: var(--fr-text)` on `html`.** After that, links, buttons, bold text, list bullets and icons inherit, which is what section 5 assumes. Tailwind's reset already makes links and buttons inherit.
2. **These classes do nothing today and must be deleted, not converted:**
   - Overridden by the `*` rule, so they **come alive** when it goes: `text-black` (pugs:28), `text-white/60` and `hover:text-white` (Layout:208, 210). `text-white` (pugs:34) comes alive too, but is the same colour. The Pugs button changes as soon as the layout is converted, before the Pugs page is, so expect that difference in between.
   - Produce no CSS at all: `hover:bg-gray-bg` (Layout:134, 173), `border-opacity-30` (SocialLinkBox:12), and every `prose…` class (thinking/[id]:62). The typography plugin is installed but never loaded. **Do not load it:** it would restyle every post.
   - `hover:opacity-100` on the link in index:55. The dimming is on the paragraph around it, so hovering changes nothing. Do not give it a hover colour.
3. **Focus rings** are dimmed along with their link. See section 4.
4. **Keep `color-scheme` at `normal`.** Fournée's generated CSS sets `dark` or `light` on `:root:root:root`. That changes the scrollbar and the focus ring, and the check compares it. Override it with equal or higher weight.
5. **A Fournée recipe holds one scheme**, dark or light. Two modes need two sets of colours, so the recipe task has to settle how one file carries both.
6. **`body` and `html` need a plain role for `color`**, never a mix: the check compares the text selection value as exact text.
7. **Never theme the mask in the name drawing.** `fill="white"` and `fill="black"` at work-with-me:250 to 252 say which parts show. They are not colours.
8. **Fades that become colours:** use `transition-colors` with the same time and easing where the class was `transition-opacity`.
9. **Post captions in italics are slanted by the browser today**, because the Google import has no italic font. Fontdant's Inter ships a real italic, and the `.fd-*` classes turn slanting off. Either one changes 9 captions. Leave the italic file out, and set `font-synthesis: style` on `em`.
10. **Fontdant's `ui`, `caption` and `metric` roles switch on equal-width digits.** Today's digits are normal. Set `tnum: false`, or phone numbers and the home page figures change width.
11. **Write line heights to eight decimals.** `1.3333` gives 15.9996px and fails the check; `1.33333333` gives 16px.

## 4. Opacity: what becomes a colour, and what stays

| Today | Kind | Becomes |
|---|---|---|
| `opacity-30` to `opacity-80` on text, icons and buttons | Text colour | A role or variable, line by line in section 5 |
| `hover:opacity-100` on nav, menu, resume, phone and "View all" | Text colour | `text` on hover |
| `group-hover:opacity-60` with `hover:!opacity-100` (ProjectCard:11, ResumeItem:11) | Real dimming, pictures included | **Keep.** Inner quiet text still lands on 91.8 |
| `group-hover:opacity-30` with `hover:!opacity-100` (SocialLinkBox:12) | Real dimming of the whole box | **Keep** |
| `group-hover:opacity-30` with `hover:!opacity-60` (Link:18, 26; SocialLink:12) | Mixed | `muted`, plus `group-hover:opacity-50` and `hover:!opacity-100` (same result) |
| `hover:opacity-80` (pugs:28, 34) | Real dimming of a whole button | **Keep** |
| The tips fading out (Layout:85, work-with-me:522) | Fade | **Keep** |
| Name animation and page fade-in (work-with-me:258 to 290, 385 to 397, 455 to 456, 471, 479, 483 to 486) | Animation | **Keep.** Rules in `CLAUDE.md` |

### Focus rings

The site sets no focus style. The browser draws its own two-tone ring, near-black (`#101010`) and white. Where a link sits at 60%, so does its ring.

| Tried on a sample link | Difference from today |
|---|---|
| Text turned into `muted`, nothing else | Ring visibly brighter (up to 102 levels) |
| `outline-color` dimmed to match | Still different (up to 104 levels), because setting a colour replaces the two-tone ring |
| **On focus, use the hover colours and put the old opacity back** | **None. Every pixel the same** |

```css
.site-quiet:focus-visible:not(:hover) { color: var(--fr-text); opacity: .6; transition: none; }
```

Applies to: nav links, menu button, menu links and menu icons (.6); About resume button (.8) and phone button (.6), edge colour included; "View all" (.6); the link at index:55 (.6, and also while hovered, so without `:not(:hover)`); Work With Me header icons (.35). All other rings are already at full strength.

## 5. Every value, file by file

"Seen" is the colour on screen today, from the baseline. Sizes are pixels: size / line height, weight. Type roles are explained in section 6. A dash means the line inherits it.

### src/layouts/Layout.astro

| Line | Today | Seen | Becomes |
|---|---|---|---|
| 83 | Tip: `#333` ground, `#fff` text, 12px | `#333`, white, 12 / 18, 400 | `--site-tip-bg`, `text`; `caption` with leading 1.5 |
| 83, 85 | Tip fade | fades out | keep: fade |
| 121 | `bg-black` header | `#000` | `bg` |
| 134 | Nav link: `opacity-60 hover:opacity-100 text-base` | 153, hover 255; 16 / 24, 400 | `muted`, hover `text`; `ui-nav` |
| 134 | `hover:bg-gray-bg` | nothing | delete |
| 149 | Menu button: `opacity-60 hover:opacity-100` | 153, hover 255 | `muted`, hover `text` |
| 153, 158 | Menu icons: `stroke="currentColor"` | follows line 149 | keep: inherits |
| 173 | Menu link: `text-sm opacity-60 hover:opacity-100` | 153, hover 255; 14 / 20, 400 | `muted`, hover `text`; `body-sm` |
| 173 | `hover:bg-gray-bg` | nothing | delete |
| 183 | `border-t border-white/10` | 25.5 | `--site-line-faint` |
| 189, 192 | Menu icons: `opacity-60 hover:opacity-100` | 153, hover 255 | `muted`, hover `text`; the icon inherits |
| 207 | Lightbox: `bg-black/90` | black at 90% | `--site-scrim` |
| 208, 210 | Lightbox arrows: `text-white/60 hover:text-white` | 255 always | `text`; delete both classes |
| 208, 210 | `text-5xl leading-none` | 48 / 48, 400 | `display` |
| 216 | Google Fonts import, Inter | Inter | remove; Fontdant's Inter |
| 219 | `font-family: "Inter", sans-serif` | Inter | `--fd-body-family` |
| 220 | `background: #000000` | `#000` | `bg` |
| 224 | `-webkit-font-smoothing` | no colour or size | keep |
| 225 | `* { color: white }` | 255 | `color: text` on `html` only |
| 228 to 237 | `code` font list | nothing uses it on the site's pages | `--fd-mono-family` |
| 241 | Card title underline, clear until hovered | nothing | keep: `transparent` |
| 243 | Underline colour fade, 300ms | fade | keep |
| 247 | Underline on hover: white | 255 | `text` |

### src/components

| File and line | Today | Seen | Becomes |
|---|---|---|---|
| Link 18, 26 | `opacity-60 group-hover:opacity-30 hover:!opacity-60` | no links in config, so not on any page | `muted`, plus the opacity in section 4 |
| ProjectCard 11 | `group-hover:opacity-60 hover:!opacity-100` | whole card dims | keep |
| ProjectCard 13 | `bg-gray-700` | `#364153`, hidden once the picture loads | `progress-track` |
| ProjectCard 23 | `font-medium` title | 255; 16 / 24, 500 | `text`; `body` with weight `emph` |
| ProjectCard 24, 26 | `opacity-60` year, description | 153 (91.8 when dimmed); 16 / 24, 400 | `muted`; `body` |
| ResumeItem 11 | `group-hover:opacity-60 hover:!opacity-100` | whole row dims | keep |
| ResumeItem 14 | `bg-white` behind logos | `#FFF` | keep: part of the logo |
| ResumeItem 17 | `font-medium` title | 255; 16 / 24, 500 | `text`; `body` with weight `emph` |
| ResumeItem 18, 19, 21 | `text-sm opacity-60` | 153 (91.8 when dimmed); 14 / 20, 400 | `muted`; `body-sm` |
| SocialLink 12 | `opacity-60 group-hover:opacity-30 hover:!opacity-60` | not used by any page | `muted`, plus the opacity in section 4 |
| SocialLinkBox 12 | `border border-white` | 255 | `--site-box-line` |
| SocialLinkBox 12 | `border-opacity-30` | nothing | delete |
| SocialLinkBox 12 | `group-hover:opacity-30 hover:!opacity-100` | whole box dims to 76.5 | keep |
| SocialLinkBox 15, 17, 19 | Icons and title | 255; 16 / 24, 400 | inherit `text`; `body` |

### src/pages/index.astro

| Line | Today | Seen | Becomes |
|---|---|---|---|
| 19 | Name drawing: `fill="currentColor"` | 255 | keep: inherits `text` |
| 41 | `opacity-60` | 153; 16 / 24, 400 | `muted`; `body` |
| 52 | Paragraph, no class | 255; 16 / 24, 400 | `text`; `body` |
| 55 | `text-sm opacity-60` | 153; 14 / 20, 400 | `muted`; `body-sm` |
| 55 | Link inside it: `underline hover:opacity-100` | 153, underline 153, no hover change | inherits; delete the hover class |
| 64, 69, 73, 77, 81, 85 | `text-2xl font-bold` figures | 255; 24 / 32, 700 | `text`; `metric` |
| 66, 70, 74, 78, 82, 86 | `text-xs opacity-60` | 153; 12 / 16, 400 | `muted`; `caption` |
| 91 | `h2`, no type class | 255; 16 / 24, 400 | `text`; `body` |
| 108 | `opacity-60` date | 153; 16 / 24, 400 | `muted`; `body` |
| 111 | `font-medium hover-underline` | 255; 16 / 24, 500 | `text`; `body` with weight `emph` |
| 112 | `text-sm opacity-60` | 153; 14 / 20, 400 | `muted`; `body-sm` |
| 123 | "View all": `underline opacity-60 hover:opacity-100` | 153, hover 255, underline the same; 16 / 24, 400 | `muted`, hover `text`; `body` |

### src/pages/about.astro

| Line | Today | Seen | Becomes |
|---|---|---|---|
| 15 | Name drawing: `fill="currentColor"` | 255 | keep: inherits `text` |
| 37, 54, 77 | `opacity-60` | 153; 16 / 24, 400 | `muted`; `body` |
| 39, 56, 80 | Text from config, email link included | 255, link not underlined; 16 / 24, 400 | `text`; `body` |
| 42 | Resume button text: `opacity-80 hover:opacity-100` | 204, hover 255 | `text-secondary`, hover `text` |
| 42 | Resume button edge: `border-white/30` | 61.2, hover 76.5 | `--site-line-soft`, hover `--site-line-soft-hover` |
| 45 | Phone button text and icon: `opacity-60 hover:opacity-100` | 153, hover 255 | `muted`, hover `text` |
| 45 | Phone button edge: `border-white/20` | 30.6, hover 51 | `--site-line-quiet`, hover `border` |
| 42, 45 | `text-sm font-medium` | 14 / 20, 500 | `ui-button` with weight `emph` |
| 46 | Phone icon: `fill="currentColor"` | follows line 45 | keep: inherits |
| 67 | `text-sm font-semibold opacity-80` | 204; 14 / 20, 600 | `text-secondary`; `ui` |
| 68 to 71 | `text-sm opacity-60` | 153; 14 / 20, 400 | `muted`; `body-sm` |
| 68 to 71 | `strong` inside | 153; 14 / 20, 700 | inherits; weight `bold` |

### src/pages/lab.astro and src/pages/thinking/index.astro

| File and line | Today | Seen | Becomes |
|---|---|---|---|
| lab 27, thinking 52 | `font-bold text-3xl` | 255; 30 / 36, 700 | `text`; `heading-xl` |
| lab 28, thinking 53, 71 | `opacity-60` | 153; 16 / 24, 400 | `muted`; `body` |
| thinking 75 | `font-medium hover-underline` | 255; 16 / 24, 500 | `text`; `body` with weight `emph` |
| thinking 76 | `text-sm opacity-60` | 153; 14 / 20, 400 | `muted`; `body-sm` |
| thinking 80 | `text-xs opacity-60` | 153; 12 / 16, 400 | `muted`; `caption` |

### src/pages/thinking/[id].astro, and the posts

| Line | Today | Seen | Becomes |
|---|---|---|---|
| 32 | `font-bold text-3xl` | 255; 30 / 36, 700 | `text`; `heading-xl` |
| 33, 46 | `opacity-60` | 153; 16 / 24, 400 | `muted`; `body` |
| 45 | `font-medium` | 255; 16 / 24, 500 | `text`; `body` with weight `emph` |
| 62 | Post paragraphs: `prose-p:text-[#b3b3b3]` | **255**; 16 / 24, 400 | `--site-post-text`; `body` |
| 62 | Post links: `prose-a:text-blue-300 prose-a:underline-offset-4` | **255**, no underline of their own | `--site-post-link` |
| 62 | `prose`, `prose-invert`, `prose-headings:mb-2` | nothing | delete |
| 64, post `h2` (a) | none | 255; 16 / 24, 400, like body text | `--site-post-text`; `body` |
| 64, post `strong` (b) | none | 255; 16 / 24, 700 | inherits; weight `bold` |
| 64, post `em` (c) | none | 255; 16 / 24, 400, slanted by the browser | inherits; see trap 9 |
| 64, post `li` (d), `figcaption` (e) | none | 255; 16 / 24, 400; no bullets | inherits; `body` |
| 64, brain post, 5 links (f) | inline `text-decoration:underline` | underline 255 | keep: no colour in it, follows the link |

Where these sit in the posts. Paths are under `src/content/posts/`, and line 64 of the page (`<Content />`) puts them all on screen:

- **(a)** One heading in each of the 26 posts other than the brain post: see the table below.
- **(b)** `2024-07-19-building-my-studio-workstation/index.md`:29, and the brain post, `2026-12-21-a-take-apart-brain-from-my-own-mri/index.md`:23, 75.
- **(c)** Brain post: 35, 43, 47, 55, 59, 67, 71, 85, 93.
- **(d)** `2024-07-19-building-my-studio-workstation/index.md`:33 to 41.
- **(e)** Every picture caption in the same 26 posts: see the table below.
- **(f)** Brain post: 77, 79, 81, 89 (two on 89).

| Post file | (a) `h2` line | (e) `figcaption` lines, every fourth line in a range |
|---|---|---|
| `2018-07-07-from-sketch-to-style-laser-milled-mondri/index.md` | 37 | 42 to 130 |
| `2020-05-04-my-hanging-plant-wall-transforms-sound-a/index.md` | 27 | 32, 44 to 176 |
| `2021-11-08-winter-coasters-a-fusion-of-laser-cut-fe/index.md` | 31 | 36 to 44 |
| `2022-07-04-bring-flair-into-your-day-with-a-premium/index.md` | 55 | 60 to 76 |
| `2024-04-03-building-a-beautiful-workstation-transfo/index.md` | 45 | 50 to 106 |
| `2024-04-16-breathe-easy-at-your-desk-a-tailored-fum/index.md` | 28 | 33 to 121 |
| `2024-04-16-led-music-visualizer-complete-build-phot/index.md` | 42 | 47 to 127 |
| `2024-04-20-geometric-laser-cut-jewelry-fusing-moder/index.md` | 27 | 32 to 156 |
| `2024-07-19-building-my-studio-workstation/index.md` | 43 | 48 to 88 |
| `2024-08-26-creating-a-custom-lightweight-spyderco-m/index.md` | 24 | 29 to 73 |
| `2024-09-15-the-secrets-of-the-human-brain-a-captiva/index.md` | 32 | 37 to 73 |
| `2024-09-22-kitchen-problems-01-kicking-off-a-new-de/index.md` | 15 | 20 to 36 |
| `2024-11-10-reimagining-the-art-of-incense-burning/index.md` | 28 | 33 to 65 |
| `2024-11-12-arrrr-you-ready-to-uncover-the-tales-beh/index.md` | 38 | 43 to 59 |
| `2025-03-06-the-future-of-filament-drying-a-seamless/index.md` | 35 | 40 to 200 |
| `2025-07-25-hexbar-bracket-maximizing-home-gym-stora/index.md` | 20 | 25 to 57 |
| `2025-08-06-seamless-sound-a-minimalist-wall-mounted/index.md` | 23 | 28 to 68 |
| `2025-08-29-the-rule-breaking-ring-an-engagement-rin/index.md` | 32 | 37 to 193 |
| `2026-01-05-transforming-medical-imaging-to-tangible/index.md` | 28 | 33 to 45 |
| `2026-02-06-outsmarting-the-impatient-a-personalized/index.md` | 39 | 44 |
| `2026-02-10-a-custom-case-for-my-edc-collection/index.md` | 28 | 33 to 205 |
| `2026-03-07-hands-free-workbench-waste-collector/index.md` | 24 | 29 to 81 |
| `2026-03-07-sculpting-the-skyline-transforming-raw-d/index.md` | 38 | 43 to 127 |
| `2026-03-08-designing-custom-riser-feet-with-style-a/index.md` | 28 | 33 to 77 |
| `2026-04-04-one-day-project-weyland-yutani-water-bot/index.md` | 42 | 47 to 79 |
| `2026-05-10-window-mounted-smart-fan-array-a-bespoke/index.md` | 35 | 40 to 160 |

No post shows a quote, a rule, a table or code, so those need no value.

### src/pages/work/amazon.astro

| Line | Today | Seen | Becomes |
|---|---|---|---|
| 17 | `font-bold text-3xl` | 255; 30 / 36, 700 | `text`; `heading-xl` |
| 18, 32, 84 | `opacity-60` | 153; 16 / 24, 400 | `muted`; `body` |
| 28 | `bg-white` behind the logo | `#FFF` | keep: part of the logo |
| 31 | `font-semibold text-xl` | 255; 20 / 28, 600 | `text`; `heading-md` |
| 33 | `opacity-60 text-sm` | 153; 14 / 20, 400 | `muted`; `body-sm` |
| 37 | `opacity-80` | 204; 16 / 24, 400 | `text-secondary`; `body` |
| 43, 53, 63, 72 | `text-sm font-semibold opacity-80` labels | 204; 14 / 20, 600 | `text-secondary`; `ui` |
| 44, 54, 64, 73 | `text-sm opacity-60 list-disc` | 153, bullets 153; 14 / 20, 400 | `muted`, bullets inherit; `body-sm` |
| 87 | Paragraph, no class | 255; 16 / 24, 400 | `text`; `body` |

### src/pages/pugs.astro

| Line | Today | Seen | Becomes |
|---|---|---|---|
| 13, 23, 43 | `text-xs uppercase tracking-widest opacity-50` | 127.5; 12 / 16, 400, spacing 1.2px | `--site-text-faint`; `eyebrow` |
| 14 | `font-bold text-3xl` | 255; 30 / 36, 700 | `text`; `heading-xl` |
| 15, 55 | `opacity-70 text-sm leading-relaxed` | 178.5; 14 / 22.75, 400 | `--site-text-soft`; `body-sm` with leading 1.625 |
| 22, 46 | `border-white/10` | 25.5 | `--site-line-faint` |
| 24 | `font-semibold text-lg` | 255; 18 / 28, 600 | `text`; `heading-sm` |
| 28 | Call button ground: `bg-white` | 255 | `button` |
| 28 | Call button text: `text-black` | **255, white on white** | `--site-pugs-call-text`; delete `text-black` |
| 28, 34 | `font-semibold text-sm` | 14 / 20, 600 | `ui-button` |
| 28, 34 | `hover:opacity-80` | whole button dims to 80% | keep |
| 34 | Email button: `border-white/20 text-white` | edge 51, text 255 | `border`, `text` |
| 48, 58 | `bg-white/5` | 12.75 | `surface` |
| 49 | `text-xs opacity-30 uppercase tracking-widest` | 85.4 on the panel; 12 / 16, 400, spacing 1.2px | `--site-panel-text-ghost`; `eyebrow` |
| 52 | `font-bold text-xl` | 255; 20 / 28, 700 | `text`; `heading-md` with weight `bold` |
| 53 | `text-xs opacity-50` | 127.5; 12 / 16, 400 | `--site-text-faint`; `caption` |
| 59 | `text-xs uppercase tracking-widest opacity-40` | 109.65 on the panel; 12 / 16, 400, spacing 1.2px | `--site-panel-text-faint`; `eyebrow` |
| 60 | `text-sm opacity-70` | 182.3 on the panel; 14 / 20, 400 | `--site-panel-text-soft`; `body-sm` |
| 70 | `text-xs opacity-30` | 76.5; 12 / 16, 400 | `--site-text-ghost`; `caption` |

### src/pages/work-with-me.astro

Lines 23 and 247 are the dark strip. The rest is light. Everything renders in **Segoe UI** on the baseline computer, because the page asks for the system font: Light at 300, Regular at 400, Semibold at 600.

| Line | Today | Seen | Becomes |
|---|---|---|---|
| 23 | `background: #000` | `#000`, also behind the page during the intro | dark `bg` |
| 24 | `system-ui, -apple-system, sans-serif` | Segoe UI | keep the system font, in one variable: `--site-wwm-family` |
| 25 | `-webkit-font-smoothing` | no colour or size | keep |
| 40 | Divider: `#fff` | 255 | light `bg` |
| 45, 46 | `#fff` ground, `#000` text | 255, 0 | `bg`, `text` |
| 61 to 65 | `.intro-headline` | 89; 13 / normal, 400, capitals, spacing 1.56px | `muted`; `eyebrow` |
| 70 to 75 | `.intro-principle` | 0; 28 / 37.8, 300, spacing -0.28px | `text`; `heading-lg` |
| 79 to 82 | `.intro-body` | 89; 15 / 26.25, 400 | `muted`; `body` |
| 96 to 99 | `.method-item` | 89; 15 / 26.25, 400 | `muted`; `body` |
| 105 to 109 | `.services-label` | 89; 13 / normal, 600, capitals, spacing 1.56px | `muted`; `eyebrow` with weight `title` |
| 122 to 127 | `.service-title` | 0; 18 / 23.4, 400, spacing -0.18px | `text`; `heading-sm` |
| 131 to 134 | `.service-body` | 89; 14 / 25.2, 400 | `muted`; `body-sm` |
| 155, 156 | `.contact-icon`: `#000` at 0.35 | 165.75 | `--site-icon-quiet` |
| 158, 165 | Fade to full on hover, 0.2s | 0 | `text` on hover, with a colour fade of 0.2s |
| 172 | `border-top: 0.5px solid #ddd` | 221 | `border` |
| 176 to 180 | `.cta-label` | 89; 13 / normal, 600, capitals, spacing 1.56px | `muted`; `eyebrow` with weight `title` |
| 188 to 191 | `.cta-number` | 0; 32 / normal, 300, spacing -0.64px | `text`; `heading-xl` |
| 198 | Phone icon at 0.5 | 127.5 | `--site-icon-mid` |
| 202 to 205 | `.cta-sublabel` | 89; 13 / normal, 400, spacing 0.78px | `muted`; `caption` |
| 210 | `.back a`: `#000`, 15px | 0, underline 0; 15 / normal, 400 | `text`; `ui-nav` |
| 229 | `.intro-principle` on a phone | 22 / 29.7, 300, spacing -0.22px | `heading-lg`, phone size |
| 233 | `.cta-number` on a phone | 24 / normal, 300, spacing -0.48px | `heading-xl`, phone size |
| 247 | Name drawing: `fill="#fff"` | 255 | dark `text` |
| 250 to 252 | Mask: white, black, white | not a colour | **keep, never theme** |
| 258 to 290 | `opacity="0"` | animation | keep |
| 306, 311, 343 | Icons: `stroke="currentColor"` | follow their parent | keep: inherits |
| 385 to 397, 455 to 456, 471, 479, 483 to 486 | Opacity set by script | animation | keep |
| 520 | Tip: `#ccc` ground, `#000` text, 12px | 204, 0; 12 / normal, 400 | `--site-tip-bg`, `text`; `caption` |
| 520, 522 | Tip fade | fades out | keep: fade |

### Files with nothing to convert

| File | Finding |
|---|---|
| `src/config.ts`, `src/types/config.ts` | No colour or type value |
| `src/styles/global.css` | Only the Tailwind import |
| `public/assets/army-of-me-logo.svg`:1 | `#ECE7DC`, `#E23A2C`: logo, keep. Needs the all-red version on a light ground |
| `public/assets/tff-logo.svg`:1, 3 | `#faf7f2` (1), `#1a1a18` (3): logo, keep |
| `public/favicon.svg`:1 | `#0b0d0e`, `#ECE7DC`, `#E23A2C`: tab icon, keep |
| `/trip-graphic`, from `astro.config.mjs`:14 | A redirect page made by Astro, left at once. Browser defaults: `#0000EE` underlined link on white, 16px Times New Roman, 13px Consolas for the addresses, line height normal, weight 400. Keep: the site has no code for its look |
| `public/fonts/InterVariable.woff2` | **Used by nothing.** It still ships with the site, and has different letter widths from the live font |

Also checked: no text selection colour, no placeholder text, no shadows, no gradients, no browser bar colour. All stay at browser defaults.

## 6. Type

### Steps

The main site uses eight sizes. Fontdant has nine steps, and they fit exactly, with 13px for Work With Me:

| `xs` | `sm` | `md` | `lg` | `h-sm` | `h-md` | `h-lg` | `h-xl` | `display` |
|---|---|---|---|---|---|---|---|---|
| 12 | 13 | 14 | 16 | 18 | 20 | 24 | 30 | 48 |

Mode: `reading`, Fontdant's default. Its size floors are used in section 7.

In rem: `0.75 0.8125 0.875 1 1.125 1.25 1.5 1.875 3`. Weights stay at Fontdant's own 400, 500, 600 and 700. Faces: Inter for headings and text.

### Main site: every combination

| Seen | Role | Set on the role | Set on the element |
|---|---|---|---|
| 30 / 36, 700 | `heading-xl` | weight `bold`, leading 1.2, tracking 0 | |
| 24 / 32, 700 | `metric` | weight `bold`, leading 1.33333333, `tnum: false` | |
| 20 / 28, 600 | `heading-md` | leading 1.4, tracking 0 | |
| 20 / 28, 700 | `heading-md` | | weight `bold` |
| 18 / 28, 600 | `heading-sm` | leading 1.55555556 | |
| 16 / 24, 400 | `body` | none | |
| 16 / 24, 400, slanted | `body` | | `em`, see trap 9 |
| 16 / 24, 500 | `body` | | weight `emph` |
| 16 / 24, 700 | `body` | | weight `bold` |
| 16 / 24, 400, nav | `ui-nav` | size `lg`, weight `regular`, leading 1.5, `tnum: false` | |
| 14 / 20, 400 | `body-sm` | leading 1.42857143 | |
| 14 / 20, 700 | `body-sm` | | weight `bold` |
| 14 / 22.75, 400 | `body-sm` | | leading 1.625 |
| 14 / 20, 600 | `ui`, `ui-button` | leading 1.42857143, `tnum: false` | |
| 14 / 20, 500 | `ui-button` | | weight `emph` |
| 12 / 16, 400 | `caption` | size `xs`, leading 1.33333333, `tnum: false` | |
| 12 / 18, 400 | `caption` | | leading 1.5 |
| 12 / 16, 400, capitals, 1.2px | `eyebrow` | weight `regular`, leading 1.33333333, tracking 0.1em | |
| 48 / 48, 400 (lightbox arrows) | `display` | weight `regular`, leading 1, tracking 0 | |

The pairs of size and line height were set in Chromium with these numbers, and came out exactly as today.

### Work With Me: every combination

One recipe holds one set of type sizes, so this page keeps its own numbers for the same roles, in one hand-written block on the page. Sizes are `calc(N rem * var(--fd-scaling))`, so the size control still works.

| Seen | Role | Size, weight, leading, tracking |
|---|---|---|
| 28 / 37.8, 300 | `heading-lg` | 1.75rem, light, 1.35, -0.01em |
| 22 / 29.7, 300 (phone) | `heading-lg` | 1.375rem, light, 1.35, -0.01em |
| 32 / normal, 300 | `heading-xl` | 2rem, light, normal, -0.02em |
| 24 / normal, 300 (phone) | `heading-xl` | 1.5rem, light, normal, -0.02em |
| 18 / 23.4, 400 | `heading-sm` | 1.125rem, `regular`, 1.3, -0.01em |
| 15 / 26.25, 400 | `body` | 0.9375rem, `regular`, 1.75, 0 |
| 14 / 25.2, 400 | `body-sm` | 0.875rem, `regular`, 1.8, 0 |
| 15 / normal, 400 | `ui-nav` | 0.9375rem, `regular`, normal, 0, normal digits |
| 13 / normal, 400, capitals | `eyebrow` | 0.8125rem, `regular`, normal, 0.12em |
| 13 / normal, 600, capitals | `eyebrow` | the same, weight `title` |
| 13 / normal, 400 | `caption` | 0.8125rem, `regular`, normal, 0.06em, normal digits |
| 12 / normal, 400 (tip) | `caption` | 0.75rem, `regular`, normal, 0, normal digits |

- **Light (300)** has no Fontdant weight. `calc(var(--fd-weight-regular) - 100)` gives 300 and follows the control.
- **Line height `normal` must stay `normal`.** The check compares the word itself.
- **The font will not follow the recipe** while the page keeps the system font. The loud test will show this page still in Segoe UI unless the recipe task gives `--site-wwm-family` a way to follow. Its colours will follow.

## 7. Today's values that fail a readability check

The look is **not** changed. "Nearest" is what Fournée's own fitting gives.

### Colour

| Where | Today | Contrast | Needs | Nearest that passes |
|---|---|---|---|---|
| Pugs call button text (28) | `#FFFFFF` on `#FFFFFF` | 1.0 | 4.5 | `#757575` (4.6). The black the code asked for gives 21 |
| Pugs last line (70) | `#4D4D4D` on `#000000` | 2.5 | 4.5 | `#757575` (4.6) |
| Pugs "Photo coming soon" (49) | `#555555` on `#0D0D0D` | 2.6 | 4.5 | `#7A7A7A` (4.5) |
| Pugs "Notes" (59) | `#6E6E6E` on `#0D0D0D` | 3.8 | 4.5 | `#7A7A7A` (4.5) |
| Work With Me header icons (156) | `#A6A6A6` on `#FFFFFF` | 2.4 | 3 (shape) | `#949494` (3.0) |

Only while the pointer is on a neighbour, as a deliberate dimming: Lab and About quiet text (`#5C5C5C`, 3.1) and contact boxes (`#4D4D4D`, 2.5). The nearest for text is `#757575`.

Thin lines have no minimum in Fournée unless they use `border-strong` (3 to 1). All of today's gray lines are fainter than that.

### Type

| Check | Where | Today | Nearest that passes |
|---|---|---|---|
| Body text needs 16px or more in `reading` mode (hard rule) | Work With Me story and method lines (79, 96) | 15px | 16px |
| Line height must be a number (hard rule) | Work With Me: labels and sublabel at 13px, links at 15px, phone number at 32px and 24px, tip at 12px (61, 105, 176, 188, 202, 210, 233, 520) | `normal` | 1.3077 at 13px, 1.3333 at 15px and 24px, 1.3438 at 32px, 1.3333 at 12px. Each matches today's line height in Segoe UI |
| Negative spacing needs 20px or more (hard rule) | Work With Me service titles (125) | -0.01em at 18px | 0 |
| Weight under 400 needs 24px or more (warning) | Work With Me principle on a phone (71, 229) | 300 at 22px | 400, or 24px |
| Heading leading 1.15 to 1.35 (warning) | `heading-md`: `src/pages/work/amazon.astro`:31, `src/pages/pugs.astro`:52 | 1.4 | 1.35 |
| Heading leading 1.15 to 1.35 (warning) | `heading-sm`: `src/pages/pugs.astro`:24 | 1.556 | 1.35 |

The Work With Me rows are on that page's own block, not in the recipe, so they do not stop the recipe from passing. The two leading warnings are in the recipe and do not block it. One Fontdant check, the rendered one (T13), was not run here.

## 8. How this was checked

- **Seen values** come from a script run over the recorded baseline: all 35 pages (34 plus the redirect), both sizes, at rest and in every recorded state. It uses the comparison script's own colour maths.
- **Dead classes** were confirmed twice: absent or overridden in the built CSS, and with no effect in the baseline. The live site's CSS has the same `*` rule and no typography styles.
- **Results of the mixes**, the focus ring and the line heights were measured in the same browser the look check uses.
- **Contrast and nearest colours** come from Fournée 1.8.1's own functions.
- **Not checked here:** whether Fontdant's Inter has the same letter shapes and widths as Google's. That belongs to the recipe task.
- **Outside the built site, so not listed:** `ezra-site-mockup.html` and `collab-deploy/`.
- **Typo in code, no effect:** `apsect-video` at thinking/[id]:58. Correcting it would add a class that does something, so leave it.
