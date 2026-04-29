import { useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, MessageCircle, Mail, Clock } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const schema = z.object({
  name: z.string().trim().min(2, "Ingresá tu nombre").max(80),
  phone: z.string().trim().min(6, "Teléfono inválido").max(30),
  message: z.string().trim().min(5, "Contanos un poco más").max(800),
});

const Contact = () => {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast({
        title: "Revisá los datos",
        description: parsed.error.issues[0]?.message ?? "Datos inválidos",
        variant: "destructive",
      });
      return;
    }
    setLoading(true);
    const text = encodeURIComponent(
      `Hola! Soy ${parsed.data.name} (${parsed.data.phone}).\n${parsed.data.message}`
    );
    window.open(`https://wa.me/5491100000000?text=${text}`, "_blank");
    toast({ title: "¡Listo!", description: "Te redirigimos a WhatsApp para finalizar." });
    setForm({ name: "", phone: "", message: "" });
    setLoading(false);
  };

  return (
    <section id="contacto" className="py-24 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            Contacto
          </span>
          <h2 className="mt-4 font-display font-black text-4xl md:text-6xl uppercase leading-tight">
            Estamos para ayudarte
          </h2>
          <p className="mt-4 text-muted-foreground">
            Escribinos, llamanos o visitanos. Respondemos en minutos.
          </p>
        </div>

        <div className="mt-14 grid lg:grid-cols-2 gap-8">
          {/* Info & map */}
          <div className="space-y-5">
            <div className="rounded-2xl overflow-hidden border border-border shadow-card aspect-[16/10]">
              <iframe
                title="Ubicación Unique Autosports"
                src="https://www.google.com/maps?q=Buenos+Aires,+Argentina&output=embed"
                className="w-full h-full grayscale-[0.4] contrast-125"
                loading="lazy"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <a href="tel:+5491100000000" className="flex items-center gap-3 p-4 rounded-xl gradient-card border border-border hover:border-primary/40 transition-smooth">
                <Phone className="size-5 text-primary" />
                <div>
                  <div className="text-xs text-muted-foreground">Teléfono</div>
                  <div className="font-semibold">+54 9 11 0000-0000</div>
                </div>
              </a>
              <a href="https://wa.me/5491100000000" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 rounded-xl gradient-card border border-border hover:border-primary/40 transition-smooth">
                <MessageCircle className="size-5 text-primary" />
                <div>
                  <div className="text-xs text-muted-foreground">WhatsApp</div>
                  <div className="font-semibold">Chatear ahora</div>
                </div>
              </a>
              <div className="flex items-center gap-3 p-4 rounded-xl gradient-card border border-border">
                <MapPin className="size-5 text-primary" />
                <div>
                  <div className="text-xs text-muted-foreground">Dirección</div>
                  <div className="font-semibold">Av. del Libertador 1234, CABA</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-xl gradient-card border border-border">
                <Clock className="size-5 text-primary" />
                <div>
                  <div className="text-xs text-muted-foreground">Horarios</div>
                  <div className="font-semibold">Lun-Sáb 9 a 19 hs</div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={onSubmit} className="p-7 md:p-8 rounded-2xl gradient-card border border-border shadow-elegant space-y-5">
            <div>
              <Label htmlFor="name">Nombre</Label>
              <Input
                id="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Tu nombre"
                maxLength={80}
                className="mt-2 bg-background/60"
              />
            </div>
            <div>
              <Label htmlFor="phone">Teléfono</Label>
              <Input
                id="phone"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+54 9 ..."
                maxLength={30}
                className="mt-2 bg-background/60"
              />
            </div>
            <div>
              <Label htmlFor="message">Mensaje</Label>
              <Textarea
                id="message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Contanos qué auto buscás o qué querés vender"
                maxLength={800}
                rows={5}
                className="mt-2 bg-background/60 resize-none"
              />
            </div>
            <Button type="submit" variant="hero" size="lg" className="w-full" disabled={loading}>
              <Mail className="size-4" />
              Enviar consulta
            </Button>
            <p className="text-xs text-muted-foreground text-center">
              Te respondemos por WhatsApp en menos de 30 minutos.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;