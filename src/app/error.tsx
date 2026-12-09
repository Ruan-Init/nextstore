"use client";

import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
      <h1 className="font-display text-4xl font-semibold tracking-tight text-cream">Something went wrong</h1>
      <p className="mt-3 leading-relaxed text-sand">
        We couldn&apos;t load this page. Please try again.
      </p>
      {error.digest && (
        <p className="mt-2 text-xs text-faint">Error ID: {error.digest}</p>
      )}
      <div className="mt-9 flex justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="btn-copper rounded-lg px-6 py-3 text-sm font-semibold"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-lg border border-line px-6 py-3 text-sm font-semibold text-cream transition hover:bg-raised"
        >
          Back to the store
        </Link>
      </div>
    </div>
  );
}
