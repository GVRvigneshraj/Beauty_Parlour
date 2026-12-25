import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceCategory,
} from '../data/salonData';
import { filterServices, formatINR } from '../utils/booking';
import { Reveal } from './Reveal';
import { TempleBorderStrip } from './TraditionalMotifs';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All');
  const filtered = filterServices(SERVICES, activeCategory);

  const stripRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Pointer drag state for desktop & touch-like slide move without arrow buttons
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startScrollLeft: number;
    moved: boolean;
  }>({ active: false, startX: 0, startScrollLeft: 0, moved: false });
  const [isDragging, setIsDragging] = useState(false);

  // Sliding active pill geometry inside trackRef
  const [indicator, setIndicator] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  // Mobile horizontal overflow progress rail
  const [scrollState, setScrollState] = useState({
    progress: 0,
    thumbRatio: 1,
  });

  const updateIndicator = useCallback(() => {
    const activeBtn = tabRefs.current[activeCategory];
    if (!activeBtn) return;
    setIndicator({
      left: activeBtn.offsetLeft,
      width: activeBtn.offsetWidth,
      ready: true,
    });
  }, [activeCategory]);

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

  const handleSelectCategory = (category: ServiceCategory) => {
    if (dragRef.current.moved) return;
    setActiveCategory(category);
    const btn = tabRefs.current[category];
    const container = stripRef.current;
    if (btn && container && container.scrollWidth > container.clientWidth) {
      const targetLeft = btn.offsetLeft - (container.clientWidth - btn.offsetWidth) / 2;
      container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
  };

  // Smooth click-and-drag slide support for mouse/pen pointers (native swipe handles touch)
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
    // Reset moved flag after click event bubbles
    window.setTimeout(() => {
      dragRef.current.moved = false;
    }, 0);
  };

  const thumbPct = Math.max(26, scrollState.thumbRatio * 100);
  const thumbTranslatePct = thumbPct > 0 ? (scrollState.progress * (100 - thumbPct)) / (thumbPct / 100) : 0;

  return (
    <section
      id="services"
      className="relative scroll-mt-14 pt-16 sm:pt-20 md:pt-28 pb-0 bg-transparent overflow-hidden"
    >
      {/* Ambient soft peach glow behind cards (z-0) */}
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full opacity-40 blur-3xl z-0"
        style={{ background: 'radial-gradient(ellipse, #EFD2C2 0%, transparent 72%)' }}
        aria-hidden="true"
      />

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pb-16 sm:pb-20 md:pb-24">
        <Reveal className="max-w-3xl mx-auto text-center">
          <p className="text-xs md:text-sm tracking-[0.16em] uppercase text-[#9E2A47] font-medium">
            Our Beauty Services
          </p>
          <h2 className="font-display text-3xl md:text-5xl text-[#3E0913] mt-3 leading-tight">
            Twelve Timeless Services, Crafted with Care
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#54282E] leading-relaxed">
            From classical bridal makeup and jasmine hair braiding to soothing herbal facials and
            traditional mehendi, every service blends authentic technique with calm modern comfort.
          </p>
          <div className="mt-6 max-w-sm mx-auto">
            <TempleBorderStrip tone="maroon" />
          </div>
        </Reveal>

        {/* Buttonless sliding category rail — native touch swipe + mouse drag + gliding active capsule */}
        <div className="mt-8 sm:mt-10 flex flex-col items-center">
          <div
            ref={stripRef}
            onScroll={updateScrollState}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onPointerLeave={endDrag}
            role="tablist"
            aria-label="Service categories"
            className={`service-scroll-strip w-[calc(100%+2rem)] -mx-4 px-4 sm:w-auto sm:max-w-full sm:mx-0 sm:px-0 overflow-x-auto overflow-y-hidden py-1.5 select-none ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab sm:cursor-default'
            }`}
          >
            <div
              ref={trackRef}
              className="relative inline-flex flex-nowrap items-center gap-1 p-1.5 rounded-full service-tab-idle"
            >
              {/* Smooth sliding active pill */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1.5 bottom-1.5 left-0 rounded-full bg-[#5C0F1C] shadow-[0_6px_18px_rgba(92,15,28,0.28)] transition-[transform,width,opacity] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: `translate3d(${indicator.left}px, 0, 0)`,
                  width: `${indicator.width}px`,
                  opacity: indicator.ready ? 1 : 0,
                }}
              />

              {SERVICE_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    ref={(node) => {
                      tabRefs.current[category] = node;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectCategory(category)}
                    className={`relative z-10 px-4 py-2 text-sm font-medium rounded-full transition-colors duration-250 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C69749] ${
                      isActive
                        ? 'text-[#FCF9F4]'
                        : 'text-[#4B2329] hover:text-[#5C0F1C]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Subtle mobile-only slide progress rail when categories overflow */}
          {scrollState.thumbRatio < 0.99 && (
            <div
              className="sm:hidden mt-2 w-24 h-1 rounded-full bg-[#C69749]/22 overflow-hidden"
              aria-hidden="true"
            >
              <div
                className="h-full rounded-full bg-[#7A1626]/80 transition-transform duration-150 ease-out"
                style={{
                  width: `${thumbPct}%`,
                  transform: `translateX(${thumbTranslatePct}%)`,
                }}
              />
            </div>
          )}
        </div>

        {/* Service Cards Grid (strictly z-20 elevated cards with min-w-0 to prevent mobile clipping) */}
        <div className="mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filtered.map((service, index) => (
            <Reveal key={service.id} delayMs={Math.min(index * 45, 240)} className="card-layer min-w-0 w-full">
              <article className="liquid-glass rounded-2xl p-5 sm:p-6 h-full w-full min-w-0 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(92,15,28,0.12)] group">
                <div className="min-w-0">
                  <div className="flex items-baseline justify-between gap-3 pb-3.5 border-b border-[#C69749]/25">
                    <span className="font-display text-base sm:text-lg text-[#9A6F26] lining-nums tabular-nums truncate">
                      {service.number}. {service.category}
                    </span>
                    <span className="text-sm font-semibold text-[#5C0F1C] tabular-nums whitespace-nowrap shrink-0">
                      {formatINR(service.price)}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl text-[#3E0913] font-semibold mt-4 group-hover:text-[#7A1626] transition-colors">
                    {service.name}
                  </h3>

                  <p className="mt-2.5 text-sm text-[#4F252B] leading-relaxed">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#C69749]/15 flex items-center justify-between gap-3 min-w-0">
                  <span className="text-xs text-[#6B3E44] tabular-nums min-w-0 truncate">
                    {service.duration} · {service.highlights}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.name)}
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#7A1626] hover:text-[#3E0913] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C69749] rounded-sm"
                  >
                    Book
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Smooth silk-dye color merge bridge from cream tapestry into deep maroon Bridal Collection */}
      <div
        className="relative z-10 h-20 md:h-28 w-full pointer-events-none bridge-cream-to-bridal"
        aria-hidden="true"
      />
    </section>
  );
}
