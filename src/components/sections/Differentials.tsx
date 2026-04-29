import { ShieldCheck, Wrench, FileCheck2, Headphones } from "lucide-react";

const items = [
  { icon: ShieldCheck, title: "Vehículos revisados", desc: "Cada unidad pasa por un control mecánico y estético antes de exhibirse." },
  { icon: Wrench, title: "Revisión mecánica abierta", desc: "Podés hacer revisar el auto por el taller de tu confianza, sin restricciones." },
  { icon: FileCheck2, title: "Gestión rápida de papeles", desc: "Transferencias y trámites resueltos en tiempo récord, sin sorpresas." },
  { icon: Headphones, title: "Postventa activa", desc: "Te acompañamos también después de la compra. Estamos cuando nos necesitás." },
];

const Differentials = () => (
  <section className="py-24 md:py-32 relative overflow-hidden bg-secondary/30">
    <div className="absolute inset-0 gradient-radial opacity-40 pointer-events-none" />
    <div className="container mx-auto px-4 relative">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          Diferenciales
        </span>
        <h2 className="mt-4 font-display font-black text-4xl md:text-6xl uppercase leading-tight">
          Por qué elegirnos
        </h2>
        <p className="mt-4 text-muted-foreground">
          Cuatro razones concretas que nos diferencian del resto del mercado.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
        {items.map((it, i) => {
          const Icon = it.icon;
          return (
            <div
              key={it.title}
              className="flex gap-5 p-6 rounded-2xl glass hover:border-primary/40 transition-smooth animate-fade-in-up"
              style={{ animationDelay: `${i * 100}ms`, opacity: 0 }}
            >
              <div className="shrink-0 size-12 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center">
                <Icon className="size-5 text-primary" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg">{it.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{it.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

export default Differentials;