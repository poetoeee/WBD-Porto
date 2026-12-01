# Edo Aprima: personal site

Static site, no build step. Open `index.html` or serve the folder.

The previous terminal portfolio is kept at tag `v1-terminal`
(`git checkout v1-terminal` to view it).

## Structure

```
index.html            page markup (hero + about text live here)
css/style.css         styles
js/content.js         ALL lists: links, experience, photos, projects, awards, stack, signature
js/main.js            behaviour only
assets/images/photos/     01.jpg, 02.jpg … (each one listed in PHOTOS in content.js)
assets/images/projects/   <slug>.jpg (slug is set per project in content.js)
assets/images/logos/      experience logos (file names set in content.js)
assets/images/awards/     award logos and coins (set in AWARDS in content.js)
assets/fonts/             self-hosted fonts
assets/og-image.png       link-preview image
```

## Swapping placeholders

| What | Do this |
|---|---|
| Photos | Drop `01.jpg` … `12.jpg` into `assets/images/photos/`. Set `shape` (and optional `caption`) in `PHOTOS`. Add rows for more photos. |
| Project screenshots | Drop `<slug>.jpg` into `assets/images/projects/`, or set `img:` on the project. |
| Experience logos | Drop PNG/SVG files into `assets/images/logos/` with the names in `EXPERIENCE` (`nakayama.png`, `itb.png`, …). Missing ones show the `short` initials. |
| Signature (intro only) | Replace `SIGNATURE` in `js/content.js` with your SVG `viewBox` and stroke paths. |
| Text | Hero and About text are in `index.html`. |

Missing photos and screenshots fall back to random placeholders, so files can be added one at a time.
Recommended photo size: long edge ~2000px, JPG or WebP, under ~500 KB.

## Fonts

Clash Grotesk (headlines) and Satoshi (body) from Fontshare (ITF Free Font Licence),
Departure Mono (labels, clocks) and Geist Mono (terminal) under SIL OFL. All self-hosted in `assets/fonts/`.

## Before deploying

- Set `og:image` in `index.html` to an absolute URL (for example `https://<domain>/assets/og-image.png`) so link previews work.
- Regenerate `assets/og-image.png` if the hero changes.
