export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatPrice(price?: string) {
  if (!price) return "Price on request";
  if (price.toLowerCase() === "inquire") return "Price on request";
  if (price.startsWith("$")) return price;
  return `$${price}`;
}

export function mediumLabel(medium: string) {
  return medium.charAt(0).toUpperCase() + medium.slice(1);
}
