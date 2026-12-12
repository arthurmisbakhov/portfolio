import { getFactory, type Player } from './kinescope';

document.querySelectorAll<HTMLElement>('[data-video-card]').forEach(card => {
  const iframe = card.querySelector<HTMLIFrameElement>('[data-native-video]');
  if (!iframe) return;
  let player: Player | undefined;
  let creating = false;
  let visible = false;

  const pause = () => { if (player) void player.pause().catch(() => {}); };
  const load = async () => {
    if (player || creating) return;
    creating = true;
    try {
      const factory = await getFactory();
      player = await factory.create(iframe.id, {
        url: iframe.dataset.nativeVideo!,
        behavior: { autoPlay: false, muted: false, loop: false, autoPause: false, playsInline: true },
        // Keep the iframe at the card's size so all native controls stay visible.
        ui: { controls: true, mainPlayButton: true, videoFit: 'cover', posterFit: 'cover' },
      });
      iframe.dataset.ready = '';
      player.on(player.Events.Playing, () => { if (!visible || document.hidden) pause(); });
      if (!visible || document.hidden) pause();
    } catch { /* Keep the poster if the player cannot be loaded. */ }
    finally { creating = false; }
  };

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && entry.intersectionRatio >= 0.5;
    if (entry.isIntersecting) void load();
    if (!visible) pause();
    // Returning to the card never starts or resumes playback.
  }, { threshold: [0, 0.5] }).observe(card);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
});
