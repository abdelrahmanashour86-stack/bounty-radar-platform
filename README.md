# BountyRadar

[![CI](https://github.com/abdelrahmanashour86-stack/bounty-radar-platform/actions/workflows/ci.yml/badge.svg)](https://github.com/abdelrahmanashour86-stack/bounty-radar-platform/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Live demo](https://img.shields.io/badge/demo-live-brightgreen.svg)](https://abdelrahmanashour86-stack.github.io/bounty-radar-platform/)

A single-page dashboard for bug bounty hunters: security news, the OWASP Top 10, the latest bug bounty write-ups and a global team ranking, in one red-team themed view. Plain HTML, CSS and JavaScript. No framework, no bundler, no runtime dependencies.

![BountyRadar dashboard](docs/screenshot.png)

**Live demo:** https://abdelrahmanashour86-stack.github.io/bounty-radar-platform/

## Features

- **Radar feed** - the eight latest headlines from The Hacker News RSS feed, each with an image, publish date and a link to the original story.
- **OWASP Top 10** - one card per 2021 category with its description and examples, read from a bundled dataset.
- **Latest disclosures** - the Medium `bug-bounty` tag feed, with a keyword box that filters items by category.
- **Global ranking** - a table of the top teams from a bundled rankings snapshot.
- **Red-team theme** - dark palette driven by CSS custom properties, responsive layout, slide-in navigation on small screens.
- **Zero dependencies** - the site ships as static files; Node is only used for the dev server and the build script.

## Tech stack

| Layer | Choice |
| --- | --- |
| Markup | HTML5, single page with four sections |
| Styling | CSS3 with custom properties, flexbox, `backdrop-filter` |
| Logic | Vanilla JavaScript (ES6+, `fetch` + `async`/`await`) |
| Tooling | Node.js 20, two small zero-dependency scripts |

## Quick start

Requirements: Node.js 20 or newer.

```bash
git clone https://github.com/abdelrahmanashour86-stack/bounty-radar-platform.git
cd bounty-radar-platform
npm install
npm run dev
```

Then open http://localhost:3000.

Open the page through the dev server, not by double-clicking `index.html`: the app fetches its JSON files at runtime, and browsers block those requests on `file://` URLs.

## Build

```bash
npm run build     # writes dist/
npm run preview   # serves dist/ on http://localhost:3000
```

The build copies the deployable files into `dist/` and fails if `index.html` references a local file that is missing. Upload `dist/` to any static host, or publish the repository root as it is: the site has no compile step, so GitHub Pages serves `main` directly.

## Project structure

```
.
├── index.html                  # the page: navigation plus four sections
├── style.css                   # red-team theme and layout
├── script.js                   # data fetching and rendering
├── owasp_top_10_2021.json      # bundled OWASP Top 10 dataset
├── globalRanking.json          # bundled team ranking snapshot (2026)
├── logo.png, icon.ico          # brand assets
├── docs/screenshot.png         # the screenshot used in this README
├── scripts/build.mjs           # zero-dependency build
├── scripts/serve.mjs           # zero-dependency dev server
└── .github/workflows/          # CI: build on every push and pull request
```

## Where the data comes from

| Section | Source | How it loads |
| --- | --- | --- |
| Radar | The Hacker News RSS feed | fetched at runtime through `api.rss2json.com` |
| Latest disclosures | Medium `bug-bounty` tag feed | fetched at runtime through `api.rss2json.com` |
| OWASP Top 10 | `owasp_top_10_2021.json` | bundled in the repo |
| Global ranking | `globalRanking.json` | bundled in the repo |

## Known limitations

- Both live sections go through the free tier of `rss2json.com`. When it rate-limits, those sections render empty and nothing tells the visitor why.
- The ranking table is a static snapshot committed to the repo. There is no live leaderboard sync yet.
- No automated tests or linter yet; CI only checks that the build succeeds.
- `logo.png` (1.4 MB) and `icon.ico` (410 KB) are not optimized.

These are tracked as issues rather than hidden.

## Roadmap

- Replace the third-party RSS proxy with a small caching proxy or scheduled feed snapshot.
- Loading skeletons, visible error states and a retry button.
- Live leaderboard sync from a public source.
- Filter chips by vulnerability class, plus saved items.
- Unit tests (`node:test`) and ESLint in CI.
- Optimized brand assets and a smaller initial payload.

## Contributing

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, coding style and the pull request flow.

## License

[MIT](LICENSE) (c) Abdelrahman Ashour.

## Disclaimer

BountyRadar is a read-only aggregator. Headlines and write-ups belong to their publishers and every card links back to the original source.
