import { Instagram, Facebook, MessageCircle } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border bg-background">
    <div className="container mx-auto px-4 py-12 grid md:grid-cols-3 gap-8">
      <div>
        <div className="font-display font-black text-xl">
          UNIQUE<span className="text-primary">.</span> AUTOSPORTS
        </div>
        <p className="mt-3 text-sm text-muted-foreground max-w-xs">
          Concesionario multimarca de vehículos seleccionados. Confianza,
          transparencia y atención personalizada.
        </p>
      </div>
      <div>
        <h4 className="font-display font-bold text-sm uppercase tracking-wider mb-4">
          Navegación
        </h4>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li><a href="#vehiculos" className="hover:text-foreground transition-smooth">Vehículos</a></li>
          <li><a href="#nosotros" className="hover:text-foreground transition-smooth">Nosotros</a></li>
          <li><a href="#servicios" className="hover:text-foreground transition-smooth">Servicios</a></li>
          <li><a href="#contacto" className="hover:text-foreground transition-smooth">Contacto</a></li>
        </ul>
      </div>
      <div>
        <h4 className="font-display font-bold text-sm uppercase tracking-wider mb-4">
          Seguinos
        </h4>
        <div className="flex gap-3">
          {[
            { Icon: Instagram, href: "#", label: "Instagram" },
            { Icon: Facebook, href: "#", label: "Facebook" },
            { Icon: MessageCircle, href: "https://wa.me/5491100000000", label: "WhatsApp" },
          ].map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target="_blank"
              rel="noopener noreferrer"
              className="size-10 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:border-primary hover:text-primary-foreground transition-smooth"
            >
              <Icon className="size-4" />
            </a>
          ))}
        </div>
      </div>
    </div>
    <div className="border-t border-border">
      <div className="container mx-auto px-4 py-5 text-xs text-muted-foreground flex flex-col sm:flex-row gap-2 items-center justify-between">
        <span>© {new Date().getFullYear()} Unique Autosports. Todos los derechos reservados.</span>
        <span>Diseñado con detalle premium.</span>
      </div>
    </div>
  </footer>
);

export default Footer;