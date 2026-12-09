import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/format";
import AddToCartButton from "./AddToCartButton";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-zinc-100 dark:bg-zinc-800"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-300 group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-indigo-600 px-2.5 py-1 text-xs font-semibold text-white">
            {product.badge}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
            {product.category}
          </span>
          <span className="text-zinc-500 dark:text-zinc-400" aria-label={`Rated ${product.rating} out of 5`}>
            ★ {product.rating} ({product.reviews})
          </span>
        </div>

        <Link href={`/products/${product.slug}`}>
          <h3 className="mt-2 text-base font-semibold leading-snug text-zinc-900 hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
          {product.tagline}
        </p>

        <div className="mt-auto flex items-end justify-between pt-4">
          <div>
            <p className="text-lg font-bold text-zinc-900 dark:text-white">
              {formatPrice(product.price)}
            </p>
            {product.originalPrice && (
              <p className="text-sm text-zinc-500 line-through dark:text-zinc-400">
                {formatPrice(product.originalPrice)}
              </p>
            )}
          </div>
          <AddToCartButton product={product} compact />
        </div>
      </div>
    </article>
  );
}
