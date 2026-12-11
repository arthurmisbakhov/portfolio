# Arthur Misbakhov — portfolio

Static Astro site. Implements the hero and the responsive collage section from Paper.

```sh
npm install
npm run dev
```

- Russian version matching the supplied design: http://localhost:4321/ru/
- English version: http://localhost:4321/
- `npm run check` — Astro and TypeScript validation.
- `npm run build` — generate the static site in `dist/`.

## Design source

[Paper — hero section](https://app.paper.design/file/01M9H0KHBQSMEKHHN1RC18EVG6/Pa1/a8Z)

`src/styles/tokens.css` contains the original Paper token export. Hero uses the 650px content width, 36px/115% semibold typography, 200px top and 40px bottom padding, 32px content gap, 12px button gap, and the original Telegram SVG. Horizontal canvas padding is replaced with responsive gutters, preserving the centered 650px content at the 1280px reference width.

LT Amber Condensed Demibold is supplied by the owner and served locally from `public/fonts/`. Its supplied license is alongside the font. Paper reported an Inter fallback when this design was first read; the site uses the actual supplied LT Amber, so its line breaks differ from that fallback screenshot. Geist is also bundled locally through Fontsource. No runtime external font requests.

Copy and contact URLs: `src/content/home.ts`. English copy is an initial translation. Hero mobile sizing is adapted from the desktop design. No client JavaScript is needed for the hero.

## Collage

`src/components/Collage.astro` follows the [desktop](https://app.paper.design/file/01M9H0KHBQSMEKHHN1RC18EVG6/Pa1/bAE) and [mobile](https://app.paper.design/file/01M9H0KHBQSMEKHHN1RC18EVG6/Pa1/a1U) Paper frames. The 1280 × 789 desktop and 400 × 781 mobile compositions scale proportionally using CSS container units. Below 768px, the racing table, eight card, and eyes are hidden, and the other pieces are repositioned to match the mobile frame. Mobile composition is capped at 480px; desktop at 1280px.

Original supplied assets are in `public/images/collage/`. The location sticker supplied as a combined SVG replaces Paper's separate pin and text layers. The supplied racing image differs from the one in Paper; its frame follows the asset's aspect ratio to keep every edge visible, with its original center preserved.

The circular portrait embeds the owner's [Kinescope video](https://kinescope.io/ds5rELtP23SbB9sbPdPYBG). Playback is muted, looping, and automatic, without player controls. The iframe loads lazily, with a local poster from that video visible before it loads and when reduced motion is preferred. The Kinescope player requires a network connection; the surrounding collage and poster are served locally.

On desktop, the pupils start looking left, matching the supplied close-up, and follow the mouse vertically with a smooth offset capped at ±8% of the eye height (±6.48px at the reference size). The eye outlines stay fixed. The effect resets to that initial gaze when the pointer leaves the page or the window loses focus, and is disabled for touch and reduced motion.

The video portrait scrolls more slowly than the collage on desktop, while the key and headphones scroll faster. Transforms update once per animation frame, with travel relative to the section's position in the viewport. On mobile, the video has no scroll parallax, travel is reduced for the other pieces, and the key sits above the phone. Scroll parallax is disabled for reduced motion.
