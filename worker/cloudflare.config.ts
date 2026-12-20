import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'portfolio-assistant',
    compatibilityDate: '2026-12-20',
    entrypoint: './index.mjs',
    workersDev: true,
    observability: { enabled: true, redactQueryString: true, traces: { enabled: true, headSamplingRate: 0.05 } },
    env: {
      AI: bindings.ai(),
      CHAT_LIMIT: bindings.rateLimit({ namespace: '61472', simple: { limit: 6, period: 60 } }),
    },
  },
});
