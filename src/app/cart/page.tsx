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
        <h1 className="text-3xl font-bold">Your cart</h1>
        <p className="mt-4 text-zinc-600 dark:text-zinc-400">Loading…</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold">Your cart is empty</h1>
        <p className="mt-3 text-zinc-600 dark:text-zinc-400">
          Looks like you haven&apos;t added anything yet.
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

  const shipping =
    subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold">Your cart</h1>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px]">
        <ul className="space-y-4">
          {items.map(({ product, quantity }) => (
            <li
              key={product.id}
              className="flex gap-4 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <Link
                href={`/products/${product.slug}`}
                className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-800"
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
                    className="font-semibold text-zinc-900 hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400"
                  >
                    {product.name}
                  </Link>
                  <p className="font-bold text-zinc-900 dark:text-white">
                    {formatPrice(product.price * quantity)}
                  </p>
                </div>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  {formatPrice(product.price)} each
                </p>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <label className="flex items-center gap-2 text-sm">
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
                      className="w-16 rounded-md border border-zinc-300 px-2 py-1 text-center dark:border-zinc-700 dark:bg-zinc-800"
                      aria-label={`Quantity of ${product.name}`}
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => removeItem(product.id)}
                    className="text-sm font-medium text-red-600 hover:text-red-800 dark:text-red-400"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-lg font-bold">Order summary</h2>
          <dl className="mt-4 space-y-2 text-sm">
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
            <div className="flex justify-between border-t border-zinc-200 pt-2 text-base font-bold dark:border-zinc-700">
              <dt>Total</dt>
              <dd>{formatPrice(subtotal + shipping)}</dd>
            </div>
          </dl>
          {subtotal < FREE_SHIPPING_THRESHOLD && (
            <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
              Add {formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} more for
              free shipping.
            </p>
          )}
          <Link
            href="/checkout"
            className="mt-6 block rounded-lg bg-indigo-600 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Proceed to checkout
          </Link>
          <Link
            href="/"
            className="mt-3 block text-center text-sm font-medium text-indigo-600 hover:text-indigo-800 dark:text-indigo-400"
          >
            Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
