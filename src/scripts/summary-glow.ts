import { ShaderMount, getShaderNoiseTexture, pulsingBorderFragmentShader, type PulsingBorderUniforms } from '@paper-design/shaders';

export async function initSummaryGlow() {
  const host = document.querySelector<HTMLElement>('[data-summary-glow]');
  if (!host) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let mount: ShaderMount | undefined;
  const updateMotion = () => mount?.setSpeed(reducedMotion.matches ? 0 : 1);

  try {
    const noise = getShaderNoiseTexture();
    if (noise) await noise.decode();

    // Exact Pulsing Border settings from the Paper navigation.
    const uniforms = {
      u_colors: [[115 / 255, 0, 1, .8], [235 / 255, 168 / 255, 1, 1], [0, 191 / 255, 1, 1], [42 / 255, 0, 1, .8]],
      u_colorsCount: 4,
      u_colorBack: [0, 0, 0, 0],
      u_roundness: 1,
      u_thickness: .45,
      u_softness: .75,
      u_intensity: .2,
      u_bloom: .25,
      u_spots: 4,
      u_spotSize: .5,
      u_pulse: .25,
      u_smoke: .3,
      u_smokeSize: .6,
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

    mount = new ShaderMount(host, pulsingBorderFragmentShader, uniforms, undefined, reducedMotion.matches ? 0 : 1, 201416.2, 2, 128_000);
    host.setAttribute('data-shader-ready', '');
    reducedMotion.addEventListener('change', updateMotion);
  } catch {
    // The exported Paper frame remains visible if WebGL is unavailable.
    mount?.dispose();
    host.replaceChildren();
    return;
  }

  const cleanup = () => {
    reducedMotion.removeEventListener('change', updateMotion);
    mount?.dispose();
  };
  window.addEventListener('pagehide', (event) => { if (!event.persisted) cleanup(); });
  if (import.meta.hot) import.meta.hot.dispose(cleanup);
}
