// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // [DOMINIO] Cambia esta dirección por el dominio real antes de publicar.
  // Se usa para el sitemap y para las vistas previas al compartir la página.
  site: 'https://dulzura-mia.example',
  integrations: [sitemap()],
});
