# Updating the profile README

The profile combines Direction A’s serif typography with Direction B’s terminal-style SVG banner. GitHub renders the numbered projects as native Markdown headings in a single column.

`data/profile.json` is the source of truth for the hero’s personal copy, project details, stack, links, and current status. Update that file and then run `npm.cmd run build:assets` in Windows PowerShell (or `npm run build:assets` elsewhere). The local build generates only `banner-light.svg` and `banner-dark.svg`.

## Update the README content

The native README sections mirror `profile.json`. When you change projects, stack, links, location, availability, or status, update the corresponding README text as well.

## Contribution visual

The scheduled GitHub Action is the only generator of `assets/contribution-snake-light.svg` and `assets/contribution-snake-dark.svg`. Do not generate or overwrite those files locally. Enable GitHub Actions and grant workflows read/write permissions before its first run.

Keep `preview.html` in sync with the README when editing profile content. This standalone design preview uses a two-column grid that collapses to one column with the `390px` control. The theme control switches both SVG assets. The original design references remain in `preview/preview-a.html` and `preview/preview-b.html`.
