"use client";

import { useMemo, useState } from "react";
import { ArtworkGrid } from "@/components/artwork/ArtworkGrid";
import { ArtworkLightbox } from "@/components/artwork/ArtworkLightbox";
import { cn, mediumLabel } from "@/lib/utils";
import type { Artwork, ArtworkMedium } from "@/types/artwork";

const filters: Array<ArtworkMedium | "all"> = [
  "all",
  "painting",
  "sculpture",
  "digital",
];

export function ArtworkFilter({ artworks }: { artworks: Artwork[] }) {
  const [medium, setMedium] = useState<ArtworkMedium | "all">("all");
  const [selected, setSelected] = useState<Artwork | null>(null);

  const filtered = useMemo(() => {
    if (medium === "all") return artworks;
    return artworks.filter((artwork) => artwork.medium === medium);
  }, [artworks, medium]);

  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-2">
        {filters.map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setMedium(value)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm capitalize transition",
              medium === value
                ? "border-[#1c1917] bg-[#1c1917] text-white"
                : "border-black/10 text-neutral-600 hover:border-[#9a3412] hover:text-[#9a3412]",
            )}
          >
            {value === "all" ? "All works" : mediumLabel(value)}
          </button>
        ))}
      </div>

      <ArtworkGrid artworks={filtered} onOpen={setSelected} />
      <ArtworkLightbox artwork={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
