# NOIR-ONE storefront

Gender-neutral fine jewelry store, since 2026. React 18 + TypeScript + Tailwind CSS 4, built with Vite.

## Run it

```bash
npm install
npm run dev
```

```bash
npm run build
```

`npm run build` writes a static site to `dist/`. Asset paths are relative and routing uses the URL hash (`#/shop`, `#/product/fleur-chain`), so `dist/` works on any static host (Netlify, Vercel, GitHub Pages, S3) with no server rewrites.

## What's in it

| Area | Where |
| --- | --- |
| Design tokens (colours, type, radii, shadow) | `src/index.css` (`@theme`) |
| Products, metals, stones, reviews, delivery options | `src/data.ts` |
| Cart, wishlist, overlays, routing (Context + `localStorage`) | `src/store.tsx` |
| Revolving hero gallery | `src/components/Orbit.tsx` |
| Bag drawer, receipt, quick view, search | `src/components/Overlays.tsx` |
| Pages: home, shop, product, wishlist, checkout | `src/pages/` |

Saved between visits in `localStorage`: bag, wishlist, shop filters, and checkout contact/address/delivery choices. Card details are never stored.

## Before going live

- **Product photos.** The photos live in `public/products/` and are listed in `src/data.ts`. Most are under 900px wide, so swap in larger originals (1200px or more) to keep the product zoom and close-up views sharp.
- **Content.** Prices, ratings, reviews and service promises in `src/data.ts` and the pages are sample copy.
- **Payments and orders.** Checkout is a front-end demo: it takes no payment and sends no order. Connect a provider such as Shopify (Storefront API) or Stripe Checkout, and a product source, before taking real orders.
- **Contrast.** White text on coral `#ff385c` is about 3.5:1. Use `--color-primary-active` (`#e00b41`) for button fills if you need WCAG AA for 16px labels.
