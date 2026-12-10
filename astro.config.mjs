// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.yuechufence.com',
  output: 'static',
  trailingSlash: 'always',
  redirects: {
    '/products/358-anti-climb-fence/': '/358-security-fence/',
    '/products/3d-curved-welded-mesh-fence/': '/products/3d-welded-wire-mesh-fence/',
    '/products/airport-perimeter-fence/': '/358-security-fence/',
  },
  integrations: [sitemap()],
});
