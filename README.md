# Discord & Roblox Community Watchlist

A static, searchable directory built with HTML, CSS, and vanilla JavaScript. No build step or backend is needed. The list comes from `scammers.json`; each entry can link to its own evidence folder in this repository.

> **Examples only:** the included accounts are fictional placeholders, not reports about real people. Replace them only with carefully verified, factual information and evidence you have permission to publish. A listing is not proof of wrongdoing. Do not publish private or identifying information, and provide a way to correct mistakes.

## Open the watchlist

- **[Open the watchlist website](https://chomoru.github.io/scammer-watchlist/)** — the page has a search bar for Discord names, Discord IDs, Roblox usernames, and notes. If it is not published yet, follow the Pages setup below.
- [Browse this repository](https://github.com/Chomoru/scammer-watchlist) to read the instructions, edit the list, and view proof folders.

On the website, type in the search bar to narrow the list. Select **Open proof folder** on an entry to view the files for that report in GitHub. Use **Copy** beside a Discord ID to copy the stable numeric ID; verify IDs directly in Discord.

## Repository map

- `index.html` — page structure.
- `styles.css` — dark theme and responsive layout.
- `script.js` — loads the JSON data, filters search results, and creates the proof-folder links.
- `scammers.json` — the accounts shown on the website. Edit this file to add, change, or remove entries.
- `proofs/` — one folder per entry. Put that entry's permitted evidence in its folder; the site links to the matching GitHub folder.

## Publish with GitHub Pages

1. Open this repository and select **Settings**.
2. In **Code and automation**, select **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and `/(root)` folder, then click **Save**.
5. Wait for deployment. The Pages screen shows the published URL. The link above uses the usual project-site URL.

After changes are committed to `main`, Pages automatically publishes the updated site. It may take a few minutes.

## Add an entry and its proof folder

1. In `proofs/`, create a folder using a lowercase, hyphenated slug, such as `proofs/example-new-account/`. Add that account's evidence files there. GitHub can display common image and video files; you can also include a short `README.md` explaining the files and context. Only upload evidence you have reviewed and have permission to share. Redact private details and avoid exposing unrelated people.
2. Edit `scammers.json`. Add one object inside the top-level array, using the same folder path in `proof_folder`:

   ```json
   {
     "discord_username": "discord-name",
     "discord_id": "123456789012345678",
     "roblox_username": "roblox-name",
     "reason": "Short, factual summary of the report.",
     "date_added": "2026-12-30",
     "proof_folder": "proofs/example-new-account",
     "is_placeholder": false
   }
   ```

3. Keep commas between array items, but do not put one after the final item. Check that the Discord ID is correct and that the proof folder path matches exactly. `proof_folder` must use `proofs/` followed by a lowercase letters/numbers/hyphens slug. The website builds a link to that folder on GitHub.
4. Commit both the JSON entry and the evidence files. After deployment, search for the entry and select **Open proof folder** to check the link.

Every entry needs string values for `discord_username`, `discord_id`, `roblox_username`, `reason`, and `date_added` (use `YYYY-MM-DD`). `proof_folder` is optional, but add it if the entry should have a folder link. Set `is_placeholder: true` for examples to display the **EXAMPLE ONLY** label; omit it or set it to `false` for actual entries.

## Preview locally

The page fetches `scammers.json`, so use a local static server instead of opening `index.html` as a `file://` URL. With Python installed, run `python -m http.server` from the repository directory and visit `http://localhost:8000`.
