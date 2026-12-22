# Arthur Misbakhov — portfolio

Static Astro site. Implements the hero, responsive collage, SEARADAR and Apphud case sections, work carousel, About section, and footer from Paper.

`src/components/Header.astro` follows the Paper desktop and mobile headers, with 20px top padding and 16px (`--text-base`) text: a 58px row with the localized name, résumé link, and RU/EN language links. Its content is capped at 1024px; mobile uses 12px side gutters. The header stays in normal document flow and scrolls offscreen. The language links connect `/ru/` and `/`, work without JavaScript, and mark the current language with a highlighted pill and `aria-current`.

The fixed bottom navigation is shared by both language routes. It appears when the hero’s bottom edge (the start of the collage) reaches 64px from the top of the viewport, or whenever the assistant is open. The trigger follows the hero’s actual height across languages and screen sizes. Hidden navigation is inert and excluded from keyboard navigation. Its active pill appears at the first case and follows the current section, including About (`id="about"`) and Contact (`id="contact"`). Contact scrolls to the footer and becomes active at the end of the page even in tall viewports. Ask AI has its own shader styling: while its popover is open, the gray active pill fades out in place and returns to the current section when the popover closes. The popover serves three prepared answers locally. Custom questions go to a separate Cloudflare Worker.

`src/components/BottomNav.astro` follows Paper’s 56px navigation with a 48px Ask AI button. `src/components/AskAiButton.astro` shares the character, shader styling, and popover target between the navigation and hero. The hero places Ask AI first, followed by Telegram; both actions are 48px tall. The résumé link is in the header. Opening from the hero reveals both the assistant and navigation. The character is hidden from the navigation button while the assistant is open and restored when it closes. Native popover behavior handles repeat-click, Escape, and outside-click dismissal. The active section indicator and scroll position are preserved.

