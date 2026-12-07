import artistsData from "@/data/artists.json";
import type { Artist } from "@/types/artwork";

const artists = artistsData as Artist[];

export function getArtists() {
  return artists;
}

export function getArtistBySlug(slug: string) {
  return artists.find((artist) => artist.slug === slug);
}
