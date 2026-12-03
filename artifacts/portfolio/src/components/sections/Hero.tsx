import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { FileText } from "lucide-react";
import { ResumeViewer } from "@/components/ResumeViewer";

export function Hero() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <>
      <section className="relative left-1/2 isolate w-screen -translate-x-1/2 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-full sm:w-[78%] lg:w-[70%]" aria-hidden="true">
          <img
            src="/hero-engineering-manuscript.png"
            alt=""
            className="h-full w-full object-cover object-center opacity-35 sm:opacity-65 lg:opacity-80"
            style={{
              WebkitMaskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,.18) 16%, black 46%, black 100%)",
              maskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,.18) 16%, black 46%, black 100%)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/50 to-transparent sm:via-background/25" />
        </div>

        <div className="mx-auto flex min-h-[calc(100dvh-4.75rem)] w-full max-w-6xl items-center px-6 py-16 sm:px-8 sm:py-20 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, ease: "easeOut" }}
            className="relative z-10 max-w-3xl sm:w-[68%] lg:w-[58%]"
          >
          <h1 className="font-serif text-5xl font-semibold leading-[1.02] tracking-[-0.025em] text-foreground sm:text-6xl lg:text-7xl">
            Welcome, fellow traveler! My name is Cezar Pedroso
          </h1>
          <p className="mt-8 max-w-3xl font-reading text-2xl leading-relaxed text-muted-foreground sm:text-3xl">
            This is my digital manuscript; a collection of my work, ideas,
            experiences, and curiosities. Here, modern technology meets an
            appreciation for the past.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="/projects" className="button-primary">Explore my work</Link>
            <Link href="/about" className="button-secondary">A little about me</Link>
            <button type="button" onClick={() => setResumeOpen(true)} className="button-text">
              <FileText className="h-4 w-4" aria-hidden="true" />
              View resume
            </button>
          </div>

          </motion.div>
        </div>
      </section>

      <ResumeViewer open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
