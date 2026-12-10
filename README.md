# Multiplayer menu: accessibility-first redesign

Concept for the Modern Warfare II multiplayer mode menu. Plain HTML, CSS and JavaScript, no build step.

## Run locally
Open the folder in VS Code and run **Live Server** on `index.html`, or run `python3 -m http.server` here and visit http://localhost:8000.

## Publish on GitHub Pages
Upload everything in this folder, then **Settings > Pages > Deploy from a branch > main / (root)**. The site appears at `https://<your-username>.github.io/<repo-name>/`.

## Iterations
- `index.html` is always the latest iteration (currently **v7**).
- `iterations/` keeps earlier versions as single files you can open on their own:
  - `v1-modern-sidebar.html`: the first sidebar menu with the in-browser editor removed.
  - `v2-stencil-sidebar.html`: stencil and dog-tag styling, with the Daily challenges and Party panels.
  - `v3-open-hero.html`: panels removed, info card in the lower middle.
  - `v4-info-panel.html`: info panel on the right with a picture and facts list.
  - `v5-tile-screen.html`: rebuilt around the "before" tile-grid screen's modes (Multiplayer, Campaign, Cooperative).
  - `v6-reflow.html`: latest. Real responsive layout (WCAG 1.4.10): no scale-to-fit, so browser zoom enlarges text and the layout re-arranges (3 columns, then 2, then one column below 1100 px wide). No sideways scrolling at 320 px.
  - v6 (`index.html`): same layout, restyled to match the reference screenshot (uppercase tracked type, flat black sidebar, light heading plates, slate tiles).
- To start a new iteration, ask Claude. It will save the current `index.html` into `iterations/` before changing it.

## Changing content
- `data/modes.js`: modes, groups, descriptions and image paths.
- `index.html`: tabs, challenges and party names.
- `style.css`: colors (the variables at the top), sizes and effects.

## Adding images
Missing files fall back to a generated placeholder, so add them one at a time. Use only images you made or have permission to use.

| File | Size | Used for |
| --- | --- | --- |
| `assets/images/background.jpg` | 1920 x 1080 | Full-screen backdrop behind the whole menu |
| `assets/images/modes/<mode>.jpg` | 1440 x 600 | Picture at the top of the info panel for that mode |
| `assets/images/thumbs/<mode>.jpg` | 128 x 128 | Tile thumbnail (dark, muted-color silhouette of the picture) |

Keep text out of images, and keep each file under about 400 KB. Set `credit: "..."` on a mode in `data/modes.js` to show a credit.

## Accessibility features
- Every mode is visible at once. One vertical list, no scrolling, no horizontal carousel.
- Grouping: tan tag headings, 36 px between groups (28 px in larger text) and 10 px within them, plus a hazard-stripe divider under the title.
- Navigation: Up and Down move through modes and stop at the ends. Page Up and Page Down jump between groups. Enter selects.
- Focus is a thick white ring, an arrow, a bar and a lighter tile. Selected is a check badge plus the word "Selected". Neither relies on color.
- Text is on opaque panels, never directly on artwork.
- No options menu (out of scope). The page follows the device's high-contrast and reduced-motion settings. Back, Options and Settings are visual only.

Not tested with a controller or screen reader.


## Logo
The logo is already at `assets/images/logo.png` (about 300 x 60, transparent PNG). It appears in the top-left corner of the sidebar; if the file is missing, nothing is shown.

## Image alt text
Each mode has an `alt` description in `data/modes.js`. It is read for the large picture in the info panel. The small tile thumbnails are hidden from screen readers because they repeat that picture next to the mode name.
