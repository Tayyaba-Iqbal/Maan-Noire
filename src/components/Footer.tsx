import { BRAND_DATA } from '../data/perfumes';

export function Footer() {
  const footerLinks = BRAND_DATA.navigation.filter((item) => item.href !== '#home');

  return (
    <footer className="border-t border-[#383838]/60 bg-[#080808] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 min-[380px]:px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col items-center justify-between gap-8 text-center md:flex-row md:items-start md:gap-10 md:text-left">
          {/* Brand Wordmark & Tagline */}
          <div className="flex flex-col items-center md:items-start">
            <a
              href="#home"
              className="inline-flex items-center gap-3 transition-opacity duration-300 hover:opacity-85 sm:gap-3.5"
            >
              <img
                src="/images/logo.png"
                alt="MAAN NOIRE emblem"
                className="h-10 w-10 shrink-0 rounded-full object-contain sm:h-12 sm:w-12"
              />
              <span className="font-editorial text-xl font-light uppercase tracking-[0.28em] text-[#FFFFFF] sm:text-2xl sm:tracking-[0.34em]">
                {BRAND_DATA.brandName}
              </span>
            </a>
            <p className="mt-3 text-[10px] font-light uppercase tracking-[0.24em] text-[#777777] sm:tracking-[0.3em]">
              {BRAND_DATA.tagline}
            </p>
          </div>

          {/* Anchor Links */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap justify-center gap-x-8 gap-y-3"
          >
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] font-light uppercase tracking-[0.24em] text-[#777777] transition-colors duration-300 hover:text-[#FFFFFF] sm:tracking-[0.26em]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Placeholders */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {BRAND_DATA.contact.channels.map((channel) =>
              channel.href ? (
                <a
                  key={channel.id}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] font-light uppercase tracking-[0.22em] text-[#777777] transition-colors duration-300 hover:text-[#D1D1D1] sm:tracking-[0.25em]"
                >
                  {channel.label}
                </a>
              ) : (
                <a
                  key={channel.id}
                  href="#contact"
                  className="text-[10px] font-light uppercase tracking-[0.22em] text-[#777777] transition-colors duration-300 hover:text-[#D1D1D1] sm:tracking-[0.25em]"
                  title={channel.placeholderValue}
                >
                  {channel.label}
                </a>
              )
            )}
          </div>
        </div>

        <div className="mt-12 border-t border-[#383838]/40 pt-8 text-center md:mt-14 md:flex md:items-center md:justify-between md:text-left">
          <p className="text-[10px] font-light uppercase tracking-[0.22em] text-[#777777] sm:tracking-[0.26em]">
            {BRAND_DATA.copyright}
          </p>
          <p className="mt-2 text-[10px] font-light uppercase tracking-[0.22em] text-[#777777]/70 sm:tracking-[0.26em] md:mt-0">
            Monochrome Luxury Showcase
          </p>
        </div>
      </div>
    </footer>
  );
}
