import { STUDIO_PROFILE } from '../data/studioData';
import { BrandMonogram } from './BrandMonogram';

export function Footer() {
  return (
    <footer className="bg-[#141413] text-[#E7E2D8]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-14">
        <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-8 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <BrandMonogram size={56} variant="dark" shape="circle" />
            <div>
              <p className="font-display text-xl font-semibold text-white">
                {STUDIO_PROFILE.brandName}
              </p>
              <p className="text-xs text-[#C9C3B8]">
                {STUDIO_PROFILE.principal} · {STUDIO_PROFILE.phoneDisplay}
              </p>
            </div>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#C9C3B8]"
          >
            <a href="#projects" className="transition-colors hover:text-white">
              Projects
            </a>
            <a href="#services" className="transition-colors hover:text-white">
              Services
            </a>
            <a href="#estimator" className="transition-colors hover:text-white">
              Estimator
            </a>
            <a href="#about" className="transition-colors hover:text-white">
              About
            </a>
            <a
              href={STUDIO_PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#C9A962]"
            >
              Instagram
            </a>
            <a
              href={STUDIO_PROFILE.whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#C9A962]"
            >
              WhatsApp
            </a>
          </nav>
        </div>

        <div className="flex flex-col justify-between gap-2 pt-6 text-xs text-[#A59F95] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {STUDIO_PROFILE.brandName}. Demo studio showcase.
          </p>
          <p>Punjab · Haryana · Rajasthan · UP · HP · Uttarakhand</p>
        </div>
      </div>
    </footer>
  );
}
