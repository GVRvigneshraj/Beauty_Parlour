import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Crown,
  Flower2,
  Grid,
  Heart,
  Leaf,
  LayoutTemplate,
  Sparkles,
  X,
} from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from '../data/salonData';
import { Reveal } from './Reveal';
import { TempleBorderStrip } from './TraditionalMotifs';
import { SafeImage } from './SafeImage';

type GalleryViewMode = 'masonry' | 'albums';

const CATEGORY_ICON: Record<Exclude<GalleryCategory, 'All'>, typeof Crown> = {
  Bridal: Crown,
  'Hair & Flowers': Flower2,
  'Mehendi & Hands': Heart,
  'Saree Draping': Sparkles,
  Rituals: Leaf,
};

const CATEGORY_BADGE_LABEL: Record<Exclude<GalleryCategory, 'All'>, string> = {
  Bridal: 'Bridal Looks',
  'Hair & Flowers': 'Hair & Jasmine',
  'Mehendi & Hands': 'Lotus Mehendi',
  'Saree Draping': 'Silk Draping',
  Rituals: 'Herbal Rituals',
};

interface ScrapbookTile {
  id: string;
  item: GalleryItem;
  aspectClass: string;
  showInlineLabel?: boolean;
  labelText?: string;
}

/**
 * Splits items organically into a staggered 2-column scrapbook flow
 * directly matching the reference template:
 * Left col: compact landscape photo -> inline rounded parchment pill label -> tall portrait -> tall portrait
 * Right col: compact landscape photo -> tall portrait -> tall portrait -> compact accent
 */
function buildColumnOrder(items: GalleryItem[]): { left: ScrapbookTile[]; right: ScrapbookTile[] } {
  const aspectCycleLeft = ['aspect-[4/3]', 'aspect-[3/4]', 'aspect-[4/5]', 'aspect-[4/3]'];
  const aspectCycleRight = ['aspect-[4/3]', 'aspect-[4/5]', 'aspect-[3/4]', 'aspect-[4/3]'];

  const left: ScrapbookTile[] = [];
  const right: ScrapbookTile[] = [];

  items.forEach((item, idx) => {
    if (idx % 2 === 0) {
      const colPos = left.length;
      left.push({
        id: item.id,
        item,
        aspectClass: aspectCycleLeft[colPos % aspectCycleLeft.length],
        showInlineLabel: colPos === 0,
        labelText: CATEGORY_BADGE_LABEL[item.category],
      });
    } else {
      const colPos = right.length;
      right.push({
        id: item.id,
        item,
        aspectClass: aspectCycleRight[colPos % aspectCycleRight.length],
        showInlineLabel: colPos === 1,
        labelText: CATEGORY_BADGE_LABEL[item.category],
      });
    }
  });

  return { left, right };
}

