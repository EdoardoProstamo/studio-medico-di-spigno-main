import { Link } from "react-router-dom";
import { SITE_INFO } from "@/config/theme";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="section-container py-12 md:py-16">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-primary-foreground/60 font-body mb-1">
              Studio Medico
            </p>
            <p className="font-heading text-lg mb-4">{SITE_INFO.shortName}</p>
            <p className="text-sm text-primary-foreground/70 leading-relaxed">
              Assistenza medica professionale e personalizzata nel cuore di Roma.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-sm uppercase tracking-wider mb-4 text-primary-foreground/60">
              Contatti
            </h3>
            <div className="space-y-2 text-sm text-primary-foreground/80">
              <p>{SITE_INFO.address}</p>
              <p>
                Tel:{" "}
                <a href={`tel:${SITE_INFO.phone}`} className="hover:text-accent transition-colors">
                  {SITE_INFO.phoneDisplay}
                </a>
              </p>
              <p>P.IVA: {SITE_INFO.piva}</p>
            </div>
          </div>

          <div>
            <h3 className="font-heading text-sm uppercase tracking-wider mb-4 text-primary-foreground/60">
              Link utili
            </h3>
            <div className="space-y-2 text-sm text-primary-foreground/80">
              <Link to="/servizi" className="block hover:text-accent transition-colors">
                Servizi
              </Link>
              <Link to="/contatti" className="block hover:text-accent transition-colors">
                Contatti
              </Link>
              <Link to="/privacy" className="block hover:text-accent transition-colors">
                Privacy Policy
              </Link>
              <Link to="/cookie" className="block hover:text-accent transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-10 pt-6">
          <p className="text-xs text-primary-foreground/50 text-center">
            {SITE_INFO.name} — {SITE_INFO.address} — P.IVA {SITE_INFO.piva}
          </p>
        </div>
      </div>
    </footer>
  );
}
