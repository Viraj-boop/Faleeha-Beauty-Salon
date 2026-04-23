const Footer = () => (
  <footer className="py-12 border-t border-border/20">
    <div className="container px-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <p className="font-display text-lg font-semibold gold-text">Faleeha</p>
          <p className="text-muted-foreground/50 text-xs mt-1">Luxury Beauty Services — Bahrain</p>
        </div>

        <div className="flex items-center gap-6 text-muted-foreground/40 text-xs">
          <a href="#services" className="hover:text-primary transition-colors">Services</a>
          <a href="#offers" className="hover:text-primary transition-colors">Offers</a>
          <a href="#gallery" className="hover:text-primary transition-colors">Gallery</a>
          <a href="#reviews" className="hover:text-primary transition-colors">Reviews</a>
        </div>

        <p className="text-muted-foreground/30 text-xs">
          © {new Date().getFullYear()} Faleeha Beauty Salon
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
