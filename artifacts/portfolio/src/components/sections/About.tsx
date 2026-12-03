import { motion } from "framer-motion";
import portraitPath from "@assets/pfp_1783130743782.png";

export function About() {
  return (
    <section id="about" className="py-16 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.32, ease: "easeOut" }}
        className="grid gap-12 lg:grid-cols-[1.12fr_.88fr] lg:items-start lg:gap-20"
      >
        <div>
          <h2 className="font-serif text-4xl font-semibold leading-tight text-foreground sm:text-5xl">A little about me</h2>
          <div className="drop-cap mt-8 max-w-3xl space-y-6 font-reading text-xl leading-9 text-muted-foreground">
            <p>
              I'm a software engineer originally from Curitiba, Brazil, now
              based in Iowa. I enjoy building software that solves real
              problems, especially when it involves backend systems, software
              architecture, and figuring out how things work under the hood.
            </p>
            <p>
              Outside of programming, I'm usually fueled by coffee, playing
              volleyball, or reading about history and philosophy. I've always
              been curious about not just how things work, but why they work the
              way they do. That curiosity naturally finds its way into how I
              approach software engineering.
            </p>
            <p>
              I graduated with a B.A. in Software Engineering and a minor in
              Information Technology. Whether I'm building something new,
              exploring an unfamiliar subject, or getting into a good
              conversation about history over coffee, I'm always looking for
              something new to learn.
            </p>
          </div>
        </div>

        <div className="relative mx-auto min-h-[46rem] w-full max-w-xl lg:min-h-[50rem]">
          <img
            src="/classical-rider.png"
            alt=""
            className="pointer-events-none absolute left-[58%] top-5 h-[44rem] w-auto max-w-none select-none object-contain sm:left-[64%] sm:h-[48rem] lg:left-[66%] lg:top-8 lg:h-[48rem]"
            loading="lazy"
            decoding="async"
            aria-hidden="true"
          />

          <figure className="relative z-10 w-[90%] max-w-md border border-border bg-card p-3 sm:p-4">
            <img
              src={portraitPath}
              alt="Portrait of Cezar Pedroso"
              className="aspect-[4/5] w-full object-cover object-top"
              decoding="async"
            />
            <figcaption className="flex items-center justify-between gap-4 border-t border-border px-1 pt-4 text-sm text-muted-foreground">
              <span>Cezar Pedroso</span>
              <span className="font-mono text-xs uppercase tracking-[0.12em]">Iowa · 2026</span>
            </figcaption>
          </figure>

        </div>
      </motion.div>
    </section>
  );
}
