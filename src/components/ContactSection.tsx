import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SITE_INFO } from "@/config/theme";
import ctaImage from "@/assets/cta.jpg";

export function ContactSection() {
  return (
    <section className="relative">
      <div className="relative h-[400px] md:h-[420px] overflow-hidden">
        <img
          src={ctaImage}
          alt="Corridoio accogliente dello studio medico"
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-primary/85" />

        <div className="relative z-10 flex items-center justify-center h-full">
          <ScrollReveal className="text-center px-5 max-w-2xl">
            <h2 className="font-heading text-3xl md:text-4xl text-primary-foreground mb-4">
              Prenota la tua visita
            </h2>
            <div className="section-line mx-auto mb-6" />
            <p className="text-primary-foreground/80 mb-3">
              {SITE_INFO.address}
            </p>
            <p className="text-primary-foreground/80 mb-8">
              Orari: {SITE_INFO.hours}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button variant="hero" size="lg" asChild>
                <a href={`tel:${SITE_INFO.phone}`}>
                  Chiama {SITE_INFO.phoneDisplay}
                </a>
              </Button>
              <Button variant="heroOutline" size="lg" asChild>
                <a
                  href={SITE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Apri su Google Maps
                </a>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
