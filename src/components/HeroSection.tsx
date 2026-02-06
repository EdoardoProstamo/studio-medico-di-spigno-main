import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SITE_INFO } from "@/config/theme";
import heroImage from "@/assets/hero.jpg";
import studioImage from "@/assets/studio.jpg";

export function HeroSection() {
  return (
    <section className="relative">
      <div className="relative h-[480px] md:h-[560px] overflow-hidden">
        <img
          src={heroImage}
          alt="Reception dello studio medico con ambiente moderno e accogliente"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/85 to-primary/60" />

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-5">
          <div className="section-line mx-auto mb-6" />
          <h1 className="font-heading text-3xl md:text-5xl lg:text-6xl text-primary-foreground mb-3 leading-tight">
            Studio Medico
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/85 mb-8 font-heading">
            Dott.ssa Daniela di Spigno
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button variant="hero" size="lg" asChild>
              <a href={`tel:${SITE_INFO.phone}`}>Prenota una visita</a>
            </Button>
            <Button variant="heroOutline" size="lg" asChild>
              <Link to="/servizi">I nostri servizi</Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="relative z-20 -mt-16 px-5">
        <div className="bg-card rounded-lg max-w-4xl mx-auto p-6 md:p-10 shadow-elevated">
          <div className="grid md:grid-cols-2 gap-6 md:gap-10 items-center">
            <img
              src={studioImage}
              alt="Sala visite attrezzata con strumentazione medica moderna"
              className="rounded-lg w-full h-48 md:h-56 object-cover"
              loading="eager"
            />
            <div>
              <h2 className="font-heading text-2xl text-card-foreground mb-3">
                Il nostro studio
              </h2>
              <div className="section-line mb-4" />
              <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                Lo Studio Medico della Dott.ssa Daniela di Spigno accoglie i pazienti
                in un ambiente moderno e confortevole a Roma, offrendo servizi medici
                di qualità con attenzione e professionalità.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
