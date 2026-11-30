# Elroy Project core
> The brand, written once, for every Elroy Project site.

Every Elroy Project site loads its colors, words, look, footer, and owner
details from here, at **https://core.elroyproject.com/v1/**, so the sites
always match and nothing is copied. How every site writes is in
**[VOICE.md](VOICE.md)**.

Owned and run by **Elroy Project** (Elroy Project LLC).

---

## What's here

| File | What it holds |
|---|---|
| `v1/colors.js` | **What each color means:** the six Climate Colors, their archetypes, what each provides, and their three words with plain meanings; and `resolveColor()`, which reads a color from a link (`?color=green`, `?color=connector`) |
| `v1/atlas.css` | **What everything looks like:** the brand colors, text shades, and tints, plus the styles every site shares (header, footer, pills, buttons, color card, content cards) |
| `v1/elroy.js` | **Who owns every site:** Elroy Project's name, legal name, address, and legal links; and **every site's name and address** (`PROJECTS`), so sites can link each other without retyping |
| `v1/site-foot.js` | The footer every site shares, built from `elroy.js` |
| `v1/wheel.js` | The Climate Color Wheel, drawn from `colors.js` |
| `v1/color-card.js` | One card per color |
| `v1/images/climate-color-globe.png` | The Earth at the center of the wheel |
| `v1/index.html`, `brand.js`, `brand.css` | **The brand page:** every color live, with contrast checks and wheel downloads (PNG and SVG) |
| `VOICE.md` | How every site writes and looks |
| `.github/workflows/check-links.yml` | The weekly link check every site shares |
| `index.html`, `404.html`, `v1/foot-404.js` | The forward to the brand page, and "file not found" with its footer |

## Using it in a site

Each site names the core's address in **one file**, `elroy-core.js` at its
top level, and imports everything else through it:

```js
// elroy-core.js
export * from "https://core.elroyproject.com/v1/colors.js";
export * from "https://core.elroyproject.com/v1/elroy.js";
export * from "https://core.elroyproject.com/v1/site-foot.js";
```

Each page also links the shared stylesheet before its own, and lists the
core in its Content Security Policy:

```html
<link rel="stylesheet" href="https://core.elroyproject.com/v1/atlas.css">
<meta http-equiv="Content-Security-Policy" content="... script-src 'self' https://core.elroyproject.com; style-src 'self' https://core.elroyproject.com ...">
```

Those page lines can't be shared without a build step, so every page
carries them. They're the only place a site repeats the address.

GitHub Pages lets other sites load these files (it sends
`Access-Control-Allow-Origin: *`), so no setup is needed.

## Versions

The files live in a folder per version.

* **Small, safe changes** (a fixed word, a new style, a bug fix) go into
  `v1/` and reach every site at once. Check the brand page and each site
  afterward.
* **A change that could break a site** (renaming or removing something a
  site uses) goes into a new folder, `v2/`, copied from `v1/`. Each site
  moves to `v2/` by changing its `elroy-core.js` and its page lines, when
  it's ready. Keep `v1/` as it is until no site uses it.

## Making common changes

* **A color's archetype, words, or "provides":** edit `COLORS` in
  `v1/colors.js`. Links use color names, so renaming an archetype breaks
  nothing. The Climate Trailway explains the same words in its own trail
  files; check those match.
* **A brand color or shade:** edit `v1/atlas.css`, then open the brand page
  and check that every contrast check passes.
* **The owner's name or legal links:** edit `v1/elroy.js`.
* **A new site, or a site's new address:** add or change it in `PROJECTS`,
  in `v1/elroy.js`.
* **The footer's words:** edit `v1/site-foot.js`.
* **How sites write:** edit `VOICE.md`.

## The weekly link check

Each site's repository keeps one short file, `.github/workflows/check-links.yml`,
that calls the shared check on its own schedule:

```yaml
name: Check links
on:
  schedule:
    - cron: "52 13 * * 1"
  workflow_dispatch:
permissions:
  contents: read
  issues: write
jobs:
  check:
    uses: elroyproject/elroy-core/.github/workflows/check-links.yml@main
    with:
      site: climatetrailway.com
      sources: trail/data   # optional: a folder of sources with archive: links
```

A site's own `.lycheeignore` lists any extra sites it skips. Font files and
saved copies are skipped everywhere already.

If this repository is ever made private, allow the other repositories to
use its workflow: Settings > Actions > General > Access.

## Every Elroy Project repository

Each site's repository has the same skeleton:

| File | What it is |
|---|---|
| `README.md` | The one README: what the site is and what it adds. Rules shared by every site live in VOICE.md here, and are linked, not repeated |
| `index.html` | The site's front page |
| `elroy-core.js` | The one place the site names the core's address |
| `404.html` | "Page not found", with the shared footer |
| `CNAME`, `.nojekyll` | The site's address, and "serve every file as it is" |
| `.github/workflows/check-links.yml`, `.lycheeignore` | The weekly link check, and the site's own skips |

## Publishing

GitHub Pages serves this repository from the main branch, at the top
level, at **https://core.elroyproject.com**. `CNAME` holds the address.

## Trying it locally

```
cd elroy-core
python3 -m http.server
```

Then visit `http://localhost:8000/v1/`.

## History

Until November 2026 these files lived inside the Climate Trailway (as
`core/`) and the Climate Color Wheel (the wheel, card, and globe). They
moved here so every Elroy Project site shares one copy.
