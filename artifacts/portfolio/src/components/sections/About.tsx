import portraitPath from "@assets/pfp_1783130743782.png";

export function About() {
  return (
    <section id="about" className="py-12 sm:py-16">
      <div
        className="grid gap-10 md:grid-cols-[1fr_15rem] md:items-start"
      >
        <div>
          <h2 className="font-serif text-3xl font-semibold leading-tight text-foreground">A little about me</h2>
          <div className="mt-6 max-w-3xl space-y-6 font-reading text-base leading-8 text-muted-foreground">
            <p>
              I'm a software engineer originally from Curitiba, Brazil, now
              based in Iowa. My interest in technology began long before I knew
              what software engineering was. As a child, I spent countless
              hours exploring the terminal, taking computers apart, and trying
              to understand how everything worked.
            </p>
            <p>
              That curiosity eventually led me to pursue a B.A. in Software
              Engineering with a minor in Information Technology. Today, I'm
              particularly interested in backend development, automation,
              artificial intelligence, and the architecture behind the systems
              we rely on every day. I enjoy understanding what happens beneath
              the surface and building software that serves a meaningful
              purpose.
            </p>
            <p>
              Outside of technology, I have a great appreciation for history,
              particularly the Middle Ages, the Roman Empire, and ancient
              Greece. I also enjoy reading about philosophy, playing
              volleyball, and having a good cup of coffee.
            </p>
            <p>
              I've always believed there is value in understanding the past
              while remaining curious about the future. This website is a small
              reflection of that belief, a place to document my work, share my
              thoughts, and explore the subjects that interest me, both within
              and beyond technology.
            </p>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xs">

          <figure className="overflow-hidden rounded-lg border border-border bg-card">
            <img
              src={portraitPath}
              alt="Portrait of Cezar Pedroso"
              className="aspect-[4/5] w-full object-cover object-top"
              decoding="async"
            />
            <figcaption className="flex items-center justify-between gap-4 border-t border-border px-4 py-4 text-sm text-muted-foreground">
              <span>Cezar Pedroso</span>
              <span className="font-mono text-xs uppercase tracking-[0.12em]">Iowa · 2026</span>
            </figcaption>
          </figure>

        </div>
      </div>
    </section>
  );
}
