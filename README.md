# Family Charades

Three buttons: Kids, Easy, Hard. Announce the prominent category before silently acting the clue. No timers, scores, accounts or analytics. No arbitrary character-plus-action combinations.

## Library v3

2,000 unique normalized IDs. Difficulty counts: {"kids":634,"easy":864,"hard":502}. Category counts: {"animals":175,"characters":120,"movies_tv":346,"songs":161,"people":113,"actions":392,"objects":282,"food":197,"places":140,"sports":74}. One clue per card, with difficulty, age recommendation, category, subcategory and tags. New categories include objects, foods, places and sports. Recognition and age recommendations are editorial estimates, not empirically validated.

Edit library.json and run node build.mjs to update the embedded snapshot.

## History

Version 3 starts with fresh counters using a new local-storage key. History is local to the current browser and origin; it is not synchronized across devices. Clear site data to reset manually. The site is static and has no backend.

Responsive mobile interface with safe-area support, landscape and dark mode.

Play: https://wrgr.github.io/charades/
