import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  PRODUCTS,
  getProductBySlug,
  getRelatedProducts,
} from "@/data/products";
import { formatPrice } from "@/lib/format";
import AddToCartButton from "@/components/AddToCartButton";
import ProductCard from "@/components/ProductCard";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product not found" };
  }
  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: `${product.name} | NextStore`,
      description: product.tagline,
      images: [product.image],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-faint">
        <Link href="/" className="transition hover:text-copper-bright">
          Shop
        </Link>
        <span className="mx-2 text-line">/</span>
        <span>{product.category}</span>
        <span className="mx-2 text-line">/</span>
        <span className="text-cream">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line bg-coal shadow-[0_20px_50px_rgb(0_0_0/0.45)]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority
          />
          {product.badge && (
            <span className="absolute left-4 top-4 rounded-full bg-gradient-to-r from-copper-bright to-copper px-3 py-1 text-xs font-bold uppercase tracking-wide text-ink shadow-[0_2px_10px_rgb(0_0_0/0.4)]">
              {product.badge}
            </span>
          )}
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-copper">
            {product.category}
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-tight text-cream">
            {product.name}
          </h1>
          <p className="mt-3 text-lg leading-relaxed text-sand">
            {product.tagline}
          </p>

          <p className="mt-4 text-sm text-sand">
            <span className="font-semibold text-cream">
              <span className="text-copper-bright">★</span> {product.rating}
            </span>{" "}
            · {product.reviews} reviews ·{" "}
            {product.stock > 0
              ? `${product.stock} in stock`
              : "Out of stock"}
          </p>

          <div className="mt-7 flex items-baseline gap-3">
            <p className="font-display text-4xl font-semibold text-cream">
              {formatPrice(product.price)}
            </p>
            {product.originalPrice && (
              <p className="text-lg text-faint line-through">
                {formatPrice(product.originalPrice)}
              </p>
            )}
            {product.originalPrice && (
              <span className="rounded-full bg-moss/15 px-2.5 py-1 text-xs font-semibold text-moss ring-1 ring-moss/30">
                Save{" "}
                {formatPrice(product.originalPrice - product.price)}
              </span>
            )}
          </div>

          <p className="mt-7 leading-relaxed text-sand">
            {product.description}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <AddToCartButton product={product} />
            <Link
              href="/cart"
              className="rounded-lg border border-line px-4 py-3 text-center text-sm font-semibold text-cream transition hover:border-copper/50 hover:bg-raised"
            >
              View cart
            </Link>
          </div>

          <ul className="mt-9 space-y-2.5 text-sm text-sand">
            <li><span className="mr-2 text-copper-bright">✓</span>Free shipping on orders over $50</li>
            <li><span className="mr-2 text-copper-bright">✓</span>30-day returns, no questions asked</li>
            <li><span className="mr-2 text-copper-bright">✓</span>2-year warranty included</li>
          </ul>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-7 font-display text-3xl font-semibold tracking-tight text-cream">
            You may also like
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
