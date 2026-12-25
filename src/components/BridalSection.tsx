import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { Calendar, MoveHorizontal } from 'lucide-react';
import { BRIDAL_LOOKS, SALON_IMAGES } from '../data/salonData';
import { Reveal } from './Reveal';
import { TempleBorderStrip } from './TraditionalMotifs';
import { SafeImage } from './SafeImage';

interface BridalSectionProps {
  onBookBridal: (lookTitle: string) => void;
}

export function BridalSection({ onBookBridal }: BridalSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(BRIDAL_LOOKS[0].id);
  const [sliderPos, setSliderPos] = useState<number>(54);

  const currentLook = BRIDAL_LOOKS.find((look) => look.id === selectedId) ?? BRIDAL_LOOKS[0];

  const stripRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startScrollLeft: number;
    moved: boolean;
  }>({ active: false, startX: 0, startScrollLeft: 0, moved: false });
  const [isDragging, setIsDragging] = useState(false);

  const [indicator, setIndicator] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  const [scrollState, setScrollState] = useState({
    progress: 0,
    thumbRatio: 1,
  });

  const updateIndicator = useCallback(() => {
    const activeBtn = tabRefs.current[currentLook.id];
    if (!activeBtn) return;
    setIndicator({
      left: activeBtn.offsetLeft,
      width: activeBtn.offsetWidth,
      ready: true,
    });
  }, [currentLook.id]);

  const updateScrollState = useCallback(() => {
    const el = stripRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const thumbRatio = el.scrollWidth > 0 ? Math.min(1, el.clientWidth / el.scrollWidth) : 1;
    setScrollState({
      progress: maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollLeft / maxScroll)) : 0,
      thumbRatio,
    });
  }, []);

  useEffect(() => {
    updateIndicator();
    updateScrollState();
    const el = stripRef.current;
    if (!el) return;

    const onResize = () => {
      updateIndicator();
      updateScrollState();
    };

    window.addEventListener('resize', onResize, { passive: true });
    let ro: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(onResize);
      ro.observe(el);
    }
    return () => {
      window.removeEventListener('resize', onResize);
      ro?.disconnect();
    };
  }, [updateIndicator, updateScrollState]);

  const handleSelectLook = (id: string) => {
    if (dragRef.current.moved) return;
    setSelectedId(id);
    const btn = tabRefs.current[id];
    const container = stripRef.current;
    if (btn && container && container.scrollWidth > container.clientWidth) {
      const targetLeft = btn.offsetLeft - (container.clientWidth - btn.offsetWidth) / 2;
      container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const el = stripRef.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || !stripRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 5) {
      dragRef.current.moved = true;
    }
    stripRef.current.scrollLeft = dragRef.current.startScrollLeft - dx;
  };

  const endDrag = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setIsDragging(false);
    window.setTimeout(() => {
      dragRef.current.moved = false;
    }, 0);
  };

  const thumbPct = Math.max(24, scrollState.thumbRatio * 100);
  const thumbTranslatePct = thumbPct > 0 ? (scrollState.progress * (100 - thumbPct)) / (thumbPct / 100) : 0;

  return (
    <section
      id="bridal"
      className="relative pt-14 sm:pt-20 md:pt-24 pb-0 bg-gradient-to-b from-[#3E0913] via-[#5C0F1C] to-[#2A060C] text-[#FCF9F4] overflow-hidden"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -inset-[160px] pattern-dark-bridal" />
      </div>
      {/* Subtle radial glow behind bridal portrait (z-0) */}
      <div
        className="pointer-events-none absolute top-1/4 -right-24 w-[520px] h-[520px] rounded-full opacity-25 blur-3xl z-0"
        style={{ background: 'radial-gradient(circle, #D9B467 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pb-16 sm:pb-20 md:pb-24">
        <Reveal className="max-w-3xl">
          <p className="text-xs md:text-sm tracking-[0.16em] uppercase text-[#EAD097] font-medium">
            Bridal Collection
          </p>
          <h2 className="font-display text-3xl md:text-5xl text-[#FCF9F4] mt-3 leading-tight">
            South Indian Bridal Transformations
          </h2>
          <p className="mt-4 text-base text-[#F3E9DC]/85 leading-relaxed max-w-2xl">
            Every Kanchipuram saree, antique oddiyanam, and fresh jasmine garland calls for its own
            harmony of shade and structure. Explore our signature ceremony looks.
          </p>
          <div className="mt-6 max-w-sm">
            <TempleBorderStrip tone="gold" />
          </div>
        </Reveal>

        {/* Buttonless sliding Bridal look selector rail — native touch swipe + mouse drag + gliding gold capsule */}
        <div className="mt-8 sm:mt-10 flex flex-col items-start">
          <div
            ref={stripRef}
            onScroll={updateScrollState}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onPointerLeave={endDrag}
            role="tablist"
            aria-label="Bridal looks"
            className={`service-scroll-strip w-[calc(100%+2rem)] -mx-4 px-4 sm:w-full sm:max-w-full sm:mx-0 sm:px-0 overflow-x-auto overflow-y-hidden py-1.5 select-none ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab lg:cursor-default'
            }`}
          >
            <div className="relative inline-flex flex-nowrap items-center gap-1 p-1.5 rounded-full bg-[#2A060C]/68 border border-[#EAD097]/32 shadow-[0_14px_34px_rgba(18,2,6,0.42),inset_0_1px_0_rgba(255,245,224,0.18)]">
              {/* Smooth sliding active gold pill */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1.5 bottom-1.5 left-0 rounded-full bg-[#EAD097] shadow-[0_6px_20px_rgba(234,208,151,0.34)] transition-[transform,width,opacity] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: `translate3d(${indicator.left}px, 0, 0)`,
                  width: `${indicator.width}px`,
                  opacity: indicator.ready ? 1 : 0,
                }}
              />

              {BRIDAL_LOOKS.map((look) => {
                const active = look.id === currentLook.id;
                return (
                  <button
                    key={look.id}
                    ref={(node) => {
                      tabRefs.current[look.id] = node;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectLook(look.id)}
                    className={`relative z-10 px-4 py-2 text-sm font-medium rounded-full transition-colors duration-250 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAD097] ${
                      active
                        ? 'text-[#2A060C] font-semibold'
                        : 'text-[#F3E9DC]/90 hover:text-[#EAD097]'
                    }`}
                  >
                    {look.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Subtle mobile/tablet slide progress rail when bridal tabs overflow */}
          {scrollState.thumbRatio < 0.99 && (
            <div
              className="mt-2 self-center sm:self-start sm:ml-2 w-28 h-1 rounded-full bg-[#EAD097]/22 overflow-hidden"
              aria-hidden="true"
            >
              <div
                className="h-full rounded-full bg-[#EAD097]/90 transition-transform duration-150 ease-out"
                style={{
                  width: `${thumbPct}%`,
                  transform: `translateX(${thumbTranslatePct}%)`,
                }}
              />
            </div>
          )}
        </div>

        {/* Active Bridal Look Showcase (z-20) */}
        <div className="mt-8 sm:mt-10 grid lg:grid-cols-12 gap-8 lg:gap-14 items-stretch">
          <Reveal direction="left" className="lg:col-span-6 flex card-layer">
            <div className="relative w-full aspect-[4/5] max-h-[540px] rounded-t-[100px] sm:rounded-t-[130px] rounded-b-2xl overflow-hidden border border-[#EAD097]/35 shadow-[0_24px_60px_rgba(0,0,0,0.42)] bg-[#2A060C]">
              <SafeImage
                key={currentLook.id}
                src={currentLook.image}
                alt={currentLook.imageAlt}
                className={`w-full h-full object-cover portrait-blend-dark ${currentLook.objectPosition} transition-transform duration-700 hover:scale-105`}
                fallbackTitle={currentLook.title}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(0deg, rgba(42, 6, 12, 0.62) 0%, rgba(42, 6, 12, 0.22) 22%, transparent 48%)',
                }}
              />
            </div>
          </Reveal>

          <Reveal direction="right" className="lg:col-span-6 flex flex-col justify-between card-layer">
            <div className="liquid-glass-dark rounded-2xl p-5 sm:p-7 md:p-9 h-full flex flex-col justify-between">
              <div>
                <p className="text-xs tracking-[0.14em] uppercase text-[#EAD097]">
                  {currentLook.occasion}
                </p>
                <h3 className="font-display text-3xl md:text-4xl text-[#FCF9F4] mt-2">
                  {currentLook.title}
                </h3>
                <p className="mt-4 text-base text-[#F3E9DC]/88 leading-relaxed">
                  {currentLook.description}
                </p>

                <dl className="mt-7 divide-y divide-[#EAD097]/20 text-sm">
                  <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-[#EAD097]/85">Saree Pairing</dt>
                    <dd className="text-[#FCF9F4] font-medium sm:text-right">{currentLook.sareePairing}</dd>
                  </div>
                  <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-[#EAD097]/85">Floral Styling</dt>
                    <dd className="text-[#FCF9F4] font-medium sm:text-right">{currentLook.floralAccent}</dd>
                  </div>
                  <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-[#EAD097]/85">Preparation Time</dt>
                    <dd className="text-[#FCF9F4] font-medium tabular-nums sm:text-right">{currentLook.prepTime}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 pt-6 border-t border-[#EAD097]/20 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#F3E9DC]/75">
                  Includes complimentary saree-colour &amp; jewellery consultation
                </p>
                <button
                  type="button"
                  onClick={() => onBookBridal('Bridal Makeup')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#EAD097] text-[#2A060C] text-sm font-semibold hover:bg-[#F5E2B5] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCF9F4]"
                >
                  <Calendar className="w-4 h-4" />
                  Book Bridal Consultation
                </button>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Interactive Bridal Finish Comparison Slider */}
        <Reveal className="mt-16 pt-14 border-t border-[#EAD097]/20">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs tracking-[0.14em] uppercase text-[#EAD097]">
                Artistry Finish Preview
              </p>
              <h3 className="font-display text-2xl md:text-3xl text-[#FCF9F4] mt-2">
                Compare Natural Prep &amp; Full Muhurtham Finish
              </h3>
              <p className="mt-3 text-sm md:text-base text-[#F3E9DC]/82 leading-relaxed">
                Slide across the portrait to preview how we deepen warm golden luminosity, enhance
                silk contrast, and refine editorial definition without masking your natural skin.
              </p>
              <div className="mt-5 flex items-center gap-6 text-xs text-[#EAD097]">
                <span>Left: Soft Daylight Prep</span>
                <span aria-hidden="true">·</span>
                <span>Right: Full Bridal Radiance</span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-[#EAD097]/35 shadow-2xl select-none bg-[#2A060C]">
                {/* Right base: Full Muhurtham Bridal Finish */}
                <img
                  src={SALON_IMAGES.heroBride}
                  alt="Full warm South Indian bridal finish preview"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover object-[72%_20%]"
                />

                {/* Left overlay: Soft Natural Prep toning */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <img
                    src={SALON_IMAGES.heroBride}
                    alt="Soft natural prep finish preview"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[72%_20%] brightness-[0.98] saturate-[0.58] contrast-[0.92]"
                  />
                </div>

                {/* Vertical divider & handle */}
                <div
                  className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#EAD097]"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="w-10 h-10 -ml-5 rounded-full bg-[#EAD097] text-[#2A060C] shadow-lg flex items-center justify-center absolute top-1/2 -translate-y-1/2">
                    <MoveHorizontal className="w-5 h-5" />
                  </div>
                </div>

                {/* Accessible range control */}
                <label htmlFor="bridal-finish-slider" className="sr-only">
                  Adjust bridal finish comparison slider
                </label>
                <input
                  id="bridal-finish-slider"
                  type="range"
                  min={10}
                  max={90}
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  className="comparison-range absolute inset-0 w-full h-full z-10 m-0"
                />

                <div className="pointer-events-none absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#2A060C]/70 text-[11px] text-[#FAF5EE] backdrop-blur-sm">
                  Soft Prep
                </div>
                <div className="pointer-events-none absolute bottom-3 right-3 px-3 py-1 rounded-full bg-[#2A060C]/70 text-[11px] text-[#EAD097] backdrop-blur-sm">
                  Bridal Finish
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Smooth silk-dye color merge bridge back to warm ivory Gallery section */}
      <div
        className="relative z-10 h-20 md:h-28 w-full pointer-events-none bridge-bridal-to-cream"
        aria-hidden="true"
      />
    </section>
  );
}
