import { SALON_IMAGES } from '../data/salonData';
import { Reveal } from './Reveal';
import { KolamCorner, TempleBorderStrip } from './TraditionalMotifs';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  return (
    <section id="about" className="relative py-16 sm:py-20 md:py-28 bg-transparent overflow-hidden">
      {/* Subtle warm radial background tint (z-0) */}
      <div
        className="pointer-events-none absolute -top-24 right-0 w-[480px] h-[480px] rounded-full opacity-45 blur-3xl z-0"
        style={{ background: 'radial-gradient(circle, #F6DDD0 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Left editorial photography framed with traditional corner motifs */}
          <Reveal direction="left" className="lg:col-span-6 flex card-layer">
            <div className="relative w-full min-h-[320px] sm:min-h-[400px] lg:min-h-[500px] rounded-t-[110px] sm:rounded-t-[140px] rounded-b-2xl overflow-hidden shadow-[0_24px_60px_rgba(92,15,28,0.14)] border border-[#C69749]/35 bg-[#F1E2D5]">
              <SafeImage
                src={SALON_IMAGES.ayurvedicSpa}
                alt="Handcrafted brass bowls containing sandalwood paste, saffron strands, rose petals, fresh hibiscus, and herbal facial oils in a warm cream sanctuary"
                className="w-full h-full object-cover portrait-blend-light transition-transform duration-700 hover:scale-105"
                fallbackTitle="Herbal Beauty Sanctuary"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 92% 94% at 50% 45%, transparent 62%, rgba(241, 226, 213, 0.28) 88%, rgba(235, 214, 196, 0.56) 100%)',
                }}
              />
              <div
                className="z-10 pointer-events-none absolute inset-x-0 bottom-0 px-5 pb-5 pt-20 sm:px-6 sm:pb-6 sm:pt-24 text-[#FCF9F4]"
                style={{
                  background:
                    'linear-gradient(0deg, rgba(42, 6, 12, 0.90) 0%, rgba(56, 9, 18, 0.72) 28%, rgba(74, 13, 24, 0.42) 56%, rgba(88, 18, 30, 0.14) 80%, transparent 100%)',
                }}
              >
                <p className="text-[11px] sm:text-xs tracking-[0.12em] uppercase text-[#EAD097]">
                  House Formulations
                </p>
                <p className="font-display text-lg sm:text-xl mt-1 leading-snug">
                  Freshly ground saffron, sandalwood, hibiscus &amp; cold-pressed rose elixir
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right editorial story */}
          <Reveal direction="right" delayMs={100} className="lg:col-span-6 flex flex-col justify-center">
            <div className="relative">
              <KolamCorner className="w-10 h-10 text-[#C69749]/40 absolute -top-6 -left-3 hidden md:block" />

              <p className="text-xs md:text-sm tracking-[0.16em] uppercase text-[#9E2A47] font-medium">
                About Thamarai
              </p>

              <h2 className="font-display text-3xl md:text-5xl text-[#3E0913] leading-[1.1] mt-3">
                Rooted in South Indian Ritual, Tailored for Modern Grace
              </h2>

              <div className="mt-6 max-w-xs">
                <TempleBorderStrip tone="maroon" />
              </div>

              <p className="mt-6 text-base text-[#4B2329] leading-relaxed">
                Founded in the cultural heart of Mylapore by master bridal artist Lakshmi Narayanan,
                Thamarai honors generations of South Indian feminine beauty care. We believe radiant
                skin and enduring bridal artistry begin with gentle herbal nourishment, unhurried
                hands, and deep respect for every woman’s natural undertone.
              </p>

              <p className="mt-4 text-base text-[#4B2329] leading-relaxed">
                Every appointment takes place in a calm, completely private women-only suite—whether
                you are stepping into a morning Kanchipuram muhurtham, preparing for a family
                festival, or taking an afternoon solely for yourself.
              </p>

              <div className="mt-8 pt-6 border-t border-[#C69749]/30 grid sm:grid-cols-3 gap-6">
                <div>
                  <h3 className="font-display text-xl text-[#5C0F1C] font-semibold">Pure Botanicals</h3>
                  <p className="mt-1 text-sm text-[#5C3137] leading-relaxed">
                    Zero harsh bleaches; freshly blended turmeric, aloe, and rose water.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-xl text-[#5C0F1C] font-semibold">Experienced Team</h3>
                  <p className="mt-1 text-sm text-[#5C3137] leading-relaxed">
                    Dedicated women specialists in bridal makeup, draping, and jadai.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-xl text-[#5C0F1C] font-semibold">Personalised Care</h3>
                  <p className="mt-1 text-sm text-[#5C3137] leading-relaxed">
                    One-on-one consultations matched to your silk saree and lighting.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
