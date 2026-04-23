import { MessageCircle } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const VIDEO_SRC = "/videos/salon-reel.mp4";
const WHATSAPP_URL = "https://wa.me/97334660178";

const ReelSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section id="reel" className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.035] to-transparent pointer-events-none" />

      <div ref={ref} className="container relative z-10 max-w-[1200px] px-6">
        <div className={`mx-auto max-w-3xl text-center ${isVisible ? "animate-fade-up" : "opacity-0"}`}>
          <span className="block mb-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-primary">
            Salon Reel
          </span>
          <h2 className="font-display text-3xl font-bold md:text-5xl">
            Client <span className="gold-text italic font-medium">Transformations</span>
          </h2>
          <div className="section-divider mx-auto mt-6 max-w-xs" />
        </div>

        <div
          className={`mx-auto mt-14 max-w-[390px] sm:max-w-[430px] ${
            isVisible ? "animate-fade-up stagger-2" : "opacity-0"
          }`}
        >
          <div className="group relative aspect-[9/16] overflow-hidden rounded-2xl border border-primary/20 bg-muted shadow-[0_28px_90px_-45px_hsl(40_55%_50%_/_0.75)]">
            <video
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
              src={isVisible ? VIDEO_SRC : undefined}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Beauty salon client transformation reel"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/25 to-background/10 pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-left md:p-8">
              <h3 className="font-display text-2xl font-bold leading-tight md:text-3xl">
                Real Results. Real Clients.
              </h3>
              <p className="mt-3 text-sm font-light leading-relaxed text-foreground/70 md:text-base">
                Watch transformations from our salon
              </p>
            </div>
            <div className="absolute inset-0 rounded-2xl border border-primary/0 transition-colors duration-500 group-hover:border-primary/35 pointer-events-none" />
          </div>
        </div>

        <div className={`mt-10 text-center ${isVisible ? "animate-fade-up stagger-3" : "opacity-0"}`}>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary pulse-glow px-10 py-4 text-base"
          >
            <MessageCircle size={20} />
            <span>Book on WhatsApp</span>
          </a>
          <p className="mt-5 text-xs uppercase tracking-[0.22em] text-muted-foreground">
            Trusted by 500+ happy clients
          </p>
        </div>
      </div>
    </section>
  );
};

export default ReelSection;
