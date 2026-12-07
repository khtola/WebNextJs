import { ArtworkCard } from "@/components/artwork/ArtworkCard";
import type { Artwork } from "@/types/artwork";

export function ArtworkGrid({
  artworks,
  onOpen,
}: {
  artworks: Artwork[];
  onOpen?: (artwork: Artwork) => void;
}) {
  if (artworks.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-black/15 px-6 py-16 text-center text-neutral-500">
        No artworks in this category yet.
      </p>
    );
  }

  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {artworks.map((artwork) => (
        <ArtworkCard key={artwork.slug} artwork={artwork} onOpen={onOpen} />
      ))}
    </div>
  );
}
