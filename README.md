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
| Pages: home, shop, product, wishlist, checkout, account | `src/pages/` |
| Help, company and legal pages (footer links) | `src/pages/Info.tsx` |
| Store email and social links | `STORE` in `src/data.ts` |
| Browser test of every page and button | `scripts/site-check.cjs` |

Saved between visits in `localStorage`: bag, wishlist, shop filters, checkout contact/address/delivery choices, and receipts of past orders (shown on the account page). Card numbers are never stored.

## Testing

`scripts/site-check.cjs` opens the built site in Chromium and checks the header, menus, search, gallery, every home section, shop filters and sorting, product pages, bag, checkout, wishlist, account and footer pages. It also checks each page at 1440, 1024, 768, 390 and 320px wide for sideways scrolling, broken images, unlabelled buttons and small tap targets. It prints one PASS or FAIL line per check.

```bash
npm run build && npx vite preview --port 4173
```

```bash
node scripts/site-check.cjs
```

## Before going live

- **Product photos.** The photos live in `public/products/` and are listed in `src/data.ts`. Most are under 900px wide, so swap in larger originals (1200px or more) to keep the product zoom and close-up views sharp.
- **Content.** Prices, stock, ratings and reviews in `src/data.ts` are sample data.
- **Policies and help pages.** Shipping, returns, fittings, privacy and terms in `src/pages/Info.tsx` are draft copy. Check every promise against how you really work.
- **Contact details.** Set your real email and social profile links in `STORE` in `src/data.ts` (it is `hello@example.com` and the platforms' home pages for now).
- **Accounts.** The account page shows what this browser remembers. There is no sign-in; add one when you connect a real backend.
- **Payments and orders.** Checkout is a front-end demo: it takes no payment and sends no order. Connect a provider such as Shopify (Storefront API) or Stripe Checkout, and a product source, before taking real orders.
- **Colour.** Buttons use coral `#e00b41` so white text passes WCAG AA (4.9:1). The brighter `#ff385c` is used only for hearts and other marks without text.
