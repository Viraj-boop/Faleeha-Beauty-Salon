import { useEffect, useState } from "react";
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Offers", href: "#offers" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#why-us" },
  { label: "Reviews", href: "#reviews" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/90 backdrop-blur-xl border-b border-border/30 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container px-6 flex items-center justify-between">
        <a href="#" className="font-display text-xl md:text-2xl font-semibold tracking-wide">
          <span className="gold-text">Faleeha</span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-foreground/60 hover:text-primary text-[13px] font-medium uppercase tracking-[0.15em] transition-colors duration-300"
            >
              {l.label}
            </a>
          ))}
          <a
            href={getWhatsAppUrl(WHATSAPP_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-sm px-6 py-2.5"
          >
            <span>Book Now</span>
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-foreground/70 hover:text-primary transition-colors"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-background/98 backdrop-blur-xl border-t border-border/20 animate-fade-in">
          <div className="container px-6 py-6 flex flex-col gap-4">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="text-foreground/70 hover:text-primary text-sm font-medium uppercase tracking-[0.15em] py-2 transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-sm mt-2"
            >
              <span>Book Now</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
