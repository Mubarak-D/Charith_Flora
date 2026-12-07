# Charith Flora

Launch concept for Charith Flora, a florist in Galle, Sri Lanka. A one-page catalogue where customers pick bouquets and send the order over WhatsApp.

## Features

- Bouquet catalogue read from `src/app/catalog.json`, with filtering by occasion (birthday, anniversary, sympathy and others).
- Basket with quantities. The order form builds a prefilled WhatsApp message with a live preview, and the send button opens WhatsApp.
- Prices show as "Price on request" when a price is `null`.
- Payment and delivery sections, shop reviews and footer details.
- English with Sinhala labels on some actions.
- Open Graph image generated in code, so link previews work on WhatsApp and Facebook.
- Static export, so it needs no server.

## Tech stack

Next.js (App Router, `output: "export"`), React, TypeScript, Tailwind CSS 4, ESLint. Netlify config is included.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # static export to out/
```

No environment variables and no tests.

## Project structure

```text
src/app/page.tsx            The page, shop details and order logic
src/app/catalog.json        Products
src/app/layout.tsx          Metadata and site URL
src/app/opengraph-image.tsx Share image
public/images/              Product photos and placeholders
netlify.toml                Build and headers for Netlify
PLACEHOLDERS.md             What the owner must supply before launch
```

## Status

Approved client concept, parked until launch. Product names, prices, photos, bank details, opening hours and social links are placeholders or unverified, and the site URL still points at a sample Netlify address. `PLACEHOLDERS.md` lists everything to confirm.
