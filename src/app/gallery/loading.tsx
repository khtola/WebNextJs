export default function GalleryLoading() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="h-4 w-28 animate-pulse rounded bg-black/10" />
      <div className="mt-4 h-12 w-48 animate-pulse rounded bg-black/10" />
      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="space-y-4">
            <div className="aspect-[4/5] animate-pulse rounded-2xl bg-black/10" />
            <div className="h-4 w-2/3 animate-pulse rounded bg-black/10" />
            <div className="h-3 w-1/2 animate-pulse rounded bg-black/10" />
          </div>
        ))}
      </div>
    </div>
  );
}
