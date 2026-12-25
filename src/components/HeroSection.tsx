import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import { SALON_IMAGES } from '../data/salonData';
import { CountUpNumber } from './CountUpNumber';
import { LotusEmblem } from './TraditionalMotifs';

interface HeroSlide {
  id: string;
  image: string;
  imageAlt: string;
  desktopObjectPos: string;
  kicker: string;
  headline: string;
  subtitle: string;
  bookingService: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'heritage-bride',
    image: SALON_IMAGES.heroSlide1,
    imageAlt:
      'South Indian bride wearing a rich maroon and gold Kanchipuram silk saree, jasmine garlands, and traditional gold temple jewellery inside a warm heritage veranda',
    desktopObjectPos: 'lg:object-[54%_18%]',
    kicker: 'Mylapore, Chennai · Est. 2008',
    headline: 'Celebrate Your Beauty, Embrace Your Tradition.',
    subtitle:
      'A serene, women-only South Indian beauty sanctuary specialising in Kanchipuram bridal makeup, heirloom temple jewellery styling, fresh jasmine braiding, and herbal skin rituals.',
    bookingService: 'Bridal Makeup',
  },
  {
    id: 'gold-muhurtham',
    image: SALON_IMAGES.heroSlide2,
    imageAlt:
      'South Indian bride dressed in an antique gold and crimson Kanchipuram silk saree with layered temple necklaces, fresh jasmine garland, and brass rose-petal urli bowl',
    desktopObjectPos: 'lg:object-[52%_16%]',
    kicker: 'Muhurtham Bridal Collection',
    headline: 'Timeless Kanchipuram Radiance, Crafted for You.',
    subtitle:
      'Bespoke dawn-ceremony makeup balanced for golden undertones, antique matha patti placement, and crisp silk pleats that hold effortlessly through every sacred ritual.',
    bookingService: 'Bridal Special Package',
  },
  {
    id: 'jasmine-jadai',
    image: SALON_IMAGES.heroSlide3,
    imageAlt:
      'Traditional South Indian bridal hair braiding adorned with circular antique gold jadai billai and fresh jasmine flowers with crimson roses',
    desktopObjectPos: 'lg:object-[52%_28%]',
    kicker: 'Temple Jewellery & Floral Art',
    headline: 'Fragrant Jasmine Braiding & Heirloom Styling.',
    subtitle:
      'Thick glossy jadai braids woven with fresh Madurai malli, crimson rose petals, and antique Lakshmi jadai billai engineered for weightless all-day elegance.',
    bookingService: 'Hair Braiding',
  },
  {
    id: 'bridal-mehendi',
    image: SALON_IMAGES.heroSlide4,
    imageAlt:
      'South Indian bridal hands decorated with intricate lotus mehendi henna patterns, glass bangles, and antique gold rings over maroon silk',
    desktopObjectPos: 'lg:object-[50%_48%]',
    kicker: 'Organic Sojat Henna Ritual',
    headline: 'Hand-Drawn Lotus Mehendi for Sacred Beginnings.',
    subtitle:
      'Chemical-free organic henna rich with lotus, peacock, and temple-border motifs, slow-cured to stain a deep velvet maroon in time for your wedding morning.',
    bookingService: 'Mehendi',
  },
];

const SLIDE_INTERVAL_MS = 5800;

interface HeroSectionProps {
  onBookClick: (serviceName?: string) => void;
}

