import { Link } from "wouter";
import { IlluminatedC } from "@/components/brand/IlluminatedC";

export default function NotFound() {
  return (
    <section className="flex min-h-[62vh] items-center py-20">
      <div className="w-full border-y border-border py-14 sm:py-20">
        <IlluminatedC className="h-16 w-16" decorative />
        <p className="mt-8 metadata-label">404 · Missing folio</p>
        <h1 className="mt-4 max-w-3xl font-serif text-5xl font-semibold leading-tight text-foreground sm:text-7xl">
          It appears, fellow traveler, that you have wandered beyond the known world.
        </h1>
        <Link href="/" className="button-primary mt-9">Return to familiar lands</Link>
      </div>
    </section>
  );
}
