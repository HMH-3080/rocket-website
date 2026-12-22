import { defineConfig } from 'astro/config';

// Static marketing site for Rocket System 2.
// Deploy anywhere static files are served. For GitHub Pages
// project sites, build with: PAGES_BASE=/rocket-website npm run build
const rawBase = process.env.PAGES_BASE || '/';
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

export default defineConfig({
  site: 'https://hmh-3080.github.io',
  base,
  trailingSlash: 'always',
});
