import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";
import { Paintbrush, Sparkles, Scissors, Pen, Home, ArrowRight } from "lucide-react";
import { type ReactNode } from "react";

interface Service {
  title: string;
  icon: ReactNode;
  desc: string;
  msg: string;
}

const services: Service[] = [
  {
    title: "Hair Color",
    icon: <Paintbrush size={24} />,
    desc: "From balayage to full color — premium products for head-turning results.",
    msg: WHATSAPP_MESSAGES.hairColor,
  },
  {
    title: "Nails",
    icon: <Sparkles size={24} />,
    desc: "Gel, acrylic & luxury nail art. Manicure and pedicure perfection.",
    msg: WHATSAPP_MESSAGES.nails,
  },
  {
    title: "Waxing",
    icon: <Scissors size={24} />,
    desc: "Full body waxing with gentle, salon-grade wax for silky smooth skin.",
    msg: WHATSAPP_MESSAGES.waxing,
  },
  {
    title: "Threading",
    icon: <Pen size={24} />,
    desc: "Precise eyebrow shaping and facial threading by expert hands.",
    msg: WHATSAPP_MESSAGES.threading,
  },
  {
    title: "Home Service",
    icon: <Home size={24} />,
    desc: "The full salon experience delivered to your door — anywhere in Bahrain.",
    msg: WHATSAPP_MESSAGES.homeService,
  },
];

const ServicesSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="services" className="py-24 md:py-32 relative">
      <div className="container px-6" ref={ref}>
        {/* Section header */}
        <div className={`text-center mb-20 ${isVisible ? "animate-fade-up" : "opacity-0"}`}>
          <span className="text-primary text-[11px] font-semibold tracking-[0.35em] uppercase block mb-4">
            Our Services
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-5">
            Curated for <span className="gold-text italic font-medium">You</span>
          </h2>
          <div className="section-divider max-w-xs mx-auto mt-6" />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {services.map((s, i) => (
            <a
              key={s.title}
              href={getWhatsAppUrl(s.msg)}
              target="_blank"
              rel="noopener noreferrer"
              className={`glass-card-hover rounded-2xl p-8 group cursor-pointer block ${
                isVisible ? "animate-fade-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="icon-box mb-6 text-primary">
                {s.icon}
              </div>
              <h3 className="font-display text-lg font-semibold mb-3 text-foreground group-hover:text-primary transition-colors duration-300">
                {s.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">{s.desc}</p>
              <div className="flex items-center gap-2 text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-[-8px] group-hover:translate-x-0">
                <span>Book Now</span>
                <ArrowRight size={14} />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
