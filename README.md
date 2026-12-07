# YKREATE site

Static site. All text lives in `site/assets/data/*.json`; HTML files are empty shells.
Run locally: `cd site && python -m http.server 8000`, then open http://localhost:8000 (opening the files directly will not load JSON).
Check your edits: `python validate.py`.

## Files
- `brand.json`  name, accent colours (light/dark), font, menu, software sections, footer links, UI labels
- `home.json`   landing page: hero, stats ({tools} and {sections} fill in automatically), offerings, steps, FAQ, call to action
- `tools.json`  one object per tool. `featured: true` shows it on the landing page. `price` is optional. A tool can list several `sections`.

## Add a tool
Add an object to `tools.json`. Put its image in `assets/images/` and set `image`. Without an image a logo placeholder shows.

## Add a software page
1. Add an entry to `sections` in `brand.json` (`id`, `title`, `page`, `description`).
2. Copy `blender.html` to the new `page` name and change `data-section` to the new `id`.

## Look
Light and dark follow the visitor's system until they press the theme button. Change `accent` and `accentDark` in `brand.json`
(keep the light accent dark enough for white text, and the dark accent light enough for dark text). Neutrals are in the first lines of `style.css`.
