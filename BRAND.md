# Rocket System 2 — Brand Guidelines (Landing)

> Last updated: 2026-12-22 · Status: Active · Scope: landing page (`rocket-website/`)

## Quick Reference

| Element | Value |
|---------|-------|
| Primary | `#285CCC` (Cobalt) on midnight navy `#0B1B36` |
| Font | Cairo (400/500/600/700) — bundled locally via `@fontsource/cairo` |
| Voice | Confident, clear, refined — simple formal Arabic, no exaggeration or invented promises |
| Positioning | Business management system **for any retail/trade business**, with optional modules |
| Contact | WhatsApp: `01104391245` (floating button + footer + CTA, `wa.me` link with prefilled message) · Facebook: https://www.facebook.com/profile.php?id=61598129781355 |

## 1. Positioning & Voice

- **Audience:** Owners of shops and commercial businesses in **any field** that sells and stores inventory (clothing and footwear, mobile phones and electronics, auto parts, retail, wholesale, distribution, supplies) — not limited to auto parts or service workshops.
- **Promise:** All business operations — sales, inventory, customers, purchases, reports, HR — in one fast Arabic desktop app on the local machine, with the business identity on every output.
- **Tone:** Short, clear sentences, practical verbs, real product numbers only (no fabricated testimonials or customer counts), and an explicit note whenever displayed data is demo data.
- **Customization:** A consistent message across all materials: the platform supports custom adjustments per business field (identity, warehouses and branches, permissions, printing, reports), optional modules enabled only from Settings (Mobile & Electronics, AI Assistant), and LAN/WAN multi-device networking as a setup service.

## 2. Visual Identity

- **Single color source:** The application's own tokens in `composeApp/.../ui/theme/Color.kt` (Midnight Cobalt). Consumed on the page through Primitive → Semantic → Component layers in `src/styles/global.css` (`:root`) — no color values outside the layers.
- **Module colors:** Feature icons use the application's module colors (`--mod-*`) with a soft 12% background — visual continuity between site and product is intentional.
- **Surfaces:** Flat and accounting-like: hairline borders, small radii (4–10px) matching the app's screens, one soft shadow for screenshots and card hover, no blue-purple gradients or heavy decoration. Optional module and privacy sections use a midnight background for emphasis.
- **Screenshots:** Real running product screenshots only, with a demo store and demo data — no stock photos or substitute illustrations.

## 3. Logo Usage

- Official logo (`src/components/Logo.astro` + `public/favicon.svg`): three slanted bars with a cyan → blue → indigo gradient, and a navy dot left of center.
- Always rendered as SVG (no PNG logo) with clear space around it equal to at least the dot height on every side.
- Do not recolor, rotate, or add shadows to the logo itself; the internal gradients are part of the artwork and exempt from the general "no gradients" rule.

## 4. Typography

- Cairo for all text (same font as the app); headings at weight 700, comfortable line-height (≈ 1.9), and tabular numerals (`tnum`) for financial figures.
- Short balanced headings (`text-wrap: balance`); no colored italic words inside headings (one brand-colored word in the Hero only).

## 5. Messaging Pillars

1. **Sell and stock without friction** — barcode, multiple warehouses, low-stock alerts, stock take.
2. **Clear accounting** — daily journal and closing, running balance, unified customer movement ledger, aging receivables.
3. **Your business identity** — invoices, reports, and labels carrying the business identity from one place.
4. **Secure and scaled to fit** — encrypted passwords, page permissions, audit log, backups, and LAN or WAN networking.
5. **Modules only when needed** — Mobile & Electronics and AI Assistant are disabled by default and enabled from Settings without cluttering the interface.

## 6. Do / Don't

- ✅ Real product screenshots · verified product numbers · linear SVG icons
- 🚫 Invented customer logos · testimonials attributed to people · promises of non-existent capabilities
- 🚫 Copy aimed only at auto parts or service workshops
