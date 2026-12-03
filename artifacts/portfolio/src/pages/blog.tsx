import { Link } from "wouter";
import { IlluminatedC } from "@/components/brand/IlluminatedC";

export default function Blog() {
  return (
    <section className="py-16 sm:py-24" aria-labelledby="library-status">
      <div className="grid gap-12 border-y border-border py-12 lg:grid-cols-[.65fr_1.35fr] lg:py-16">
        <div className="text-secondary"><IlluminatedC className="h-24 w-24" decorative /></div>
        <div>
          <h2 id="library-status" className="font-serif text-4xl font-semibold text-foreground sm:text-5xl">
            The library is being prepared.
          </h2>
          <p className="mt-6 max-w-2xl font-reading text-xl leading-8 text-muted-foreground">
            Technical notes and essays will appear here as they are published.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/projects" className="button-primary">Visit the workshop</Link>
            <a href="mailto:cezarapedroso@gmail.com" className="button-secondary">Start a conversation</a>
          </div>
        </div>
      </div>
    </section>
  );
}
