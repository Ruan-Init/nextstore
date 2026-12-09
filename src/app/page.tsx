import type { Metadata } from "next";
import { Suspense } from "react";
import { PRODUCTS, type Product } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import CatalogToolbar from "@/components/CatalogToolbar";

export const metadata: Metadata = {
  title: "Shop Electronics",
  description:
    "Browse our demo catalog of headphones, laptops, smartwatches, cameras and more. Search, filter by category and price, and sort the way you like.",
};

type SearchParams = {
  q?: string;
  category?: string;
  price?: string;
  sort?: string;
};

function filterProducts(params: SearchParams): Product[] {
  let result = [...PRODUCTS];

  if (params.q) {
    const query = params.q.toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.tagline.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query),
    );
  }

  if (params.category) {
    result = result.filter((p) => p.category === params.category);
  }

  switch (params.price) {
    case "under-100":
      result = result.filter((p) => p.price < 100);
      break;
    case "100-300":
      result = result.filter((p) => p.price >= 100 && p.price <= 300);
      break;
    case "300-600":
      result = result.filter((p) => p.price > 300 && p.price <= 600);
      break;
    case "over-600":
      result = result.filter((p) => p.price > 600);
      break;
  }

  switch (params.sort) {
    case "price-asc":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      result.sort((a, b) => b.price - a.price);
      break;
    case "name":
      result.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "rating":
      result.sort((a, b) => b.rating - a.rating);
      break;
    default:
      // Featured: best sellers and featured items first.
      result.sort((a, b) => Number(b.featured) - Number(a.featured));
  }

  return result;
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const products = filterProducts(params);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="hero-panel mb-10 rounded-3xl border border-line px-6 py-12 shadow-[0_20px_60px_rgb(0_0_0/0.45)] sm:px-12 sm:py-14">
        <div
          aria-hidden="true"
          className="mb-5 h-px w-16 bg-gradient-to-r from-copper-bright to-transparent"
        />
        <h1 className="max-w-xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-cream sm:text-5xl">
          Quality electronics,{" "}
          <em className="text-copper-bright">honest</em> prices.
        </h1>
        <p className="mt-4 max-w-xl leading-relaxed text-sand">
          Headphones, laptops, cameras and more — a demo store built to show
          off a modern Next.js storefront. Nothing here is for sale; every
          product is mock data.
        </p>
      </section>

      <Suspense>
        <CatalogToolbar />
      </Suspense>

      <p className="mb-5 text-sm text-sand" aria-live="polite">
        <span className="font-semibold text-copper-bright">{products.length}</span>{" "}
        {products.length === 1 ? "product" : "products"} found
      </p>

      {products.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line bg-coal px-6 py-16 text-center">
          <p className="font-display text-2xl font-semibold text-cream">
            No products match your filters
          </p>
          <p className="mt-2 text-sm text-sand">
            Try a different search term or clear the filters to see the full
            catalog.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
