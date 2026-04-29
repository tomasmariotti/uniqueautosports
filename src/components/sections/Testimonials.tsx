import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Martín G.",
    car: "Compró un BMW Serie 3",
    text: "Cero vueltas. Me dejaron revisar el auto con mi mecánico, papeles impecables y entrega en una semana. Volvería a comprar sin dudarlo.",
  },
  {
    name: "Lucía R.",
    car: "Vendió su Audi A4",
    text: "Tasaron mi auto al toque y me pagaron el mismo día. La atención de Mariano fue excelente, todo claro de punta a punta.",
  },
  {
    name: "Federico M.",
    car: "Compró un Mercedes GLA",
    text: "Después de mucho buscar, encontré en Unique la unidad que quería al precio justo. Gente seria y profesional.",
  },
];

const Testimonials = () => (
  <section className="py-24 md:py-32">
    <div className="container mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          Testimonios
        </span>
        <h2 className="mt-4 font-display font-black text-4xl md:text-6xl uppercase leading-tight">
          Lo que dicen nuestros clientes
        </h2>
      </div>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
        {testimonials.map((t, i) => (
          <figure
            key={t.name}
            className="p-7 rounded-2xl gradient-card border border-border shadow-card hover:border-primary/40 transition-smooth animate-fade-in-up"
            style={{ animationDelay: `${i * 100}ms`, opacity: 0 }}
          >
            <div className="flex gap-1 text-primary mb-4">
              {Array.from({ length: 5 }).map((_, k) => (
                <Star key={k} className="size-4 fill-primary" />
              ))}
            </div>
            <blockquote className="text-foreground/90 leading-relaxed">
              "{t.text}"
            </blockquote>
            <figcaption className="mt-6 pt-5 border-t border-border">
              <div className="font-display font-bold">{t.name}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{t.car}</div>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;