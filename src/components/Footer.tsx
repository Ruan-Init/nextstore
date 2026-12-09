import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-coal">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-display text-xl font-semibold text-cream">
              NextStore
            </p>
            <div
              aria-hidden="true"
              className="mt-3 h-px w-12 bg-gradient-to-r from-copper to-transparent"
            />
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-sand">
              A demo electronics store built with Next.js. All products,
              prices and reviews are mock data for portfolio purposes.
            </p>
          </div>
          <nav className="flex flex-col gap-2.5 text-sm">
            <Link href="/" className="text-sand transition hover:text-copper-bright">
              Shop all products
            </Link>
            <Link href="/cart" className="text-sand transition hover:text-copper-bright">
              Your cart
            </Link>
            <Link href="/checkout" className="text-sand transition hover:text-copper-bright">
              Checkout
            </Link>
          </nav>
        </div>
        <p className="mt-10 border-t border-line pt-6 text-xs text-faint">
          © 2026 NextStore — demo project by Ruan
          Carlos Espindola da Silva. No real orders or payments are processed.
        </p>
      </div>
    </footer>
  );
}
