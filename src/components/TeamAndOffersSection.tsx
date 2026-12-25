import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Calendar, ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { BEAUTICIANS, SALON_IMAGES, SEASONAL_OFFERS, TESTIMONIALS } from '../data/salonData';
import { CountUpNumber } from './CountUpNumber';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';
import { LotusEmblem, TempleBorderStrip } from './TraditionalMotifs';

interface TeamAndOffersSectionProps {
  onClaimOffer: (serviceName: string, offerCode: string) => void;
  onBookBeautician?: (serviceName: string) => void;
}

const ARTIST_MEDIA: Record<string, { image: string; alt: string; bookingService: string; years: string }> = {
  'b-lakshmi': {
    image: SALON_IMAGES.heroSlide2,
    alt: 'Bridal makeup artistry showcase crafted by Lakshmi Narayanan',
    bookingService: 'Bridal Makeup',
    years: '18 Yrs',
  },
  'b-meenakshi': {
    image: SALON_IMAGES.hairBraiding,
    alt: 'Traditional jasmine poola jadai braiding showcase by Meenakshi Sundaram',
    bookingService: 'Hair Braiding',
    years: '12 Yrs',
  },
  'b-ananya': {
    image: SALON_IMAGES.ayurvedicSpa,
    alt: 'Ayurvedic saffron and sandalwood herbal facial setup by Ananya Krishnan',
    bookingService: 'Facial',
    years: '9 Yrs',
  },
  'b-kavitha': {
    image: SALON_IMAGES.mehendiHands,
    alt: 'Intricate organic bridal lotus mehendi crafted by Kavitha Rajendran',
    bookingService: 'Mehendi',
    years: '10 Yrs',
  },
};

const HOLD_DURATION_MS = 2000;
const SLIDE_DURATION_MS = 750;

