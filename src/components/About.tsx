import { BRAND_DATA } from '../data/perfumes';
import { useReveal } from '../hooks/useReveal';

export function About() {
  const reveal = useReveal(0.1);

  return (
    <section
      id="about"
      className="relative overflow-hidden border-y border-[#383838]/50 bg-[#101010] py-20 sm:py-28 lg:py-40"
    >
      {/* Subtle monochrome ambient spotlight */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(209,209,209,0.045)_0%,transparent_68%)]" />

      <div
        ref={reveal.ref}
        className={`reveal-base relative z-10 mx-auto max-w-4xl px-4 text-center min-[380px]:px-6 sm:px-10 ${
          reveal.isVisible ? 'reveal-visible' : ''
        }`}
      >
        <span className="text-[10px] font-light uppercase tracking-[0.34em] text-[#777777] sm:tracking-[0.4em]">
          {BRAND_DATA.about.eyebrow}
        </span>

        <h2 className="mt-5 font-editorial text-[clamp(1.7rem,4.5vw,3.25rem)] font-light uppercase leading-[1.18] tracking-[0.1em] text-[#FFFFFF] sm:mt-6 sm:tracking-[0.16em]">
          {BRAND_DATA.about.heading}
        </h2>

        <div className="mx-auto my-8 h-8 w-px bg-gradient-to-b from-[#D1D1D1]/70 to-transparent sm:my-10 sm:h-10" />

        <div className="mx-auto max-w-2xl space-y-5 sm:space-y-6">
          {BRAND_DATA.about.paragraphs.map((paragraph, idx) => (
            <p
              key={idx}
              className="text-sm font-light leading-7 tracking-[0.02em] text-[#D1D1D1] sm:text-base sm:leading-9 sm:tracking-[0.03em]"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
