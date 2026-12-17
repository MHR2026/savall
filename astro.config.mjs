import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.savalldesonmacia.com',
  trailingSlash: 'always',
  vite: { plugins: [tailwindcss()] },
});
