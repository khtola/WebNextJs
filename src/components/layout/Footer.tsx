import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-black/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-neutral-500">
          Artwork Gallery — an independent collection of paintings, sculpture,
          and digital works.
        </p>
        <nav aria-label="Footer" className="flex gap-5 text-sm text-neutral-600">
          <Link href="/gallery" className="hover:text-[#9a3412]">
            Gallery
          </Link>
          <Link href="/artists" className="hover:text-[#9a3412]">
            Artists
          </Link>
          <Link href="/contact" className="hover:text-[#9a3412]">
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}
