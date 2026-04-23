import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import ba1 from "@/assets/before-after-1.jpg";
import ba2 from "@/assets/before-after-2.jpg";
import ba3 from "@/assets/before-after-3.jpg";

const images = [
  { src: ba1, alt: "Hair color transformation", label: "Hair Color" },
  { src: ba2, alt: "Nail art transformation", label: "Nail Art" },
  { src: ba3, alt: "Eyebrow threading transformation", label: "Threading" },
];

const GallerySection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="gallery" className="py-24 md:py-32">
      <div className="container px-6" ref={ref}>
        <div className={`text-center mb-20 ${isVisible ? "animate-fade-up" : "opacity-0"}`}>
          <span className="text-primary text-[11px] font-semibold tracking-[0.35em] uppercase block mb-4">
            Portfolio
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold">
            Real <span className="gold-text italic font-medium">Results</span>
          </h2>
          <div className="section-divider max-w-xs mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {images.map((img, i) => (
            <div
              key={img.alt}
              className={`relative overflow-hidden rounded-2xl group cursor-pointer ${
                isVisible ? "animate-fade-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                width={800}
                height={800}
                className="w-full aspect-[4/5] object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                <div>
                  <p className="text-primary text-xs tracking-[0.2em] uppercase mb-1">Before & After</p>
                  <p className="font-display text-lg font-semibold">{img.label}</p>
                </div>
              </div>
              {/* Border glow on hover */}
              <div className="absolute inset-0 rounded-2xl border border-primary/0 group-hover:border-primary/20 transition-all duration-500 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
