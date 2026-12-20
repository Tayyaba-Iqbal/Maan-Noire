import { useState } from 'react';
import { ArrowUpRight, Facebook, Instagram, MessageCircle } from 'lucide-react';
import { BRAND_DATA, type ContactPlaceholder } from '../data/perfumes';
import { useReveal } from '../hooks/useReveal';

function ChannelIcon({ id }: { id: ContactPlaceholder['id'] }) {
  if (id === 'instagram') return <Instagram className="h-4 w-4 stroke-[1.35]" />;
  if (id === 'whatsapp') return <MessageCircle className="h-4 w-4 stroke-[1.35]" />;
  return <Facebook className="h-4 w-4 stroke-[1.35]" />;
}

export function Contact() {
  const reveal = useReveal(0.1);
  const [selectedPlaceholder, setSelectedPlaceholder] = useState<string | null>(null);

  return (
    <section
      id="contact"
      className="relative bg-[#080808] py-20 sm:py-28 lg:py-36"
    >
      <div
        ref={reveal.ref}
        className={`reveal-base mx-auto max-w-5xl px-4 min-[380px]:px-6 sm:px-10 lg:px-14 ${
          reveal.isVisible ? 'reveal-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-[10px] font-light uppercase tracking-[0.34em] text-[#777777] sm:tracking-[0.4em]">
            {BRAND_DATA.contact.eyebrow}
          </span>

          <h2 className="mt-4 font-editorial text-[clamp(1.85rem,4.8vw,3.5rem)] font-light uppercase leading-[1.12] tracking-[0.12em] text-[#FFFFFF] sm:mt-5 sm:tracking-[0.18em]">
            {BRAND_DATA.contact.heading}
          </h2>

          <p className="mt-5 text-sm font-light leading-7 tracking-[0.03em] text-[#D1D1D1] sm:mt-6 sm:text-base sm:tracking-[0.04em]">
            {BRAND_DATA.contact.description}
          </p>
        </div>

        {/* Minimalist Monochrome Channel Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {BRAND_DATA.contact.channels.map((channel, index) => {
            const spanClass =
              index === BRAND_DATA.contact.channels.length - 1
                ? 'sm:col-span-2 lg:col-span-1'
                : '';

            const content = (
              <div className="group flex h-full flex-col justify-between border border-[#383838]/70 bg-[#101010] p-6 text-left transition-all duration-500 hover:border-[#D1D1D1]/70 hover:bg-[#191919]/70 sm:p-7 xl:p-8">
                <div>
                  <div className="flex items-center justify-between text-[#D1D1D1]">
                    <span className="inline-flex h-10 w-10 items-center justify-center border border-[#383838] transition-colors duration-300 group-hover:border-[#D1D1D1]">
                      <ChannelIcon id={channel.id} />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#777777] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FFFFFF]" />
                  </div>

                  <h3 className="mt-7 font-editorial text-2xl font-light uppercase tracking-[0.16em] text-[#FFFFFF] sm:mt-8 sm:tracking-[0.18em]">
                    {channel.label}
                  </h3>

                  <p className="mt-2 text-xs font-light tracking-[0.05em] text-[#777777] sm:tracking-[0.06em]">
                    {channel.placeholderValue}
                  </p>
                </div>

                <div className="mt-7 border-t border-[#383838]/60 pt-4 sm:mt-8">
                  <span className="text-[10px] font-normal uppercase tracking-[0.22em] text-[#D1D1D1] transition-colors duration-300 group-hover:text-[#FFFFFF] sm:tracking-[0.26em]">
                    {channel.actionLabel}
                  </span>
                </div>
              </div>
            );

            if (channel.href) {
              return (
                <a
                  key={channel.id}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block ${spanClass}`}
                >
                  {content}
                </a>
              );
            }

            return (
              <button
                key={channel.id}
                type="button"
                onClick={() => setSelectedPlaceholder(channel.label)}
                className={`block w-full cursor-pointer text-left ${spanClass}`}
              >
                {content}
              </button>
            );
          })}
        </div>

        {/* Helpful feedback if a placeholder channel is clicked */}
        {selectedPlaceholder && (
          <p className="mt-8 text-center text-[11px] font-light leading-6 tracking-[0.14em] text-[#777777] sm:tracking-[0.18em]">
            {selectedPlaceholder} is currently a placeholder — update its link in{' '}
            <code className="text-[#D1D1D1]">src/data/perfumes.ts</code> when ready.
          </p>
        )}
      </div>
    </section>
  );
}
