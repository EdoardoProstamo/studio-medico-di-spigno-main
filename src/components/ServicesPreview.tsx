import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SERVICES } from "@/config/theme";
import homeServizio1 from "@/assets/home-servizio-1.jpg";
import homeServizio2 from "@/assets/home-servizio-2.jpg";
import homeServizio3 from "@/assets/home-servizio-3.jpg";

const HOME_SERVICES_IMAGES = [homeServizio1, homeServizio2, homeServizio3];

const HOME_SERVICES_ALT = [
  "Stetoscopio su scrivania medica professionale",
  "Medico che compila documentazione clinica",
  "Apparecchiature di monitoraggio sanitario",
];

export function ServicesPreview() {
  const featured = SERVICES.slice(0, 3);

  return (
    <section className="section-padding">
      <div className="section-container">
        <ScrollReveal className="text-center mb-12 md:mb-16">
          <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-4">
            I nostri servizi
          </h2>
          <div className="section-line mx-auto mb-6" />
          <p className="text-muted-foreground max-w-xl mx-auto">
            Offriamo un'ampia gamma di prestazioni mediche per rispondere a ogni esigenza di salute.
          </p>
        </ScrollReveal>

        <div className="space-y-12 md:space-y-20">
          {featured.map((service, index) => (
            <ScrollReveal key={service.id} delay={index * 80}>
              <div
                className={`grid md:grid-cols-2 gap-6 md:gap-12 items-center ${
                  index % 2 !== 0 ? "md:[direction:rtl]" : ""
                }`}
              >
                <div className="overflow-hidden rounded-lg">
                  <img
                    src={HOME_SERVICES_IMAGES[index]}
                    alt={HOME_SERVICES_ALT[index]}
                    className="w-full h-56 md:h-64 object-cover"
                    loading="lazy"
                  />
                </div>
                <div className={index % 2 !== 0 ? "md:[direction:ltr]" : ""}>
                  <h3 className="font-heading text-xl md:text-2xl text-foreground mb-3">
                    {service.title}
                  </h3>
                  <div className="section-line mb-4" />
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="text-center mt-12 md:mt-16">
          <Button variant="default" size="lg" asChild>
            <Link to="/servizi">Scopri tutti i servizi</Link>
          </Button>
        </ScrollReveal>
      </div>
    </section>
  );
}
