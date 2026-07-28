# Trench Playbook — American Fork Cavemen

A static website version of the Cavemen youth-football offensive & defensive
line playbook: eight drills, the coaching cues for each, and a sample 30-minute
position block.

Single scrolling page with a sticky section nav, built to be read one-handed on
a phone at practice. No build step, no dependencies, no external requests.

## Preview locally

```bash
cd "/Users/kalranch/Documents/Trench Playbook" && python3 -m http.server 8000
```

Then open <http://localhost:8000>.

Opening `index.html` directly from Finder also works — every path is relative.

## Deploy

The whole site is static files, so any host works. Nothing needs to be built.

- **Netlify** — drag this folder onto the Netlify drop zone, or point a site at
  the repo with no build command and this directory as the publish directory.
- **GitHub Pages** — commit the folder and enable Pages on the branch, root.
- **Team site / any web server** — copy the folder as-is. It works from a
  subdirectory (`/playbook/`) without changes.

## Print

`File > Print > Save as PDF`, margins **None**, **Background graphics** on.
The print stylesheet hides the nav, keeps drill cards from splitting across
pages, and repeats the motto band at the foot of every page. Output is 7 pages
at 10×13in, matching the original print master.

## Files

```
index.html                  all content + the 8 inline SVG drill diagrams
assets/css/fonts.css        @font-face rules for the self-hosted fonts
assets/css/playbook.css     design tokens, layout, responsive + print rules
assets/js/nav.js            sticky-nav scroll spy (progressive enhancement)
assets/fonts/*.woff2        Anton, Oswald, Barlow — latin subset, self-hosted
assets/img/cavemen-logo.png team logo
```

## Editing

**Colors and type** live in the `:root` block at the top of
`assets/css/playbook.css`. `--red` is the Cavemen red, `--stone` the paper
background, `--bone` the body ink.

**A drill** is one `<article class="drill">` in `index.html`: number tile,
name, diagram, then setup / rep / cues. Copy a whole block to add another. If
you add one, give it a unique `id` so it can be linked directly.

**Diagram notation**, inside each `<svg>`:

| Element | Markup |
|---|---|
| Offense | `<circle>` stroked in `#23201A` |
| Defender | two crossed `<path>` lines in `#C8102E` |
| Arrows | `<path>` + `marker-end="url(#ar-bone)"` or `url(#ar-red)` |
| Footwork | same as arrows, plus `stroke-dasharray="6 5"` |
| Equipment | `<rect>` for board/bag, triangle `<path>` for a cone |

The two arrowhead markers are defined once in a shared `<svg><defs>` sprite
near the top of `<body>`, so every diagram can reference them. Each diagram's
`viewBox` is cropped to its own artwork — if you draw something new, widen that
`viewBox` to frame it.

**The nav** is a plain list of in-page anchors. `nav.js` only adds the
active-section highlight; with JavaScript off, every link still works.

## Source

Ported from `cavemen-trench-playbook-editable.html` (the print master). Content,
colors, type, and diagram geometry are carried over unchanged. What the web
version adds: the sticky section nav, responsive layouts down to 320px,
self-hosted fonts in place of the Google Fonts CDN, and per-drill anchors.
