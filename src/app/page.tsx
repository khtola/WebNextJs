import { ArtistSpotlight } from "@/components/home/ArtistSpotlight";
import { FeaturedArtworks } from "@/components/home/FeaturedArtworks";
import { HeroSection } from "@/components/home/HeroSection";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <HeroSection />
      <FeaturedArtworks />
      <ArtistSpotlight />
    </div>
  );
}
