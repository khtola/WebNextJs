import { notFound } from "next/navigation";
import { ArtworkGrid } from "@/components/artwork/ArtworkGrid";
import { getArtistBySlug, getArtists } from "@/lib/artists";
import { getArtworksByArtist } from "@/lib/artworks";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return getArtists().map((artist) => ({ slug: artist.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/artists/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const artist = getArtistBySlug(slug);

  if (!artist) return { title: "Artist" };

  return {
    title: artist.name,
    description: artist.bio,
  };
}

export default async function ArtistPage({
  params,
}: PageProps<"/artists/[slug]">) {
  const { slug } = await params;
  const artist = getArtistBySlug(slug);

  if (!artist) notFound();

  const works = getArtworksByArtist(artist.slug);

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-xs tracking-[0.2em] text-neutral-500 uppercase">
        {artist.location}
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-6xl">
        {artist.name}
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-600">
        {artist.bio}
      </p>
      <blockquote className="mt-8 max-w-2xl border-l-2 border-[#9a3412] pl-5 text-neutral-700 italic">
        {artist.statement}
      </blockquote>

      <h2 className="mt-16 text-2xl font-semibold">Works in the collection</h2>
      <div className="mt-8">
        <ArtworkGrid artworks={works} />
      </div>
    </div>
  );
}
