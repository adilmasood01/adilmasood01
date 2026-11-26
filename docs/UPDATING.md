# Updating the profile README

Visual direction is **Direction B** (`preview/preview-b.html`): terminal chrome, mono type, accent `#087e5b` / `#4ee3ad`.

`data/profile.json` is the single source of truth for project details, stack entries, and links.

## Add or edit a project

1. Update the relevant object in `projects`.
2. Run `node scripts/build-assets.mjs` (or `npm.cmd run build:assets` on Windows PowerShell).
3. Add the corresponding light/dark project `<picture>` row to `README.md` if adding a project. Link labels use `[Live]` / `[Demo]` / `[Case study]` to match Direction B.

## Change the stack or links

1. Update `stack` or `links` in `data/profile.json`.
2. Rebuild assets with `node scripts/build-assets.mjs`.
3. For link changes, also update the matching README anchor. CTA SVGs are visual labels (`./portfolio`, `linkedin`, `contact`); anchors provide destinations.

## Contribution visual

The scheduled workflow writes the light and dark contribution SVGs into `assets/`. Enable GitHub Actions and allow workflows to have read and write permissions before the first run.
