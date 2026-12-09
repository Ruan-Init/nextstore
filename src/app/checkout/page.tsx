"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore, useHasHydrated } from "@/store/cart";
import { formatPrice } from "@/lib/format";

const FREE_SHIPPING_THRESHOLD = 50;
const SHIPPING_FEE = 9.99;

const inputClass =
  "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-sm text-zinc-900 shadow-sm placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white";

export default function CheckoutPage() {
  const items = useCartStore((state) => state.items);
  const subtotal = useCartStore((state) => state.subtotal());
  const clearCart = useCartStore((state) => state.clearCart);
  const hydrated = useHasHydrated();
  const [orderNumber, setOrderNumber] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const shipping =
    subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const required = ["name", "email", "address", "city", "zip"];
    const missing = required.filter(
      (field) => !String(formData.get(field) ?? "").trim(),
    );
    if (missing.length > 0) {
      setFormError("Please fill in all required fields.");
      return;
    }
    setFormError(null);
    // Demo checkout: no payment is processed and no order is stored.
    setOrderNumber(`NS-${Math.floor(100000 + Math.random() * 900000)}`);
    clearCart();
  };

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold">Checkout</h1>
        <p className="mt-4 text-zinc-600 dark:text-zinc-400">Loading…</p>
      </div>
    );
  }

  if (orderNumber) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-700 dark:bg-green-900 dark:text-green-200">
          ✓
        </div>
        <h1 className="mt-6 text-3xl font-bold">Order placed — thank you!</h1>
        <p className="mt-3 text-zinc-600 dark:text-zinc-400">
          Your demo order number is{" "}
          <span className="font-semibold text-zinc-900 dark:text-white">
            {orderNumber}
          </span>
          . No payment was processed and no real order was created — this is
          a portfolio demonstration.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Back to the store
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold">Nothing to check out</h1>
        <p className="mt-3 text-zinc-600 dark:text-zinc-400">
          Your cart is empty. Add a product first.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold">Checkout</h1>
      <p className="mt-3 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200">
        <strong>Demo checkout:</strong> no real payment is processed. Do not
        enter real card details — the card fields below are placeholders and
        are never submitted anywhere.
      </p>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px]">
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          <section>
            <h2 className="mb-4 text-lg font-bold">Shipping information</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1 block text-sm font-medium">
                  Full name *
                </label>
                <input id="name" name="name" autoComplete="name" required className={inputClass} placeholder="Jane Doe" />
              </div>
              <div>
                <label htmlFor="email" className="mb-1 block text-sm font-medium">
                  Email *
                </label>
                <input id="email" name="email" type="email" autoComplete="email" required className={inputClass} placeholder="jane@example.com" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="address" className="mb-1 block text-sm font-medium">
                  Address *
                </label>
                <input id="address" name="address" autoComplete="street-address" required className={inputClass} placeholder="123 Main St" />
              </div>
              <div>
                <label htmlFor="city" className="mb-1 block text-sm font-medium">
                  City *
                </label>
                <input id="city" name="city" autoComplete="address-level2" required className={inputClass} placeholder="Springfield" />
              </div>
              <div>
                <label htmlFor="zip" className="mb-1 block text-sm font-medium">
                  ZIP code *
                </label>
                <input id="zip" name="zip" autoComplete="postal-code" required className={inputClass} placeholder="12345" />
              </div>
            </div>
          </section>

          <section>
            <h2 className="mb-4 text-lg font-bold">
              Payment <span className="text-sm font-normal text-zinc-500">(demo only)</span>
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="card" className="mb-1 block text-sm font-medium">
                  Card number
                </label>
                <input id="card" name="card" inputMode="numeric" autoComplete="cc-number" className={inputClass} placeholder="4242 4242 4242 4242" />
              </div>
              <div>
                <label htmlFor="expiry" className="mb-1 block text-sm font-medium">
                  Expiry
                </label>
                <input id="expiry" name="expiry" autoComplete="cc-exp" className={inputClass} placeholder="MM/YY" />
              </div>
              <div>
                <label htmlFor="cvc" className="mb-1 block text-sm font-medium">
                  CVC
                </label>
                <input id="cvc" name="cvc" inputMode="numeric" autoComplete="cc-csc" className={inputClass} placeholder="123" />
              </div>
            </div>
          </section>

          {formError && (
            <p role="alert" className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200">
              {formError}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700 sm:w-auto"
          >
            Place demo order — {formatPrice(total)}
          </button>
        </form>

        <aside className="h-fit rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-lg font-bold">Order summary</h2>
          <ul className="mt-4 space-y-3">
            {items.map(({ product, quantity }) => (
              <li key={product.id} className="flex items-center gap-3">
                <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md bg-zinc-100 dark:bg-zinc-800">
                  <Image src={product.image} alt="" fill sizes="48px" className="object-cover" />
                </span>
                <span className="min-w-0 flex-1 text-sm">
                  <span className="block truncate font-medium">{product.name}</span>
                  <span className="text-zinc-500 dark:text-zinc-400">
                    × {quantity}
                  </span>
                </span>
                <span className="text-sm font-medium">
                  {formatPrice(product.price * quantity)}
                </span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-zinc-200 pt-4 text-sm dark:border-zinc-700">
            <div className="flex justify-between">
              <dt className="text-zinc-600 dark:text-zinc-400">Subtotal</dt>
              <dd className="font-medium">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-zinc-600 dark:text-zinc-400">Shipping</dt>
              <dd className="font-medium">
                {shipping === 0 ? "Free" : formatPrice(shipping)}
              </dd>
            </div>
            <div className="flex justify-between text-base font-bold">
              <dt>Total</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
