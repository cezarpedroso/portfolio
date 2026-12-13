import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

const emailUrl = "https://mail.google.com/mail/?view=cm&fs=1&to=cezarapedroso@gmail.com";

export function Nav() {
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => setMenuOpen(false), [location]);

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/95 text-foreground" aria-label="Primary navigation">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-6 px-6 sm:px-8 lg:px-10">
        <Link href="/" className="group flex min-w-0 items-center gap-3" aria-label="Cezar Pedroso home">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-muted font-mono text-xs font-semibold text-primary" aria-hidden="true">cp</span>
          <span className="truncate text-base font-semibold">
            Cezar Pedroso
          </span>
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          <div className="flex items-center gap-6">
            {navItems.map((item) => {
              const active = location === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`topbar-nav-link ${active ? "topbar-nav-link--active" : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <span className="h-6 w-px bg-border" aria-hidden="true" />
          <a href={emailUrl} target="_blank" rel="noreferrer" className="topbar-nav-link">Contact</a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center border border-border text-foreground transition-colors hover:border-primary hover:text-primary"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="border-t border-border bg-background px-6 py-5 lg:hidden">
          <div className="mx-auto grid max-w-6xl gap-1">
            {navItems.map((item) => {
              const active = location === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`border-b border-border py-3 text-lg transition-colors hover:text-primary ${active ? "text-primary" : "text-foreground"}`}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
            <a className="pt-4 text-base font-semibold text-primary" href={emailUrl} target="_blank" rel="noreferrer">
              cezarapedroso@gmail.com
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
