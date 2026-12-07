import Link from "next/link";
import { getArtists } from "@/lib/artists";
import { getArtworksByArtist } from "@/lib/artworks";

export function ArtistSpotlight() {
  const artists = getArtists();

  return (
    <section className="border-t border-black/10 py-16">
      <p className="mb-2 text-xs tracking-[0.2em] text-neutral-500">
        THE STUDIO
      </p>
      <h2 className="text-3xl font-semibold">Artist spotlight</h2>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {artists.map((artist) => {
          const count = getArtworksByArtist(artist.slug).length;
          return (
            <Link
              key={artist.slug}
              href={`/artists/${artist.slug}`}
              className="rounded-2xl border border-black/10 bg-white/50 p-6 transition hover:border-[#9a3412]/40"
            >
              <p className="text-xs tracking-[0.16em] text-neutral-500 uppercase">
                {artist.location}
              </p>
              <h3 className="mt-3 text-2xl font-medium">{artist.name}</h3>
              <p className="mt-3 line-clamp-3 text-sm leading-6 text-neutral-600">
                {artist.bio}
              </p>
              <p className="mt-5 text-sm text-[#9a3412]">
                {count} work{count === 1 ? "" : "s"} in the collection →
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
