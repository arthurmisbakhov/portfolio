import { ShaderMount, getShaderNoiseTexture, pulsingBorderFragmentShader, type PulsingBorderUniforms } from '@paper-design/shaders';

export async function initSummaryGlow() {
  const buttons = document.querySelectorAll<HTMLElement>('[data-summary-glow]');
  const panel = document.querySelector<HTMLElement>('[data-assistant-glow]');
  const popup = document.querySelector<HTMLElement>('[data-assistant]');
  if (!buttons.length || !panel || !popup) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const nav = document.querySelector<HTMLElement>('[data-bottom-nav]');
  const mounts = new Map<HTMLElement, ShaderMount>();

  try {
    const noise = getShaderNoiseTexture();
    if (noise) await noise.decode();

    // Exact Pulsing Border settings from the two supplied Paper frames.
    const base = {
      u_colors: [[1, 12 / 255, 43 / 255, 1], [252 / 255, 45 / 255, 238 / 255, 1]],
      u_colorsCount: 2,
      u_colorBack: [0, 0, 0, 0],
      u_roundness: .13,
      u_thickness: .09,
      u_softness: 1,
      u_intensity: .2,
      u_bloom: .25,
      u_spots: 3,
      u_spotSize: .41,
      u_pulse: .07,
      u_smoke: .19,
      u_smokeSize: .25,
      u_aspectRatio: 0,
      u_marginLeft: 0,
      u_marginRight: 0,
      u_marginTop: 0,
      u_marginBottom: 0,
      u_fit: 1,
      u_scale: 1,
      u_rotation: 0,
      u_originX: .5,
      u_originY: .5,
      u_offsetX: 0,
      u_offsetY: 0,
      u_worldWidth: 0,
      u_worldHeight: 0,
      u_noiseTexture: noise,
    } satisfies PulsingBorderUniforms;

    function mount(host: HTMLElement, uniforms: PulsingBorderUniforms, frame: number, maxPixels: number, minPixelRatio = 2) {
      try {
        mounts.set(host, new ShaderMount(host, pulsingBorderFragmentShader, { ...uniforms }, undefined, 0, frame, minPixelRatio, maxPixels));
        host.setAttribute('data-shader-ready', '');
      } catch {
        mounts.get(host)?.dispose();
        mounts.delete(host);
        host.replaceChildren();
        host.removeAttribute('data-shader-ready');
        // CSS supplies the background and edge glow when WebGL is unavailable.
      }
    }

    // Supersample the small, bright contour before the browser downsamples it.
    const buttonUniforms: PulsingBorderUniforms = {
      ...base,
      u_colors: [...base.u_colors, [212 / 255, 157 / 255, 0, 1]],
      u_colorsCount: 3,
      u_roundness: 1,
      u_thickness: .26,
      u_softness: .9,
      u_spots: 4,
      u_spotSize: .5,
      u_pulse: .25,
      u_smoke: .3,
      u_smokeSize: .6,
    };

    const updateMotion = () => {
      const open = popup.matches(':popover-open');
      // The larger shader is created once the panel has a measurable size.
      if (open && !mounts.has(panel)) mount(panel, base, 2479492.747, 1_200_000);
      buttons.forEach(button => {
        const visible = !nav?.contains(button) || nav.hasAttribute('data-visible');
        if (visible && !mounts.has(button)) mount(button, buttonUniforms, 2814438.1, 128_000, 4);
        mounts.get(button)?.setSpeed(visible && !reducedMotion.matches ? 1 : 0);
      });
      mounts.get(panel)?.setSpeed(open && !reducedMotion.matches ? .4 : 0);
    };

    updateMotion();
    reducedMotion.addEventListener('change', updateMotion);
    popup.addEventListener('toggle', updateMotion);
    const navObserver = new MutationObserver(updateMotion);
    if (nav) navObserver.observe(nav, { attributes: true, attributeFilter: ['data-visible'] });

    const cleanup = () => {
      reducedMotion.removeEventListener('change', updateMotion);
      popup.removeEventListener('toggle', updateMotion);
      navObserver.disconnect();
      mounts.forEach((shader, host) => {
        shader.dispose();
        host.removeAttribute('data-shader-ready');
      });
      mounts.clear();
    };
    window.addEventListener('pagehide', event => { if (!event.persisted) cleanup(); });
    if (import.meta.hot) import.meta.hot.dispose(cleanup);
  } catch {
    // A failed noise texture must not prevent the assistant from opening.
  }
}
