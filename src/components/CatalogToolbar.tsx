"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { CATEGORIES } from "@/data/products";

export const PRICE_RANGES = [
  { value: "all", label: "Any price" },
  { value: "under-100", label: "Under $100" },
  { value: "100-300", label: "$100 – $300" },
  { value: "300-600", label: "$300 – $600" },
  { value: "over-600", label: "Over $600" },
] as const;

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name", label: "Name A–Z" },
  { value: "rating", label: "Top rated" },
] as const;

export default function CatalogToolbar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");

  const updateParams = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(updates)) {
      if (value === null || value === "" || value === "all" || value === "featured") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    }
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handleSearch = (event: React.FormEvent) => {
    event.preventDefault();
    updateParams({ q: query.trim() || null });
  };

  const selectClass =
    "rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white";

  return (
    <div className="mb-8 space-y-4">
      <form onSubmit={handleSearch} className="flex gap-2" role="search">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search headphones, laptops, cameras…"
          aria-label="Search products"
          className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 shadow-sm placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
        />
        <button
          type="submit"
          className="shrink-0 rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          Search
        </button>
      </form>

      <div className="flex flex-wrap items-center gap-2">
        <label className="sr-only" htmlFor="category-filter">
          Filter by category
        </label>
        <select
          id="category-filter"
          value={searchParams.get("category") ?? "all"}
          onChange={(event) => updateParams({ category: event.target.value })}
          className={selectClass}
        >
          <option value="all">All categories</option>
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <label className="sr-only" htmlFor="price-filter">
          Filter by price
        </label>
        <select
          id="price-filter"
          value={searchParams.get("price") ?? "all"}
          onChange={(event) => updateParams({ price: event.target.value })}
          className={selectClass}
        >
          {PRICE_RANGES.map((range) => (
            <option key={range.value} value={range.value}>
              {range.label}
            </option>
          ))}
        </select>

        <label className="sr-only" htmlFor="sort">
          Sort products
        </label>
        <select
          id="sort"
          value={searchParams.get("sort") ?? "featured"}
          onChange={(event) => updateParams({ sort: event.target.value })}
          className={`${selectClass} ml-auto`}
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        {(searchParams.get("q") ||
          searchParams.get("category") ||
          searchParams.get("price") ||
          searchParams.get("sort")) && (
          <button
            type="button"
            onClick={() => router.push(pathname, { scroll: false })}
            className="rounded-lg px-3 py-2 text-sm font-medium text-indigo-600 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-zinc-800"
          >
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
