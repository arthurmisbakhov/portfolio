import type { ShaderMount } from '@paper-design/shaders';

const footer = document.querySelector<HTMLElement>('[data-footer]');
const host = footer?.querySelector<HTMLElement>('[data-footer-shader]');
const year = footer?.querySelector<HTMLElement>('[data-current-year]');

if (footer && host && year) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let shader: ShaderMount | undefined;
  let loading: Promise<void> | undefined;
  let near = false;
  let visible = false;
  let disposed = false;
  let yearTimer: ReturnType<typeof setTimeout>;

  function updateYear() {
    clearTimeout(yearTimer);
    const now = new Date();
    year!.textContent = String(now.getFullYear());
    const nextYear = new Date(now.getFullYear() + 1, 0, 1);
    // Long timers are capped by browsers; reschedule until the year changes.
    yearTimer = setTimeout(updateYear, Math.min(nextYear.getTime() - now.getTime(), 2_147_483_647));
  }

  async function mountShader() {
    try {
      // Keep the shader code and its noise texture out of the initial page load.
      const { ShaderMount, grainGradientFragmentShader, GrainGradientShapes, getShaderNoiseTexture } = await import('@paper-design/shaders');
      if (disposed) return;
      const noise = getShaderNoiseTexture();
      if (noise) await noise.decode();
      if (disposed) return;
      // Exact Grain Gradient parameters from the Paper footer.
      shader = new ShaderMount(host!, grainGradientFragmentShader, {
        u_colors: [[252 / 255, 45 / 255, 238 / 255, 1], [1, 12 / 255, 43 / 255, 1], [212 / 255, 157 / 255, 0, 1]],
        u_colorsCount: 3,
        u_colorBack: [0, 0, 0, 0],
        u_softness: 1,
        u_intensity: .04,
        u_noise: 0,
        u_shape: GrainGradientShapes.wave,
        u_fit: 0,
        u_scale: 2,
        u_rotation: 0,
        u_originX: .5,
        u_originY: .5,
        u_offsetX: 0,
        u_offsetY: .6,
        u_worldWidth: 0,
        u_worldHeight: 0,
        u_noiseTexture: noise,
      }, undefined, 0, 200635.659, 1, 1_200_000);
      host!.setAttribute('data-shader-ready', '');
      updateMotion();
    } catch {
      shader?.dispose();
      shader = undefined;
      host!.replaceChildren();
      host!.removeAttribute('data-shader-ready');
      // Keep the masked CSS gradient if WebGL or the texture is unavailable.
    }
  }

  function updateMotion() {
    if (disposed) return;
    if (near && !document.hidden && !loading) loading = mountShader();
    shader?.setSpeed(visible && !document.hidden && !reducedMotion.matches ? .55 : 0);
  }

  const preloadObserver = new IntersectionObserver(([entry]) => {
    near = entry.isIntersecting;
    updateMotion();
  }, { rootMargin: '400px 0px' });
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updateMotion();
  });
  preloadObserver.observe(footer);
  visibilityObserver.observe(footer);

  function onVisibilityChange() {
    if (!document.hidden) updateYear();
    updateMotion();
  }

  function onPageShow() {
    updateYear();
    updateMotion();
  }

  function cleanup() {
    disposed = true;
    clearTimeout(yearTimer);
    preloadObserver.disconnect();
    visibilityObserver.disconnect();
    reducedMotion.removeEventListener('change', updateMotion);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    window.removeEventListener('pageshow', onPageShow);
    window.removeEventListener('pagehide', onPageHide);
    shader?.dispose();
    host!.removeAttribute('data-shader-ready');
  }

  function onPageHide(event: PageTransitionEvent) {
    if (!event.persisted) cleanup();
    else shader?.setSpeed(0);
  }

  updateYear();
  reducedMotion.addEventListener('change', updateMotion);
  document.addEventListener('visibilitychange', onVisibilityChange);
  window.addEventListener('pageshow', onPageShow);
  window.addEventListener('pagehide', onPageHide);
  if (import.meta.hot) import.meta.hot.dispose(cleanup);
}
