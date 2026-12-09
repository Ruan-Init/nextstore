# NextStore — Demo Electronics E-Commerce

A complete demo e-commerce storefront for electronics, built as a portfolio
project. Browse a catalog of 12 products, search and filter, view product
details, manage a persistent cart and complete a demo checkout.

> **Demo data:** all products, prices, ratings and reviews are mock data.
> The checkout does not process real payments and no order is stored.

## Stack

- **Next.js 16.5.1** (App Router, React 19.3.1)
- **TypeScript** (strict)
- **Tailwind CSS 4.3.3**
- **Zustand 5** — cart state with `localStorage` persistence
- **Docker** — multi-stage `node:20-alpine` image

## Features

- Product catalog with search, category and price filters, and sorting
  (price, name, rating, featured) — driven by URL search params
- Product detail pages (statically generated with `generateStaticParams`)
  with per-product SEO metadata and related products
- Persistent cart (Zustand + `localStorage`), quantity editing, free-shipping
  threshold
- Checkout UI with shipping form and order summary — clearly labeled as a
  demo, no payment is processed
- Per-page SEO metadata, loading skeletons, error and 404 pages
- Fully responsive layout (mobile → desktop)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build   # production build
npm start       # serve the production build
npm run lint    # ESLint
```

## Run with Docker

```bash
docker build -t nextstore .
docker run -p 3000:3000 nextstore
```

## Architecture decisions

- **Server-first catalog:** filtering and sorting run in a Server Component
  from URL search params, so filtered views are shareable links and
  SEO-friendly; only the toolbar is a Client Component.
- **Static product pages:** all 12 product pages are pre-rendered at build
  time with `generateStaticParams` and `generateMetadata`, keeping detail
  views fast and indexable.
- **Client cart, persisted locally:** the cart lives in a Zustand store
  persisted to `localStorage`, so it survives reloads without any backend;
  the header badge only renders after hydration to avoid SSR mismatches.
- **No backend on purpose:** the catalog is a typed in-repo dataset
  (`src/data/products.ts`) and checkout is a UI-only flow, so the project
  runs anywhere with zero services to configure.

## What I would do next

- Replace the mock dataset with a real backend (database + API routes) and
  real product images.
- Add authentication and order history, plus a real payment provider
  (e.g. Stripe) in the checkout.
- Add product reviews, wishlists and pagination/infinite scroll for larger
  catalogs.
- Add end-to-end tests (Playwright) and unit tests for the cart store.
