import { useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { BRAND_DATA } from '../data/perfumes';

export function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 1.2) {
        setScrollY(window.scrollY);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const parallaxOffset = Math.min(scrollY * 0.1, 48);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#020303] pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pb-20"
      style={{
        backgroundImage:
          'linear-gradient(180deg, #010302 0%, #040605 44%, #020303 82%, #080808 100%)',
      }}
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 min-[380px]:px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Content */}
          <div className="order-1 text-center lg:col-span-6 lg:text-left">
            <div className="mb-3.5 flex items-center justify-center gap-3 sm:mb-5 sm:gap-4 lg:justify-start">
              <span className="h-px w-8 bg-[#D1D1D1]/70 sm:w-10" />
              <span className="text-[9px] font-light uppercase tracking-[0.32em] text-[#D1D1D1] sm:text-[10px] sm:tracking-[0.38em]">
                {BRAND_DATA.hero.eyebrow}
              </span>
            </div>

            <h1 className="font-editorial text-[clamp(2.25rem,6.5vw,5.25rem)] font-light uppercase leading-[1.04] tracking-[0.12em] text-[#FFFFFF] sm:tracking-[0.16em] lg:tracking-[0.18em]">
              {BRAND_DATA.hero.heading}
            </h1>

            <p className="mt-3 font-editorial text-[clamp(1rem,2.1vw,1.35rem)] font-light italic tracking-[0.1em] text-[#F5F5F5] sm:mt-4 sm:tracking-[0.14em]">
              &ldquo;{BRAND_DATA.hero.tagline}&rdquo;
            </p>

            <p className="mx-auto mt-4 max-w-md text-xs font-light leading-6 tracking-[0.03em] text-[#D1D1D1] sm:mt-5 sm:text-sm sm:leading-7 sm:tracking-[0.04em] lg:mx-0">
              {BRAND_DATA.hero.description}
            </p>

            <div className="mt-6 flex items-center justify-center sm:mt-9 lg:justify-start">
              <a
                href={BRAND_DATA.hero.ctaHref}
                className="group relative inline-flex items-center gap-3 border border-[#D1D1D1]/60 bg-[#020303]/60 px-6 py-3.5 text-[10px] font-normal uppercase tracking-[0.22em] text-[#FFFFFF] backdrop-blur-sm transition-all duration-500 hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#080808] sm:gap-4 sm:px-8 sm:py-4 sm:text-[11px] sm:tracking-[0.28em]"
              >
                <span>{BRAND_DATA.hero.ctaLabel}</span>
                <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Campaign Product Visual */}
          <div className="order-2 flex justify-center lg:col-span-6 lg:justify-end">
            <div
              className="relative aspect-[3/4] h-[min(42svh,340px)] w-auto max-w-full sm:h-[min(48svh,440px)] lg:h-[min(70svh,640px)] xl:h-[min(74svh,680px)]"
              style={{
                transform: `translate3d(0, ${parallaxOffset}px, 0)`,
                maskImage:
                  'radial-gradient(ellipse 65% 70% at 50% 47%, #000 42%, rgba(0, 0, 0, 0.5) 72%, transparent 98%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 65% 70% at 50% 47%, #000 42%, rgba(0, 0, 0, 0.5) 72%, transparent 98%)',
              }}
            >
              <img
                src={BRAND_DATA.hero.image}
                alt={BRAND_DATA.hero.imageAlt}
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <a
        href="#collection"
        aria-label="Scroll to Collection"
        className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2.5 text-[#777777] transition-colors duration-300 hover:text-[#D1D1D1] xl:flex"
      >
        <span className="text-[9px] uppercase tracking-[0.35em]">Scroll</span>
        <span className="h-6 w-px bg-gradient-to-b from-[#D1D1D1]/70 to-transparent" />
      </a>
    </section>
  );
}
