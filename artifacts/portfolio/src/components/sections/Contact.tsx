import { Mail } from "lucide-react";
import { motion } from "framer-motion";

const emailUrl = "https://mail.google.com/mail/?view=cm&fs=1&to=cezarapedroso@gmail.com";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-border py-12 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.32, ease: "easeOut" }}
        className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <h2 className="font-serif text-4xl font-semibold text-foreground sm:text-5xl">Let's talk.</h2>
          <p className="mt-3 text-lg text-muted-foreground">Have a role or project in mind?</p>
        </div>

        <a href={emailUrl} target="_blank" rel="noreferrer" className="button-primary shrink-0">
          <Mail className="h-4 w-4" aria-hidden="true" />
          Send an email
        </a>
      </motion.div>
    </section>
  );
}
