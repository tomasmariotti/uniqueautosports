import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "¿Se pueden revisar los autos antes de comprar?",
    a: "Sí, totalmente. Te invitamos a hacer la revisión mecánica con el taller de tu confianza. La transparencia es parte de nuestra forma de trabajar.",
  },
  {
    q: "¿Aceptan permutas?",
    a: "Sí. Tasamos tu vehículo al instante y lo tomamos como parte de pago. También podés dejarlo en consignación si preferís maximizar el valor.",
  },
  {
    q: "¿Cómo funciona la financiación?",
    a: "Trabajamos con bancos y financieras de primera línea. Te armamos un plan a medida según tus ingresos y la unidad que te interesa.",
  },
  {
    q: "¿Cuánto tarda la transferencia?",
    a: "Nuestro equipo de gestoría agiliza todo el trámite. En general la transferencia se completa entre 5 y 10 días hábiles.",
  },
  {
    q: "¿Tienen garantía los vehículos?",
    a: "Sí. Todas nuestras unidades incluyen una garantía mecánica y contás con nuestro respaldo postventa para cualquier consulta.",
  },
];

const FAQ = () => (
  <section id="faq" className="py-24 md:py-32 bg-secondary/30">
    <div className="container mx-auto px-4 max-w-3xl">
      <div className="text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          Preguntas frecuentes
        </span>
        <h2 className="mt-4 font-display font-black text-4xl md:text-6xl uppercase leading-tight">
          Resolvemos tus dudas
        </h2>
      </div>

      <Accordion type="single" collapsible className="mt-12 space-y-3">
        {faqs.map((f, i) => (
          <AccordionItem
            key={i}
            value={`item-${i}`}
            className="border border-border rounded-xl px-5 gradient-card data-[state=open]:border-primary/40 transition-smooth"
          >
            <AccordionTrigger className="text-left font-display font-semibold text-base md:text-lg hover:no-underline py-5">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FAQ;