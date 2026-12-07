import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full border border-black/10 bg-white/70 px-3 py-1 text-xs tracking-[0.16em] uppercase text-neutral-600",
        className,
      )}
    >
      {children}
    </span>
  );
}
