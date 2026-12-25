import { Clock, MapPin, Phone } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { Reveal } from './Reveal';
import { InstagramLogo, WhatsAppLogo } from './SocialLogos';
import { LotusEmblem } from './TraditionalMotifs';

export function ContactFooter() {

  return (
    <>
      <section id="contact" className="relative py-16 sm:py-20 md:py-24 bg-[#2A060C] text-[#FCF9F4] overflow-hidden">
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-stretch">
            <Reveal direction="left" className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-xs md:text-sm tracking-[0.16em] uppercase text-[#EAD097] font-medium">
                  Visit Our Sanctuary
                </p>
                <h2 className="font-display text-3xl md:text-5xl text-[#FCF9F4] mt-3 leading-tight">
                  Contact &amp; Location
                </h2>

                <dl className="mt-8 space-y-6 text-sm md:text-base text-[#F3E9DC]/90">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-[#EAD097] shrink-0 mt-1" />
                    <div>
                      <dt className="text-xs tracking-[0.12em] uppercase text-[#EAD097]/80">Address</dt>
                      <dd className="mt-1">{SALON_INFO.address}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone className="w-5 h-5 text-[#EAD097] shrink-0 mt-1" />
                    <div>
                      <dt className="text-xs tracking-[0.12em] uppercase text-[#EAD097]/80">Phone</dt>
                      <dd className="mt-1 tabular-nums">
                        <a
                          href={`tel:${SALON_INFO.phoneDisplay.replace(/\s/g, '')}`}
                          className="hover:text-[#EAD097] transition-colors"
                        >
                          {SALON_INFO.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Clock className="w-5 h-5 text-[#EAD097] shrink-0 mt-1" />
                    <div>
                      <dt className="text-xs tracking-[0.12em] uppercase text-[#EAD097]/80">Opening Hours</dt>
                      <dd className="mt-1">{SALON_INFO.hoursPrimary}</dd>
                      <dd className="text-sm text-[#F3E9DC]/72 mt-0.5">{SALON_INFO.hoursSecondary}</dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="mt-8 sm:mt-10 flex flex-nowrap items-center gap-2.5 sm:gap-3 w-full max-w-md">
                <a
                  href={`https://wa.me/${SALON_INFO.phoneWhatsApp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-0 inline-flex items-center justify-center gap-2.5 px-3 sm:px-5 py-3 rounded-full bg-[#EAD097] text-[#2A060C] text-xs sm:text-sm font-semibold hover:bg-[#F5E2B5] transition-colors whitespace-nowrap"
                >
                  <WhatsAppLogo className="w-[18px] h-[18px] sm:w-5 sm:h-5 shrink-0" />
                  <span className="sm:hidden">WhatsApp</span>
                  <span className="hidden sm:inline">Chat on WhatsApp</span>
                </a>
                <a
                  href={SALON_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-0 inline-flex items-center justify-center gap-2.5 px-3 sm:px-5 py-3 rounded-full liquid-glass-dark text-[#FCF9F4] text-xs sm:text-sm font-medium hover:text-[#EAD097] transition-colors whitespace-nowrap"
                >
                  <InstagramLogo className="w-[18px] h-[18px] sm:w-5 sm:h-5 shrink-0" />
                  <span className="truncate">{SALON_INFO.instagram}</span>
                </a>
              </div>
            </Reveal>

            {/* Stylized interactive location map card */}
            <Reveal direction="right" className="lg:col-span-6 flex card-layer">
              <div className="relative w-full min-h-[340px] rounded-2xl overflow-hidden border border-[#EAD097]/30 bg-[#3B0A13] p-6 sm:p-8 flex flex-col justify-between">
                {/* Subtle street grid motif */}
                <svg
                  viewBox="0 0 600 380"
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
                  fill="none"
                >
                  <path d="M0 95H600M0 190H600M0 285H600" stroke="#EAD097" strokeWidth="1" />
                  <path d="M120 0V380M260 0V380M430 0V380" stroke="#EAD097" strokeWidth="1" />
                  <path
                    d="M40 340C150 260 220 180 340 160C440 144 510 90 580 40"
                    stroke="#EAD097"
                    strokeWidth="2.5"
                    strokeDasharray="6 6"
                  />
                  <circle cx="300" cy="185" r="46" stroke="#EAD097" strokeWidth="1.2" />
                  <circle cx="300" cy="185" r="10" fill="#EAD097" />
                </svg>

                <div className="relative z-10 flex items-center justify-between gap-4">
                  <span className="text-xs tracking-[0.14em] uppercase text-[#EAD097]">
                    Mylapore · Chennai
                  </span>
                  <span className="text-xs text-[#F3E9DC]/75 tabular-nums">
                    13.0368° N, 80.2676° E
                  </span>
                </div>

                <div className="relative z-10 liquid-glass-dark rounded-2xl p-5 sm:p-6 max-w-md">
                  <p className="font-display text-2xl text-[#FCF9F4]">
                    {SALON_INFO.fullName}
                  </p>
                  <p className="text-sm text-[#F3E9DC]/82 mt-2">
                    Located two minutes from Kapaleeshwarar Temple tank on Luz Church Road, with
                    private parking for bridal families.
                  </p>
                  <a
                    href={SALON_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-[#EAD097] hover:underline"
                  >
                    Open Directions in Maps
                    <MapPin className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Quiet Footer (no back-to-top button inside footer) */}
      <footer className="bg-[#1E0408] text-[#F3E9DC]/75 border-t border-[#EAD097]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-9 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <LotusEmblem className="w-7 h-5 text-[#EAD097]" />
            <span className="font-display text-xl text-[#FCF9F4] tracking-wide">
              {SALON_INFO.fullName}
            </span>
          </div>

          <p className="text-xs text-center sm:text-right">
            © {new Date().getFullYear()} Thamarai Traditional Beauty Parlour. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
