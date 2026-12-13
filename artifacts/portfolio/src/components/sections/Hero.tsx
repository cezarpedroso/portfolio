import { useState } from "react";
import { Link } from "wouter";
import { FileText, Github, Linkedin } from "lucide-react";
import { ResumeViewer } from "@/components/ResumeViewer";

export function Hero() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <>
      <section className="flex min-h-[70vh] items-center py-16 sm:py-24">
        <div className="max-w-2xl">
          <p className="mb-5 font-mono text-sm text-muted-foreground">Software engineer / Iowa</p>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Hi, I'm Cezar.
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground sm:text-xl">
            I build backend systems and full-stack applications. I enjoy working
            through the details: clean architecture, reliable APIs, and software
            that makes someone's day a little easier.
          </p>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            This is where I share my projects, experience, and notes on what I'm learning.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/projects" className="button-primary">View projects</Link>
            <button type="button" onClick={() => setResumeOpen(true)} className="button-secondary">
              <FileText className="h-4 w-4" aria-hidden="true" />
              View resume
            </button>
            <Link href="/about" className="button-text">About me</Link>
          </div>
          <div className="mt-10 flex items-center gap-5 border-t border-border pt-5 text-sm text-muted-foreground">
            <a href="https://github.com/cezarpedroso" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-primary"><Github className="h-4 w-4" />GitHub</a>
            <a href="https://linkedin.com/in/cezaramp" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-primary"><Linkedin className="h-4 w-4" />LinkedIn</a>
          </div>
        </div>
      </section>
      <ResumeViewer open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
