import { Car, Tag, Handshake, Banknote } from "lucide-react";

const services = [
  {
    icon: Car,
    title: "Compra de vehículos",
    desc: "Tasamos tu auto al instante y te pagamos en el día con total seguridad.",
  },
  {
    icon: Tag,
    title: "Venta seleccionada",
    desc: "Stock curado de unidades premium revisadas mecánica y estéticamente.",
  },
  {
    icon: Handshake,
    title: "Consignación",
    desc: "Vendé tu auto al mejor precio. Nosotros nos encargamos de todo.",
  },
  {
    icon: Banknote,
    title: "Financiación",
    desc: "Planes a medida con bancos y financieras de primera línea.",
  },
];

const Services = () => (
  <section id="servicios" className="py-24 md:py-32">
    <div className="container mx-auto px-4">
      <div className="max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          Lo que hacemos
        </span>
        <h2 className="mt-4 font-display font-black text-4xl md:text-6xl uppercase leading-tight">
          Servicios <span className="text-stroke">integrales</span>
        </h2>
        <p className="mt-4 text-muted-foreground">
          Todo lo que necesitás para comprar, vender o renovar tu auto en un solo lugar.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {services.map((s, i) => {
          const Icon = s.icon;
          return (
            <div
              key={s.title}
              className="group relative p-6 rounded-2xl gradient-card border border-border hover:border-primary/40 hover:-translate-y-1 transition-smooth animate-fade-in-up"
              style={{ animationDelay: `${i * 100}ms`, opacity: 0 }}
            >
              <div className="size-12 rounded-xl gradient-primary flex items-center justify-center mb-5 shadow-glow">
                <Icon className="size-6 text-primary-foreground" />
              </div>
              <h3 className="font-display font-bold text-lg">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

export default Services;