// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://tokenizadospodcast.com',
  integrations: [
    // Sin la opción `i18n`: el español vive sin prefijo de idioma (la raíz del
    // dominio) y esa opción asume que todos los idiomas llevan prefijo. Los
    // hreflang los emite cada página en su <head> (ver Layout.astro).
    sitemap(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
