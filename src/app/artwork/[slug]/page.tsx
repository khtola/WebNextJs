import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { getArtistBySlug } from "@/lib/artists";
import { getArtworkBySlug, getArtworks } from "@/lib/artworks";
import { formatPrice, mediumLabel } from "@/lib/utils";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return getArtworks().map((artwork) => ({ slug: artwork.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/artwork/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const artwork = getArtworkBySlug(slug);

  if (!artwork) {
    return { title: "Artwork" };
  }

  return {
    title: artwork.title,
    description: artwork.description,
  };
}

export default async function ArtworkPage({
  params,
}: PageProps<"/artwork/[slug]">) {
  const { slug } = await params;
  const artwork = getArtworkBySlug(slug);

  if (!artwork) notFound();

  const artist = getArtistBySlug(artwork.artistSlug);

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 lg:grid-cols-2">
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-neutral-200">
        <Image
          src={artwork.image}
          alt={artwork.title}
          fill
          priority
          className="object-cover"
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
      </div>

      <div className="flex flex-col">
        <Badge>{artwork.category}</Badge>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">
          {artwork.title}
        </h1>
        <p className="mt-3 text-lg text-neutral-600">
          {artist ? (
            <Link href={`/artists/${artist.slug}`} className="hover:text-[#9a3412]">
              {artist.name}
            </Link>
          ) : (
            "Unknown artist"
          )}
          <span> · {artwork.year}</span>
        </p>
        <p className="mt-8 max-w-xl leading-8 text-neutral-600">
          {artwork.description}
        </p>

        <dl className="mt-10 grid gap-4 text-sm">
          <div className="flex justify-between border-b border-black/10 py-3">
            <dt className="text-neutral-500">Medium</dt>
            <dd>{mediumLabel(artwork.medium)}</dd>
          </div>
          <div className="flex justify-between border-b border-black/10 py-3">
            <dt className="text-neutral-500">Dimensions</dt>
            <dd>{artwork.dimensions}</dd>
          </div>
          <div className="flex justify-between border-b border-black/10 py-3">
            <dt className="text-neutral-500">Price</dt>
            <dd>{formatPrice(artwork.price)}</dd>
          </div>
        </dl>

        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/contact">Inquire about this work</ButtonLink>
          <ButtonLink href="/gallery" variant="secondary">
            Back to gallery
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
