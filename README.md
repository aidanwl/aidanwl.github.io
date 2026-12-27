# Aidan Lam · portfolio

The Astro site builds to static HTML. The Ricebook copy was reconstructed from the original Astro source, the December filter and stylesheet updates, the cropped portrait, and the third set of project writeups. The WSL working tree is separate. Home and About are approximations of the last edits.

## Local development

The same clone at ~/dev/aidanwl.github.io holds both branches. Use `git switch dev` for the Astro site and `git switch main` for the original site until launch. Commit or stash your edits before switching. Stop the dev server before leaving dev.

Your Fish shell already has the direnv hook. On dev, the .envrc line `use flake` loads the Node.js 24 environment declared in flake.nix. Inspect both files before allowing it.

```fish
cd ~/dev/aidanwl.github.io
git switch dev
cat .envrc flake.nix
direnv allow .
```

After Fish returns to the prompt, run these commands once.

```fish
node --version
npm ci
npm run dev
```

Open the local address printed by Astro. On later visits just run `npm run dev` on dev. If the shell hook is slow, `direnv exec . npm run dev` also works. Plain Nix users can run `nix develop -c fish` instead of using direnv. Other systems can run npm directly with Node 24.14 or newer.

Nix generates flake.lock on first use. Commit it to dev to pin the Nix dependencies. Keep package-lock.json for npm. A new clone or a changed dependency lockfile calls for another npm ci. Fish unloads the environment when the .envrc no longer applies. The packages stay cached on disk.

## Editing

- Edit the introduction and Lately in `src/content/home.md` and the bio in `src/content/about.md`. The portrait is `public/assets/aidan.webp`. Replace the original résumé at `public/assets/Resume.pdf` before applying if it is outdated. Footer links live in `src/layouts/Site.astro`.
- Put one .md or .mdx file per project in `src/content/projects/`. The filename becomes the URL. The highest year appears first. Use a lower order number to place an entry earlier in that year. Type and tags generate the filters. For status, use Ongoing, On hold, or omit the field. Put images in public/assets and documents in public/reports. Restart the development server to generate thumbnails.
- Write posts and notes in `src/content/blog/` with title, date (YYYY-MM-DD), kind (post or note), and an optional topic. Drafts stay hidden in the regular development server and production. Run `npm run review` to build a copy including drafts in dist-review. Source files in any public branch are readable even when marked as drafts.
- Misc entries live in `src/content/misc/`. Shared styles are in `src/styles/base.css`. Local fonts include the handwritten year digits.
- Run `npm run build` to check internal links and original documents. Use `npm run preview` to serve that build. Check the external links and contributor credits separately.

## Review before publishing

The local dev commit moves the original assets into public and replaces the old HTML with Astro. Review the changes with `git diff --stat main...dev`. Check your résumé, project links, personal copy and draft blog sources before pushing. All tracked source files are visible on a public branch, including draft text.

To back up your edits remotely when ready, run `git push -u origin dev`. Compare any WSL edits separately before merging. The supplied Pages workflow runs on main. Configure GitHub Pages to use GitHub Actions when you're ready to deploy. See migration/INVENTORY.md for the original site inventory.
