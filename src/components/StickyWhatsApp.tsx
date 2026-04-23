import { getWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";
import { MessageCircle } from "lucide-react";

const StickyWhatsApp = () => (
  <a
    href={getWhatsAppUrl(WHATSAPP_MESSAGES.general)}
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 bg-whatsapp text-whatsapp-foreground w-14 h-14 md:w-[60px] md:h-[60px] rounded-full flex items-center justify-center shadow-2xl pulse-glow hover:scale-110 transition-transform duration-300"
    aria-label="Chat on WhatsApp"
  >
    <MessageCircle size={26} fill="currentColor" />
  </a>
);

export default StickyWhatsApp;
