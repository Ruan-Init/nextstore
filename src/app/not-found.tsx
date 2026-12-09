import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
      <p className="bg-gradient-to-b from-copper-bright to-copper-deep bg-clip-text font-display text-7xl font-bold text-transparent">
        404
      </p>
      <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-cream">Page not found</h1>
      <p className="mt-3 text-sand">
        The page you&apos;re looking for doesn&apos;t exist or was moved.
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
