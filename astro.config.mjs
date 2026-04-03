import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://neonbuilds.github.io',
  base: '/neon_portfolio',
  integrations: [tailwind(), react()],
  output: 'static',
});
