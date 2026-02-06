import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SITE_INFO } from "@/config/theme";

export default function Contatti() {
  return (
    <main>
      <section className="bg-primary py-16 md:py-20">
        <div className="section-container text-center">
          <h1 className="font-heading text-3xl md:text-4xl text-primary-foreground mb-3">
            Contatti
          </h1>
          <div className="section-line mx-auto mb-4" />
          <p className="text-primary-foreground/75 max-w-xl mx-auto">
            Tutte le informazioni per raggiungerci e prenotare una visita.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 max-w-4xl mx-auto">
            <ScrollReveal>
              <h2 className="font-heading text-2xl text-foreground mb-4">
                Informazioni di contatto
              </h2>
              <div className="section-line mb-6" />

              <div className="space-y-5">
                <div>
                  <h3 className="text-sm uppercase tracking-wider text-muted-foreground mb-1 font-body">
                    Indirizzo
                  </h3>
                  <p className="text-foreground">{SITE_INFO.address}</p>
                </div>

                <div>
                  <h3 className="text-sm uppercase tracking-wider text-muted-foreground mb-1 font-body">
                    Telefono
                  </h3>
                  <a
                    href={`tel:${SITE_INFO.phone}`}
                    className="text-primary hover:text-accent transition-colors text-lg font-heading"
                  >
                    {SITE_INFO.phoneDisplay}
                  </a>
                </div>

                <div>
                  <h3 className="text-sm uppercase tracking-wider text-muted-foreground mb-1 font-body">
                    P.IVA
                  </h3>
                  <p className="text-foreground">{SITE_INFO.piva}</p>
                </div>
              </div>

              <div className="mt-8">
                <Button variant="default" size="lg" asChild>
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

            <ScrollReveal delay={100}>
              <h2 className="font-heading text-2xl text-foreground mb-4">
                Orari dello studio
              </h2>
              <div className="section-line mb-6" />

              <div className="bg-secondary rounded-lg p-6">
                <p className="text-muted-foreground text-center text-sm">
                  {SITE_INFO.hours}
                </p>
                <p className="text-muted-foreground text-center text-xs mt-3">
                  Si riceve su appuntamento. Contattare lo studio telefonicamente per prenotare.
                </p>
              </div>

              <div className="mt-8">
                <Button variant="default" size="lg" className="w-full" asChild>
                  <a href={`tel:${SITE_INFO.phone}`}>
                    Chiama per prenotare
                  </a>
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </main>
  );
}
