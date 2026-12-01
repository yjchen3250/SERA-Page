# SERA Project Homepage

Project website for **SERA: Coupling Representative Selection and Budget Allocation for Video Token Compression**.

## GitHub Pages setup

- Repository: `yjchen3250/SERA-Page`
- Publishing source: `main` branch, `/ (root)` folder
- Expected URL after publication: https://yjchen3250.github.io/SERA-Page/

In the repository, open **Settings → Pages → Build and deployment**. Select **Deploy from a branch**, then `main` and `/ (root)`, and save.

The site uses static HTML, CSS, and JavaScript. No build step or package installation is required. Keep `index.html` and `.nojekyll` at the repository root and preserve the `assets/` folder.

## Local preview

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Open http://127.0.0.1:8765/.

## Updating the page

Edit `index.html`, `styles.css`, `script.js`, or files under `assets/`, then commit the changes to `main`. Once Pages is configured, changes to this branch are published automatically.

Paper and code buttons intentionally remain marked **coming soon**. The BibTeX is provisional; update it together with the paper button when the arXiv record is available.
