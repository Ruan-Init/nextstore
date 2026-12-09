"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore, useHasHydrated } from "@/store/cart";
import { formatPrice } from "@/lib/format";

const FREE_SHIPPING_THRESHOLD = 50;
const SHIPPING_FEE = 9.99;

const inputClass = "field-dark";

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
        <h1 className="font-display text-4xl font-semibold tracking-tight text-cream">Checkout</h1>
        <p className="mt-4 text-sand">Loading…</p>
      </div>
    );
  }

  if (orderNumber) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-moss/15 text-3xl text-moss ring-1 ring-moss/40">
          ✓
        </div>
        <h1 className="mt-7 font-display text-4xl font-semibold tracking-tight text-cream">Order placed — thank you!</h1>
        <p className="mt-3 leading-relaxed text-sand">
          Your demo order number is{" "}
          <span className="font-semibold text-cream">
            {orderNumber}
          </span>
          . No payment was processed and no real order was created — this is
          a portfolio demonstration.
        </p>
        <Link
          href="/"
          className="btn-copper mt-9 inline-block rounded-lg px-6 py-3 text-sm font-semibold"
        >
          Back to the store
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-cream">Nothing to check out</h1>
        <p className="mt-3 text-sand">
          Your cart is empty. Add a product first.
        </p>
        <Link
          href="/"
          className="btn-copper mt-8 inline-block rounded-lg px-6 py-3 text-sm font-semibold"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-semibold tracking-tight text-cream">Checkout</h1>
      <p className="mt-4 rounded-xl border border-copper/40 bg-copper/10 px-4 py-3 text-sm leading-relaxed text-copper-bright">
        <strong>Demo checkout:</strong> no real payment is processed. Do not
        enter real card details — the card fields below are placeholders and
        are never submitted anywhere.
      </p>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px]">
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          <section>
            <h2 className="mb-4 font-display text-xl font-semibold text-cream">Shipping information</h2>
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
            <h2 className="mb-4 font-display text-xl font-semibold text-cream">
              Payment <span className="font-sans text-sm font-normal text-faint">(demo only)</span>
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
            <p role="alert" className="rounded-xl border border-red-900/60 bg-red-950/50 px-4 py-3 text-sm text-red-300">
              {formError}
            </p>
          )}

          <button
            type="submit"
            className="btn-copper w-full rounded-lg px-4 py-3 text-sm font-semibold sm:w-auto"
          >
            Place demo order — {formatPrice(total)}
          </button>
        </form>

        <aside className="h-fit rounded-2xl border border-line bg-surface p-6 shadow-[0_2px_16px_rgb(0_0_0/0.3)]">
          <h2 className="font-display text-xl font-semibold text-cream">Order summary</h2>
          <ul className="mt-5 space-y-3">
            {items.map(({ product, quantity }) => (
              <li key={product.id} className="flex items-center gap-3">
                <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-coal">
                  <Image src={product.image} alt="" fill sizes="48px" className="object-cover" />
                </span>
                <span className="min-w-0 flex-1 text-sm">
                  <span className="block truncate font-medium text-cream">{product.name}</span>
                  <span className="text-sand">
                    × {quantity}
                  </span>
                </span>
                <span className="text-sm font-medium text-cream">
                  {formatPrice(product.price * quantity)}
                </span>
              </li>
            ))}
          </ul>
          <dl className="mt-5 space-y-2.5 border-t border-line pt-5 text-sm">
            <div className="flex justify-between">
              <dt className="text-sand">Subtotal</dt>
              <dd className="font-medium text-cream">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-sand">Shipping</dt>
              <dd className="font-medium text-cream">
                {shipping === 0 ? "Free" : formatPrice(shipping)}
              </dd>
            </div>
            <div className="flex justify-between text-base font-bold">
              <dt className="text-cream">Total</dt>
              <dd className="font-display text-lg text-cream">{formatPrice(total)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
