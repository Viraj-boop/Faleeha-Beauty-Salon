import { getWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";
import { MessageCircle } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const CTASection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.03] to-transparent pointer-events-none" />

      <div className="container px-6 relative z-10" ref={ref}>
        <div className={`max-w-2xl mx-auto text-center ${isVisible ? "animate-fade-up" : "opacity-0"}`}>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-5">
            Ready for Your <span className="gold-text italic font-medium">Glow Up</span>?
          </h2>
          <p className="text-muted-foreground text-base md:text-lg mb-10 font-light leading-relaxed">
            Your dream look is just one message away. Book now and let our experts come to you.
          </p>
          <a
            href={getWhatsAppUrl(WHATSAPP_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-base px-12 py-5"
          >
            <MessageCircle size={20} />
            <span>Book on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
