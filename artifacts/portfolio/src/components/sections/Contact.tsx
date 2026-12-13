import { Mail } from "lucide-react";

const emailUrl = "https://mail.google.com/mail/?view=cm&fs=1&to=cezarapedroso@gmail.com";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-border py-12 sm:py-16">
      <div
        className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <h2 className="font-serif text-3xl font-semibold text-foreground">Let's talk.</h2>
          <p className="mt-3 text-lg text-muted-foreground">Have a role or project in mind?</p>
        </div>

        <a href={emailUrl} target="_blank" rel="noreferrer" className="button-primary shrink-0">
          <Mail className="h-4 w-4" aria-hidden="true" />
          Send an email
        </a>
      </div>
    </section>
  );
}
