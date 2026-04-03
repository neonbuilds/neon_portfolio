import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://neonbuilds.github.io',
  base: '/neon_portfolio',
  integrations: [react()],
  output: 'static',
});
