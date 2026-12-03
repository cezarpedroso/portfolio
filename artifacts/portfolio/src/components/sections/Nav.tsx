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
    <nav className="sticky top-0 z-50 border-b border-[#9f8249]/55 bg-[#211d19] text-[#f8f5ee] shadow-[0_8px_24px_rgba(33,29,25,0.12)]" aria-label="Primary navigation">
      <div className="mx-auto flex h-[4.75rem] max-w-6xl items-center justify-between gap-6 px-6 sm:px-8 lg:px-10">
        <Link href="/" className="group flex min-w-0 items-center gap-3" aria-label="Cezar Pedroso home">
          <span className="h-11 w-11 shrink-0 overflow-hidden">
            <img
              src="/header-logo.png"
              alt=""
              className="h-full w-full object-contain"
              aria-hidden="true"
            />
          </span>
          <span className="truncate font-serif text-xl font-semibold tracking-[0.01em] text-[#f8f5ee] transition-colors group-hover:text-[#d0b36c] sm:text-2xl">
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
          <span className="h-6 w-px bg-[#f8f5ee]/20" aria-hidden="true" />
          <a href={emailUrl} target="_blank" rel="noreferrer" className="topbar-nav-link">Contact</a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#f8f5ee]/25 text-[#f8f5ee] transition-colors hover:border-[#d0b36c] hover:text-[#d0b36c]"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="border-t border-[#f8f5ee]/15 bg-[#211d19] px-6 py-5 lg:hidden">
          <div className="mx-auto grid max-w-6xl gap-1">
            {navItems.map((item) => {
              const active = location === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`border-b border-[#f8f5ee]/15 py-3 font-serif text-2xl transition-colors hover:text-[#d0b36c] ${active ? "text-[#d0b36c]" : "text-[#f8f5ee]"}`}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
            <a className="pt-4 text-base font-semibold text-[#d0b36c]" href={emailUrl} target="_blank" rel="noreferrer">
              cezarapedroso@gmail.com
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
