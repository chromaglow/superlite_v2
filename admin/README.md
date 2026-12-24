# The private admin page

This shows your site with the Fournee settings panel on top. Change the look, see it on any page, and publish it. Visitors see nothing until you publish. Only you can open it.

## What it does

- **Look at any page.** It shows the page with a button at the top right. While you practise, that is a copy of the site packed into the admin; once you go live, it is the live page. Links keep you inside the private copy, Work With Me included.
- **Change the look.** Use the panel, or right-click something on the page to recolour it.
- **Two sets of colours.** The dark pages have one set and Work With Me's white part has the other; the panel shows the set of the page you are on. If your draft also changes the other set, the panel says so, and Publish asks what to send. Fonts and text sizes are shared.
- **The panel keeps its own colours.** They do not follow the look you are trying, so you can always read the controls. Swatches and previews do follow it. The colours are in `client/panel-look.json`.
- **Keep a draft.** Changes are kept as you make them and are there on your next visit. Closing the panel shows the published look; opening it brings the draft back.
- **Publish.** Saves two files to GitHub in one step: `src/theme/look.json` and `src/theme/look.css`. Nothing else can be written.
- **Go back.** "Earlier looks" lists every published look by date. See one on the page first, then publish it again.

The home page and the other dark pages share one set of colours. Work With Me has its own light set. Type is shared. One Publish saves everything.

## Set it up

You need a Cloudflare account that looks after your domain, and this repo on your computer.

1. **Protect the address first.** In Cloudflare, open Zero Trust, then Access, then Applications. Add a self-hosted application for the admin address, with one Allow rule for your own email address. Do this before step 6, so the page is never open.
2. **Note two values** from that screen: the application's **audience tag** (64 letters and digits) and your **team domain** (it ends in `cloudflareaccess.com`).
3. **Make a GitHub key.** On GitHub: Settings, Developer settings, Fine-grained tokens. Give it this one repo only, with **Contents: read and write**. Nothing else. (Only if the repo ever becomes private does it also need **Actions: read**, so the panel can tell you when a publish is live.) Set an end date and put it in your calendar.
4. **Make the practice branch.** On GitHub, create a branch named `look-practice` from the branch that holds the look files.
5. **Build the site.** In the main folder, run `npm install`, then `npm run build`. The result is in `dist`.
6. **Put it online.** In this folder:

   ```
   npm install
   npx wrangler login
   npx wrangler secret put ACCESS_TEAM_DOMAIN
   npx wrangler secret put ACCESS_AUD
   npx wrangler secret put ALLOWED_EMAIL
   npx wrangler secret put GITHUB_TOKEN
   npm run pack -- ../dist
   npx wrangler deploy
   ```

   Each `secret put` asks for the value and keeps it in Cloudflare. Never write one in a file here: this repo is public. If Cloudflare asks to create the Worker first, say yes. `npm run pack` packs the built site as the practice copy.
7. **Check it.** Open the address in a private window: you should get a login page. Log in: you should see your home page with the button at the top right.

If any setting is missing or misspelled, the page refuses everyone and says it is not set up. The Worker's log in Cloudflare names the setting, never its value.

## Live, and how to practise

`GITHUB_BRANCH` in `wrangler.jsonc` is `main`. The pages come from the live site, and Publish changes it for everyone, usually within a few minutes. The panel says "publishing", then "live", or that it failed and where.

To practise without touching the live site, set `GITHUB_BRANCH` to `look-practice`, build the site, run `npm run pack -- <folder of the built site>`, and deploy. The panel then says it is a practice copy. It shows the pages as they were when you packed them, with your practice looks painted on top. Set it back to `main` and deploy again when you are done.

## When something goes wrong

| What you see | What to do |
|---|---|
| "Not allowed." | You are logged in with another address, or the login ran out. Reload the page |
| "The published look changed since you opened this page" | It was changed somewhere else. Reload; your draft is kept |
| GitHub did not accept the key | The key ran out or lacks a permission. Make a new one and run `npx wrangler secret put GITHUB_TOKEN` |
| Publishing failed | Follow the link to the build. The site stays as it was |
| You want it off right now | Delete the GitHub key on GitHub. Nothing can be published after that |

## How it is kept safe

- Cloudflare asks for a login, and the Worker then checks that login itself on every request: who signed it, who it is for, when it ends, and whose it is.
- The style sheet is made inside the Worker from a checked look. It never accepts one from the browser.
- A publish must come from the admin page itself, and is refused if the look changed in the meantime.
- It can only show pages of this one site or its practice copy, always behind the same login, and tells search engines and browsers to keep nothing.
- The GitHub key stays inside the Worker and is never sent to the page or the log.

## For whoever changes the code

| Command | What it does |
|---|---|
| `npm test` | Runs the real Worker on your computer against a pretend GitHub and pretend logins. No network, no real keys |
| `npm run test:browser` | Packs the built site and uses the panel on it in a real browser: Home, a post and Work With Me. Run `npm run build` in the main folder first |
| `npm run pack -- <built site>` | Packs that build as the practice copy, and stops if it is past Cloudflare's free limits |
| `npm run check` | Packs the Worker without putting it online |

The look's format and rules are in `docs/look-format.md`. The admin runs the same code as the site: `src/theme/look.mjs`.
