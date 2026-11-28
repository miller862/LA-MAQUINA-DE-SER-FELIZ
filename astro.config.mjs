import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { transformerCodigo } from './src/lib/shiki.mjs';

export default defineConfig({
  site: 'https://manuelmiller.com.ar',
  integrations: [mdx(), sitemap({ filter: page => !page.includes('/muestra') && !page.includes('/404') })],
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      transformers: [transformerCodigo()],
    },
  },
  vite: {
    server: {
      watch: {
        // Fuerza polling para detectar cambios de contenido inmediatamente
        usePolling: true,
        interval: 300,
      },
    },
  },
});
