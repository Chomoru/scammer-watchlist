# Discord & Roblox Community Watchlist

A small, static directory built with HTML, CSS, and vanilla JavaScript. No build step or backend is needed; entries are loaded from `scammers.json` at runtime.

> The included entries are conspicuous examples only, not reports about real accounts. Replace them only with information you have independently verified and can present factually. A listing is not proof of wrongdoing; provide a way to correct mistakes and comply with applicable privacy and defamation laws.

## Enable GitHub Pages

1. Open this repository on GitHub and select **Settings**.
2. In the **Code and automation** section, open **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and the `/(root)` folder, then click **Save**.
5. Wait for the Pages deployment to finish. The published URL appears on the Pages settings screen and normally looks like `https://OWNER.github.io/REPOSITORY/`.

The site uses relative paths, so it works from the repository root and under a project Pages URL.

## Add an entry

1. Open `scammers.json` and choose **Edit** (or edit the file locally).
2. Add another object inside the top-level array. Separate objects with commas, but do not add a comma after the final object:

   ```json
   {
     "discord_username": "discord-name",
     "discord_id": "123456789012345678",
     "roblox_username": "roblox-name",
     "reason": "Short, factual note describing the verified report.",
     "date_added": "2026-12-30",
     "is_placeholder": false
   }
   ```

3. Use the account's numeric Discord ID as the stable reference; verify it directly in Discord. Keep the note concise, factual, and supported by evidence. Do not publish private information.
4. Commit the change. GitHub Pages will redeploy automatically; refresh the page after the deployment completes.

Every entry needs string values for `discord_username`, `discord_id`, `roblox_username`, `reason`, and `date_added`, using `YYYY-MM-DD` for dates. Keep `is_placeholder: true` on examples; the page displays an **EXAMPLE ONLY** label for those entries. For real entries, set it to `false` or omit it.

## Local preview

Because the page fetches `scammers.json`, open it through a local static server rather than directly as a `file://` URL. For example, with Python installed, run `python -m http.server` from this directory and visit `http://localhost:8000`.
