import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { LotusEmblem } from './TraditionalMotifs';

const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Bridal', href: '#bridal', id: 'bridal' },
  { label: 'Gallery', href: '#gallery', id: 'gallery' },
  { label: 'Packages', href: '#packages', id: 'packages' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

interface NavbarProps {
  onBookClick: () => void;
}

export function Navbar({ onBookClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y < 160) {
        setActiveId('home');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 160) {
          setActiveId('home');
          return;
        }
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id: string) => {
    setActiveId(id);
    setMenuOpen(false);
  };

  const handleMobileBook = () => {
    setMenuOpen(false);
    onBookClick();
  };

  const isSolid = scrolled || menuOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isSolid
          ? 'liquid-glass-nav text-[#2A1015]'
          : 'bg-transparent border-transparent shadow-none backdrop-blur-none text-[#FCF9F4] [text-shadow:0_2px_10px_rgba(24,3,7,0.48)]'
      }`}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 h-16 sm:h-[68px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Company logo mark + brand name */}
        <a
          href="#home"
          onClick={() => handleLinkClick('home')}
          className="inline-flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C69749] rounded-full pr-1"
        >
          <span
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
              isSolid
                ? 'bg-[#5C0F1C] text-[#EAD097] border border-[#C69749]/55 shadow-[0_4px_14px_rgba(92,15,28,0.22),inset_0_1px_0_rgba(255,245,220,0.3)]'
                : 'bg-[#2A060C]/45 text-[#EAD097] border border-[#EAD097]/55 backdrop-blur-md shadow-[0_4px_14px_rgba(0,0,0,0.28)]'
            }`}
          >
            <LotusEmblem className="w-6 h-4 sm:w-[26px] sm:h-[18px] transition-transform duration-300 group-hover:scale-105" />
          </span>
          <span className="font-display text-[23px] sm:text-[26px] md:text-[28px] font-semibold tracking-wide leading-none">
            {SALON_INFO.name}
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links with active underline */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.id)}
                className={`relative whitespace-nowrap shrink-0 py-1.5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C69749] ${
                  isSolid
                    ? isActive
                      ? 'text-[#5C0F1C] font-semibold'
                      : 'text-[#4C1E26]/85 hover:text-[#7A1626]'
                    : isActive
                      ? 'text-[#EAD097] font-semibold'
                      : 'text-[#FAF5EE]/95 hover:text-[#EAD097]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[1.5px] rounded-full transition-transform duration-300 origin-center ${
                    isSolid ? 'bg-[#7A1626]' : 'bg-[#EAD097]'
                  } ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer [text-shadow:none] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C69749] ${
              isSolid
                ? 'bg-[#5C0F1C] text-[#FCF9F4] hover:bg-[#7A1626] shadow-[0_6px_20px_rgba(92,15,28,0.2)]'
                : 'bg-[#EAD097] text-[#2A060C] hover:bg-[#F3DFB4] shadow-[0_6px_20px_rgba(0,0,0,0.26)]'
            }`}
          >
            Book Appointment
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-current/25 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C69749]"
          >
            <Menu
              className={`w-5 h-5 absolute transition-all duration-300 ${
                menuOpen ? 'opacity-0 rotate-90 scale-75' : 'opacity-100 rotate-0 scale-100'
              }`}
            />
            <X
              className={`w-5 h-5 absolute transition-all duration-300 ${
                menuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-75'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Smooth animated mobile navigation drawer (grid-row height + opacity + staggered items) */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!menuOpen}
        className={`lg:hidden grid transition-[grid-template-rows,opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          menuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none'
        }`}
      >
        <div className="overflow-hidden">
          <nav
            aria-label="Mobile navigation"
            className="liquid-glass-drawer text-[#2A1015] px-5 py-4"
          >
            <div className="flex flex-col divide-y divide-[#C69749]/15">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={() => handleLinkClick(link.id)}
                    style={{
                      transitionDelay: menuOpen ? `${idx * 35}ms` : '0ms',
                    }}
                    className={`py-3 text-base font-medium transition-all duration-300 flex items-center justify-between ${
                      menuOpen ? 'translate-x-0 opacity-100' : '-translate-x-3 opacity-0'
                    } ${isActive ? 'text-[#7A1626] font-semibold' : 'text-[#3E0913] hover:text-[#7A1626]'}`}
                  >
                    <span>{link.label}</span>
                    <span
                      aria-hidden="true"
                      className={`text-sm transition-transform duration-300 ${
                        isActive ? 'text-[#7A1626] translate-x-0.5' : 'text-[#C69749]'
                      }`}
                    >
                      →
                    </span>
                  </a>
                );
              })}
            </div>
            <button
              type="button"
              tabIndex={menuOpen ? 0 : -1}
              onClick={handleMobileBook}
              className={`mt-4 w-full py-3.5 px-6 rounded-full bg-[#5C0F1C] text-[#FCF9F4] text-sm font-semibold hover:bg-[#7A1626] transition-all duration-300 cursor-pointer ${
                menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
              }`}
            >
              Book Appointment
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
