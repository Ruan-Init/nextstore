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
      <section className="mb-8 rounded-2xl bg-indigo-600 px-6 py-10 text-white sm:px-10">
        <h1 className="max-w-xl text-3xl font-bold leading-tight sm:text-4xl">
          Quality electronics, honest prices.
        </h1>
        <p className="mt-3 max-w-xl text-indigo-100">
          Headphones, laptops, cameras and more — a demo store built to show
          off a modern Next.js storefront. Nothing here is for sale; every
          product is mock data.
        </p>
      </section>

      <Suspense>
        <CatalogToolbar />
      </Suspense>

      <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400" aria-live="polite">
        {products.length}{" "}
        {products.length === 1 ? "product" : "products"} found
      </p>

      {products.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-300 px-6 py-16 text-center dark:border-zinc-700">
          <p className="text-lg font-semibold text-zinc-900 dark:text-white">
            No products match your filters
          </p>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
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
