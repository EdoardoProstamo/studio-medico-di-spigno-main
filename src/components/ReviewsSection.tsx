import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SITE_INFO } from "@/config/theme";

function StarIcon() {
  return (
    <svg
      className="w-6 h-6"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

export function ReviewsSection() {
  return (
    <section className="section-padding bg-secondary">
      <div className="section-container">
        <ScrollReveal className="max-w-2xl mx-auto text-center">
          <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-4">
            Valutazioni dei pazienti
          </h2>
          <div className="section-line mx-auto mb-6" />

          <p className="text-muted-foreground mb-6">
            La soddisfazione dei nostri pazienti è il nostro primo obiettivo.
          </p>

          <div className="flex items-center justify-center gap-1 text-accent mb-4">
            {[...Array(5)].map((_, i) => (
              <StarIcon key={i} />
            ))}
          </div>

          <p className="text-lg font-heading text-foreground mb-8">
            Valutazione media: 4.8 su 5
          </p>

          <Button variant="default" size="lg" asChild>
            <a
              href={SITE_INFO.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Consulta le recensioni su Google
            </a>
          </Button>

          <p className="text-sm text-muted-foreground mt-6">
            Le recensioni sono consultabili pubblicamente sulla pagina Google dello studio.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
