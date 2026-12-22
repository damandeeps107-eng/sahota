import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { STUDIO_PROFILE } from '../data/studioData';

interface HeaderProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { href: '#projects', label: 'Projects' },
  { href: '#services', label: 'Services' },
  { href: '#estimator', label: 'Estimator' },
  { href: '#about', label: 'About' },
];

export function Header({ onBookClick }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E3DDD2] bg-[#F7F5F0]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Original studio logo + single-line brand wordmark */}
        <a
          href="#top"
          className="inline-flex whitespace-nowrap shrink-0 items-center gap-2.5 font-display text-2xl font-semibold tracking-tight text-[#141413] transition-colors hover:text-[#8A6B2F]"
        >
          <img
            src="/assets/aistudio/image_5dc071fd.png"
            alt=""
            aria-hidden="true"
            className="h-9 w-9 shrink-0 object-contain mix-blend-multiply"
          />
          <span>{STUDIO_PROFILE.shortBrand}</span>
        </a>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-sm font-medium text-[#5F5A51] underline-offset-4 transition-colors hover:text-[#141413] hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex min-h-[40px] whitespace-nowrap shrink-0 items-center justify-center rounded-sm bg-[#141413] px-5 py-2 text-xs font-semibold tracking-wide text-[#F7F5F0] transition-colors hover:bg-[#8A6B2F] focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Book Consultation
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#E3DDD2] text-[#141413] transition-colors hover:bg-[#EFECE5] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-[#E3DDD2] bg-[#F7F5F0] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center border-b border-[#E3DDD2]/60 text-sm font-medium text-[#141413] transition-colors hover:text-[#8A6B2F]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onBookClick();
              }}
              className="mt-3 flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[#141413] px-5 py-2.5 text-sm font-semibold text-[#F7F5F0] transition-colors hover:bg-[#8A6B2F]"
            >
              Book Consultation
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
