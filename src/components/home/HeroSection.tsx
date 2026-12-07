import { ButtonLink } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section className="py-20 md:py-28">
      <p className="mb-5 text-xs tracking-[0.25em] text-[#9a3412]">
        AN INDEPENDENT ART COLLECTION
      </p>
      <h1 className="max-w-3xl text-5xl leading-tight font-semibold tracking-tight md:text-7xl">
        Discover art.
        <br />
        Find your inspiration.
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-600">
        Explore paintings, sculpture, and digital works from a small circle of
        contemporary artists. Every piece is shown with care.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/gallery">Explore the gallery</ButtonLink>
        <ButtonLink href="/artists" variant="secondary">
          Meet the artists
        </ButtonLink>
      </div>
    </section>
  );
}
