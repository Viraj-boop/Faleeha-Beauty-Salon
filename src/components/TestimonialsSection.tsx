import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sara A.",
    role: "Regular Client",
    text: "The best home salon service in Bahrain. My hair color turned out absolutely stunning and they were incredibly professional.",
    rating: 5,
  },
  {
    name: "Fatima M.",
    role: "VIP Client",
    text: "I love how convenient it is — they come right to my door and the results are always flawless. Can't recommend enough!",
    rating: 5,
  },
  {
    name: "Noor K.",
    role: "Regular Client",
    text: "Their nail art is on another level. The hygiene standards are impeccable. Faleeha is my go-to for everything beauty.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="reviews" className="py-24 md:py-32">
      <div className="container px-6" ref={ref}>
        <div className={`text-center mb-20 ${isVisible ? "animate-fade-up" : "opacity-0"}`}>
          <span className="text-primary text-[11px] font-semibold tracking-[0.35em] uppercase block mb-4">
            Testimonials
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold">
            Loved by <span className="gold-text italic font-medium">Hundreds</span>
          </h2>
          <div className="section-divider max-w-xs mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`glass-card-hover rounded-2xl p-8 relative ${
                isVisible ? "animate-fade-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              <Quote size={28} className="text-primary/15 absolute top-6 right-6" />

              <div className="flex gap-0.5 mb-5">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} className="fill-primary text-primary" />
                ))}
              </div>

              <p className="text-foreground/70 text-sm leading-relaxed mb-8">
                "{t.text}"
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center text-primary-foreground font-semibold text-sm">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-muted-foreground text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
