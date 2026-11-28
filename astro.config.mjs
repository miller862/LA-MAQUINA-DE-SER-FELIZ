import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { transformerCodigo } from './src/lib/shiki.mjs';
import { main as convertirNotebooks } from './scripts/ipynb-to-md.mjs';

// notebooks/*.ipynb → src/content/notebooks: corre con cualquier comando (dev, build, check)
convertirNotebooks(fileURLToPath(new URL('.', import.meta.url)));

export default defineConfig({
  site: 'https://manuelmiller.com.ar',
  integrations: [mdx(), sitemap({ filter: page => !page.includes('/404') })],
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  // el CSS es chico: incrustarlo evita una petición que bloquea el render
  build: { inlineStylesheets: 'always' },
  markdown: {
    shikiConfig: {
      // high-contrast: con github-light/-dark el rojo y los comentarios quedaban debajo de 4,5:1
      themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' },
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
