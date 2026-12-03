import { Link } from "wouter";
import { IlluminatedC } from "@/components/brand/IlluminatedC";

export default function NotFound() {
  return (
    <section className="flex min-h-[62vh] items-center py-20">
      <div className="w-full border-y border-border py-14 sm:py-20">
        <IlluminatedC className="h-16 w-16" decorative />
        <p className="mt-8 metadata-label">404 · Missing folio</p>
        <h1 className="mt-4 max-w-3xl font-serif text-5xl font-semibold leading-tight text-foreground sm:text-7xl">
          This page is not in the archive.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
          The address may have changed, or the requested page may never have been written.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <Link href="/" className="button-primary">Return home</Link>
          <Link href="/projects" className="button-secondary">Browse projects</Link>
        </div>
      </div>
    </section>
  );
}
