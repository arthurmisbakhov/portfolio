import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://arthurmisbakhov.com',
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ru'],
    routing: { prefixDefaultLocale: false },
  },
});
