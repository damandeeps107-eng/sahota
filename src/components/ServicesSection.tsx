import { PROCESS_STEPS, SERVICES } from '../data/studioData';

export function ServicesSection() {
  return (
    <section id="services" className="bg-[#F7F5F0]">
      {/* Core Services Grid */}
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl space-y-2.5 pb-10">
          <p className="text-sm font-medium text-[#8A6B2F]">Services</p>
          <h2
            className="font-display text-3xl font-semibold tracking-tight text-[#141413] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            From first plot sketch to final valuation report.
          </h2>
          <p className="text-base leading-relaxed text-[#5F5A51]">
            End-to-end architectural and engineering consultancy designed for homeowners, builders, and commercial landowners.
          </p>
        </div>

        <div className="grid border-t border-l border-[#E3DDD2] sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <div
              key={service.index}
              className="flex flex-col justify-between gap-6 border-r border-b border-[#E3DDD2] bg-[#F7F5F0] p-6 transition-colors hover:bg-white sm:p-8"
            >
              <div className="space-y-3">
                <p className="font-mono tabular-nums text-xs font-medium text-[#8A6B2F]">
                  {service.index}.
                </p>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-[#141413]">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#5F5A51]">
                  {service.summary}
                </p>
              </div>
              <p className="text-xs font-medium text-[#141413]">
                {service.deliverable}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Architectural Process Band (Obsidian Rhythm Contrast) */}
      <div className="bg-[#141413] text-[#F7F5F0]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-8 md:flex-row md:items-end">
            <div className="space-y-2">
              <p className="text-sm font-medium text-[#C9A962]">How We Work</p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                A clear four-stage design process.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#C9C3B8]">
              Available in person and seamlessly online via WhatsApp, video calls, and CAD PDF delivery across six states.
            </p>
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="space-y-3">
                <p className="font-mono tabular-nums text-xs font-medium text-[#C9A962]">
                  {item.step}.
                </p>
                <h3 className="font-display text-xl font-semibold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#C9C3B8]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
