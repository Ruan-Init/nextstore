"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartStore, useHasHydrated } from "@/store/cart";
import { formatPrice } from "@/lib/format";

const FREE_SHIPPING_THRESHOLD = 50;
const SHIPPING_FEE = 9.99;

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const subtotal = useCartStore((state) => state.subtotal());
  const hydrated = useHasHydrated();

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-cream">Your cart</h1>
        <p className="mt-4 text-sand">Loading…</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-cream">Your cart is empty</h1>
        <p className="mt-3 text-sand">
          Looks like you haven&apos;t added anything yet.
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

  const shipping =
    subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const shippingProgress = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100),
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-semibold tracking-tight text-cream">Your cart</h1>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px]">
        <ul className="space-y-4">
          {items.map(({ product, quantity }) => (
            <li
              key={product.id}
              className="flex gap-4 rounded-2xl border border-line bg-surface p-4 shadow-[0_2px_16px_rgb(0_0_0/0.3)]"
            >
              <Link
                href={`/products/${product.slug}`}
                className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-coal"
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <Link
                    href={`/products/${product.slug}`}
                    className="font-display text-lg font-semibold leading-snug text-cream transition hover:text-copper-bright"
                  >
                    {product.name}
                  </Link>
                  <p className="font-display text-lg font-semibold text-cream">
                    {formatPrice(product.price * quantity)}
                  </p>
                </div>
                <p className="text-sm text-sand">
                  {formatPrice(product.price)} each
                </p>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <label className="flex items-center gap-2 text-sm text-sand">
                    Qty
                    <input
                      type="number"
                      min={1}
                      max={product.stock}
                      value={quantity}
                      onChange={(event) =>
                        updateQuantity(
                          product.id,
                          Number(event.target.value),
                        )
                      }
                      className="w-16 rounded-lg border border-line bg-coal px-2 py-1.5 text-center text-sm text-cream focus:border-copper focus:outline-none focus:ring-1 focus:ring-copper"
                      aria-label={`Quantity of ${product.name}`}
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => removeItem(product.id)}
                    className="text-sm font-medium text-red-400 transition hover:text-red-300"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-2xl border border-line bg-surface p-6 shadow-[0_2px_16px_rgb(0_0_0/0.3)]">
          <h2 className="font-display text-xl font-semibold text-cream">Order summary</h2>
          <dl className="mt-5 space-y-2.5 text-sm">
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
            <div className="flex justify-between border-t border-line pt-3 text-base font-bold">
              <dt className="text-cream">Total</dt>
              <dd className="font-display text-lg text-cream">{formatPrice(subtotal + shipping)}</dd>
            </div>
          </dl>
          <div className="mt-5">
            <div
              className="h-1.5 overflow-hidden rounded-full bg-raised"
              role="progressbar"
              aria-valuenow={shippingProgress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Progress toward free shipping"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-copper-deep to-copper-bright transition-all duration-500"
                style={{ width: `${shippingProgress}%` }}
              />
            </div>
            {subtotal < FREE_SHIPPING_THRESHOLD ? (
              <p className="mt-2.5 text-xs text-sand">
                Add {formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} more for
                free shipping.
              </p>
            ) : (
              <p className="mt-2.5 text-xs font-medium text-moss">
                You&apos;ve unlocked free shipping.
              </p>
            )}
          </div>
          <Link
            href="/checkout"
            className="btn-copper mt-6 block rounded-lg px-4 py-3 text-center text-sm font-semibold"
          >
            Proceed to checkout
          </Link>
          <Link
            href="/"
            className="mt-3 block text-center text-sm font-medium text-copper-bright transition hover:text-copper"
          >
            Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
