# How to publish and update Word Bistro

Word Bistro is live on **GitHub Pages** at:

**https://snehmistry.github.io/word-bistro/**

Every time you push to the `main` branch, a GitHub Action (`.github/workflows/pages.yml`) publishes the `site/` folder automatically. Only `site/` goes online; the docs and other files stay in the repo.

## Update the site (the usual way)
1. Edit files inside the `site/` folder.
2. (Optional) Preview locally: `cd site && python3 -m http.server`, then open http://localhost:8000.
3. In Terminal, from this project folder, run:

   ```bash
   git add -A && git commit -m "Describe your change" && git push
   ```

4. Wait 1–2 minutes, then refresh https://snehmistry.github.io/word-bistro/. You can watch progress in the repo's **Actions** tab, or with `gh run watch`.

If an update doesn't show up, do a hard refresh (Cmd+Shift+R on Mac) to clear the browser cache.

## Publishing language changes
The menu reads `site/data/index.js`, which is generated from `tools/languages.js`. After you add a language, change its row, or rename it, run the checks before pushing:

```bash
node tools/validate.js <codes>     # 0 errors and 0 warnings
git add site/data/<codes>.js
node tools/build.js --git          # regenerate the index, LANGUAGES.md and PROGRESS.md
node tools/test-batch.js <codes>   # optional browser test, see the comment at the top of the file
git add -A && git commit -m "Add <language>" && git push
```

If you only fix words in an existing language file, just run `validate.js` and push. See [ADDING_A_LANGUAGE.md](ADDING_A_LANGUAGE.md) for details.

## Good to know
- Learners' progress is saved in *their own* browser, so updating the site never erases anyone's progress.
- Learners can back up their progress on the **Progress** page (Export / Import).
- All links are relative, so the site works both in the `/word-bistro/` subfolder and at a domain root.
- Language files load only when a learner opens that language, so the site stays fast with 200 languages.

## Alternative: Cloudflare Drop (no Git needed)
1. Make the zip: `cd site && zip -r ../word-bistro-site.zip . && cd ..` (or right-click `site` → Compress, then rename the zip to `word-bistro-site.zip`).
2. Open https://www.cloudflare.com/drop/ and drag the `site` folder or `word-bistro-site.zip` onto the page.
3. **Within 60 minutes**, claim it with a free Cloudflare account, or it will be deleted.
4. To update it, upload the new folder or zip as a new deployment of the same project in your Cloudflare dashboard (Workers & Pages).
