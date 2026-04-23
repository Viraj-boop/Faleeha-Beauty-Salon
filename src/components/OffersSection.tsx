import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";
import { useEffect, useState } from "react";
import { Zap, Clock, MessageCircle } from "lucide-react";

const OffersSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [timeLeft, setTimeLeft] = useState({ hours: 5, minutes: 42, seconds: 18 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) { seconds = 59; minutes--; }
        if (minutes < 0) { minutes = 59; hours--; }
        if (hours < 0) return { hours: 0, minutes: 0, seconds: 0 };
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n: number) => n.toString().padStart(2, "0");

  return (
    <section id="offers" className="py-24 md:py-32 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/[0.03] rounded-full blur-[120px] pointer-events-none" />

      <div className="container px-6 relative z-10" ref={ref}>
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-up" : "opacity-0"}`}>
          <span className="text-primary text-[11px] font-semibold tracking-[0.35em] uppercase block mb-4">
            Limited Time
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Today's <span className="gold-text italic font-medium">Exclusive</span>
          </h2>
          <div className="section-divider max-w-xs mx-auto mt-6" />
        </div>

        <div className={`max-w-xl mx-auto ${isVisible ? "animate-fade-up stagger-2" : "opacity-0"}`}>
          <div className="glass-card rounded-3xl p-10 md:p-14 text-center relative overflow-hidden">
            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-20 h-20 border-t border-l border-primary/20 rounded-tl-3xl" />
            <div className="absolute bottom-0 right-0 w-20 h-20 border-b border-r border-primary/20 rounded-br-3xl" />

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-destructive/10 border border-destructive/20 mb-6">
              <Zap size={13} className="text-destructive" />
              <span className="text-destructive text-xs font-semibold tracking-wide uppercase">Limited Slots Today</span>
            </div>

            <h3 className="font-display text-xl md:text-2xl font-semibold mb-2 text-foreground/80">Hair Color Starting</h3>
            <p className="shimmer-text font-display text-6xl md:text-7xl font-bold mb-2 leading-none">15 BD</p>
            <p className="text-muted-foreground text-sm mb-8">Premium products • Expert stylists • At your home</p>

            {/* Countdown */}
            <div className="flex justify-center gap-3 mb-10">
              {[
                { label: "HRS", val: pad(timeLeft.hours) },
                { label: "MIN", val: pad(timeLeft.minutes) },
                { label: "SEC", val: pad(timeLeft.seconds) },
              ].map((t, i) => (
                <div key={t.label} className="relative">
                  {i > 0 && (
                    <span className="absolute -left-2 top-1/2 -translate-y-1/2 text-primary/40 text-lg font-light">:</span>
                  )}
                  <div className="bg-muted/60 rounded-xl px-5 py-4 min-w-[72px] border border-border/30">
                    <div className="text-primary font-display text-2xl font-bold tracking-wider">{t.val}</div>
                    <div className="text-muted-foreground text-[10px] uppercase tracking-[0.2em] mt-1">{t.label}</div>
                  </div>
                </div>
              ))}
            </div>

            <a
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.offer)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-base px-10 py-4"
            >
              <MessageCircle size={18} />
              <span>Claim This Offer</span>
            </a>

            <p className="text-muted-foreground/50 text-xs mt-6 flex items-center justify-center gap-1.5">
              <Clock size={12} />
              Offer expires when timer runs out
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OffersSection;
