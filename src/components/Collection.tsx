import { BRAND_DATA, PERFUMES } from '../data/perfumes';
import { useReveal } from '../hooks/useReveal';
import { PerfumeShowcase } from './PerfumeShowcase';

export function Collection() {
  const headerReveal = useReveal(0.1);

  return (
    <section
      id="collection"
      className="relative border-t border-[#383838]/40 bg-[#080808] py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 min-[380px]:px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <div
          ref={headerReveal.ref}
          className={`reveal-base mx-auto max-w-3xl text-center ${
            headerReveal.isVisible ? 'reveal-visible' : ''
          }`}
        >
          <span className="text-[10px] font-light uppercase tracking-[0.32em] text-[#777777] sm:tracking-[0.38em]">
            {BRAND_DATA.collectionIntro.eyebrow}
          </span>

          <h2 className="mt-4 font-editorial text-[clamp(2rem,5vw,3.75rem)] font-light uppercase leading-[1.08] tracking-[0.14em] text-[#FFFFFF] sm:tracking-[0.2em]">
            {BRAND_DATA.collectionIntro.heading}
          </h2>

          <div className="mx-auto my-5 flex items-center justify-center gap-4 sm:my-6">
            <span className="h-px w-10 bg-[#383838] sm:w-12" />
            <span className="h-1.5 w-1.5 rotate-45 border border-[#D1D1D1]/70" />
            <span className="h-px w-10 bg-[#383838] sm:w-12" />
          </div>

          <p className="text-[11px] font-light uppercase leading-6 tracking-[0.22em] text-[#D1D1D1] sm:text-sm sm:tracking-[0.32em]">
            {BRAND_DATA.collectionIntro.subheading}
          </p>
        </div>

        {/* Perfume Showcases */}
        <div className="mt-8 sm:mt-14">
          {PERFUMES.map((perfume, idx) => (
            <PerfumeShowcase
              key={perfume.id}
              perfume={perfume}
              isLast={idx === PERFUMES.length - 1}
              notesDisclaimer={BRAND_DATA.collectionIntro.notesDisclaimer}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
