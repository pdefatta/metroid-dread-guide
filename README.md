# Metroid Dread pocket guide

An unofficial mobile companion guide for Metroid Dread. It starts as a new game. Tell it what you just picked up, and the rest follows.

## What's in it

- **Next**: a nudge toward the next upgrade, then the area, then every step if you ask. It also points to fights on the way and items you can get now.
- **Map**: how the areas connect, their ways out, and what you left behind.
- **Suit**: all 23 upgrades. These ticks decide what counts as reachable everywhere else. It also works out what your missile and energy counters should say.
- **Items**: all 123 items on room maps you can drag, pinch and open full screen, plus the same items as a list. Locks in the way are marked with what they look like.
- **Fights**: help with EMMI by light color, and boss pages by phase.

Also under Next: **What's in my way?** for doors and blocks, **Skips and rewards**, and **Options**.

Later names stay hidden until you reach them. **Show spoilers** is under Options, at the bottom of Next.

## Put it online

In the repository, open Settings, then Pages. Under Build and deployment, choose Deploy from a branch, then `main` and `/ (root)`. The address appears there after a minute or two.

## Put it on your phone

1. Open the site in Safari (iPhone) or Chrome (Android).
2. iPhone: tap Share, then Add to Home Screen. Android: open the menu, then Install app.
3. Open it from the new icon while online. After that it works offline.

Everything you tick stays on your device. Back it up or restore it under Options. On iPhone, add the guide to your Home Screen before you tick anything, because Safari's copy doesn't carry over to the icon.

## Already playing?

Open Suit and tick every upgrade you own. Next, Map and Fights catch up by themselves. Then tick the items you've found under Items.

## Change the guide

It is plain HTML, CSS and JavaScript with no build step. After changing any file, also change `VERSION` in `sw.js`, or phones will keep showing the old copy. If you add, move or rename a file, update the `FILES` list in `sw.js` too.

- `index.html` and `css/guide.css`: layout and styles
- `js/`: `app.js` pages, `map.js` the room map, `art.js` drawings, `install.js` offline support
- `data/`: `route.js` areas, upgrades, steps and map markers, `maps.js` room shapes, ways out and locks, `items.js` every item, `fights.js` EMMI and bosses, `extras.js` doors and blocks, skips, rewards and sources
- `icons/`: Home Screen icons

Each item has an `id` that saved ticks depend on. Change the words freely, but keep the `id`. Upgrade names in `route.js` work the same way.

Keep `index.html`, `sw.js` and `manifest.webmanifest` in the top folder. Please don't commit official game art, because the repository may be public.

## What isn't exact

- Rooms are simplified shapes.
- Locks are drawn near the item they guard, not on the exact tile.
- Three item spots are a best guess: Cataris 13 and 15, and Burenia 8. Their cards say so.

## Credits

Sources are listed under Options in the guide. This is a fan project. It is not affiliated with or endorsed by Nintendo, who own Metroid. The icon and drawings are original.
