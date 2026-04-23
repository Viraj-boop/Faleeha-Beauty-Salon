import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import OffersSection from "@/components/OffersSection";
import GallerySection from "@/components/GallerySection";
import ReelSection from "@/components/ReelSection";
import USPSection from "@/components/USPSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import StickyWhatsApp from "@/components/StickyWhatsApp";
import OfferPopup from "@/components/OfferPopup";

const Index = () => (
  <main className="overflow-hidden">
    <Navbar />
    <HeroSection />
    <div className="section-divider" />
    <ServicesSection />
    <div className="section-divider" />
    <OffersSection />
    <div className="section-divider" />
    <GallerySection />
    <div className="section-divider" />
    <ReelSection />
    <div className="section-divider" />
    <USPSection />
    <div className="section-divider" />
    <TestimonialsSection />
    <div className="section-divider" />
    <CTASection />
    <Footer />
    <StickyWhatsApp />
    <OfferPopup />
  </main>
);

export default Index;
