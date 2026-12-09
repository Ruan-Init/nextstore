import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/format";
import AddToCartButton from "./AddToCartButton";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_2px_20px_rgb(0_0_0/0.35)] transition duration-300 hover:-translate-y-1 hover:border-copper/50 hover:shadow-[0_16px_44px_rgb(0_0_0/0.55)]">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-coal"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-[1.06]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100"
        />
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-gradient-to-r from-copper-bright to-copper px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-ink shadow-[0_2px_10px_rgb(0_0_0/0.4)]">
            {product.badge}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-copper">
            {product.category}
          </span>
          <span className="text-sand" aria-label={`Rated ${product.rating} out of 5`}>
            <span className="text-copper-bright">★</span> {product.rating} ({product.reviews})
          </span>
        </div>

        <Link href={`/products/${product.slug}`}>
          <h3 className="mt-2.5 font-display text-lg font-semibold leading-snug text-cream transition hover:text-copper-bright">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-sand">
          {product.tagline}
        </p>

        <div className="mt-auto flex items-end justify-between pt-5">
          <div>
            <p className="font-display text-xl font-semibold text-cream">
              {formatPrice(product.price)}
            </p>
            {product.originalPrice && (
              <p className="text-sm text-faint line-through">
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
