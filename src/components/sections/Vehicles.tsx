import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Calendar, Gauge, Fuel } from "lucide-react";
import car1 from "@/assets/car-1.jpg";
import car2 from "@/assets/car-2.jpg";
import car3 from "@/assets/car-3.jpg";
import car4 from "@/assets/car-4.jpg";
import car5 from "@/assets/car-5.jpg";
import car6 from "@/assets/car-6.jpg";

type Vehicle = {
  id: number;
  brand: string;
  model: string;
  year: number;
  price: number;
  km: string;
  fuel: string;
  image: string;
  tag?: string;
};

const vehicles: Vehicle[] = [
  { id: 1, brand: "Volkswagen", model: "Gol Trend", year: 2018, price: 9800000, km: "78.000 km", fuel: "Nafta", image: car1, tag: "Destacado" },
  { id: 2, brand: "Chevrolet", model: "Onix LT", year: 2019, price: 12500000, km: "65.000 km", fuel: "Nafta", image: car2 },
  { id: 3, brand: "Toyota", model: "Etios XLS", year: 2020, price: 13900000, km: "54.000 km", fuel: "Nafta", image: car3, tag: "Nuevo ingreso" },
  { id: 4, brand: "Ford", model: "Fiesta Kinetic", year: 2017, price: 9200000, km: "92.000 km", fuel: "Nafta", image: car4 },
  { id: 5, brand: "Renault", model: "Sandero Stepway", year: 2019, price: 11200000, km: "70.000 km", fuel: "Nafta", image: car5 },
  { id: 6, brand: "Peugeot", model: "208 Active", year: 2020, price: 13500000, km: "48.000 km", fuel: "Nafta", image: car6, tag: "Oportunidad" },
];

const brands = ["Todas", ...Array.from(new Set(vehicles.map((v) => v.brand)))];
const priceRanges = [
  { label: "Cualquier precio", min: 0, max: Infinity },
  { label: "Hasta $10.000.000", min: 0, max: 10000000 },
  { label: "$10M - $13M", min: 10000000, max: 13000000 },
  { label: "Más de $13.000.000", min: 13000000, max: Infinity },
];
const years = ["Todos", "2020", "2019", "2018", "2017"];

const Vehicles = () => {
  const [brand, setBrand] = useState("Todas");
  const [priceIdx, setPriceIdx] = useState(0);
  const [year, setYear] = useState("Todos");

  const filtered = useMemo(() => {
    return vehicles.filter((v) => {
      if (brand !== "Todas" && v.brand !== brand) return false;
      const pr = priceRanges[priceIdx];
      if (v.price < pr.min || v.price > pr.max) return false;
      if (year !== "Todos" && String(v.year) !== year) return false;
      return true;
    });
  }, [brand, priceIdx, year]);

  const wa = (v: Vehicle) =>
    `https://wa.me/5491100000000?text=${encodeURIComponent(
      `Hola! Quiero consultar por el ${v.brand} ${v.model} ${v.year}.`
    )}`;

  return (
    <section id="vehiculos" className="relative py-24 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            Stock disponible
          </span>
          <h2 className="mt-4 font-display font-black text-4xl md:text-6xl uppercase leading-tight">
            Vehículos <span className="text-stroke">destacados</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Una selección curada de unidades revisadas, listas para entregar.
          </p>
        </div>

        {/* Filters */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-3">
          <select
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="bg-secondary border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            aria-label="Filtrar por marca"
          >
            {brands.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
          <select
            value={priceIdx}
            onChange={(e) => setPriceIdx(Number(e.target.value))}
            className="bg-secondary border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            aria-label="Filtrar por precio"
          >
            {priceRanges.map((p, i) => (
              <option key={p.label} value={i}>
                {p.label}
              </option>
            ))}
          </select>
          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="bg-secondary border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            aria-label="Filtrar por año"
          >
            {years.map((y) => (
              <option key={y}>{y}</option>
            ))}
          </select>
        </div>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((v, idx) => (
            <article
              key={v.id}
              className="group relative overflow-hidden rounded-2xl gradient-card border border-border shadow-card hover:shadow-elegant hover:border-primary/40 transition-smooth animate-fade-in-up"
              style={{ animationDelay: `${idx * 80}ms`, opacity: 0 }}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                <img
                  src={v.image}
                  alt={`${v.brand} ${v.model} ${v.year}`}
                  loading="lazy"
                  width={1024}
                  height={768}
                  className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-700"
                />
                {v.tag && (
                  <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground border-0">
                    {v.tag}
                  </Badge>
                )}
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">
                      {v.brand}
                    </div>
                    <h3 className="font-display font-bold text-xl mt-1">{v.model}</h3>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-muted-foreground">ARS</div>
                    <div className="font-display font-black text-xl text-primary">
                      $ {v.price.toLocaleString("es-AR")}
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="size-3.5" /> {v.year}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Gauge className="size-3.5" /> {v.km}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Fuel className="size-3.5" /> {v.fuel}
                  </span>
                </div>

                <Button asChild variant="hero" className="w-full mt-5">
                  <a href={wa(v)} target="_blank" rel="noopener noreferrer">
                    Consultar <ArrowRight className="size-4" />
                  </a>
                </Button>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-12 text-center text-muted-foreground">
            No hay vehículos con esos filtros. Probá con otra combinación.
          </p>
        )}
      </div>
    </section>
  );
};

export default Vehicles;