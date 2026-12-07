import { ArtworkGrid } from "@/components/artwork/ArtworkGrid";
import { ButtonLink } from "@/components/ui/Button";
import { getFeaturedArtworks } from "@/lib/artworks";

export function FeaturedArtworks() {
  const featured = getFeaturedArtworks();

  return (
    <section className="pb-20">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="mb-2 text-xs tracking-[0.2em] text-neutral-500">
            THE COLLECTION
          </p>
          <h2 className="text-3xl font-semibold">Featured artworks</h2>
        </div>
        <ButtonLink href="/gallery" variant="ghost" className="px-0">
          View all works →
        </ButtonLink>
      </div>
      <ArtworkGrid artworks={featured} />
    </section>
  );
}
