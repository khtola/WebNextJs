import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { getArtistBySlug } from "@/lib/artists";
import type { Artwork } from "@/types/artwork";

export function ArtworkCard({
  artwork,
  onOpen,
}: {
  artwork: Artwork;
  onOpen?: (artwork: Artwork) => void;
}) {
  const artist = getArtistBySlug(artwork.artistSlug);
  const mediaClassName =
    "group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-neutral-200 text-left";
  const media = (
    <>
      <Image
        src={artwork.image}
        alt={artwork.title}
        fill
        className="object-cover transition duration-500 group-hover:scale-[1.03]"
        sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
      />
      <span className="absolute inset-0 bg-black/0 transition group-hover:bg-black/15" />
      <span className="absolute bottom-4 left-4 text-xs tracking-[0.2em] text-white">
        VIEW
      </span>
    </>
  );

  return (
    <article>
      {onOpen ? (
        <button
          type="button"
          onClick={() => onOpen(artwork)}
          className={mediaClassName}
        >
          {media}
        </button>
      ) : (
        <Link href={`/artwork/${artwork.slug}`} className={mediaClassName}>
          {media}
        </Link>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Badge>{artwork.category}</Badge>
      </div>
      <h3 className="mt-3 text-xl font-medium">
        <Link href={`/artwork/${artwork.slug}`} className="hover:text-[#9a3412]">
          {artwork.title}
        </Link>
      </h3>
      <p className="mt-1 text-sm text-neutral-500">
        {artist?.name ?? "Unknown artist"} · {artwork.year}
      </p>
    </article>
  );
}
