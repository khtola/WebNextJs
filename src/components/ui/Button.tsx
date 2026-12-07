import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-[#1c1917] text-white hover:bg-[#9a3412] border border-transparent",
  secondary:
    "bg-transparent text-[#1c1917] border border-[#1c1917]/20 hover:border-[#9a3412] hover:text-[#9a3412]",
  ghost: "bg-transparent text-[#1c1917] hover:text-[#9a3412]",
};

const shared =
  "inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm tracking-wide transition disabled:opacity-50";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

export function Button({
  className,
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(shared, variants[variant], className)}
      {...props}
    />
  );
}

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: ButtonVariant;
};

export function ButtonLink({
  className,
  variant = "primary",
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={cn(shared, variants[variant], className)} {...props} />
  );
}
