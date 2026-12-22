import { ArrowDownRight } from 'lucide-react';
import { HERO_IMAGE, STUDIO_PROFILE } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface HeroSectionProps {
  onBookClick: () => void;
}

const STUDIO_METRICS = [
  { value: `${STUDIO_PROFILE.postsCount}+`, label: 'Published Architectural Works' },
  { value: STUDIO_PROFILE.followersCount, label: 'Community on Instagram' },
  { value: `${STUDIO_PROFILE.statesCount} States`, label: 'Punjab to Uttarakhand Coverage' },
  { value: '100%', label: 'Vastu-Aligned Spatial Planning' },
];

export function HeroSection({ onBookClick }: HeroSectionProps) {
  return (
    <section id="top" className="border-b border-[#E3DDD2] bg-[#F7F5F0]">
      <div className="mx-auto max-w-6xl px-5 pt-7 pb-10 sm:px-8 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        {/* Split-screen editorial hero */}
        <div className="grid items-stretch gap-7 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between gap-6 sm:gap-8 lg:col-span-5">
            <div className="space-y-4 sm:space-y-6">
              <p
                className="text-xs font-medium text-[#5F5A51] sm:text-sm"
                style={{ textWrap: 'balance' }}
              >
                {STUDIO_PROFILE.brandName} · {STUDIO_PROFILE.principal}
              </p>

              <h1
                className="font-display text-[clamp(2.5rem,4.8vw,4.15rem)] leading-[1.04] font-semibold tracking-tight text-[#141413]"
                style={{ textWrap: 'balance' }}
              >
                Thoughtful homes shaped by Vastu and light.
              </h1>

              <p className="max-w-[44ch] text-sm leading-relaxed text-[#5F5A51] sm:text-base">
                Complete architectural planning, 3D exterior elevations, bespoke interiors, construction estimates, and property valuation across North India.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex min-h-[44px] whitespace-nowrap shrink-0 items-center justify-center rounded-sm bg-[#8A6B2F] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#735825] focus-visible:outline-2 focus-visible:outline-offset-2 sm:min-h-[46px] sm:px-7 sm:py-3"
              >
                Book Consultation
              </button>

              <a
                href="#projects"
                className="inline-flex min-h-[44px] whitespace-nowrap shrink-0 items-center gap-1.5 text-sm font-semibold text-[#141413] underline decoration-[#E3DDD2] underline-offset-4 transition-colors hover:text-[#8A6B2F] hover:decoration-[#8A6B2F]"
              >
                View Work
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-sm border border-[#E3DDD2] bg-[#EAE5DB] lg:col-span-7">
            <div className="aspect-[16/10] w-full lg:aspect-auto lg:h-full lg:min-h-[460px]">
              <StudioImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                loading="eager"
                fallbackTitle="Modern Courtyard Residence"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-5 pt-12 pb-4 sm:px-6 sm:pb-5">
              <p className="text-sm font-medium text-white">
                The Cantilever Courtyard Villa · 500 Gaj · Ludhiana, Punjab
              </p>
            </div>
          </div>
        </div>

        {/* Full-width 4-column studio credentials row below hero split */}
        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-[#E3DDD2] pt-8 sm:grid-cols-4 lg:mt-16">
          {STUDIO_METRICS.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="font-display tabular-nums text-3xl font-semibold tracking-tight text-[#141413] sm:text-4xl">
                {item.value}
              </p>
              <p className="text-xs font-medium text-[#5F5A51] sm:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
