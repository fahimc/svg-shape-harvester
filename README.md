# SVG Shape Harvester

Scrapers for free SVG shape, object, clip-art, and icon websites. Each source has its own module under `src/sites/`, and every run writes a single JSON manifest pointing to the downloaded SVG files.

## Researched Sources

The project includes 17 sources:

| Source | Website | Collection type | License note |
| --- | --- | --- | --- |
| SVG Repo | https://www.svgrepo.com/ | Open SVG vectors and icons | Mixed open licenses, inspect per-shape page |
| FreeSVG.org | https://freesvg.org/ | Public-domain SVG clip art | CC0 / public domain |
| Public Domain Vectors | https://publicdomainvectors.org/ | Public-domain vector files | Public domain |
| Openclipart | https://openclipart.org/ | Original clip art | CC0 / public domain unless noted |
| UXWing | https://uxwing.com/ | SVG icons and objects | Free personal/commercial use |
| Tibbixel | https://tibbixel.com/ | SVG craft files | Free personal/commercial use |
| Game-icons.net | https://game-icons.net/ | Game symbols and objects | CC BY 3.0 / some public domain |
| Feather Icons | https://feathericons.com/ | Open-source SVG icons | MIT |
| Lucide | https://lucide.dev/ | Open-source SVG symbols | ISC |
| Tabler Icons | https://tabler.io/icons | Open-source SVG icons | MIT |
| Iconoir | https://iconoir.com/ | Open-source SVG icons | MIT |
| Heroicons | https://heroicons.com/ | Hand-crafted SVG UI icons | MIT |
| Bootstrap Icons | https://icons.getbootstrap.com/ | Open-source SVG icons | MIT |
| Phosphor Icons | https://phosphoricons.com/ | SVG icon family | MIT |
| Remix Icon | https://remixicon.com/ | Neutral-style SVG symbols | Apache-2.0 |
| Octicons | https://primer.style/foundations/icons | GitHub/Primer SVG icons | MIT |
| Simple Icons | https://simpleicons.org/ | Brand/object SVG symbols | CC0-1.0 |

## Install

```bash
npm install
```

## Run

Download every available SVG from every configured source:

```bash
npm run scrape
```

Run one source:

```bash
npm run scrape:lucide
```

Run a small smoke sample:

```bash
npm run scrape:sample
```

`npm run scrape` can take a long time because archive-backed sources download complete public repository zips before enumerating SVG files, and HTML-backed sources crawl the source websites.

The output defaults to:

- `downloads/<source>/*.svg`
- `data/shapes.json`

Each manifest entry includes:

- `id`
- `source`
- `name`
- `tags`
- `license`
- `licenseUrl`
- `website`
- `originalUrl`
- `localPath`
- `bytes`
- `sha256`

## Notes

Source-archive scrapers fetch complete public GitHub archives and enumerate every SVG in the known SVG folders. HTML scrapers crawl allowed same-site pages and download direct SVG links they discover. The `--limit` and `--page-limit` flags are for testing and should be omitted for a full harvest.

Always review each website's current license and terms before redistributing downloaded assets. Some sources are fully permissive, while SVG Repo uses mixed open licenses that must be checked per shape.
