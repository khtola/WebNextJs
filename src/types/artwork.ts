export type ArtworkMedium = "painting" | "sculpture" | "digital";

export interface Artist {
  slug: string;
  name: string;
  bio: string;
  location: string;
  statement: string;
}

export interface Artwork {
  slug: string;
  title: string;
  artistSlug: string;
  year: number;
  medium: ArtworkMedium;
  category: string;
  description: string;
  image: string;
  featured: boolean;
  dimensions: string;
  price?: string;
}
