# Family Charades

A static, mobile-friendly charades game for multicultural families. Three gameplay buttons: Kids, Easy, Hard. Each draw consumes a unique card; no automatic recycling. Browser local storage preserves history across reloads on the same browser and origin. No account, analytics, timers or scores.

## Prompt library

Exactly 1,000 unique normalized prompt IDs: 270 Kids, 432 Easy, 298 Hard. There are 711 standalone entries and 289 acting scenarios, including compound character and animal prompts. Difficulty and age recommendations are editorial estimates. Some adult songs and films may be less universally familiar.

Categories: animals (250), characters (184), movies/TV (142), songs (161), people/roles (263). Each card has a stable ID, prompt, difficulty, category, subcategory, minimum recommended age and tags.

`library.json` is the editable source; `index.html` embeds a snapshot for offline use. Run `node build.mjs` after editing the library.

## Hosting

In GitHub, Settings → Pages → Deploy from a branch → main → / (root) → Save.

Expected URL after deployment: https://wrgr.github.io/charades/

To reset history, clear this site's data in your browser.
