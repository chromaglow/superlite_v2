# Look check

Proves that a new build of the site looks the same as it did before. It opens every page in a
hidden browser at 1280 and 390 wide, and compares it to a saved record (the baseline).

## Compare a build

Build and serve the site as usual, then from the repo root:

```
node scripts/look-check/compare.mjs --url http://localhost:4321
```

Or skip the server and point it at the built folder. It serves the folder itself and stops when done:

```
node scripts/look-check/compare.mjs --dist dist
```

The full check takes about a minute. While working on one page, add `--page about` (or `home`, `work/amazon`; repeat it for more pages).
The report then says PARTIAL: only a full run counts as proof.

- **Exit code 0:** the same. **1:** something is different. **2:** the check could not run.
- **Report:** `scripts/look-check/report/report.md`, with before, after and diff pictures. Everything, including
  notes, is in `report.json`. Use `--out <folder>` when two checks run at the same time.

## First time on a computer

```
cd scripts/look-check
npm install
npx playwright-core install chromium-headless-shell
```

The baseline is about 400 MB, so it is not in git. To make it again, build the commit it stands for in a
separate worktree (not in your working copy), then:

```
node scripts/look-check/baseline.mjs --dist <that worktree>/dist --commit <sha>
```

Changing `capture.mjs` also means making the baseline again, from the same commit.

It will not overwrite an existing baseline unless you add `--replace`. Do that only when the site is *meant*
to look different from now on, never to make a failing check pass.

The baseline belongs to the computer that made it: Work With Me uses the system font, which differs between computers.

To judge a build by a second record, leave the first one alone and name another folder (git ignores `reports/`).
Set it for both recording and comparing:

```
LOOK_BASELINE=scripts/look-check/reports/baseline-second node scripts/look-check/baseline.mjs --dist <build> --commit <sha>
LOOK_BASELINE=scripts/look-check/reports/baseline-second node scripts/look-check/compare.mjs --dist dist
```

## What it checks

- **Every page in the build**, including redirects, plus any page that is new or gone. (With `--url`, a new page is
  noticed only if another page links to it.)
- **Every visible element:** position and size, wording, links, background, borders, corners, shadows, icon colours,
  underlines, list markers, and the font actually drawn, with its size, weight, line height, letter spacing and line breaks.
- **The colour a visitor sees:** an element's own colour, faded by the opacity of everything around it, over the
  backgrounds behind it. White at 60% on black and a plain `#999999` count as the same.
- **States:** hover and keyboard focus on every link and button, the open phone menu, the open lightbox,
  the "Copied!" messages, a scrolled page, and Work With Me after its intro has finished.
- **Pictures:** the full page, each state above, and a close-up of each kind of link or button.

## What it lets through

Only these two, and there is no option to loosen them:

- **Rounding.** Computed colours are kept unrounded and may differ by half a level, which is all that rounding
  can cause, so a change of a single level is caught. Screenshot pixels may differ by one level.
- **Text smoothing.** The browser softens letter edges by how light the letter's own colour is, so white at 60%
  and `#999999` differ slightly at the edges. The check measures that effect for each pair of colours on sample text,
  and accepts an edge pixel only if it lands where the measurement says. This applies only to text whose paint changed
  and that passed every other check. Everything else gets none. A different copy of the same font still fails.

An element's raw colour, raw opacity and font list are written to `report.json` as notes. They are expected to
change when opacity becomes a real colour, so they do not fail the check.

## What it does not check

- The Work With Me intro while it plays, or how fast fades run. Only the finished state is compared.
- Focus close-ups are drawn without letters, because the ring crosses them. The letters' colour and type while
  focused are still checked.
- Photos are drawn without the browser's smoothing, because that varies from run to run. A changed, moved,
  resized or faded photo is still caught.
- Other browsers, and printing.

Tests for the comparison rules: `npm test` in this folder.

## The owner's side by side

Takes two builds: today's site and the new one. Makes a page with Home, About, one post and Work With Me (computer and
phone), a close-up of the gray header words, the loud test look, and a list of the pages with new words. Run it again whenever the new build changes.

```
node scripts/look-check/side-by-side.mjs --old <today's dist> --new <new dist>
```

Open `scripts/look-check/reports/side-by-side/index.html`. `--post <folder name>` picks another post (the default is the
last one, by name, that both builds have). `--out <folder>` changes where it goes.

## Words and picture descriptions

```
node scripts/look-check/words.mjs <build> <build>
```

Lists the pages whose words or picture descriptions differ. Exit code 0 means none do.

## The loud test look

Lists every colour and font that stays the same when the loud test look is put on a build. About two minutes in all;
`--part 1/3`, `2/3`, `3/3` splits it.

```
node scripts/look-check/loud-scan.mjs --dist <built site folder>
```

`reports/` is not in git.
