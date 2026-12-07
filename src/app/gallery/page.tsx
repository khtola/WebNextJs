import { ArtworkFilter } from "@/components/artwork/ArtworkFilter";
import { getArtworks } from "@/lib/artworks";

export const metadata = {
  title: "Gallery",
  description: "Browse paintings, sculpture, and digital works in the collection.",
};

export default function GalleryPage() {
  const artworks = getArtworks();

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <p className="mb-3 text-xs tracking-[0.25em] text-[#9a3412]">
        THE COLLECTION
      </p>
      <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
        Gallery
      </h1>
      <p className="mt-4 max-w-2xl text-neutral-600">
        Filter by medium, open a work in the lightbox, or continue to the
        full artwork page.
      </p>
      <div className="mt-12">
        <ArtworkFilter artworks={artworks} />
      </div>
    </div>
  );
}
