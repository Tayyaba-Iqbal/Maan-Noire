import type { PerfumeItem } from '../data/perfumes';
import { useReveal } from '../hooks/useReveal';

interface PerfumeShowcaseProps {
  perfume: PerfumeItem;
  isLast: boolean;
  notesDisclaimer: string;
}

export function PerfumeShowcase({
  perfume,
  isLast,
  notesDisclaimer,
}: PerfumeShowcaseProps) {
  const imageReveal = useReveal(0.06);
  const textReveal = useReveal(0.06);

  const isImageLeft = perfume.layout === 'image-left';

  return (
    <article id={perfume.id} className="relative py-12 sm:py-20 lg:py-24">
      <div className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-20">
        {/* Product Photograph */}
        <div
          ref={imageReveal.ref}
          className={`lg:col-span-6 ${
            isImageLeft ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <div
            className={`reveal-image group relative mx-auto aspect-[4/5] w-full max-w-[360px] overflow-hidden border border-[#383838]/50 bg-[#101010] shadow-[0_30px_90px_-30px_rgba(0,0,0,0.95)] sm:max-w-[440px] lg:max-w-[540px] ${
              imageReveal.isVisible ? 'reveal-visible' : ''
            }`}
          >
            <img
              src={perfume.image}
              alt={perfume.imageAlt}
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.025]"
            />
            {/* Delicate studio rim vignette */}
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#D1D1D1]/10" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#080808]/60 to-transparent" />

            {/* Minimal index corner stamp */}
            <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2.5 sm:top-5 sm:left-5">
              <span className="text-[10px] font-light tracking-[0.3em] text-[#D1D1D1]/80">
                {perfume.indexLabel}
              </span>
              <span className="h-px w-6 bg-[#D1D1D1]/40" />
            </div>
          </div>
        </div>

        {/* Editorial Details */}
        <div
          ref={textReveal.ref}
          className={`lg:col-span-6 ${
            isImageLeft ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          <div
            className={`reveal-base mx-auto max-w-xl ${
              textReveal.isVisible ? 'reveal-visible' : ''
            }`}
          >
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="text-[10px] font-normal tracking-[0.28em] text-[#777777] sm:tracking-[0.34em]">
                {perfume.indexLabel} / 04
              </span>
              <span className="h-px w-6 bg-[#383838] sm:w-8" />
              <span className="text-[10px] font-light uppercase tracking-[0.26em] text-[#D1D1D1] sm:tracking-[0.32em]">
                MAAN NOIRE
              </span>
            </div>

            <h3 className="mt-4 font-editorial text-[clamp(1.9rem,5vw,3.4rem)] font-light uppercase leading-[1.08] tracking-[0.12em] text-[#FFFFFF] sm:mt-5 sm:tracking-[0.16em]">
              {perfume.name}
            </h3>

            {perfume.inspiredBy && (
              <p className="mt-3.5 inline-flex flex-wrap items-baseline gap-2 border-l border-[#D1D1D1]/60 pl-3.5 sm:mt-4">
                <span className="text-[10px] font-normal uppercase tracking-[0.24em] text-[#D1D1D1] sm:text-[11px]">
                  Inspired by
                </span>
                <span className="font-editorial text-lg font-normal italic tracking-[0.06em] text-[#FFFFFF] sm:text-xl">
                  {perfume.inspiredBy}
                </span>
              </p>
            )}

            <p className="mt-3 text-[10px] font-normal uppercase leading-5 tracking-[0.22em] text-[#D1D1D1] sm:mt-4 sm:text-[11px] sm:tracking-[0.28em]">
              &ldquo;{perfume.tagline}&rdquo;
            </p>

            <p className="mt-5 text-sm font-light leading-7 tracking-[0.02em] text-[#D1D1D1] sm:mt-7 sm:text-[15px] sm:leading-8">
              {perfume.description}
            </p>

            {/* Fragrance Notes Breakdown */}
            <div className="mt-8 border-t border-[#383838]/70 pt-6 sm:mt-10 sm:pt-8">
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5 sm:mb-6">
                <span className="text-[10px] font-normal uppercase tracking-[0.26em] text-[#FFFFFF] sm:tracking-[0.32em]">
                  Olfactory Architecture
                </span>
                <span className="text-[10px] font-light tracking-[0.1em] text-[#777777] sm:tracking-[0.12em]">
                  {notesDisclaimer}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 min-[480px]:grid-cols-3 min-[480px]:gap-4 sm:gap-5">
                <div className="border-l border-[#383838]/80 pl-4">
                  <span className="block text-[10px] font-normal uppercase tracking-[0.22em] text-[#777777] sm:tracking-[0.26em]">
                    Top Notes
                  </span>
                  <ul className="mt-2 space-y-1 sm:mt-2.5 sm:space-y-1.5">
                    {perfume.notes.top.map((note) => (
                      <li
                        key={note}
                        className="text-xs font-light tracking-[0.05em] text-[#F5F5F5]"
                      >
                        {note}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-l border-[#383838]/80 pl-4">
                  <span className="block text-[10px] font-normal uppercase tracking-[0.22em] text-[#777777] sm:tracking-[0.26em]">
                    Heart Notes
                  </span>
                  <ul className="mt-2 space-y-1 sm:mt-2.5 sm:space-y-1.5">
                    {perfume.notes.heart.map((note) => (
                      <li
                        key={note}
                        className="text-xs font-light tracking-[0.05em] text-[#F5F5F5]"
                      >
                        {note}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-l border-[#383838]/80 pl-4">
                  <span className="block text-[10px] font-normal uppercase tracking-[0.22em] text-[#777777] sm:tracking-[0.26em]">
                    Base Notes
                  </span>
                  <ul className="mt-2 space-y-1 sm:mt-2.5 sm:space-y-1.5">
                    {perfume.notes.base.map((note) => (
                      <li
                        key={note}
                        className="text-xs font-light tracking-[0.05em] text-[#F5F5F5]"
                      >
                        {note}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Fragrance Character */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-2 border-t border-[#383838]/50 pt-5 sm:mt-8">
                <span className="text-[10px] font-normal uppercase tracking-[0.24em] text-[#777777] sm:tracking-[0.28em]">
                  Fragrance Character
                </span>
                <span className="font-editorial text-base font-light italic tracking-[0.08em] text-[#FFFFFF] sm:text-lg sm:tracking-[0.1em]">
                  {perfume.character}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Divider between fragrances */}
      {!isLast && (
        <div className="mt-14 flex items-center justify-center sm:mt-24">
          <div className="h-px w-full max-w-4xl bg-gradient-to-r from-transparent via-[#383838]/80 to-transparent" />
        </div>
      )}
    </article>
  );
}
