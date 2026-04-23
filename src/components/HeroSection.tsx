import heroBg from "@/assets/hero-bg.jpg";
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";
import { MessageCircle, ChevronDown } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="Luxury beauty salon" width={1920} height={1080} className="w-full h-full object-cover scale-105" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/40" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/4 left-8 md:left-16 gold-line-vertical h-32 opacity-40" />
      <div className="absolute bottom-1/3 right-8 md:right-16 gold-line-vertical h-24 opacity-30" />

      <div className="relative z-10 container px-6 py-32">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="animate-fade-up inline-flex items-center gap-2 px-5 py-2 rounded-full border border-primary/20 bg-primary/5 mb-8">
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-primary text-xs font-medium tracking-[0.2em] uppercase">
              Premium Beauty — Bahrain
            </span>
          </div>

          {/* Headline */}
          <h1 className="animate-fade-up stagger-1 font-display text-4xl md:text-6xl lg:text-[4.5rem] font-bold leading-[1.1] mb-8 tracking-tight">
            Luxury Beauty
            <br />
            Services{" "}
            <span className="shimmer-text italic font-medium">at Home</span>
          </h1>

          {/* Subtext */}
          <p className="animate-fade-up stagger-2 text-foreground/50 text-base md:text-lg max-w-lg mx-auto mb-12 font-light leading-relaxed">
            Professional salon experience at your doorstep.
            <br className="hidden md:block" />
            Book instantly on WhatsApp.
          </p>

          {/* CTAs */}
          <div className="animate-fade-up stagger-3 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-base px-10 py-4"
            >
              <MessageCircle size={18} />
              <span>Book Now on WhatsApp</span>
            </a>
            <a href="#services" className="btn-outline-gold">
              View Services
            </a>
          </div>

          {/* Trust signals */}
          <div className="animate-fade-up stagger-4 mt-16 flex items-center justify-center gap-8 text-muted-foreground text-xs tracking-wider uppercase">
            <span>500+ Happy Clients</span>
            <div className="w-1 h-1 rounded-full bg-primary/40" />
            <span>5★ Rated</span>
            <div className="w-1 h-1 rounded-full bg-primary/40" />
            <span>All Bahrain</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground/40">
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <ChevronDown size={16} className="animate-bounce" />
      </div>
    </section>
  );
};

export default HeroSection;
