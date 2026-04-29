import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import aboutImg from "@/assets/storefront.png";

const points = [
  "Atención personalizada en cada operación",
  "Vehículos certificados y revisados",
  "Gestión transparente de papeles",
];

const About = () => (
  <section id="nosotros" className="relative py-24 md:py-32 bg-secondary/30">
    <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
      <div className="relative">
        <div className="absolute -inset-4 gradient-radial opacity-50" />
        <img
          src={aboutImg}
          alt="Showroom Unique Autosports"
          loading="lazy"
          width={1280}
          height={896}
          className="relative rounded-2xl shadow-elegant w-full h-auto object-cover"
        />
        <div className="absolute -bottom-6 -right-6 bg-card border border-border rounded-xl p-5 shadow-elegant max-w-[200px] hidden md:block">
          <div className="font-display font-black text-3xl text-primary">15+</div>
          <div className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">
            Años acompañando a nuestros clientes
          </div>
        </div>
      </div>

      <div>
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          Sobre nosotros
        </span>
        <h2 className="mt-4 font-display font-black text-4xl md:text-5xl uppercase leading-tight">
          No vendemos autos,
          <span className="block text-foreground/60">creamos confianza</span>
        </h2>
        <p className="mt-6 text-muted-foreground leading-relaxed">
          En UNIQUE AUTOSPORTS nos dedicamos a ofrecer una experiencia distinta.
          Cada vehículo de nuestro stock es elegido con criterio, revisado a fondo
          y presentado con honestidad. Acompañamos a nuestros clientes antes,
          durante y después de la compra.
        </p>

        <ul className="mt-8 space-y-3">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-3">
              <CheckCircle2 className="size-5 text-primary shrink-0 mt-0.5" />
              <span className="text-foreground/90">{p}</span>
            </li>
          ))}
        </ul>

        <Button asChild variant="hero" size="lg" className="mt-8">
          <a href="#contacto">Conocenos en el showroom</a>
        </Button>
      </div>
    </div>
  </section>
);

export default About;