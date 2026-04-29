import { MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/5491100000000?text=Hola!%20Quiero%20consultar%20por%20un%20vehículo";

const WhatsAppFloat = () => (
  <a
    href={WHATSAPP_URL}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Contactar por WhatsApp"
    className="fixed bottom-5 right-5 md:bottom-8 md:right-8 z-50 flex items-center justify-center size-14 md:size-16 rounded-full bg-[hsl(var(--whatsapp))] text-white shadow-elegant animate-pulse-glow hover:scale-110 transition-spring"
  >
    <MessageCircle className="size-7 md:size-8 fill-white" strokeWidth={1.5} />
  </a>
);

export default WhatsAppFloat;