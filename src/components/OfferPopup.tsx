import { useEffect, useState } from "react";
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";
import { X, MessageCircle, Sparkles } from "lucide-react";

const OfferPopup = () => {
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!dismissed) setShow(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, [dismissed]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (e.clientY <= 5 && !dismissed) setShow(true);
    };
    document.addEventListener("mouseleave", handler);
    return () => document.removeEventListener("mouseleave", handler);
  }, [dismissed]);

  const close = () => {
    setShow(false);
    setDismissed(true);
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4" onClick={close}>
      <div className="absolute inset-0 bg-background/85 backdrop-blur-md" />
      <div
        className="relative glass-card rounded-3xl p-10 md:p-12 max-w-md w-full text-center border-primary/20 animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={close}
          className="absolute top-5 right-5 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X size={20} />
        </button>

        <div className="icon-box mx-auto mb-6 text-primary">
          <Sparkles size={24} />
        </div>

        <h3 className="font-display text-2xl font-bold mb-2">Wait — Special Offer!</h3>
        <p className="shimmer-text font-display text-5xl font-bold mb-3 leading-none">15 BD</p>
        <p className="text-muted-foreground text-sm mb-8">Hair Color + Free Consultation. Limited slots today.</p>

        <a
          href={getWhatsAppUrl(WHATSAPP_MESSAGES.offer)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary w-full py-4 text-base"
        >
          <MessageCircle size={18} />
          <span>Claim Offer on WhatsApp</span>
        </a>

        <button onClick={close} className="text-muted-foreground/50 text-xs mt-4 hover:text-muted-foreground transition-colors">
          No thanks, I'll pass
        </button>
      </div>
    </div>
  );
};

export default OfferPopup;
