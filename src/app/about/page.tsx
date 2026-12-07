export const metadata = {
  title: "About",
  description: "About Artwork Gallery and the collection.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <p className="mb-3 text-xs tracking-[0.25em] text-[#9a3412]">THE SPACE</p>
      <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
        A space for looking slowly.
      </h1>
      <div className="mt-8 space-y-5 leading-8 text-neutral-600">
        <p>
          Artwork Gallery is a small independent collection. We show a focused
          group of paintings, sculpture, and digital works — not a marketplace,
          and not an encyclopedic museum.
        </p>
        <p>
          The site is built as a quiet viewing room: filters for medium, artist
          pages, and room to sit with a single work. Inquiries are welcome for
          acquisition, loans, and studio visits.
        </p>
        <p>
          This collection currently features Lina Moreau, Jiro Takahashi, and
          Amara Cole. New works are added as they leave the studio.
        </p>
      </div>
    </div>
  );
}
