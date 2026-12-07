import Link from "next/link";
import { getArtists } from "@/lib/artists";
import { getArtworksByArtist } from "@/lib/artworks";

export const metadata = {
  title: "Artists",
  description: "Meet the painters and sculptors in the Artwork collection.",
};

export default function ArtistsPage() {
  const artists = getArtists();

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <p className="mb-3 text-xs tracking-[0.25em] text-[#9a3412]">THE STUDIO</p>
      <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
        Artists
      </h1>
      <p className="mt-4 max-w-2xl text-neutral-600">
        A small group of contemporary makers. Each profile collects biography,
        statement, and works currently on view.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {artists.map((artist) => {
          const works = getArtworksByArtist(artist.slug);
          return (
            <Link
              key={artist.slug}
              href={`/artists/${artist.slug}`}
              className="rounded-2xl border border-black/10 bg-white/40 p-7 transition hover:border-[#9a3412]/40"
            >
              <p className="text-xs tracking-[0.16em] text-neutral-500 uppercase">
                {artist.location}
              </p>
              <h2 className="mt-4 text-2xl font-medium">{artist.name}</h2>
              <p className="mt-3 line-clamp-4 text-sm leading-6 text-neutral-600">
                {artist.bio}
              </p>
              <p className="mt-6 text-sm text-[#9a3412]">
                {works.length} work{works.length === 1 ? "" : "s"} →
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
