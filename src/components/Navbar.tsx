import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_DATA } from '../data/perfumes';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || mobileOpen
          ? 'border-b border-[#383838]/60 bg-[#080808]/95 py-3.5 backdrop-blur-md sm:py-4'
          : 'border-b border-transparent bg-transparent py-4 sm:py-6'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="relative z-50 mx-auto flex max-w-7xl items-center justify-between px-4 min-[380px]:px-6 sm:px-10 lg:px-14"
      >
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center gap-3 transition-opacity duration-300 hover:opacity-85 sm:gap-3.5"
        >
          <img
            src="/images/logo.png"
            alt="MAAN NOIRE emblem"
            className="h-9 w-9 shrink-0 rounded-full object-contain sm:h-11 sm:w-11"
          />
          <span className="font-editorial text-base tracking-[0.22em] text-[#FFFFFF] min-[380px]:text-lg min-[380px]:tracking-[0.28em] sm:text-2xl sm:tracking-[0.34em]">
            {BRAND_DATA.brandName}
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-7 md:flex lg:gap-10">
          {BRAND_DATA.navigation.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="group relative py-1 text-[11px] font-light uppercase tracking-[0.24em] text-[#D1D1D1] transition-colors duration-300 hover:text-[#FFFFFF] lg:tracking-[0.26em]"
              >
                {item.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[#D1D1D1] transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center border border-[#383838]/70 text-[#D1D1D1] transition-colors duration-300 hover:border-[#D1D1D1] hover:text-[#FFFFFF] md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {/* Mobile Full-Screen Drawer */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-40 flex h-[100dvh] flex-col justify-between overflow-y-auto bg-[#080808]/98 px-6 pt-24 pb-10 backdrop-blur-lg transition-all duration-400 sm:px-10 md:hidden ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <ul className="flex flex-col gap-6 sm:gap-8">
          {BRAND_DATA.navigation.map((item, idx) => (
            <li
              key={item.href}
              className="border-b border-[#383838]/40 pb-4 sm:pb-5"
              style={{ transitionDelay: `${idx * 40}ms` }}
            >
              <a
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-baseline justify-between font-editorial text-2xl font-light tracking-[0.18em] text-[#FFFFFF] transition-colors hover:text-[#D1D1D1] sm:text-3xl sm:tracking-[0.2em]"
              >
                <span>{item.label.toUpperCase()}</span>
                <span className="font-body text-[10px] tracking-[0.25em] text-[#777777]">
                  0{idx + 1}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <p className="pt-8 text-[10px] font-light uppercase tracking-[0.26em] text-[#777777]">
          {BRAND_DATA.tagline}
        </p>
      </div>
    </header>
  );
}
