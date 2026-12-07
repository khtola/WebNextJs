import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-28">
      <p className="text-xs tracking-[0.25em] text-[#9a3412]">404</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
        This work is not in the collection.
      </h1>
      <p className="mt-5 max-w-xl text-neutral-600">
        The page you were looking for has been moved, sold, or never existed.
        Return to the gallery to keep exploring.
      </p>
      <div className="mt-8">
        <ButtonLink href="/gallery">Back to gallery</ButtonLink>
      </div>
    </div>
  );
}
