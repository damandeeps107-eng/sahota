import { Instagram } from 'lucide-react';
import { STUDIO_PROFILE, TESTIMONIALS } from '../data/studioData';
import { BrandMonogram } from './BrandMonogram';

export function AboutSection() {
  return (
    <section id="about" className="border-b border-[#E3DDD2] bg-[#F7F5F0] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Principal & Practice Intro */}
        <div className="grid gap-10 border-b border-[#E3DDD2] pb-14 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <BrandMonogram size={88} variant="light" shape="rounded" />
                <div>
                  <p className="font-display text-2xl font-semibold leading-tight text-[#141413]">
                    {STUDIO_PROFILE.principal}
                  </p>
                  <p className="text-sm font-medium text-[#5F5A51]">
                    Principal Architectural Designer
                  </p>
                </div>
              </div>

              <h2
                className="font-display text-3xl font-semibold tracking-tight text-[#141413] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Practical engineering paired with enduring North Indian aesthetics.
              </h2>

              <p className="text-base leading-relaxed text-[#5F5A51]">
                Founded by {STUDIO_PROFILE.principal}, {STUDIO_PROFILE.brandName} guides families and developers from their very first Vastu floor sketch through photorealistic 3D elevations, luxury interiors, cost estimates, and bank-ready valuation files.
              </p>
            </div>

            <a
              href={STUDIO_PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-fit items-center gap-2 border-b border-[#141413] pb-1 text-sm font-semibold text-[#141413] transition-colors hover:border-[#8A6B2F] hover:text-[#8A6B2F]"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              Follow {STUDIO_PROFILE.handle}
            </a>
          </div>

          {/* Regional Coverage Directory */}
          <div className="space-y-5 lg:col-span-7">
            <p className="text-sm font-medium text-[#8A6B2F]">
              Serving Six North Indian States
            </p>
            <div className="grid border-t border-[#E3DDD2] sm:grid-cols-2">
              {STUDIO_PROFILE.regions.map((region) => (
                <div
                  key={region.state}
                  className="border-b border-[#E3DDD2] py-4 pr-4"
                >
                  <h3 className="font-display text-xl font-semibold text-[#141413]">
                    {region.state}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5F5A51]">
                    {region.cities}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Client Stories (Claim-to-Proof Adjacency) */}
        <div className="pt-14">
          <div className="mb-8 space-y-1.5">
            <p className="text-sm font-medium text-[#8A6B2F]">Client Stories</p>
            <h3 className="font-display text-3xl font-semibold tracking-tight text-[#141413]">
              Built on clarity, trust, and timely drawings.
            </h3>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.name}
                className="flex flex-col justify-between gap-6 border-t border-[#E3DDD2] pt-5"
              >
                <blockquote className="text-sm leading-relaxed text-[#141413]">
                  “{item.quote}”
                </blockquote>
                <figcaption className="space-y-0.5 text-xs">
                  <p className="font-semibold text-[#141413]">
                    {item.name} · <span className="font-normal text-[#5F5A51]">{item.role}</span>
                  </p>
                  <p className="text-[#5F5A51]">
                    {item.location} · {item.projectType}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
