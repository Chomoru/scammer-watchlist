# Account Watchlist

A static, searchable, owner-maintained directory built with HTML, CSS, and vanilla JavaScript. No build step or backend is needed. The entries are stored in `scammers.json`.

> **Important:** Owner-maintained entries are reports, not independently verified findings. Names may be inaccurate, reused, or outdated. Do not treat a listing as proof of wrongdoing, harass or target anyone, or publish private information. Verify claims independently and use official platform reporting tools.

## Open the website

- **[Open the account watchlist](https://chomoru.github.io/scammer-watchlist/)** — search submitted handles and account names. Select an entry to expand its details and evidence links.
- [Browse this repository](https://github.com/Chomoru/scammer-watchlist) to read the instructions and edit the list.
- [Open the owner-provided shared evidence folder](https://drive.google.com/drive/folders/1LkmGsHFNjP7xHRcSt-FR1oOzABYQqDJS?usp=sharing). Its contents and any association between files and individual entries have not been independently verified.

## Repository map

- `index.html` — page structure and the shared evidence archive link.
- `styles.css` — dark theme and responsive layout for expandable entries.
- `script.js` — loads the report JSON, filters entries, and displays available evidence links.
- `scammers.json` — the submitted account names shown on the website. Despite the legacy filename, it contains reports, not official findings.
- `proofs/` — optional report-specific evidence folders in this repository.

## Publish with GitHub Pages

1. Open this repository and select **Settings**.
2. In **Code and automation**, select **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the branch containing the site and `/(root)` folder, then click **Save**.
5. Wait for the Pages deployment to complete. The Pages screen shows the published URL.

## Add a report and evidence

Each object in `scammers.json` uses these fields:

```json
{
  "discord_username": "@submitted-handle",
  "discord_id": "Not provided",
  "roblox_username": "Name supplied by reporter",
  "reason": "Report details with verification status.",
  "date_added": "Not provided",
  "proof_folder": "proofs/example-account"
}
```

`proof_folder` is optional and should only be set when a report-specific folder exists and its contents have been reviewed. The folder link opens from the expanded entry. `proof_url` is also supported for a report-specific HTTPS evidence link. Without either field, the entry links to the shared archive and explicitly states that files have not been matched to that report. Do not attach the same archive URL as though it were proof for each individual entry.

Use `Not provided` rather than guessing an ID or date. Keep descriptions factual and concise, share only material you have permission to publish, and remove private or unrelated information. Never present an allegation as verified unless its report-specific evidence has actually been reviewed.

## Preview locally

The page fetches `scammers.json`, so use a local static server instead of opening `index.html` as a `file://` URL. With Python installed, run `python -m http.server` from the repository directory and visit `http://localhost:8000`.
