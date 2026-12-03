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
