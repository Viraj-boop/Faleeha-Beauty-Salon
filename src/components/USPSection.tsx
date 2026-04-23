import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { MapPin, ShieldCheck, Award, Sparkles } from "lucide-react";
import { type ReactNode } from "react";

interface USP {
  icon: ReactNode;
  title: string;
  desc: string;
}

const usps: USP[] = [
  { icon: <MapPin size={22} />, title: "We Come To You", desc: "Anywhere in Bahrain — your home, office, or hotel room." },
  { icon: <Sparkles size={22} />, title: "Premium Products", desc: "Only top-tier, salon-grade brands for flawless results." },
  { icon: <Award size={22} />, title: "Certified Experts", desc: "Licensed professionals with years of experience." },
  { icon: <ShieldCheck size={22} />, title: "Hygiene First", desc: "Fully sanitized tools and strict protocols every visit." },
];

const USPSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="why-us" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-muted/15 to-transparent pointer-events-none" />

      <div className="container px-6 relative z-10" ref={ref}>
        <div className={`text-center mb-20 ${isVisible ? "animate-fade-up" : "opacity-0"}`}>
          <span className="text-primary text-[11px] font-semibold tracking-[0.35em] uppercase block mb-4">
            Why Faleeha
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold">
            The <span className="gold-text italic font-medium">Faleeha</span> Difference
          </h2>
          <div className="section-divider max-w-xs mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {usps.map((u, i) => (
            <div
              key={u.title}
              className={`text-center group ${isVisible ? "animate-fade-up" : "opacity-0"}`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="icon-box mx-auto mb-5 text-primary">
                {u.icon}
              </div>
              <h3 className="font-display text-base font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                {u.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{u.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default USPSection;
