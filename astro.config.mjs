import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// Paths that must never appear in the sitemap (private, redirected or noindex).
const SITEMAP_EXCLUDED = [
  '/results',
  '/thanks',
  '/business',
  '/commercial-solar-quotes-uk',
  '/embed/solar-payback-calculator',
  '/stats',
];

// https://astro.build/config
export default defineConfig({
  integrations: [
    react(),
    tailwind(),
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname.replace(/\/+$/, '') || '/';
        return !SITEMAP_EXCLUDED.includes(path);
      },
    }),
  ],
  site: 'https://solarpedia.co.uk',
  output: 'static',
  // Match how Cloudflare Pages serves the site (directory URLs end in a slash).
  // Keeps Astro's URLs/canonicals consistent so links never trigger a 308 redirect.
  trailingSlash: 'always',
});
