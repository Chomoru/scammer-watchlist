# Community Account Reports

A static, searchable directory built with HTML, CSS, and vanilla JavaScript. No build step or backend is needed. The report list is stored in `scammers.json`.

> **Important:** Entries are user-submitted allegations, not verified findings. The listed names may be inaccurate, reused, or outdated. Do not treat a listing as proof of wrongdoing, harass or target anyone, or publish private information. Verify claims independently and use official platform reporting tools.

## Open the website

- **[Open the report directory](https://chomoru.github.io/scammer-watchlist/)** — search submitted handles and account names.
- [Browse this repository](https://github.com/Chomoru/scammer-watchlist) to read the instructions and edit the list.
- [Open the owner-provided shared evidence folder](https://drive.google.com/drive/folders/1LkmGsHFNjP7xHRcSt-FR1oOzABYQqDJS?usp=sharing). Its contents and any association between files and individual reports have not been independently verified.

## Repository map

- `index.html` — page structure and the shared evidence-folder link.
- `styles.css` — dark theme and responsive layout.
- `script.js` — loads the report JSON and filters the entries.
- `scammers.json` — the submitted account names shown on the website. Despite the legacy filename, it contains unverified reports, not verified findings.

## Publish with GitHub Pages

1. Open this repository and select **Settings**.
2. In **Code and automation**, select **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and `/(root)` folder, then click **Save**.
5. Wait for deployment. The Pages screen shows the published URL.

After the changes are merged to `main`, Pages publishes the updated site. It may take a few minutes.

## Add a report

Each object in `scammers.json` uses the existing site fields:

```json
{
  "discord_username": "@submitted-handle",
  "discord_id": "Not provided",
  "roblox_username": "Name supplied by reporter",
  "reason": "Unverified community-submitted allegation. This site has not independently reviewed the claim or matched any evidence file to this account.",
  "date_added": "Not provided"
}
```

Use `Not provided` rather than guessing an ID or date. Keep the report factual and concise, review evidence before associating it with a person, and share only material you have permission to publish. Remove private and unrelated information. The website links to the shared archive but does not claim that any file corresponds to a particular report.

## Preview locally

The page fetches `scammers.json`, so use a local static server instead of opening `index.html` as a `file://` URL. With Python installed, run `python -m http.server` from the repository directory and visit `http://localhost:8000`.
