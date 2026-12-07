import artworksData from "@/data/artworks.json";
import type { Artwork, ArtworkMedium } from "@/types/artwork";

const artworks = artworksData as Artwork[];

export function getArtworks() {
  return artworks;
}

export function getArtworkBySlug(slug: string) {
  return artworks.find((artwork) => artwork.slug === slug);
}

export function getFeaturedArtworks() {
  return artworks.filter((artwork) => artwork.featured);
}

export function getArtworksByArtist(artistSlug: string) {
  return artworks.filter((artwork) => artwork.artistSlug === artistSlug);
}

export function getArtworksByMedium(medium: ArtworkMedium | "all") {
  if (medium === "all") return artworks;
  return artworks.filter((artwork) => artwork.medium === medium);
}

export function getArtworkMedia(): ArtworkMedium[] {
  return [...new Set(artworks.map((artwork) => artwork.medium))];
}
