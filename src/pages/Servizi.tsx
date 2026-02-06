import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SERVICES, SITE_INFO } from "@/config/theme";
import servizio1 from "@/assets/servizio-1.jpg";
import servizio2 from "@/assets/servizio-2.jpg";
import servizio3 from "@/assets/servizio-3.jpg";
import servizio4 from "@/assets/servizio-4.jpg";
import servizio5 from "@/assets/servizio-5.jpg";

const SERVICE_IMAGES = [servizio1, servizio2, servizio3, servizio4, servizio5];
const SERVICE_ALT = [
  "Consulto medico specialistico in studio professionale",
  "Tablet con cartella clinica digitale su scrivania",
  "Strumenti per check-up e controlli preventivi",
  "Microscopio e provette in laboratorio diagnostico",
  "Certificato medico con timbro ufficiale",
];

export default function Servizi() {
  return (
    <main>
      <section className="bg-primary py-16 md:py-20">
        <div className="section-container text-center">
          <h1 className="font-heading text-3xl md:text-4xl text-primary-foreground mb-3">
            Servizi e Prestazioni
          </h1>
          <div className="section-line mx-auto mb-4" />
          <p className="text-primary-foreground/75 max-w-xl mx-auto">
            Scopri l'offerta completa del nostro studio medico a Roma.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container">
          <div className="space-y-16 md:space-y-24">
            {SERVICES.map((service, index) => (
              <ScrollReveal key={service.id} delay={index * 60}>
                <div
                  className={`grid md:grid-cols-2 gap-8 md:gap-14 items-center ${
                    index % 2 !== 0 ? "md:[direction:rtl]" : ""
                  }`}
                >
                  <div className="overflow-hidden rounded-lg">
                    <img
                      src={SERVICE_IMAGES[index]}
                      alt={SERVICE_ALT[index]}
                      className="w-full h-56 md:h-72 object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className={index % 2 !== 0 ? "md:[direction:ltr]" : ""}>
                    <h2 className="font-heading text-2xl md:text-3xl text-foreground mb-3">
                      {service.title}
                    </h2>
                    <div className="section-line mb-4" />
                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary section-padding">
        <div className="section-container text-center">
          <ScrollReveal>
            <h2 className="font-heading text-2xl md:text-3xl text-foreground mb-4">
              Hai bisogno di una visita?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
              Contatta lo studio per informazioni o per prenotare un appuntamento.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button variant="default" size="lg" asChild>
                <a href={`tel:${SITE_INFO.phone}`}>
                  Chiama {SITE_INFO.phoneDisplay}
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/contatti">Pagina contatti</Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