export function GallerySection() {
  const [category, setCategory] = useState<GalleryCategory>('All');
  const [viewMode, setViewMode] = useState<GalleryViewMode>('masonry');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(
    () =>
      category === 'All'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === category),
    [category]
  );

  const { left, right } = useMemo(() => buildColumnOrder(visibleItems), [visibleItems]);

  const openItemById = (itemId: string) => {
    const idx = visibleItems.findIndex((entry) => entry.id === itemId);
    if (idx >= 0) setLightboxIndex(idx);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  const activeItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  const renderTileCard = (tile: ScrapbookTile, animDelay: number) => {
    const Icon = CATEGORY_ICON[tile.item.category];
    return (
      <div key={tile.id} className="space-y-3 sm:space-y-3.5">
        <Reveal direction="zoom" delayMs={animDelay} className="card-layer">
          <button
            type="button"
            onClick={() => openItemById(tile.id)}
            aria-label={`View gallery photo: ${tile.item.title}`}
            className="group relative w-full text-left rounded-[22px] sm:rounded-[26px] overflow-hidden bg-[#2A060C] shadow-[0_14px_34px_rgba(62,9,19,0.14)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C69749] block"
          >
            <div className={`w-full ${tile.aspectClass} overflow-hidden`}>
              <SafeImage
                src={tile.item.image}
                alt={tile.item.caption}
                className={`w-full h-full object-cover ${tile.item.imageClass ?? 'object-center'} transition-transform duration-700 ease-out group-hover:scale-105`}
                fallbackTitle={tile.item.title}
              />
            </div>

            {/* Pure photography matching the reference lookbook; editorial title glides in on hover/focus */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3 sm:p-4 bg-gradient-to-t from-[#2A060C]/88 via-[#2A060C]/35 to-transparent text-[#FCF9F4] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300">
              <p className="font-display text-base sm:text-xl leading-snug">{tile.item.title}</p>
              <p className="hidden sm:block text-xs text-[#F3E9DC]/85 mt-0.5 line-clamp-1">
                {tile.item.caption}
              </p>
            </div>
          </button>
        </Reveal>

        {/* Inline parchment category pill tucked cleanly between photos (matching reference template) */}
        {tile.showInlineLabel && tile.labelText && (
          <button
            type="button"
            onClick={() => setCategory(tile.item.category)}
            className="w-full inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#C69749]/38 bg-[#F4E9DA]/85 hover:bg-[#EFE0CB] text-[#4E232A] text-xs sm:text-sm font-display italic tracking-wide shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] transition-colors cursor-pointer"
          >
            <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#9E2A47] shrink-0" />
            <span className="truncate">{tile.labelText}</span>
          </button>
        )}
      </div>
    );
  };

  return (
    <section
      id="gallery"
      className="relative py-16 sm:py-20 md:py-26 overflow-hidden bg-transparent"
    >
      <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Section Heading + View Switcher */}
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <div className="max-w-xl">
            <p className="text-xs md:text-sm tracking-[0.16em] uppercase text-[#9E2A47] font-medium">
              Beauty Gallery
            </p>
            <h2 className="font-display text-3xl md:text-5xl text-[#3E0913] mt-2.5 leading-tight">
              Moments of Silk, Jasmine &amp; Radiance
            </h2>
          </div>

          <div className="inline-flex items-center p-1 rounded-full border border-[#C69749]/35 bg-[#FCF9F4]/80 backdrop-blur-sm self-start sm:self-auto shadow-sm">
            <button
              type="button"
              onClick={() => setViewMode('masonry')}
              aria-pressed={viewMode === 'masonry'}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                viewMode === 'masonry'
                  ? 'bg-[#5C0F1C] text-[#FCF9F4] shadow-sm'
                  : 'text-[#5C3137] hover:text-[#5C0F1C]'
              }`}
            >
              <LayoutTemplate className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              Lookbook
            </button>
            <button
              type="button"
              onClick={() => setViewMode('albums')}
              aria-pressed={viewMode === 'albums'}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                viewMode === 'albums'
                  ? 'bg-[#5C0F1C] text-[#FCF9F4] shadow-sm'
                  : 'text-[#5C3137] hover:text-[#5C0F1C]'
              }`}
            >
              <Grid className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              Grid
            </button>
          </div>
        </Reveal>

        {/* All Categories cleanly visible & tappable on mobile (2-col grid -> flex wrap on desktop) */}
        <div
          className="mt-6 grid grid-cols-2 sm:flex sm:flex-wrap gap-2 sm:gap-2.5"
          role="group"
          aria-label="Gallery category filter"
        >
          {GALLERY_CATEGORIES.map((cat) => {
            const count =
              cat === 'All'
                ? GALLERY_ITEMS.length
                : GALLERY_ITEMS.filter((item) => item.category === cat).length;
            const isActive = category === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`inline-flex items-center justify-between sm:justify-center gap-2 px-3.5 py-2.5 sm:py-2 text-xs sm:text-sm font-medium rounded-full transition-all cursor-pointer min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C69749] ${
                  isActive
                    ? 'bg-[#5C0F1C] text-[#FCF9F4] shadow-sm'
                    : 'text-[#4F252B] hover:text-[#5C0F1C] border border-[#C69749]/35 bg-[#FCF9F4]/72 hover:bg-[#FCF9F4]'
                }`}
              >
                <span className="truncate">{cat}</span>
                <span
                  className={`text-[11px] tabular-nums shrink-0 ${
                    isActive ? 'text-[#EAD097]' : 'text-[#8C5B61]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-6">
          <TempleBorderStrip tone="maroon" />
        </div>

        {/* STAGGERED 2-COLUMN LOOKBOOK / SCRAPBOOK GALLERY (matches user's reference template on mobile, tablet & desktop!) */}
        {viewMode === 'masonry' ? (
          <div className="mt-8 sm:mt-10 grid grid-cols-2 gap-3.5 sm:gap-6 lg:gap-7 items-start">
            {/* Left Staggered Column */}
            <div className="space-y-4 sm:space-y-6 lg:space-y-7">
              {left.map((tile, idx) => renderTileCard(tile, idx * 60))}
            </div>

            {/* Right Staggered Column */}
            <div className="space-y-4 sm:space-y-6 lg:space-y-7">
              {right.map((tile, idx) => renderTileCard(tile, idx * 60 + 80))}
            </div>
          </div>
        ) : (
          /* Uniform Responsive Grid View */
          <div className="mt-8 sm:mt-10 grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
            {visibleItems.map((item, idx) => (
              <Reveal key={item.id} direction="zoom" delayMs={Math.min(idx * 50, 220)} className="card-layer">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`View gallery photo: ${item.title}`}
                  className="group relative w-full text-left rounded-[20px] sm:rounded-[24px] overflow-hidden bg-[#2A060C] shadow-[0_14px_34px_rgba(62,9,19,0.14)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C69749]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <SafeImage
                      src={item.image}
                      alt={item.caption}
                      className={`w-full h-full object-cover ${item.imageClass ?? 'object-center'} transition-transform duration-700 group-hover:scale-105`}
                      fallbackTitle={item.title}
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3 sm:p-4 bg-gradient-to-t from-[#2A060C]/92 via-[#2A060C]/45 to-transparent text-[#FCF9F4]">
                    <span className="text-[11px] text-[#EAD097]">{item.category}</span>
                    <h3 className="font-display text-base sm:text-xl mt-0.5 leading-snug">{item.title}</h3>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D0408]/88 backdrop-blur-md p-4 md:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-2xl overflow-hidden bg-[#FAF5EE] text-[#2A1015] shadow-2xl grid md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="md:col-span-7 bg-[#2A060C] relative min-h-[280px] md:min-h-[460px]">
              <SafeImage
                src={activeItem.image}
                alt={activeItem.caption}
                className={`w-full h-full object-cover ${activeItem.imageClass ?? 'object-center'}`}
                fallbackTitle={activeItem.title}
              />
            </div>

            <div className="md:col-span-5 p-6 md:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="text-xs tracking-[0.14em] uppercase text-[#9E2A47] font-medium">
                    {activeItem.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(null)}
                    aria-label="Close gallery preview"
                    className="w-9 h-9 rounded-full border border-[#C69749]/35 flex items-center justify-center text-[#3E0913] hover:bg-[#5C0F1C] hover:text-[#FCF9F4] transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <h3 className="font-display text-3xl text-[#3E0913] mt-3 leading-tight">
                  {activeItem.title}
                </h3>
                <p className="mt-3 text-sm font-medium text-[#5C0F1C]">
                  {activeItem.caption}
                </p>
                <p className="mt-3 text-sm text-[#4F252B] leading-relaxed">
                  {activeItem.detail}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#C69749]/25 flex items-center justify-between">
                <span className="text-xs text-[#6B3E44] tabular-nums">
                  {lightboxIndex + 1} / {visibleItems.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex - 1 + visibleItems.length) % visibleItems.length)
                    }
                    aria-label="Previous gallery image"
                    className="w-10 h-10 rounded-full border border-[#C69749]/40 flex items-center justify-center text-[#3E0913] hover:bg-[#5C0F1C] hover:text-[#FCF9F4] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % visibleItems.length)}
                    aria-label="Next gallery image"
                    className="w-10 h-10 rounded-full border border-[#C69749]/40 flex items-center justify-center text-[#3E0913] hover:bg-[#5C0F1C] hover:text-[#FCF9F4] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
