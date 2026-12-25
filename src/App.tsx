import { useCallback, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { BridalSection } from './components/BridalSection';
import { GallerySection } from './components/GallerySection';
import { PackagesSection } from './components/PackagesSection';
import { TeamAndOffersSection } from './components/TeamAndOffersSection';
import { BookingSection } from './components/BookingSection';
import { ContactFooter } from './components/ContactFooter';
import { useScrollProgress } from './hooks/useScrollProgress';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('Bridal Makeup');
  const [selectedOffer, setSelectedOffer] = useState<string>('');
  const [showBackTop, setShowBackTop] = useState(false);
  const scrollProgress = useScrollProgress();

  const ringRadius = 21;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringDashOffset = ringCircumference * (1 - scrollProgress);

  useEffect(() => {
    const onScroll = () => {
      setShowBackTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToBooking = useCallback((serviceName?: string, offerCode?: string) => {
    if (serviceName) {
      setSelectedService(serviceName);
    }
    if (offerCode !== undefined) {
      setSelectedOffer(offerCode);
    }
    const target = document.getElementById('booking');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF5EE] text-[#2A1015] overflow-x-clip">
      <Navbar onBookClick={() => scrollToBooking()} />

      <main className="relative z-10">
        <HeroSection onBookClick={(serviceName) => scrollToBooking(serviceName ?? 'Bridal Makeup')} />

        {/* 4-pattern seamlessly merged South Indian silk-brocade tapestry covering all middle sections (excluding Home & Footer) */}
        <div className="relative bg-[#FAF5EE] overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
            {/* Pattern 1: Sacred Pulli Kolam Diamond Lattice (About & Services) */}
            <div className="absolute inset-x-0 top-0 h-[31%] overflow-hidden tapestry-mask-1">
              <div className="absolute -inset-[160px] pattern-kolam-1" />
            </div>
            {/* Pattern 2: Thamarai Lotus & Jasmine Medallions (Services -> Gallery) */}
            <div className="absolute inset-x-0 top-[21%] h-[34%] overflow-hidden tapestry-mask-mid">
              <div className="absolute -inset-[160px] pattern-lotus-2" />
            </div>
            {/* Pattern 3: Kanchipuram Silk Zari Waves & Temple Diamonds (Gallery & Packages) */}
            <div className="absolute inset-x-0 top-[45%] h-[34%] overflow-hidden tapestry-mask-mid">
              <div className="absolute -inset-[180px] pattern-zari-wave-3" />
            </div>
            {/* Pattern 4: Temple Arch & Manga (Paisley) Filigree (Beauticians, Reviews & Booking) */}
            <div className="absolute inset-x-0 top-[69%] h-[31%] overflow-hidden tapestry-mask-4">
              <div className="absolute -inset-[160px] pattern-paisley-4" />
            </div>
          </div>
          <div className="relative z-10">
            <AboutSection />
            <ServicesSection onSelectService={(name) => scrollToBooking(name)} />
            <BridalSection onBookBridal={(name) => scrollToBooking(name)} />
            <GallerySection />
            <PackagesSection onSelectPackage={(pkgName) => scrollToBooking(pkgName)} />
            <TeamAndOffersSection
              onClaimOffer={(serviceName, offerCode) => scrollToBooking(serviceName, offerCode)}
              onBookBeautician={(serviceName) => scrollToBooking(serviceName)}
            />
            <BookingSection
              preselectedService={selectedService}
              preselectedOffer={selectedOffer}
            />
          </div>
        </div>
      </main>

      <ContactFooter />

      {/* Upgraded back-to-top button with circular scroll status ring */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label={`Back to top (${Math.round(scrollProgress * 100)}% scrolled)`}
        className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-12 h-12 rounded-full bg-[#3E0913]/92 backdrop-blur-md text-[#EAD097] shadow-[0_12px_30px_rgba(42,6,12,0.34)] flex items-center justify-center transition-all duration-300 cursor-pointer hover:bg-[#5C0F1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C69749] ${
          showBackTop ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <svg className="absolute inset-0 w-12 h-12 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
          <circle
            cx="24"
            cy="24"
            r={ringRadius}
            fill="none"
            stroke="rgba(234, 208, 151, 0.2)"
            strokeWidth="2.5"
          />
          <circle
            cx="24"
            cy="24"
            r={ringRadius}
            fill="none"
            stroke="#EAD097"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={ringCircumference}
            strokeDashoffset={ringDashOffset}
            className="transition-[stroke-dashoffset] duration-150 ease-out"
          />
        </svg>
        <ArrowUp className="relative z-10 w-4 h-4" />
      </button>
    </div>
  );
}
