import { useMemo, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import {
  AreaUnit,
  FinishTier,
  ProjectScope,
  SCOPE_META,
  buildWhatsAppUrl,
  calculateEstimate,
  formatINR,
} from '../utils/estimator';

const UNITS: { id: AreaUnit; label: string }[] = [
  { id: 'gaj', label: 'Gaj (Sq. Yd.)' },
  { id: 'sqft', label: 'Sq. Ft.' },
  { id: 'marla', label: 'Marla' },
];

const SCOPES: ProjectScope[] = [
  'map_vastu',
  'elevation_3d',
  'interior_design',
  'full_turnkey',
];

const TIERS: { id: FinishTier; label: string; note: string }[] = [
  { id: 'classic', label: 'Classic', note: 'Practical & refined' },
  { id: 'premium', label: 'Premium', note: 'Stone, wood & LED detailing' },
  { id: 'signature', label: 'Signature', note: 'Bespoke luxury finishes' },
];

export function EstimatorSection() {
  const [unit, setUnit] = useState<AreaUnit>('gaj');
  const [plotAreaInput, setPlotAreaInput] = useState<string>('250');
  const [floors, setFloors] = useState<number>(2);
  const [scope, setScope] = useState<ProjectScope>('elevation_3d');
  const [tier, setTier] = useState<FinishTier>('premium');

  const numericArea = Math.max(0, Number.parseFloat(plotAreaInput) || 0);

  const estimate = useMemo(
    () =>
      calculateEstimate({
        plotArea: numericArea,
        unit,
        floors,
        scope,
        tier,
      }),
    [numericArea, unit, floors, scope, tier],
  );

  const handleUnitChange = (nextUnit: AreaUnit) => {
    const currentSqFt =
      unit === 'sqft' ? numericArea : unit === 'gaj' ? numericArea * 9 : numericArea * 225;
    if (currentSqFt > 0) {
      const converted =
        nextUnit === 'sqft'
          ? Math.round(currentSqFt)
          : nextUnit === 'gaj'
            ? Math.round(currentSqFt / 9)
            : Math.round((currentSqFt / 225) * 10) / 10;
      setPlotAreaInput(String(converted));
    }
    setUnit(nextUnit);
  };

  const whatsappSummary = `Hello Er. Mandeep Sahota, I checked the website estimator:\n• Scope: ${SCOPE_META[scope].label}\n• Plot Size: ${plotAreaInput || 0} ${unit.toUpperCase()} (${estimate.plotGaj} Gaj / ${estimate.plotSqFt} sq. ft.)\n• Floors: ${floors}\n• Tier: ${tier}\n• Indicative Range: ${formatINR(estimate.minTotalINR)} – ${formatINR(estimate.maxTotalINR)}\n\nPlease share your availability for a consultation.`;

  return (
    <section id="estimator" className="border-b border-[#E3DDD2] bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl space-y-2.5 pb-10">
          <p className="text-sm font-medium text-[#8A6B2F]">Quick Estimator</p>
          <h2
            className="font-display text-3xl font-semibold tracking-tight text-[#141413] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Estimate your plot scope in Gaj, Marla, or Sq. Ft.
          </h2>
          <p className="text-base leading-relaxed text-[#5F5A51]">
            Get an instant planning fee or projected execution budget range before booking a consultation with {`Er. Mandeep Sahota`}.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Controls Column */}
          <div className="space-y-7 rounded-sm border border-[#E3DDD2] bg-[#F7F5F0] p-6 sm:p-8 lg:col-span-7">
            {/* Unit Selector & Plot Input */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label
                  htmlFor="plot-area-input"
                  className="text-sm font-semibold text-[#141413]"
                >
                  Plot Size
                </label>
                <div
                  className="flex items-center gap-1 rounded-sm bg-[#E8E2D7] p-1"
                  role="group"
                  aria-label="Measurement unit"
                >
                  {UNITS.map((u) => (
                    <button
                      key={u.id}
                      type="button"
                      aria-pressed={unit === u.id}
                      onClick={() => handleUnitChange(u.id)}
                      className={`min-h-[34px] whitespace-nowrap shrink-0 rounded-sm px-3 py-1 text-xs font-semibold transition-colors ${
                        unit === u.id
                          ? 'bg-white text-[#141413] shadow-sm'
                          : 'text-[#5F5A51] hover:text-[#141413]'
                      }`}
                    >
                      {u.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <input
                  id="plot-area-input"
                  type="number"
                  min={1}
                  max={unit === 'sqft' ? 50000 : unit === 'gaj' ? 5000 : 200}
                  step={unit === 'marla' ? '0.5' : '1'}
                  value={plotAreaInput}
                  onChange={(e) => setPlotAreaInput(e.target.value)}
                  className="font-mono tabular-nums min-h-[46px] w-full rounded-sm border border-[#D4CCC0] bg-white px-4 py-2.5 text-base font-medium text-[#141413] focus:border-[#8A6B2F] focus:outline-none sm:w-48"
                />
                <p className="text-xs font-medium text-[#5F5A51]">
                  Equivalent to{' '}
                  <span className="font-mono tabular-nums px-0.5 text-[#141413]">
                    {estimate.plotSqFt.toLocaleString('en-IN')} sq. ft.
                  </span>
                  <span className="mx-1.5 text-[#B5AEA2]" aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums text-[#141413]">
                    {estimate.plotGaj.toLocaleString('en-IN')} Gaj
                  </span>
                </p>
              </div>
            </div>

            {/* Project Scope Selection */}
            <div className="space-y-3">
              <p className="text-sm font-semibold text-[#141413]">Service Scope</p>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {SCOPES.map((sKey) => {
                  const meta = SCOPE_META[sKey];
                  const active = scope === sKey;
                  return (
                    <button
                      key={sKey}
                      type="button"
                      onClick={() => setScope(sKey)}
                      aria-pressed={active}
                      className={`flex flex-col gap-1 rounded-sm border p-4 text-left transition-colors ${
                        active
                          ? 'border-[#8A6B2F] bg-white text-[#141413]'
                          : 'border-[#E3DDD2] bg-white/60 text-[#5F5A51] hover:border-[#8A6B2F]/60 hover:bg-white'
                      }`}
                    >
                      <span className="text-sm font-semibold text-[#141413]">
                        {meta.label}
                      </span>
                      <span className="text-xs leading-relaxed text-[#5F5A51]">
                        {meta.shortDesc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Floors & Finish Tier */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-[#141413]">Number of Floors</p>
                <div className="flex items-center gap-1.5 rounded-sm bg-[#E8E2D7] p-1">
                  {[1, 2, 3, 4].map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFloors(f)}
                      aria-pressed={floors === f}
                      className={`min-h-[40px] flex-1 whitespace-nowrap rounded-sm text-sm font-semibold tabular-nums transition-colors ${
                        floors === f
                          ? 'bg-white text-[#141413] shadow-sm'
                          : 'text-[#5F5A51] hover:text-[#141413]'
                      }`}
                    >
                      {f === 1 ? 'G' : `G+${f - 1}`}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-sm font-semibold text-[#141413]">Finish Tier</p>
                <div className="flex items-center gap-1.5 rounded-sm bg-[#E8E2D7] p-1">
                  {TIERS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTier(t.id)}
                      aria-pressed={tier === t.id}
                      className={`min-h-[40px] flex-1 whitespace-nowrap rounded-sm px-2 text-xs font-semibold transition-colors ${
                        tier === t.id
                          ? 'bg-white text-[#141413] shadow-sm'
                          : 'text-[#5F5A51] hover:text-[#141413]'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-[#5F5A51]">
                  {TIERS.find((t) => t.id === tier)?.note}
                </p>
              </div>
            </div>
          </div>

          {/* Live Summary Column */}
          <div className="flex flex-col justify-between gap-6 rounded-sm bg-[#141413] p-6 text-[#F7F5F0] sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div className="space-y-2 border-b border-white/15 pb-5">
                <p className="text-xs font-medium text-[#C9A962]">{estimate.label}</p>
                <p
                  data-testid="estimate-range"
                  className="font-display tabular-nums text-4xl font-semibold tracking-tight text-white sm:text-[2.65rem]"
                >
                  {formatINR(estimate.minTotalINR)} – {formatINR(estimate.maxTotalINR)}
                </p>
                <p className="text-xs text-[#C9C3B8]">
                  Indicative rate: ₹
                  <span className="font-mono tabular-nums">
                    {estimate.minPerSqFt.toLocaleString('en-IN')}–
                    {estimate.maxPerSqFt.toLocaleString('en-IN')}
                  </span>{' '}
                  per built-up sq. ft.
                </p>
              </div>

              <dl className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <dt className="text-[#C9C3B8]">Est. Built-Up Area</dt>
                  <dd className="font-mono tabular-nums mt-1 text-base font-medium text-white">
                    {estimate.builtUpSqFt.toLocaleString('en-IN')} sq. ft.
                  </dd>
                </div>
                <div>
                  <dt className="text-[#C9C3B8]">Typical Timeline</dt>
                  <dd className="font-mono tabular-nums mt-1 text-base font-medium text-white">
                    {estimate.timelineWeeks}
                  </dd>
                </div>
              </dl>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-[#C9A962]">Key Deliverables Included</p>
                <ul className="space-y-1.5 text-sm text-[#E7E2D8]">
                  {estimate.deliverables.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <a
                href={buildWhatsAppUrl(whatsappSummary)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-[#C9A962] px-5 py-3 text-sm font-semibold text-[#141413] transition-colors hover:bg-[#D8BB78]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Send Estimate on WhatsApp
              </a>
              <p className="text-center text-[11px] leading-relaxed text-[#C9C3B8]">
                Preliminary demo estimate only. Final quote depends on site conditions, soil test, and structural brief.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
