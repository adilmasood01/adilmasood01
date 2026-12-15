# Updating the profile README

The profile uses Direction B: a terminal-style SVG hero with native GitHub Markdown content for mobile readability and accessibility.

`data/profile.json` is the source of truth for the hero’s personal copy, project details, stack, links, and current status. Update that file and then run `npm.cmd run build:assets` in Windows PowerShell (or `npm run build:assets` elsewhere). The local build generates only `banner-light.svg` and `banner-dark.svg`.

## Update the README content

The native README sections mirror `profile.json`. When you change projects, stack, links, location, availability, or status, update the corresponding README text as well.

## Contribution visual

The scheduled GitHub Action is the only generator of `assets/contribution-snake-light.svg` and `assets/contribution-snake-dark.svg`. Do not generate or overwrite those files locally. Enable GitHub Actions and grant workflows read/write permissions before its first run.

Use `preview.html` to inspect the GitHub-style layout. Its `390px` control checks the phone-width presentation, and its theme control checks the light/dark asset variants.
