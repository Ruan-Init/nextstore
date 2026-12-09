"use client";

import Link from "next/link";
import { useCartStore, useHasHydrated } from "@/store/cart";

export default function Header() {
  const totalItems = useCartStore((state) => state.totalItems());
  const hydrated = useHasHydrated();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-coal/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-copper-bright to-copper-deep font-display text-xl font-bold italic text-ink shadow-[0_4px_14px_rgb(208_140_62/0.35)] transition group-hover:brightness-110">
            N
          </span>
          <span className="font-display text-[1.35rem] font-semibold tracking-tight text-cream">
            NextStore
          </span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/"
            className="rounded-md px-3 py-2 text-sm font-medium text-sand transition hover:bg-raised hover:text-cream"
          >
            Shop
          </Link>
          <Link
            href="/cart"
            className="relative flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-sand transition hover:bg-raised hover:text-cream"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <circle cx="8" cy="21" r="1" />
              <circle cx="19" cy="21" r="1" />
              <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
            </svg>
            <span className="hidden sm:inline">Cart</span>
            {hydrated && totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-copper px-1 text-[11px] font-bold text-ink shadow-[0_2px_8px_rgb(208_140_62/0.5)]">
                {totalItems}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
