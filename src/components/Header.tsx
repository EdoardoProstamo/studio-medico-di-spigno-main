import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { SITE_INFO } from "@/config/theme";

const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "Servizi", path: "/servizi" },
  { label: "Contatti", path: "/contatti" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-primary border-b border-primary/80">
      <div className="section-container">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex flex-col leading-tight" onClick={() => setIsOpen(false)}>
            <span className="text-xs tracking-[0.2em] uppercase text-primary-foreground/70 font-body">
              Studio Medico
            </span>
            <span className="text-sm md:text-base font-heading text-primary-foreground font-semibold">
              {SITE_INFO.shortName}
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm tracking-wide font-body transition-colors duration-200 ${
                  location.pathname === link.path
                    ? "text-accent"
                    : "text-primary-foreground/80 hover:text-primary-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={`tel:${SITE_INFO.phone}`}
              className="text-sm font-body text-primary-foreground bg-accent/20 hover:bg-accent/30 px-4 py-2 rounded transition-colors duration-200"
            >
              {SITE_INFO.phoneDisplay}
            </a>
          </nav>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-primary-foreground p-2"
            aria-label="Menu di navigazione"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {isOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>

        {isOpen && (
          <nav className="md:hidden pb-4 border-t border-primary-foreground/10 pt-4">
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`text-sm font-body py-2 transition-colors duration-200 ${
                    location.pathname === link.path
                      ? "text-accent"
                      : "text-primary-foreground/80"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={`tel:${SITE_INFO.phone}`}
                className="text-sm font-body text-primary-foreground mt-2"
              >
                {SITE_INFO.phoneDisplay}
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
