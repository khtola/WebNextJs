"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MobileNav } from "@/components/layout/MobileNav";
import { cn } from "@/lib/utils";

const links = [
  { href: "/gallery", label: "Gallery" },
  { href: "/artists", label: "Artists" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="relative z-40 border-b border-black/10 bg-[#f7f3ec]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/logo.svg" alt="Artwork" width={36} height={36} unoptimized />
          <span className="text-lg font-semibold tracking-tight">
            Kh Tola<span className="text-[#9a3412]">.</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 text-sm md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "hover:text-[#9a3412]",
                pathname === link.href || pathname.startsWith(`${link.href}/`)
                  ? "text-[#9a3412]"
                  : "text-neutral-600",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <MobileNav />
      </div>
    </header>
  );
}
