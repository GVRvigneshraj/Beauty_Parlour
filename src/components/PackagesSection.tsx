import { Check } from 'lucide-react';
import { PACKAGES } from '../data/salonData';
import { formatINR } from '../utils/booking';
import { Reveal } from './Reveal';
import { TempleBorderStrip } from './TraditionalMotifs';

interface PackagesSectionProps {
  onSelectPackage: (packageName: string) => void;
}

export function PackagesSection({ onSelectPackage }: PackagesSectionProps) {
  return (
    <section
      id="packages"
      className="relative py-16 sm:py-20 md:py-28 bg-transparent overflow-hidden"
    >
      <div
        className="pointer-events-none absolute bottom-0 left-1/4 w-[600px] h-[360px] rounded-full opacity-35 blur-3xl z-0"
        style={{ background: 'radial-gradient(ellipse, #EFD2C2 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <Reveal className="max-w-3xl mx-auto text-center">
          <p className="text-xs md:text-sm tracking-[0.16em] uppercase text-[#9E2A47] font-medium">
            Curated Packages
          </p>
          <h2 className="font-display text-3xl md:text-5xl text-[#3E0913] mt-3 leading-tight">
            Honest Pricing for Every Celebration
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#54282E] leading-relaxed">
            Whether you need monthly herbal care or complete multi-day wedding preparation, choose
            a thoughtfully bundled package with zero hidden charges.
          </p>
          <div className="mt-6 max-w-sm mx-auto">
            <TempleBorderStrip tone="maroon" />
          </div>
        </Reveal>

        <div className="mt-10 sm:mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
          {PACKAGES.map((pkg, idx) => (
            <Reveal key={pkg.id} delayMs={idx * 65} className="flex card-layer">
              <article
                className={`w-full rounded-2xl p-5 sm:p-6 md:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                  pkg.featured
                    ? 'bg-gradient-to-b from-[#5C0F1C] to-[#3E0913] text-[#FCF9F4] border border-[#EAD097]/50 shadow-[0_22px_50px_rgba(62,9,19,0.28)]'
                    : 'liquid-glass text-[#2A1015]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className={pkg.featured ? 'text-[#EAD097]' : 'text-[#9E2A47]'}>
                      {pkg.featured ? 'Signature Bridal Choice' : pkg.duration}
                    </span>
                    {pkg.featured && (
                      <span className="text-[#F3E9DC]/75">{pkg.duration}</span>
                    )}
                  </div>

                  <h3
                    className={`font-display text-3xl mt-2 font-semibold ${
                      pkg.featured ? 'text-[#FCF9F4]' : 'text-[#3E0913]'
                    }`}
                  >
                    {pkg.name}
                  </h3>
                  <p
                    className={`text-sm mt-1 ${
                      pkg.featured ? 'text-[#F3E9DC]/80' : 'text-[#6B3E44]'
                    }`}
                  >
                    {pkg.subtitle}
                  </p>

                  <div
                    className={`mt-5 pb-5 border-b ${
                      pkg.featured ? 'border-[#EAD097]/25' : 'border-[#C69749]/25'
                    }`}
                  >
                    <span
                      className={`font-display text-4xl font-semibold tabular-nums ${
                        pkg.featured ? 'text-[#EAD097]' : 'text-[#5C0F1C]'
                      }`}
                    >
                      {formatINR(pkg.price)}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-3 text-sm">
                    {pkg.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 leading-snug">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            pkg.featured ? 'text-[#EAD097]' : 'text-[#9A6F26]'
                          }`}
                        />
                        <span className={pkg.featured ? 'text-[#F3E9DC]/92' : 'text-[#4B2329]'}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackage(`${pkg.name} Package`)}
                  className={`mt-8 w-full py-3 px-5 rounded-full text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C69749] ${
                    pkg.featured
                      ? 'bg-[#EAD097] text-[#2A060C] hover:bg-[#F5E2B5]'
                      : 'bg-[#5C0F1C] text-[#FCF9F4] hover:bg-[#7A1626]'
                  }`}
                >
                  Select {pkg.name}
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
