# Now

Last updated 2026-12-23. Read this first, then `CLAUDE.md`. Why things are the way they are: `docs/look-decisions.md`.

## Where things stand

- The site is rebuilt so that colour and type come from one saved look (Fournee). The approved post fixes and picture descriptions are merged in.
- All of it is on branch `fournee`. **Nothing is live from it.** `main` is unchanged.
- `origin/fournee` and `origin/look-practice` were last pushed at `1bafbb5`. Notes committed after that may not be pushed.
- The private admin page is built, tested and passed a security review at `1bafbb5`. It is **not deployed**: the automatic safety check on the owner's computer refused the deploy, and it was not retried.
- At `1bafbb5`: site build 0 errors, admin tests 75 of 75, look tests 25 of 25. One run of the admin browser test timed out, then passed twice.

## Next, in order

1. Owner puts the admin online (`03-put-admin-online.cmd` in the resume project's `_for-ezra` folder), or says yes to the deploy.
2. Check from outside the owner's computer that the address asks for a login.
3. Owner signs in and tries the panel. Publishing goes to `look-practice`, not the live site.
4. Owner looks at the side by side: `scripts/look-check/reports/side-by-side/index.html`.
5. Owner gives the yes to go live.
6. Merge `fournee` into `main`, watch the deploy, check the live site.
7. Set `GITHUB_BRANCH` to `main` in `admin/wrangler.jsonc`, deploy the admin again, and do one real publish with the owner.

If the live site looks wrong, put the previous version back first and look into it second.

## Open asks for the owner

- Put the admin online (step 1).
- The yes to go live (step 5). It covers the new look code and the new words together.
- Possible typos in approved wording, not changed:
  - Riser feet post: "these will not been visible"
  - Mondrian post: "utilized tweezer and Xacto", "Different height color panels enhances"
  - Fan array post: "Final print files secures fans", and "brain cover design..." starts in lowercase
  - Weyland-Yutani post: a picture described as "optimized_IMG_1154"
  - "Mu-so Qb 2" in the text, "Mu-so Qb2" in the picture descriptions
  - Some picture descriptions repeat ("Templates", "Iterations", "Fitting", "Pendant sketches")
  - The Pugs page still shows "Placeholder" text

## Open bugs

| Id | What | Note |
|---|---|---|
| `superlitev2-12f381` | Pugs page: the "Call or Text" button words are white on white | Old fault, kept so the look matches. Fix after go-live |
| `superlitev2-bf44be` | About page: the phone box under Connect never copies the number | Old fault. Fix after go-live |
| `superlitev2-6a92a7.18` | A light look prints the About page without the logo | Not seen with today's dark look |

## Known limits

- The look check says DIFFERENT for about 1037 pixels in the see-through gray letters; 4 of them are unexplained. See "The look check" in `CLAUDE.md`. Do not loosen it.
- While the admin panel is open, gray words look slightly thinner than they will when published. Read from the code, not watched in a browser.
- Work With Me sets its own text sizes, so single size steps in the panel do not move that page. Overall size and weight controls do.
- Changing the border colour does not move the box edges on the About phone box and the Pugs page, or post links. They follow the text colour.
- On a light background the Army of Me logo on About switches to the all-red version.
- The keyboard focus ring is the browser's own and does not follow the look.
- The look check does not record the Work With Me intro while it plays, how fast fades run, other browsers or printing.
- Text that is hard to read today is kept as it is. Nearest passing colours: `docs/look-audit.md`, section 7.
