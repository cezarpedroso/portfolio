import { Github, Linkedin, Mail } from "lucide-react";

const emailUrl = "https://mail.google.com/mail/?view=cm&fs=1&to=cezarapedroso@gmail.com";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-6 py-8 sm:flex-row sm:px-8 lg:px-10">
        <p className="text-base text-muted-foreground">© 2026 Cezar Pedroso.</p>

        <div className="flex items-center gap-5 text-primary">
          <a className="transition-colors hover:text-foreground" href={emailUrl} target="_blank" rel="noreferrer" aria-label="Email Cezar Pedroso">
            <Mail className="h-5 w-5" aria-hidden="true" />
          </a>
          <a className="transition-colors hover:text-foreground" href="https://github.com/cezarpedroso" target="_blank" rel="noreferrer" aria-label="Cezar Pedroso on GitHub">
            <Github className="h-5 w-5" aria-hidden="true" />
          </a>
          <a className="transition-colors hover:text-foreground" href="https://linkedin.com/in/cezaramp" target="_blank" rel="noreferrer" aria-label="Cezar Pedroso on LinkedIn">
            <Linkedin className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
