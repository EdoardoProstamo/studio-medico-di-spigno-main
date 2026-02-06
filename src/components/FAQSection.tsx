import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ScrollReveal } from "@/components/ScrollReveal";
import { FAQ_ITEMS } from "@/config/theme";

export function FAQSection() {
  return (
    <section className="section-padding">
      <div className="section-container">
        <ScrollReveal className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-4">
            Domande frequenti
          </h2>
          <div className="section-line mx-auto mb-6" />
        </ScrollReveal>

        <ScrollReveal className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {FAQ_ITEMS.map((item, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="bg-card rounded-lg border border-border px-6"
              >
                <AccordionTrigger className="font-heading text-left text-foreground hover:no-underline py-5">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </ScrollReveal>
      </div>
    </section>
  );
}
