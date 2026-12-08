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

## Good to know
- Learners' progress is saved in *their own* browser, so updating the site never erases anyone's progress.
- Learners can back up their progress on the **Progress** page (Export / Import).
- All links are relative, so the site works both in the `/word-bistro/` subfolder and at a domain root.

## Alternative: Cloudflare Drop (no Git needed)
1. Make the zip: `cd site && zip -r ../word-bistro-site.zip . && cd ..` (or right-click `site` → Compress, then rename the zip to `word-bistro-site.zip`).
2. Open https://www.cloudflare.com/drop/ and drag the `site` folder or `word-bistro-site.zip` onto the page.
3. **Within 60 minutes**, claim it with a free Cloudflare account, or it will be deleted.
4. To update it, upload the new folder or zip as a new deployment of the same project in your Cloudflare dashboard (Workers & Pages).