export function HeroSection({ onBookClick }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [dragStartX, setDragStartX] = useState<number | null>(null);
  const hasPrefReduced = useRef(false);

  const slideCount = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIndex];

  useEffect(() => {
    hasPrefReduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  }, [slideCount]);

  useEffect(() => {
    if (isPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(goNext, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, activeIndex, goNext]);

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    setDragStartX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLElement>) => {
    if (dragStartX === null) return;
    const delta = e.clientX - dragStartX;
    if (Math.abs(delta) > 48) {
      if (delta < 0) goNext();
      else goPrev();
    }
    setDragStartX(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') goNext();
    if (e.key === 'ArrowLeft') goPrev();
  };

  return (
    <section
      id="home"
      tabIndex={-1}
      aria-roledescription="carousel"
      aria-label="Featured bridal showcases"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        setDragStartX(null);
      }}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => setDragStartX(null)}
      onKeyDown={handleKeyDown}
      className="relative lg:min-h-[92vh] xl:min-h-[95vh] flex flex-col justify-between overflow-hidden bg-[#2A060C] text-[#FCF9F4] select-none md:select-auto focus:outline-none"
    >
      {/* Ambient sanctuary radial glow on left maroon canvas */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 78% at 24% 40%, rgba(128, 24, 42, 0.38) 0%, rgba(82, 14, 26, 0.24) 38%, rgba(42, 6, 12, 0.96) 76%)',
        }}
        aria-hidden="true"
      />

      {/* RIGHT-SIDE FULL-HEIGHT COVER IMAGE STAGE (PC: full edge-to-edge right cover | Mobile & Tablet: image starts at top-0 directly behind transparent header) */}
      <div className="relative z-0 mt-0 w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:absolute lg:top-0 lg:bottom-0 lg:right-0 lg:w-[58%] xl:w-[60%] overflow-hidden hero-image-stage-mask shrink-0">
        {HERO_SLIDES.map((slide, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <img
              key={slide.id}
              src={slide.image}
              alt={slide.imageAlt}
              width={1200}
              height={900}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              draggable={false}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 w-full h-full object-cover object-[50%_14%] ${slide.desktopObjectPos} transition-opacity duration-[950ms] ease-out ${
                isCurrent ? 'hero-image-active z-10' : 'hero-image-inactive z-0'
              }`}
            />
          );
        })}

        {/* Silky multi-stop left-side blend overlay merging right photo seamlessly into left maroon column */}
        <div
          className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-64 xl:w-80 z-20"
          style={{
            background:
              'linear-gradient(90deg, rgba(42, 6, 12, 1) 0%, rgba(42, 6, 12, 0.95) 14%, rgba(56, 9, 18, 0.78) 30%, rgba(68, 12, 22, 0.50) 48%, rgba(74, 14, 25, 0.24) 68%, rgba(74, 14, 25, 0.08) 84%, transparent 100%)',
          }}
          aria-hidden="true"
        />

        {/* Soft warm wine color-unifying veil over the left seam on desktop */}
        <div
          className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-96 z-20 mix-blend-multiply opacity-45"
          style={{
            background:
              'linear-gradient(90deg, rgba(92, 15, 28, 0.85) 0%, rgba(92, 15, 28, 0.35) 55%, transparent 100%)',
          }}
          aria-hidden="true"
        />

        {/* Smooth transparent-header readability veil on all viewports (no solid header bar) */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-24 sm:h-28 lg:h-32 z-20"
          style={{
            background:
              'linear-gradient(180deg, rgba(28, 4, 9, 0.68) 0%, rgba(34, 5, 11, 0.46) 24%, rgba(42, 6, 12, 0.22) 52%, rgba(42, 6, 12, 0.07) 78%, transparent 100%)',
          }}
          aria-hidden="true"
        />

        {/* Silky bottom feather melting photo into velvet maroon stats strip */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 sm:h-32 lg:h-44 z-20"
          style={{
            background:
              'linear-gradient(0deg, rgba(42, 6, 12, 1) 0%, rgba(42, 6, 12, 0.90) 18%, rgba(54, 8, 16, 0.64) 38%, rgba(62, 10, 20, 0.32) 60%, rgba(62, 10, 20, 0.10) 80%, transparent 100%)',
          }}
          aria-hidden="true"
        />
      </div>

      {/* Subtle floating jasmine petal shapes */}
      <div className="hidden lg:block pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden="true">
        <span className="animate-petal absolute top-[20%] left-[42%] w-2.5 h-4 rounded-full bg-[#FAF5EE]/30 blur-[0.5px] rotate-45" />
        <span className="animate-petal-slow absolute top-[62%] left-[44%] w-2 h-3.5 rounded-full bg-[#F8E5DA]/28 blur-[0.5px] -rotate-12" />
      </div>

      {/* Spacer for transparent fixed navbar on PC */}
      <div className="hidden lg:block h-16 shrink-0" aria-hidden="true" />

      {/* LEFT-SIDE CONTENT COLUMN (PC: left half inside max-w-7xl | Mobile: directly underneath image) */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-3 pb-8 lg:py-14 xl:py-18 flex-1 flex items-center">
        <div className="w-full lg:w-[46%] xl:w-[44%]">
          <div key={activeSlide.id} className="max-w-xl">
            <div className="hero-kicker-enter flex items-center gap-2.5 mb-3 md:mb-4 text-[#EAD097]">
              <LotusEmblem className="w-6 h-4 md:w-7 md:h-5 text-[#EAD097] shrink-0" />
              <span className="text-[11px] sm:text-xs md:text-[13px] tracking-[0.16em] uppercase font-medium">
                {activeSlide.kicker}
              </span>
            </div>

            <div className="overflow-hidden pb-1">
              <h1
                className="hero-headline-enter font-display font-medium text-[#FCF9F4] leading-[1.06] tracking-tight"
                style={{ fontSize: 'clamp(2.2rem, 3.85vw, 3.9rem)' }}
              >
                {activeSlide.headline}
              </h1>
            </div>

            <p className="hero-subtitle-enter mt-4 md:mt-5 text-sm sm:text-base md:text-[17px] text-[#F3E9DC]/90 leading-relaxed max-w-lg">
              {activeSlide.subtitle}
            </p>

            <div className="hero-actions-enter mt-6 md:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() => onBookClick(activeSlide.bookingService)}
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full bg-[#EAD097] text-[#2A060C] text-sm md:text-[15px] font-semibold hover:bg-[#F4DFB0] transition-all duration-200 shadow-[0_10px_28px_rgba(234,208,151,0.28)] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCF9F4]"
              >
                <Calendar className="w-4 h-4 shrink-0" />
                Book Appointment
              </button>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-full liquid-glass-dark text-[#FCF9F4] text-sm md:text-[15px] font-medium hover:bg-[#5C0F1C]/75 transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAD097]"
              >
                Explore Services
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Elevated bottom heritage strip with scrolling count-up numbers */}
      <div className="relative z-20">
        <div className="border-t border-[#EAD097]/20 bg-[#2A060C]">
          <div className="max-w-7xl mx-auto px-5 md:px-8 py-4 grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-3 text-xs md:text-sm text-[#F3E9DC]/85">
            <div>
              <CountUpNumber
                target={18}
                suffix="+ Years"
                className="block font-display text-lg md:text-xl text-[#EAD097]"
              />
              <span className="text-[11px] sm:text-xs md:text-sm text-[#F3E9DC]/80">Traditional Bridal Craft</span>
            </div>
            <div>
              <CountUpNumber
                target={1400}
                suffix="+ Brides"
                formatWithCommas
                durationMs={1450}
                className="block font-display text-lg md:text-xl text-[#EAD097]"
              />
              <span className="text-[11px] sm:text-xs md:text-sm text-[#F3E9DC]/80">Muhurtham Transformations</span>
            </div>
            <div>
              <span className="block font-display text-lg md:text-xl text-[#EAD097]">Women-Only</span>
              <span className="text-[11px] sm:text-xs md:text-sm text-[#F3E9DC]/80">Private Sanctuary Rooms</span>
            </div>
            <div>
              <span className="block font-display text-lg md:text-xl text-[#EAD097] lining-nums tabular-nums">9:30 AM – 8:30 PM</span>
              <span className="text-[11px] sm:text-xs md:text-sm text-[#F3E9DC]/80">Tue – Sun · Mylapore</span>
            </div>
          </div>
        </div>
        <div
          className="h-20 md:h-28 w-full pointer-events-none bridge-hero-to-cream"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
