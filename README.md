# FocusMode.github.io
My personal application, designed to beat procrastination

**Live site:** https://desterionixx.github.io/FocusMode.github.io/

## Deployment (automatic)

The site is deployed automatically via GitHub Actions (`.github/workflows/deploy.yml`):

1. On every push to `main`, the workflow installs dependencies, runs `npm run build`,
   and force-pushes the `dist/` folder to the `gh-pages` branch.
2. GitHub Pages serves the `gh-pages` branch.

**To update the site, just do:**

```bash
git add -A
git commit -m "your changes"
git push
```

That's it — no manual build or deploy needed. Check the **Actions** tab on GitHub for build status.

## Local development

```bash
npm install
npm run dev      # dev server
npm run build    # production build into dist/
```

Note: `vite.config.js` contains `base: '/FocusMode.github.io/'` — required for GitHub Pages.
Do not change it unless the repository name changes.
