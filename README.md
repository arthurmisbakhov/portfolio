# Arthur Misbakhov — portfolio

Static Astro site. Currently implements only the hero from Paper.

```sh
npm install
npm run dev
```

- Russian hero matching the supplied design: http://localhost:4321/ru/
- English version: http://localhost:4321/
- `npm run check` — Astro and TypeScript validation.
- `npm run build` — generate the static site in `dist/`.

## Design source

[Paper — hero section](https://app.paper.design/file/01M9H0KHBQSMEKHHN1RC18EVG6/Pa1/a8Z)

`src/styles/tokens.css` contains the original Paper token export. Hero uses the 650px content width, 36px/115% semibold typography, 200px top and 40px bottom padding, 32px content gap, 12px button gap, and the original Telegram SVG. Horizontal canvas padding is replaced with responsive gutters, preserving the centered 650px content at the 1280px reference width.

LT Amber Condensed Demibold is supplied by the owner and served locally from `public/fonts/`. Its supplied license is alongside the font. Paper reported an Inter fallback when this design was first read; the site uses the actual supplied LT Amber, so its line breaks differ from that fallback screenshot. Geist is also bundled locally through Fontsource. No runtime external font requests.

Copy and contact URLs: `src/content/home.ts`. English copy is an initial translation. Mobile sizing is adapted from the desktop design because no mobile frame was supplied. No client JavaScript is needed for this section.
