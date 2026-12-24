# Decisions made while rebuilding the look

Made without stopping to ask, as the brief wanted. December 23, 2026. Each can be changed later.

## The look

- **One look, two sets of colours.** A Fournee recipe holds one set, and this site needs two: dark for most pages, light for Work With Me. So `src/theme/look.json` holds both and shares the type.
- **Same look first.** Where one role could not hold two of today's grays, a small calculated colour was added in `src/theme/site.css`.
- **Quiet gray text is painted see-through.** As a solid gray, the letters looked visibly thinner than before. It still follows the look's muted colour.
- **The look check was not loosened for that.** It reports about 1037 pixels, nearly all where two gray letters touch. Four are unexplained.
- **Whole cards still dim by opacity** when the pointer is on a neighbour. So do the mobile menu icons, the About resume button and a few Pugs lines, where a gray of its own moved some pixels.
- **Post text and links stay white,** as they render today. The accent blue is in the recipe but paints nothing yet.
- **Logos never follow the look.** The Army of Me logo on About switches to its all-red version on a light background.
- **Work With Me keeps the system font** while the site is in Inter. Pick any other font and it follows.
- **All of Fournee's fonts ship with the site** (about 6 MB), so any of them can be published. Visitors download only the ones in use.
- **Words wait a moment for the right font** instead of flashing in a stand-in.
- **Old faults were kept** so the look matches: the Pugs "Call or Text" words were white on white, and the About phone box did not copy (both fixed December 24).

## The admin page

- **It publishes to a practice branch first** and shows a private practice copy of the new pages, because the old live pages cannot show a colour change.
- **Publishing writes two files only,** and the style sheet is always made inside the Worker from a checked look.
- **Going back** only accepts looks from the look file's own history.
- **The site's address is fixed in the code,** so no setting can turn the page into a window onto other sites.
- **Published commits carry a made-up author address,** so no real one lands in the public history.
- **Adding your own fonts is hidden,** because a published look may not hold them.
- **It logs reasons only,** never a login, an address or a key.

## Found in Fournee 1.8.1 (nothing was changed there)

- `steps.recipe()` leaves out calculated colours pinned by hand, so publishing would lose them. The admin adds them back.
- `KitchenRecipe.clean` copies pins, gradients and the standard into the recipe's colours when an app does not pass `designColors`.
- `delivery/dist/mise.mjs` leaves out the seven derived roles, such as `scrim`. `look.mjs` repeats them.
- A recipe holds one mode, and the generated CSS sets `color-scheme`, which changes focus rings. `project.mjs` was not used for that reason.
- Preset names in the panel turn invisible on a site with a bare `* { color }` rule.
- There is no weight setting below 400.