`src/components/AiAssistant.astro` implements the [Paper assistant frames](https://app.paper.design/file/01M9H0KHBQSMEKHHN1RC18EVG6/Pa1/aYS): a 501px panel, 24px corners and padding, a translucent plum background, and a separate animated Pulsing Border. At 1280 × 800 the panel is 501 × 604, starts 100px from the top, and ends 20px above the navigation. Narrow or short viewports use smaller gutters; Visual Viewport updates keep the composer and navigation above the software keyboard.

`src/scripts/ai-assistant.ts` handles the composer and local message display. The textarea grows upward to 160px (less on short viewports), wraps long words, and then scrolls internally. The send button stays at the bottom right. Enter submits; Shift+Enter inserts a newline; IME composition does not submit. Blank messages are disabled. Selecting a suggestion or submitting its exact text shows a localized answer from an HTML template. Direct questions about mobile experience also have a local response. Suggestions disappear after the first submission. A shimmer appears in the conversation until the first visible token arrives. Other custom questions stream through `src/scripts/assistant-chat.ts`. The request includes up to four previous exchanges, including selected suggestions. No chat history is written to browser storage. Drafts and displayed messages survive closing and reopening the panel. Localized initial copy is in `src/content/assistant.ts`.

`src/components/AiAvatar.astro` stores the supplied SVG clips in isolated Shadow DOM so their shared IDs and keyframes do not affect the page or other avatars. The button breathes in idle for one two-second cycle, randomly plays one eyes-blink or eyes-moving01 cycle, then returns to idle. The larger panel character follows the same cadence and uses all five supplied clips, including eyes-moving02 and body-moving. Switching follows animation iteration events rather than timers. The blink’s 10px export offset is normalized at render time. Playback pauses when the tab is hidden, the avatar is offscreen, or its navigation is hidden; reduced motion shows a still idle pose. Original SVGs are in `src/assets/assistant/`.

`src/scripts/summary-glow.ts` uses vanilla `@paper-design/shaders` 0.0.84 with exact parameters from Paper. Both Ask AI buttons use red/pink/gold, thickness .26, softness .9, speed 1; the panel uses red/pink, roundness .13, thickness .09, softness 1, speed .4. The panel shader is created on first opening and paused when closed. The navigation button shader is created only when the navigation first becomes visible and pauses whenever it is hidden. All shaders stop animating for reduced motion. CSS backgrounds and edge glows provide a fallback when WebGL is unavailable.

The navigation has no full-width progressive blur backdrop. Its pill retains its own 8px backdrop blur; the assistant keeps its panel and scrim blur. Reduced motion disables fades and smooth scrolling.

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

## SEARADAR case page

`/ru/searadar/` and `/searadar/` render `SearadarHero.astro` with the shared header. The name returns home; RU/EN switches between case routes. The homepage SEARADAR preview links to the corresponding case.

The hero follows the [updated Paper case hero](https://app.paper.design/file/01M9H0KHBQSMEKHHN1RC18EVG6/Pa1/a1YZ): 100px top / 20px bottom padding, a 168 × 32px logo frame, a centered 450px / 40px heading, a 40px gap, and an 800 × 555px collage at the 1280px reference width. The booking page sits on the left, the phone on the right, and the AI assistant overlaps them below. Below 768px, the collage follows the [mobile composition](https://app.paper.design/file/01M9H0KHBQSMEKHHN1RC18EVG6/Pa1/aBS) at 376 × 296px inside 12px gutters; all three images remain visible. On mobile, the introduction is left-aligned and the section uses 40px vertical padding. `SearadarVisual.astro` shares local assets with the homepage but applies separate hero positions and omits metrics and the logo video. Hero images load eagerly. Case copy is in `src/content/searadar.ts`. The case includes the shared localized footer after the content; the bottom navigation remains hidden.

`SearadarContent.astro` continues the [Paper case page](https://app.paper.design/file/01M9H0KHBQSMEKHHN1RC18EVG6/Pa1/a20M) with context, the main goal, and sections for the web app, personalized selections, quizzes, mobile app, and branding and marketing. Russian copy and its English translation live in `src/content/searadar-story.ts`. Desktop text is 600px wide; the eight gray image placeholders are 800 × 480px with 24px corners and captions. Section gaps and body typography follow Paper; the hero heading uses 40px, the main goal uses 36px within an 800px text block, and gradient dividers are omitted. Below 768px, text and placeholders share the full available width inside 12px gutters, with smaller vertical gaps, proportional placeholder heights, and left-aligned text including the main goal and captions. The final section shows a single responsive branding collage without a caption.

## Apphud case

`src/components/ApphudCase.astro` follows the [desktop](https://app.paper.design/file/01M9H0KHBQSMEKHHN1RC18EVG6/Pa1/a35) and [mobile](https://app.paper.design/file/01M9H0KHBQSMEKHHN1RC18EVG6/Pa1/a1U) Apphud frames. It follows SEARADAR on both language routes. The supplied assets are in `public/images/apphud/`; localized copy is in `src/content/home.ts`. Both layouts use the Apphud description; the mobile design's leftover yacht description is corrected.

The desktop uses a 1024 × 754 composition, 128px side gutters at the 1280px reference width, and 50px top / 100px bottom padding. Below 768px it switches to the 376 × 547 composition with 12px gutters and 40px vertical padding. The API key, A/B test card, and logo video are hidden; the website, phone, subscription graph, and code are repositioned and scaled to match the mobile frame. The A/B test illustration is scaled proportionally to fit its frame and is shown in full.

The logo uses the supplied [Kinescope embed](https://kinescope.io/embed/3sQd9M5DxccKk18jRUFZ8D), with its 89.78% responsive height, muted looping playback, and no controls. The shared background-video loader starts it near the viewport, pauses it offscreen, and keeps its poster visible until actual playback. Mobile and reduced-motion settings prevent initial playback. The embed and poster require a network connection.

`src/components/CaseCursor.astro` now shares the existing cursor behavior between both cases. Apphud displays “Скоро” / “Coming soon” throughout the content area, including the non-interactive video. SEARADAR keeps its existing label. Each cursor hides on exit, scrolling, and blur; touch input does not activate it, and reduced motion removes easing and transitions. Apphud has no navigation while its case is unavailable.

## Work carousel

`src/components/WorkCarousel.astro` follows the [Paper carousel](https://app.paper.design/file/01M9H0KHBQSMEKHHN1RC18EVG6/Pa1/a35) after Apphud on both routes. The placeholder heading and its spacing are removed; the carousel retains the design's 8px card gap and 24px corners. At 1280px, cards are 944 × 674.29 with 128px side gutters and a preview of the next card. Mobile uses 12px gutters, 16px corners, and a smaller preview. All five cards are 7:5, with images centered and cropped to fill; the 16:9 video fills its card at its original proportions, cropping the sides to remove letterboxing. The four supplied images are local WebP assets in `public/images/work/`, with PNG originals converted losslessly.

The first card embeds the supplied [Kinescope showreel](https://kinescope.io/embed/9oQVzKoHZQwRzvYzi4E1q1). `src/scripts/work-video.ts` uses Kinescope's native play, pause, seek, sound, and fullscreen controls, with autoplay and looping disabled. The iframe stays exactly the size of the card; the player's `videoFit: 'cover'` removes letterboxing without cropping controls or distorting the picture. Swiping the card away or hiding the tab pauses it; returning never resumes it. Images and gaps support dragging because the native iframe consumes its own input. The API factory is shared with background videos through `src/scripts/kinescope.ts`; their autoplay behavior is unchanged. Video and poster require a network connection.

`src/scripts/work-carousel.ts` uses Pointer Events and native horizontal scrolling without a carousel dependency. Mouse dragging follows the pointer directly, then uses release velocity to glide to a snap position. The video starts at the left gutter; image cards snap to the center, including the last card. Visual cards scale continuously from 100% at their snap position to 90% one card away, without changing layout or snap geometry. Reduced motion switches scale only when the active card changes. Touch retains native scrolling, momentum, scroll snapping, vertical page scrolling, and pinch zoom. Arrow keys, Home, and End navigate the focused carousel; the screen-reader status follows the active card. There is no visible counter or instruction below the cards. Resizing preserves the current card, interrupted animations settle on release, and reduced motion makes scripted transitions immediate.

## About

`src/components/About.astro` follows the [desktop About section](https://app.paper.design/file/01M9H0KHBQSMEKHHN1RC18EVG6/Pa1/a1H0) and [mobile experience layout](https://app.paper.design/file/01M9H0KHBQSMEKHHN1RC18EVG6/Pa1/a1AE). It follows the work carousel on both language routes. The centered content is 500px wide, with 50px top / 100px bottom padding, a 64px gap between introduction and experience, 24px heading gaps, and 40px between jobs. Below 768px, dates move above the role, with 24px side gutters and 40px top / 64px bottom padding. Copy lives in `src/content/about.ts`; the seven original SVG icons exported from Paper are served locally from `public/images/about/`.

`src/scripts/experience.ts` initially collapses all jobs to a two-line faded preview. Each button independently expands its full description, updates its label and `aria-expanded`, and rotates its chevron. Height transitions support interrupted toggles and are disabled for reduced motion. Hidden full descriptions are excluded from the accessibility tree; previews are decorative. Without JavaScript, all descriptions remain readable and the buttons stay hidden. Disclosure labels use Geist to match the site's buttons and the supplied visual reference; headings retain the site's supplied LT Amber font.

## Footer

`src/components/Footer.astro` is shared by both routes through the base layout and follows the [Paper footer](https://app.paper.design/file/01M9H0KHBQSMEKHHN1RC18EVG6/Pa1/a1KQ): 480px minimum height, at least 128px between the contact block and credits, 40px top / 34px bottom padding, a centered 36px heading and 359px description, a 24px gap to the 48px Telegram and email buttons, and a 1024px credits row. Copy is localized in `src/content/home.ts`. Below 768px, bottom padding remains 132px plus the safe-area inset to leave room above the fixed navigation for the copyright and year.

`src/scripts/footer.ts` prepares the Grain Gradient within 400px of the viewport, using the original wave, colors, scale 2, offsetY .6, softness 1, intensity .04, speed .55, and starting frame. A CSS alpha mask eases the shader from fully transparent at the top to opaque at the bottom across its full height. Smootherstep opacity stops soften both ends, avoiding a horizontal seam where a shorter fade would end. Animation stops fully offscreen, in hidden tabs, and for reduced motion. Reduced motion retains a still shader; unavailable WebGL or noise texture keeps a masked CSS gradient. Rendering is capped at 1.2 million physical pixels.

The year is rendered at build time as a no-JavaScript fallback, then updated from the visitor's local date. A bounded timer updates it at New Year without rebuilding; returning to the tab or restoring the page also refreshes it.

The email control copies `arthur.uix@gmail.com` and displays a confirmation with the original Paper icon for two seconds. Its width follows the visible content: the default label has 16px horizontal padding, and the copied state has 16px on the left and 14px after the icon. The width eases over 320ms while the labels crossfade; both buttons stay 48px tall. A ResizeObserver measures the labels after font or size changes. Reduced motion disables these transitions. Repeated clicks restart the confirmation timer without replaying the transition. Clipboard failures show the address for manual copying, and without JavaScript the control opens a mailto link. The line below shows UTC+3, Saint Petersburg on the Russian route only, and a live 24-hour clock in `Europe/Moscow`. The clock updates at minute boundaries and refreshes when the page becomes visible or is restored.

## Portfolio assistant API

The Astro site remains static. The API runs separately at `https://portfolio-assistant.arthurmisbakhov.workers.dev/chat`.
The Worker bundles `src/content/assistant.md` at build time. Redeploy the Worker when the instructions change.

Run from the repository root with Node 24.

```sh
npm --prefix worker ci
npm --prefix worker test
npm --prefix worker run build
npm --prefix worker run deploy
```

The build command is a dry run. Deployment targets the existing Cloudflare Worker `portfolio-assistant`.
Both models use the Cloudflare AI binding and share its daily quota. No separate API key is required.
The Worker calls Cloudflare Workers AI (Gemma 4 26B) first. If the binding fails, the stream fails before any visible text, or the first token takes over 8 seconds, it falls back to Qwen3.8 27B with the same first-token deadline. If both attempts fail, the Worker returns 503 and the chat can display a matching portfolio excerpt. It never switches models after output starts. The Worker allows the portfolio domain and localhost on port 4321, caps questions at 1200 characters and applies a per-location limit of 6 requests per IP per minute. CORS is a browser policy, not caller authentication. Avoid including sensitive information in questions. The Worker sends submitted custom questions and recent context to Workers AI. It does not store conversation transcripts.
