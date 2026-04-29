import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle } from "lucide-react";
import heroImg from "@/assets/showroom-interior.jpg";

const Hero = () => (
  <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0">
      <img
        src={heroImg}
        alt="Showroom premium Unique Autosports"
        className="w-full h-full object-cover animate-slow-zoom"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      <div className="absolute inset-0 gradient-radial opacity-60" />
    </div>

    <div className="relative z-10 container mx-auto px-4 text-center pt-24 pb-16">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8 animate-fade-in">
        <span className="size-2 rounded-full bg-primary animate-pulse" />
        <span className="text-xs uppercase tracking-[0.2em] text-foreground/80">
          Concesionario Premium
        </span>
      </div>

      <h1 className="font-display font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl uppercase leading-[0.95] tracking-tight max-w-5xl mx-auto animate-fade-in-up text-foreground">
        Encontrá tu próximo auto
        <span className="block text-foreground/70 mt-2">con confianza</span>
      </h1>

      <p className="mt-8 max-w-2xl mx-auto text-base md:text-lg text-muted-foreground animate-fade-in-up" style={{ animationDelay: "0.2s", opacity: 0 }}>
        Vehículos seleccionados · Atención personalizada · Gestión transparente
      </p>

      <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-in-up" style={{ animationDelay: "0.4s", opacity: 0 }}>
        <Button asChild variant="hero" size="xl">
          <a href="#vehiculos">
            Ver vehículos <ArrowRight className="size-5" />
          </a>
        </Button>
        <Button asChild variant="outline-hero" size="xl">
          <a href="https://wa.me/5491100000000" target="_blank" rel="noopener noreferrer">
            <MessageCircle className="size-5" />
            Hablar por WhatsApp
          </a>
        </Button>
      </div>

      <div className="mt-16 grid grid-cols-3 gap-4 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.6s", opacity: 0 }}>
        {[
          { n: "15+", l: "Años de trayectoria" },
          { n: "1.200+", l: "Clientes felices" },
          { n: "100%", l: "Transparencia" },
        ].map((s) => (
          <div key={s.l} className="text-center">
            <div className="font-display font-bold text-2xl md:text-4xl text-foreground">{s.n}</div>
            <div className="text-xs md:text-sm text-muted-foreground mt-1">{s.l}</div>
          </div>
        ))}
      </div>
    </div>

    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden md:block">
      <div className="w-px h-12 bg-gradient-to-b from-transparent via-foreground/40 to-transparent" />
    </div>
  </section>
);

export default Hero;