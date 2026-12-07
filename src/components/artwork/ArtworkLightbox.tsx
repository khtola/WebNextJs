"use client";

import Image from "next/image";
import Link from "next/link";
import { Modal } from "@/components/ui/Modal";
import { getArtistBySlug } from "@/lib/artists";
import type { Artwork } from "@/types/artwork";

export function ArtworkLightbox({
  artwork,
  onClose,
}: {
  artwork: Artwork | null;
  onClose: () => void;
}) {
  const artist = artwork ? getArtistBySlug(artwork.artistSlug) : undefined;

  return (
    <Modal
      open={Boolean(artwork)}
      onClose={onClose}
      labelledBy="lightbox-title"
    >
      {artwork ? (
        <div className="overflow-hidden rounded-2xl bg-[#f7f3ec] shadow-2xl">
          <div className="grid md:grid-cols-[1.2fr_0.8fr]">
            <div className="relative aspect-[4/5] bg-neutral-200 md:aspect-auto md:min-h-[520px]">
              <Image
                src={artwork.image}
                alt={artwork.title}
                fill
                className="object-cover"
                sizes="(min-width: 768px) 55vw, 100vw"
              />
            </div>
            <div className="flex flex-col p-6 md:p-8">
              <p className="text-xs tracking-[0.2em] text-neutral-500 uppercase">
                {artwork.category}
              </p>
              <h2 id="lightbox-title" className="mt-3 text-3xl font-semibold">
                {artwork.title}
              </h2>
              <p className="mt-2 text-neutral-600">
                {artist?.name} · {artwork.year}
              </p>
              <p className="mt-5 leading-7 text-neutral-600">
                {artwork.description}
              </p>
              <div className="mt-auto flex gap-3 pt-8">
                <Link
                  href={`/artwork/${artwork.slug}`}
                  className="rounded-full bg-[#1c1917] px-5 py-2.5 text-sm text-white"
                >
                  Artwork details
                </Link>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-black/15 px-5 py-2.5 text-sm"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </Modal>
  );
}