function ReviewsGlassCarousel() {
  const count = TESTIMONIALS.length;
  // Triple array so both left and right flanks stay filled while looping seamlessly around the center slot
  const extended = [...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS];
  const [slot, setSlot] = useState(count);
  const [withTransition, setWithTransition] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const snapTimerRef = useRef<number | null>(null);
  const slotRef = useRef<number>(count);
  slotRef.current = slot;

  const normalizeToMiddle = useCallback(
    (value: number) => (((value % count) + count) % count) + count,
    [count]
  );

  // Only auto-advance while the reviews section is actually visible on screen
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const clearSnapTimer = useCallback(() => {
    if (snapTimerRef.current !== null) {
      window.clearTimeout(snapTimerRef.current);
      snapTimerRef.current = null;
    }
  }, []);

  useEffect(() => () => clearSnapTimer(), [clearSnapTimer]);

  const scheduleWrapCheck = useCallback(
    (nextSlot: number) => {
      clearSnapTimer();
      if (nextSlot >= count * 2 || nextSlot < count) {
        snapTimerRef.current = window.setTimeout(() => {
          setWithTransition(false);
          setSlot(normalizeToMiddle(nextSlot));
          snapTimerRef.current = null;
        }, SLIDE_DURATION_MS + 40);
      }
    },
    [clearSnapTimer, count, normalizeToMiddle]
  );

  const goToSlot = useCallback(
    (target: number) => {
      // Never allow slot outside [1, extended.length - 2] so flanks & center can never vanish off-screen
      const safeTarget =
        target > extended.length - 2 || target < 1 ? normalizeToMiddle(target) : target;
      clearSnapTimer();
      setWithTransition(safeTarget === target);
      setSlot(safeTarget);
      if (safeTarget === target) {
        scheduleWrapCheck(safeTarget);
      }
    },
    [clearSnapTimer, extended.length, normalizeToMiddle, scheduleWrapCheck]
  );

  const advance = useCallback(() => {
    goToSlot(slotRef.current + 1);
  }, [goToSlot]);

  const goPrev = useCallback(() => {
    goToSlot(slotRef.current - 1);
  }, [goToSlot]);

  // Exact 2-second hold on the centered spotlight card while in view, then smooth left slide
  useEffect(() => {
    if (!isInView || isPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setTimeout(advance, HOLD_DURATION_MS + SLIDE_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [slot, isPaused, isInView, advance]);

  // Seamless infinite snap back to middle copy immediately when transition completes
  const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget || e.propertyName !== 'transform') {
      return;
    }
    if (slot >= count * 2 || slot < count) {
      clearSnapTimer();
      setWithTransition(false);
      setSlot((prev) => normalizeToMiddle(prev));
    }
  };

  useEffect(() => {
    if (!withTransition) {
      let innerRaf = 0;
      const outerRaf = window.requestAnimationFrame(() => {
        innerRaf = window.requestAnimationFrame(() => setWithTransition(true));
      });
      return () => {
        window.cancelAnimationFrame(outerRaf);
        if (innerRaf) window.cancelAnimationFrame(innerRaf);
      };
    }
  }, [withTransition]);

  const activeDot = ((slot % count) + count) % count;

  const jumpToDot = (dotIdx: number) => {
    const diff = dotIdx - activeDot;
    if (diff === 0) return;
    goToSlot(slot + diff);
  };

  return (
    <div
      ref={containerRef}
      className="relative mt-10 sm:mt-12"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
      aria-roledescription="carousel"
      aria-label="Customer review testimonials"
    >
      {/* Ambient rose & antique-gold halo centered behind the active spotlight card */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[300px] rounded-full blur-3xl opacity-45"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(217, 180, 103, 0.38) 0%, rgba(158, 42, 71, 0.16) 55%, transparent 78%)',
        }}
      />

      {/* Full-width centered coverflow track (no mask-image over backdrop-filter so cards always render cleanly on every device) */}
      <div className="relative z-10 overflow-x-clip py-10 -my-4">
        <div
          onTransitionEnd={handleTransitionEnd}
          className={`flex items-stretch ${
            withTransition
              ? 'transition-transform duration-[750ms] ease-[cubic-bezier(0.22,1,0.36,1)]'
              : 'transition-none'
          }`}
          style={{
            transform: `translate3d(calc(50% - (${slot} + 0.5) * var(--review-w, 84%)), 0, 0)`,
          }}
        >
          {extended.map((review, slotIdx) => {
            const distance = Math.abs(slotIdx - slot);
            const isCenter = distance === 0;
            const isNeighbor = distance === 1;

            return (
              <div
                key={`${review.id}-${slotIdx}`}
                style={{ width: 'var(--review-w, 84%)' }}
                className="shrink-0 px-2 sm:px-3 flex items-stretch"
              >
                <blockquote
                  onClick={() => {
                    if (!isCenter) {
                      goToSlot(slotIdx);
                    }
                  }}
                  aria-current={isCenter ? 'true' : undefined}
                  className={`relative w-full rounded-3xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden ${
                    withTransition
                      ? 'transition-all duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)]'
                      : 'transition-none'
                  } ${
                    isCenter
                      ? 'liquid-glass-review-active z-20 opacity-100 scale-100 -translate-y-2 hover:-translate-y-3'
                      : isNeighbor
                        ? 'liquid-glass-review z-10 opacity-78 scale-[0.90] sm:scale-[0.92] translate-y-1 hover:opacity-95 hover:scale-[0.95] cursor-pointer'
                        : 'liquid-glass-review z-0 opacity-35 scale-[0.85] translate-y-2 pointer-events-none'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className="flex items-center gap-1 text-[#C69749]"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: review.rating }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className={`transition-transform duration-500 fill-[#C69749] text-[#C69749] ${
                              isCenter ? 'w-4 h-4 scale-110' : 'w-3.5 h-3.5 opacity-80'
                            }`}
                          />
                        ))}
                      </div>
                      <Quote
                        className={`shrink-0 transition-colors duration-500 ${
                          isCenter ? 'w-7 h-7 text-[#9E2A47]/40' : 'w-5 h-5 text-[#9E2A47]/20'
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <p
                      className={`mt-5 font-display leading-relaxed italic transition-colors duration-500 ${
                        isCenter
                          ? 'text-[21px] sm:text-[24px] text-[#3E0913]'
                          : 'text-[19px] sm:text-[21px] text-[#5C3137]'
                      }`}
                    >
                      “{review.quote}”
                    </p>
                  </div>

                  <footer className="mt-6 pt-4 border-t border-[#C69749]/25">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-full bg-gradient-to-br from-[#5C0F1C] to-[#9E2A47] text-[#EAD097] flex items-center justify-center font-display text-sm font-semibold shrink-0 border transition-shadow duration-500 ${
                          isCenter
                            ? 'border-[#EAD097]/75 shadow-[0_6px_18px_rgba(92,15,28,0.28)]'
                            : 'border-[#EAD097]/35'
                        }`}
                      >
                        {review.author
                          .split(' ')
                          .map((part) => part[0])
                          .join('')
                          .slice(0, 2)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#5C0F1C] truncate">
                          {review.author}
                        </p>
                        <p className="text-xs text-[#6B3E44] truncate">
                          {review.occasion} · {review.location}
                        </p>
                      </div>
                    </div>
                  </footer>

                  {/* 2-second hold indicator bar along the bottom edge of the centered spotlight glass card */}
                  {isCenter && (
                    <div className="absolute inset-x-0 bottom-0 h-1 bg-[#C69749]/18 overflow-hidden">
                      <div
                        key={`${slotIdx}-${isPaused ? 'pause' : 'run'}`}
                        className="h-full bg-gradient-to-r from-[#9E2A47] via-[#C69749] to-[#EAD097] review-hold-bar"
                        style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
                      />
                    </div>
                  )}
                </blockquote>
              </div>
            );
          })}
        </div>
      </div>

      {/* Controls (kept clear of mobile floating Back-to-top button) */}
      <div className="mt-6 flex items-center justify-between gap-2 sm:gap-3 max-w-[232px] sm:max-w-md mx-auto px-1">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous customer review"
          className="w-10 h-10 rounded-full border border-[#C69749]/40 bg-white/75 backdrop-blur-sm text-[#3E0913] flex items-center justify-center hover:bg-[#5C0F1C] hover:text-[#FCF9F4] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2" role="tablist" aria-label="Customer review slides">
          {TESTIMONIALS.map((review, dotIdx) => {
            const selected = dotIdx === activeDot;
            return (
              <button
                key={review.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-label={`View review ${dotIdx + 1} by ${review.author}`}
                onClick={() => jumpToDot(dotIdx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  selected ? 'w-9 bg-[#5C0F1C]' : 'w-3 bg-[#C69749]/40 hover:bg-[#9E2A47]/70'
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={advance}
          aria-label="Next customer review"
          className="w-10 h-10 rounded-full border border-[#C69749]/40 bg-white/75 backdrop-blur-sm text-[#3E0913] flex items-center justify-center hover:bg-[#5C0F1C] hover:text-[#FCF9F4] transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

export function TeamAndOffersSection({
  onClaimOffer,
  onBookBeautician,
}: TeamAndOffersSectionProps) {
  const [founder, ...specialists] = BEAUTICIANS;
  const founderMedia = ARTIST_MEDIA[founder.id];

  const handleBook = (serviceName: string) => {
    if (onBookBeautician) {
      onBookBeautician(serviceName);
    } else {
      onClaimOffer(serviceName, '');
    }
  };

  return (
    <>
      {/* Our Beauticians — Upgraded Asymmetric Atelier Editorial Layout */}
      <section id="beauticians" className="relative pt-16 sm:pt-20 md:pt-26 pb-0 bg-transparent overflow-hidden">
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pb-16 sm:pb-20 md:pb-24">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-[#9E2A47]">
                <LotusEmblem className="w-6 h-4 text-[#C69749]" />
                <p className="text-xs md:text-sm tracking-[0.16em] uppercase font-medium">
                  Our Beauticians
                </p>
              </div>
              <h2 className="font-display text-3xl md:text-5xl text-[#3E0913] mt-3 leading-tight">
                Master Women Artists of South Indian Beauty
              </h2>
            </div>
            <p className="text-sm text-[#5C3137] max-w-sm leading-relaxed">
              Every bridal draping, jasmine braid, and herbal ritual is led directly by our senior
              resident artisans inside private women-only rooms.
            </p>
          </Reveal>

          <div className="mt-6">
            <TempleBorderStrip tone="maroon" />
          </div>

          {/* Featured Founder Editorial Spotlight */}
          <Reveal className="mt-10 card-layer">
            <article className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#3E0913] via-[#5C0F1C] to-[#2A060C] text-[#FCF9F4] shadow-[0_24px_60px_rgba(62,9,19,0.18)] border border-[#EAD097]/28">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Arched Craft Portrait */}
                <div className="lg:col-span-5 p-6 sm:p-8 flex items-center justify-center relative">
                  <div className="relative w-full max-w-[340px]">
                    <div className="relative aspect-[4/4.3] rounded-t-full rounded-b-2xl overflow-hidden border-2 border-[#EAD097]/55 shadow-2xl bg-[#2A060C]">
                      <SafeImage
                        src={founderMedia.image}
                        alt={founderMedia.alt}
                        className="w-full h-full object-cover object-top portrait-blend-dark"
                        fallbackTitle={founder.name}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(0deg, rgba(42, 6, 12, 0.56) 0%, rgba(42, 6, 12, 0.16) 24%, transparent 50%)',
                        }}
                      />
                    </div>
                    <div className="absolute -bottom-3 -right-2 sm:right-2 w-20 h-20 rounded-full bg-[#EAD097] text-[#2A060C] flex flex-col items-center justify-center shadow-lg border-2 border-[#3E0913]">
                      <CountUpNumber
                        target={18}
                        className="font-display text-2xl font-bold leading-none"
                      />
                      <span className="text-[10px] tracking-[0.12em] uppercase font-semibold">
                        Years
                      </span>
                    </div>
                  </div>
                </div>

                {/* Founder Profile Story */}
                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex flex-wrap items-center gap-3 text-xs tracking-[0.14em] uppercase text-[#EAD097]">
                    <span>Lead Artist Spotlight</span>
                    <span aria-hidden="true">·</span>
                    <span>{founder.role}</span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#FCF9F4] mt-3 leading-tight">
                    {founder.name}
                  </h3>

                  <p className="mt-4 font-display text-xl sm:text-2xl text-[#EAD097]/95 italic leading-relaxed max-w-xl">
                    “True bridal artistry enhances the grace you already carry—it never hides it.”
                  </p>

                  <p className="mt-4 text-sm sm:text-base text-[#F3E9DC]/85 leading-relaxed max-w-xl">
                    {founder.bio}
                  </p>

                  <div className="mt-6 pt-6 border-t border-[#EAD097]/20 flex flex-wrap items-center justify-between gap-5">
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#F3E9DC]/88">
                      <div>
                        <CountUpNumber
                          target={1400}
                          suffix="+"
                          formatWithCommas
                          durationMs={1450}
                          className="block font-display text-xl text-[#EAD097]"
                        />
                        <span className="text-xs text-[#F3E9DC]/72">Brides Styled</span>
                      </div>
                      <div>
                        <span className="block font-display text-xl text-[#EAD097]">Specialty</span>
                        <span className="text-xs text-[#F3E9DC]/72">{founder.specialty}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleBook(founderMedia.bookingService)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#EAD097] text-[#2A060C] text-sm font-semibold hover:bg-[#F5E2B5] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Calendar className="w-4 h-4" />
                      Book with Lakshmi
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Specialist Atelier Cards with Arched Craft Headers */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
            {specialists.map((person, idx) => {
              const media = ARTIST_MEDIA[person.id];
              return (
                <Reveal key={person.id} delayMs={idx * 70} className="card-layer">
                  <article className="group liquid-glass rounded-3xl overflow-hidden h-full flex flex-col justify-between transition-transform duration-500 hover:-translate-y-1.5 border border-[#C69749]/32">
                    <div>
                      <div className="relative pt-5 px-5">
                        <div className="relative aspect-[4/3] rounded-t-[999px] rounded-b-2xl overflow-hidden bg-[#F1E2D5] border border-[#C69749]/35">
                          <SafeImage
                            src={media.image}
                            alt={media.alt}
                            className="w-full h-full object-cover object-center portrait-blend-light transition-transform duration-700 group-hover:scale-105"
                            fallbackTitle={person.name}
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0"
                            style={{
                              background:
                                'radial-gradient(ellipse 94% 94% at 50% 44%, transparent 64%, rgba(241, 226, 213, 0.28) 100%)',
                            }}
                          />
                        </div>
                        {/* Overlapping Monogram Seal */}
                        <div className="absolute -bottom-5 left-9 w-12 h-12 rounded-full bg-gradient-to-br from-[#5C0F1C] to-[#9E2A47] text-[#EAD097] flex items-center justify-center font-display text-lg font-semibold border-2 border-[#FCF9F4] shadow-md">
                          {person.initials}
                        </div>
                        <span className="absolute top-8 right-8 px-2.5 py-1 rounded-full bg-[#2A060C]/82 backdrop-blur-sm text-[11px] font-medium text-[#EAD097] tabular-nums">
                          <CountUpNumber target={parseInt(media.years, 10)} suffix=" Yrs" durationMs={1100} />
                        </span>
                      </div>

                      <div className="px-6 pt-9 pb-5">
                        <h3 className="font-display text-2xl sm:text-[26px] text-[#3E0913] font-semibold leading-snug">
                          {person.name}
                        </h3>
                        <p className="text-xs sm:text-sm font-medium text-[#9E2A47] mt-0.5">
                          {person.role}
                        </p>
                        <p className="mt-3 text-sm text-[#4F252B] leading-relaxed">
                          {person.bio}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-4 border-t border-[#C69749]/22 flex items-center justify-between gap-3">
                      <span className="text-xs text-[#6B3E44] truncate">{person.specialty}</span>
                      <button
                        type="button"
                        onClick={() => handleBook(media.bookingService)}
                        className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#5C0F1C] hover:text-[#9E2A47] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Book
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>

      </section>

      {/* Seasonal Wedding & Festival Offers — vertically feathered alpha mask dissolves horizontal gradient seamlessly into the live cream tapestry */}
      <section
        id="offers"
        className="relative pt-24 sm:pt-28 md:pt-32 pb-24 sm:pb-28 md:pb-32 text-[#FCF9F4] overflow-hidden bg-transparent"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-gradient-to-r from-[#5C0F1C] via-[#7A1626] to-[#4A0B16] offer-band-mask"
        >
          <div className="absolute -inset-[180px] pattern-dark-offers" />
        </div>
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-[#EAD097]">
                <LotusEmblem className="w-7 h-5 text-[#EAD097]" />
                <span className="text-xs tracking-[0.16em] uppercase font-medium">
                  Seasonal Offers
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-5xl text-[#FCF9F4] mt-2 leading-tight">
                Wedding Season &amp; Festival Specials
              </h2>
            </div>
            <p className="text-sm text-[#F3E9DC]/80 max-w-sm leading-relaxed">
              Mention any offer code below when reserving your date, or click to apply it directly
              to your appointment form.
            </p>
          </Reveal>

          <div className="mt-8 sm:mt-10 grid md:grid-cols-3 gap-5 sm:gap-6">
            {SEASONAL_OFFERS.map((offer, idx) => (
              <Reveal key={offer.id} delayMs={idx * 65} className="card-layer">
                <article className="liquid-glass-dark rounded-2xl p-5 sm:p-6 md:p-7 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-display text-2xl text-[#EAD097] font-semibold">
                        {offer.discountLabel}
                      </span>
                      <span className="text-xs text-[#F3E9DC]/70">{offer.period}</span>
                    </div>

                    <h3 className="font-display text-2xl text-[#FCF9F4] mt-3">
                      {offer.title}
                    </h3>

                    <p className="mt-3 text-sm text-[#F3E9DC]/85 leading-relaxed">
                      {offer.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#EAD097]/20 flex items-center justify-between gap-3">
                    <span className="text-xs tracking-wider font-medium text-[#EAD097]">
                      Code: {offer.code}
                    </span>
                    <button
                      type="button"
                      onClick={() => onClaimOffer(offer.serviceMatch, offer.code)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FCF9F4] hover:text-[#EAD097] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Apply Offer
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews — Centered spotlight coverflow with 2-second hold & smooth left slide */}
      <section
        id="reviews"
        className="relative py-16 sm:py-20 md:py-26 bg-transparent overflow-hidden"
      >
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <Reveal className="max-w-3xl mx-auto text-center">
            <p className="text-xs md:text-sm tracking-[0.16em] uppercase text-[#9E2A47] font-medium">
              Customer Reviews
            </p>
            <h2 className="font-display text-3xl md:text-5xl text-[#3E0913] mt-3 leading-tight">
              Kind Words from Our Brides &amp; Regulars
            </h2>
            <div className="mt-6 max-w-sm mx-auto">
              <TempleBorderStrip tone="maroon" />
            </div>
          </Reveal>
        </div>

        <div className="relative z-20 max-w-[1440px] mx-auto review-carousel-vars">
          <ReviewsGlassCarousel />
        </div>
      </section>
    </>
  );
}
