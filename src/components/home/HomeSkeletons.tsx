export function ProductSpotlightSkeleton() {
  return (
    <div className="border-b border-[var(--border)] bg-surface px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-16">
        <div className="mx-auto max-w-xl space-y-3 text-center">
          <div className="mx-auto h-4 w-24 animate-pulse rounded bg-white/10" />
          <div className="mx-auto h-8 w-64 animate-pulse rounded bg-white/10" />
          <div className="mx-auto h-4 w-80 animate-pulse rounded bg-white/10" />
        </div>
        {[0, 1].map((i) => (
          <div key={i} className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div className="aspect-[4/3] animate-pulse rounded-2xl bg-white/10" />
            <div className="space-y-4">
              <div className="h-4 w-20 animate-pulse rounded bg-white/10" />
              <div className="h-10 w-3/4 animate-pulse rounded bg-white/10" />
              <div className="h-4 w-full animate-pulse rounded bg-white/10" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-white/10" />
              <div className="h-10 w-32 animate-pulse rounded bg-white/10" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
