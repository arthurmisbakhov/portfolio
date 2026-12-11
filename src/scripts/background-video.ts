// Reveal Kinescope frames on playback, never on the iframe's document load.
interface Player {
  Events: { Playing: string; TimeUpdate: string; Error: string };
  on(event: string, callback: () => void): void;
  play(): Promise<void>;
  pause(): Promise<void>;
}
interface Factory {
  create(id: string, options: {
    url: string;
    behavior: { autoPlay: boolean; muted: boolean; loop: boolean; autoPause: boolean; playsInline: boolean };
    ui: { controls: boolean; mainPlayButton: boolean };
  }): Promise<Player>;
}

const apiWindow = window as Window & { onKinescopeIframeAPIReady?: (factory: Factory) => void };
let factoryPromise: Promise<Factory> | undefined;
const getFactory = () => factoryPromise ??= new Promise<Factory>((resolve, reject) => {
  apiWindow.onKinescopeIframeAPIReady = resolve;
  const script = document.createElement('script');
  script.src = 'https://player.kinescope.io/latest/iframe.player.js';
  script.async = true;
  script.onerror = () => reject(new Error('Kinescope API could not be loaded'));
  document.head.append(script);
});

document.querySelectorAll<HTMLIFrameElement>('iframe[data-background-video]').forEach(iframe => {
  const media = window.matchMedia(iframe.dataset.desktopOnly !== undefined
    ? '(min-width: 768px) and (prefers-reduced-motion: no-preference)'
    : '(prefers-reduced-motion: no-preference)');
  let visible = false;
  let player: Player | undefined;
  let creating = false;
  const eligible = () => visible && media.matches;
  const sync = async () => {
    if (!media.matches) delete iframe.dataset.playing;
    if (player) {
      try {
        if (eligible()) await player.play();
        else await player.pause();
      } catch { /* Keep the poster if autoplay or the connection fails. */ }
      return;
    }
    if (!eligible() || creating) return;
    creating = true;
    try {
      const factory = await getFactory();
      if (!eligible()) return;
      player = await factory.create(iframe.id, {
        url: iframe.dataset.backgroundVideo!,
        behavior: { autoPlay: true, muted: true, loop: true, autoPause: false, playsInline: true },
        ui: { controls: false, mainPlayButton: false },
      });
      const reveal = () => {
        if (media.matches) iframe.dataset.playing = '';
      };
      player.on(player.Events.Playing, reveal);
      // Handles playback starting before create() resolves, and resumed playback.
      player.on(player.Events.TimeUpdate, reveal);
      player.on(player.Events.Error, () => { delete iframe.dataset.playing; });
      await sync();
    } catch { /* A failed embed leaves its poster on a black background. */ }
    finally { creating = false; }
  };
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    void sync();
  }, { rootMargin: '200px' }).observe(iframe.parentElement!);
  media.addEventListener('change', () => { void sync(); });
});

// Decode images before revealing them; transparent areas stay transparent.
document.querySelectorAll<HTMLImageElement>('img').forEach(img => {
  if (img.complete && img.naturalWidth) return;
  img.dataset.loading = '';
  const reveal = async () => {
    try { await img.decode(); } catch { /* Retain the black fallback on failure. */ }
    if (img.naturalWidth) delete img.dataset.loading;
  };
  img.addEventListener('load', reveal, { once: true });
  if (img.complete) void reveal();
});
