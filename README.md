# Arthur Misbakhov — portfolio

Static Astro site. Implements the hero, responsive collage, and SEARADAR and Apphud case sections from Paper.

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

The circular portrait embeds the owner's [Kinescope video](https://kinescope.io/ds5rELtP23SbB9sbPdPYBG). Playback is muted, looping, and automatic, without player controls. The iframe loads near the viewport, with a local poster from that video visible before playback starts and when reduced motion is preferred. The Kinescope player requires a network connection; the surrounding collage and poster are served locally.

On desktop, the pupils start looking left, matching the supplied close-up, and follow the mouse vertically with a smooth offset capped at ±8% of the eye height (±6.48px at the reference size). The eye outlines stay fixed. The effect resets to that initial gaze when the pointer leaves the page or the window loses focus, and is disabled for touch and reduced motion.

The video portrait scrolls more slowly than the collage on desktop, while the key and headphones scroll faster. Transforms update once per animation frame, with travel relative to the section's position in the viewport. On mobile, the video has no scroll parallax, travel is reduced for the other pieces, and the key sits above the phone. Scroll parallax is disabled for reduced motion.

## SEARADAR case

`src/components/SearadarCase.astro` follows the [desktop](https://app.paper.design/file/01M9H0KHBQSMEKHHN1RC18EVG6/Pa1/a35) and [mobile](https://app.paper.design/file/01M9H0KHBQSMEKHHN1RC18EVG6/Pa1/a1U) frames. It sits after the collage on both language routes. Supplied assets are served locally from `public/images/searadar/`; copy is in `src/content/home.ts`.

At 1280px, the section uses 128px side gutters, 50px top / 100px bottom padding, a 524px introduction, and the 1024 × 754 composition. Below 768px, the AI assistant and glass logo are hidden. The yacht booking page, phone, and two metrics follow the 376 × 666 mobile composition inside 12px gutters. Text stays readable at smaller widths rather than scaling down with the images. Metric values use the supplied LT Amber Condensed font.

On devices with a mouse, a white “View case” / “Смотреть кейс” pill replaces the cursor throughout the content area. It scales and fades in/out, and follows the pointer with an 80ms time-based ease for a slightly weighted feel. Movement updates through requestAnimationFrame and stops when settled; label dimensions are measured only on resize. It hides on pointer exit, scrolling, and window blur. Reduced motion disables the animations and pointer lag. There is no case navigation yet, so the content has no link or keyboard action.

The glass logo embeds the supplied [Kinescope video](https://kinescope.io/gJpPbYfZVP2cpEYavarWmy), muted and looping without controls. It loads near the viewport on desktop and pauses offscreen. Mobile and reduced-motion settings prevent initial player loading; changing those settings pauses an existing player and hides it behind its poster. The video and poster require a network connection.

`src/scripts/background-video.ts` uses Kinescope's IFrame API for both videos. Frames stay transparent over their posters until the player reports actual playback, preventing the player's initial blank document from flashing white. Frames and video containers have black backgrounds; images being loaded are hidden until decoding completes. Transparent image layers keep their transparency after loading. The SEARADAR SVG viewBox is trimmed to its artwork bounds so the wordmark aligns with the description.

## Apphud case

`src/components/ApphudCase.astro` follows the [desktop](https://app.paper.design/file/01M9H0KHBQSMEKHHN1RC18EVG6/Pa1/a35) and [mobile](https://app.paper.design/file/01M9H0KHBQSMEKHHN1RC18EVG6/Pa1/a1U) Apphud frames. It follows SEARADAR on both language routes. The supplied assets are in `public/images/apphud/`; localized copy is in `src/content/home.ts`. Both layouts use the Apphud description; the mobile design's leftover yacht description is corrected.

The desktop uses a 1024 × 754 composition, 128px side gutters at the 1280px reference width, and 50px top / 100px bottom padding. Below 768px it switches to the 376 × 547 composition with 12px gutters and 40px vertical padding. The API key, A/B test card, and logo video are hidden; the website, phone, subscription graph, and code are repositioned and scaled to match the mobile frame. The A/B test illustration is scaled proportionally to fit its frame and is shown in full.

The logo uses the supplied [Kinescope embed](https://kinescope.io/embed/3sQd9M5DxccKk18jRUFZ8D), with its 89.78% responsive height, muted looping playback, and no controls. The shared background-video loader starts it near the viewport, pauses it offscreen, and keeps its poster visible until actual playback. Mobile and reduced-motion settings prevent initial playback. The embed and poster require a network connection.

`src/components/CaseCursor.astro` now shares the existing cursor behavior between both cases. Apphud displays “Скоро” / “Coming soon” throughout the content area, including the non-interactive video. SEARADAR keeps its existing label. Each cursor hides on exit, scrolling, and blur; touch input does not activate it, and reduced motion removes easing and transitions. Apphud has no navigation while its case is unavailable.
