# rajpreet.dev backup

This repository holds a full copy of [rajpreet.dev](https://rajpreet.dev) as it was served on 21 December 2026: every page, stylesheet, script, font, photograph, video and download. The site is plain static files, so the copy works on any static host with no build step.

## What is here

| Path | Contents |
| --- | --- |
| `index.html`, `style.css`, `script.js` | Home page and the shared code |
| `blog/`, `notes/`, `study/` | Writing |
| `work/` | One page per role |
| `research/` | The frustration and wrongful trading research pages, with their own assets |
| `assets/` | Background photographs, fonts and the class participation video |
| `downloads/` | Downloadable files |
| `scripts/backup.sh` | Refreshes this copy from the live site |

## Refreshing the backup

A GitHub Action (`.github/workflows/refresh-backup.yml`) refreshes the backup automatically at 11:17 Singapore time on the 1st of every month, and commits only when the live site has changed. To run it now, open the Actions tab, choose "Refresh rajpreet.dev backup", and click "Run workflow". If the download does not look like the real site, the run fails and the backup is left as it was.

To refresh by hand, from the repository root:

```bash
bash scripts/backup.sh
```

Then review `git status` and commit. Re-run it whenever the live site changes.

## Serving it if the current host disappears

To preview locally:

```bash
python3 -m http.server 8000
```
To put it online with GitHub Pages: in this repository's Settings, open Pages, choose "Deploy from a branch", and pick `main` with the `/ (root)` folder. The `.nojekyll` file makes GitHub serve the files exactly as they are. To serve it at rajpreet.dev, add the domain in the same Pages settings and point the domain's DNS at GitHub Pages.
