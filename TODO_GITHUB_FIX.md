# GitHub deployment fixes for this React (Vite) project

## What I found
- Project builds successfully with `npm run build`.
- There is **no GitHub deployment configuration** in the repo (no `gh-pages` / no `homepage` / no `predeploy` / no `deploy` script).
- For GitHub Pages (or any static hosting with a subpath), Vite often needs `base` configured.

## Likely deployment issue
Most common reason this project “doesn’t deploy on GitHub”:
- **GitHub Pages serves from a subpath** like `/repo-name/` but the app is built assuming `/`.
- Result: blank page / 404 for JS/CSS assets.

## Fixes to apply
1. Add `base: './'` in `vite.config.js` so assets resolve correctly for GitHub Pages.
2. (Optional but recommended) Add a deploy script for `gh-pages` OR document how to deploy using GitHub Pages “Build and deployment”.

## Current status
- Build works locally.
- Next: patch `vite.config.js` with `base: './'` and re-run build.

