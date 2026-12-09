export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8" aria-label="Loading">
      <div className="mb-10 h-44 animate-pulse rounded-3xl border border-line bg-raised" />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl border border-line bg-surface"
          >
            <div className="aspect-[4/3] animate-pulse bg-raised" />
            <div className="space-y-3 p-5">
              <div className="h-4 w-3/4 animate-pulse rounded bg-raised" />
              <div className="h-4 w-1/2 animate-pulse rounded bg-raised" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
