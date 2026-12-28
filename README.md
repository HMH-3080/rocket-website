# Rocket System 2 — Landing Page

Arabic-first (RTL) landing page for **Rocket System 2**, built with [Astro](https://astro.build) and deployed as a fully static site on GitHub Pages.

Every product screenshot on the page is a real screenshot from the running application using demo data. The visual identity follows the app's own design tokens (Midnight Cobalt) and uses the locally bundled **Cairo** font via `@fontsource/cairo`.

Brand and voice guidelines are documented in [BRAND.md](BRAND.md). The single source of truth for color tokens is the application's `ui/theme/Color.kt`, layered in `src/styles/global.css` as Primitive → Semantic → Component tokens.

## Local Development

```bash
npm install
npm run dev      # http://localhost:4321
```

## Build & Deploy

```bash
npm run build    # outputs static site to dist/
npm run preview  # preview the production build locally
```

Deployment is automated with GitHub Actions (`.github/workflows/deploy.yml`). Every push to `main` builds the site with `PAGES_BASE=/rocket-website/` and deploys it to GitHub Pages:

https://hmh-3080.github.io/rocket-website/

To build locally for the project-site path:

```bash
PAGES_BASE=/rocket-website/ npm run build
```

## Project Structure

```
rocket-website/
├── .github/workflows/deploy.yml   # GitHub Pages build & deploy workflow
├── public/
│   └── favicon.svg                # Rocket System 2 logo (SVG)
├── src/
│   ├── assets/shots/              # Real application screenshots (optimized to WebP)
│   ├── components/Logo.astro
│   ├── components/RocketHero.astro
│   ├── data/platforms.json        # Platform availability
│   ├── data/whatsapp.json
│   ├── layouts/BaseLayout.astro   # Header, footer, local Cairo font, SEO, JSON-LD
│   ├── pages/index.astro          # All landing sections and screenshot gallery
│   ├── pages/robots.txt.ts        # Generated robots.txt
│   ├── pages/sitemap.xml.ts       # Generated sitemap.xml
│   └── styles/global.css          # Midnight Cobalt tokens + layout styles
└── astro.config.mjs
```

## Screenshots

Screenshots in `src/assets/shots/` are captured from a real running build of the application. The hero window's tab strip carries every screen: the 19 core screens first, then the two optional module screens (Mobile Devices and AI Assistant) tagged «اختياري», which are also detailed in the optional-modules section.

When adding new screens, capture them at full window size and add them to the `shots` array in `src/pages/index.astro` (or to the optional module cards when they belong to an opt-in module).
