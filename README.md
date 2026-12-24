# Family Charades

Three gameplay buttons: Kids, Easy, Hard. Each tap reveals one random clue for silent acting (no drawing, talking, singing or sounds). No timers, teams, scoring, accounts or analytics.

## Library v2

Exactly 1,000 unique normalized IDs. {"kids":270,"easy":432,"hard":298}. Categories: {"animals":175,"characters":120,"movies_tv":142,"songs":161,"people":113,"actions":289}. Removed all 139 arbitrary character/animal-plus-action combinations and replaced them with standalone actions. Some adult songs and films may be less universally familiar; recognition and age tags are editorial estimates.

Each card has id, prompt, difficulty, category, subcategory, age_min, and tags. Edit library.json and run `node build.mjs` to update the embedded library in index.html.

## Mobile and hosting

Responsive iOS/Android layout with large touch targets, safe-area insets, landscape and dark mode. History persists on the same browser/origin when local storage is available; simultaneous independent devices do not share history. To reset history, clear the site's browser data. Deploy main / root via GitHub Pages.

Play: https://wrgr.github.io/charades/
