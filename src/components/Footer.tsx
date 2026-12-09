import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-lg font-bold text-zinc-900 dark:text-white">
              NextStore
            </p>
            <p className="mt-1 max-w-sm text-sm text-zinc-600 dark:text-zinc-400">
              A demo electronics store built with Next.js. All products,
              prices and reviews are mock data for portfolio purposes.
            </p>
          </div>
          <nav className="flex flex-col gap-2 text-sm">
            <Link href="/" className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">
              Shop all products
            </Link>
            <Link href="/cart" className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">
              Your cart
            </Link>
            <Link href="/checkout" className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">
              Checkout
            </Link>
          </nav>
        </div>
        <p className="mt-8 text-xs text-zinc-500 dark:text-zinc-500">
          © 2026 NextStore — demo project by Ruan
          Carlos Espindola da Silva. No real orders or payments are processed.
        </p>
      </div>
    </footer>
  );
}
