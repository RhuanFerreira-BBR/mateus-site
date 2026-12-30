import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const rawBase = (process.env.BASE_PATH || '').trim();
const normalizedBase =
  rawBase && rawBase !== '/'
    ? `/${rawBase.replace(/^\/+|\/+$/g, '')}`
    : '/';

const rawSite = (process.env.SITE_URL || 'https://mateusszczepanski.com.br').trim();
const normalizedSite = rawSite.replace(/\/+$/, '');

export default defineConfig({
  site: normalizedSite,
  base: normalizedBase,
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  build: {
    assets: '_astro',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
