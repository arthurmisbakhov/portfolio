export interface Player {
  Events: { Playing: string; TimeUpdate: string; Pause: string; Ended: string; Error: string };
  on(event: string, callback: () => void): void;
  play(): Promise<void>;
  pause(): Promise<void>;
}
interface Factory {
  create(id: string, options: {
    url: string;
    behavior: { autoPlay: boolean; muted: boolean; loop: boolean; autoPause: boolean; playsInline: boolean };
    ui: { controls: boolean; mainPlayButton: boolean; videoFit?: 'cover' | 'contain' | 'fill'; posterFit?: 'cover' | 'contain' };
  }): Promise<Player>;
}

const apiWindow = window as Window & { onKinescopeIframeAPIReady?: (factory: Factory) => void };
let factoryPromise: Promise<Factory> | undefined;
export const getFactory = () => factoryPromise ??= new Promise<Factory>((resolve, reject) => {
  apiWindow.onKinescopeIframeAPIReady = resolve;
  const script = document.createElement('script');
  script.src = 'https://player.kinescope.io/latest/iframe.player.js';
  script.async = true;
  script.onerror = () => reject(new Error('Kinescope API could not be loaded'));
  document.head.append(script);
});

