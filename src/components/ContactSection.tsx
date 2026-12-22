import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Instagram, MessageCircle, Phone } from 'lucide-react';
import { STUDIO_PROFILE } from '../data/studioData';
import {
  InquiryRecord,
  InquiryValidationErrors,
  buildWhatsAppUrl,
  loadSavedInquiries,
  saveInquiry,
  validateInquiry,
} from '../utils/estimator';

interface ContactSectionProps {
  prefilledService: string;
  prefilledNotes: string;
  onClearPrefill: () => void;
}

const SERVICE_OPTIONS = [
  'Map Planning',
  'Vastushastra Consultation',
  '3D Exterior Elevation',
  'Interior Design',
  'Construction Estimate / BOQ',
  'Property Valuation',
];

export function ContactSection({
  prefilledService,
  prefilledNotes,
  onClearPrefill,
}: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [service, setService] = useState('Map Planning');
  const [plotSize, setPlotSize] = useState('');
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [savedRequests, setSavedRequests] = useState<InquiryRecord[]>(() =>
    loadSavedInquiries(),
  );
  const [lastSubmitted, setLastSubmitted] = useState<InquiryRecord | null>(null);

  useEffect(() => {
    if (prefilledService) {
      setService(prefilledService);
    }
    if (prefilledNotes) {
      setNotes(prefilledNotes);
    }
    if (prefilledService || prefilledNotes) {
      onClearPrefill();
    }
  }, [prefilledService, prefilledNotes, onClearPrefill]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateInquiry({ fullName, phone, location, service });
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      return;
    }

    const record: InquiryRecord = {
      id: `req-${Date.now()}`,
      fullName: fullName.trim(),
      phone: phone.trim(),
      location: location.trim(),
      service,
      plotSize: plotSize.trim() || 'Not specified',
      notes: notes.trim(),
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    const updated = saveInquiry(record);
    setSavedRequests(updated);
    setLastSubmitted(record);

    setFullName('');
    setPhone('');
    setLocation('');
    setPlotSize('');
    setNotes('');
    setErrors({});
  };

  return (
    <section id="contact" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: Direct Contact Details */}
          <div className="space-y-8 lg:col-span-5">
            <div className="space-y-3">
              <p className="text-sm font-medium text-[#8A6B2F]">Consultations</p>
              <h2
                className="font-display text-3xl font-semibold tracking-tight text-[#141413] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Start planning your next project.
              </h2>
              <p className="text-base leading-relaxed text-[#5F5A51]">
                Share your plot dimensions and location. Speak directly with {STUDIO_PROFILE.principal} on phone or WhatsApp for scheduling and fee details.
              </p>
            </div>

            <div className="space-y-5 border-t border-[#E3DDD2] pt-6">
              <a
                href={STUDIO_PROFILE.phoneHref}
                className="group flex items-start gap-4 text-[#141413] transition-colors hover:text-[#8A6B2F]"
              >
                <Phone className="mt-1 h-5 w-5 shrink-0 text-[#8A6B2F]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-[#5F5A51]">Direct Phone</p>
                  <p className="font-mono tabular-nums text-lg font-medium">
                    {STUDIO_PROFILE.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={STUDIO_PROFILE.whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 text-[#141413] transition-colors hover:text-[#8A6B2F]"
              >
                <MessageCircle
                  className="mt-1 h-5 w-5 shrink-0 text-[#8A6B2F]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#5F5A51]">WhatsApp Business</p>
                  <p className="text-base font-semibold underline decoration-[#E3DDD2] underline-offset-4 group-hover:decoration-[#8A6B2F]">
                    Message {STUDIO_PROFILE.shortBrand}
                  </p>
                </div>
              </a>

              <a
                href={STUDIO_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 text-[#141413] transition-colors hover:text-[#8A6B2F]"
              >
                <Instagram
                  className="mt-1 h-5 w-5 shrink-0 text-[#8A6B2F]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#5F5A51]">Instagram Portfolio</p>
                  <p className="text-base font-semibold underline decoration-[#E3DDD2] underline-offset-4 group-hover:decoration-[#8A6B2F]">
                    {STUDIO_PROFILE.handle}
                  </p>
                </div>
              </a>
            </div>

            <div className="border-t border-[#E3DDD2] pt-5 text-xs leading-relaxed text-[#5F5A51]">
              <p className="font-semibold text-[#141413]">Studio Coverage</p>
              <p className="mt-1">
                Punjab · Haryana · Rajasthan · Uttar Pradesh · Himachal Pradesh · Uttarakhand
              </p>
            </div>
          </div>

          {/* Right: Inquiry Form */}
          <div className="space-y-6 lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 rounded-sm border border-[#E3DDD2] bg-[#F7F5F0] p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-semibold text-[#141413]"
                  >
                    Full Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    placeholder="e.g. Harpreet Singh"
                    aria-invalid={Boolean(errors.fullName)}
                    className="min-h-[44px] w-full rounded-sm border border-[#D4CCC0] bg-white px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#8E887E] focus:border-[#8A6B2F] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p role="alert" className="text-xs font-medium text-[#A12C22]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="inquiry-phone"
                    className="block text-xs font-semibold text-[#141413]"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="inquiry-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="+91 98765 43210"
                    aria-invalid={Boolean(errors.phone)}
                    className="font-mono tabular-nums min-h-[44px] w-full rounded-sm border border-[#D4CCC0] bg-white px-3.5 py-2.5 text-sm text-[#141413] placeholder:font-sans placeholder:text-[#8E887E] focus:border-[#8A6B2F] focus:outline-none"
                  />
                  {errors.phone && (
                    <p role="alert" className="text-xs font-medium text-[#A12C22]">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="inquiry-location"
                    className="block text-xs font-semibold text-[#141413]"
                  >
                    City & State
                  </label>
                  <input
                    id="inquiry-location"
                    type="text"
                    required
                    value={location}
                    onChange={(e) => {
                      setLocation(e.target.value);
                      if (errors.location) setErrors((prev) => ({ ...prev, location: undefined }));
                    }}
                    placeholder="e.g. Ludhiana, Punjab"
                    aria-invalid={Boolean(errors.location)}
                    className="min-h-[44px] w-full rounded-sm border border-[#D4CCC0] bg-white px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#8E887E] focus:border-[#8A6B2F] focus:outline-none"
                  />
                  {errors.location && (
                    <p role="alert" className="text-xs font-medium text-[#A12C22]">
                      {errors.location}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="inquiry-service"
                    className="block text-xs font-semibold text-[#141413]"
                  >
                    Service Required
                  </label>
                  <select
                    id="inquiry-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="min-h-[44px] w-full rounded-sm border border-[#D4CCC0] bg-white px-3.5 py-2.5 text-sm text-[#141413] focus:border-[#8A6B2F] focus:outline-none"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="inquiry-plot"
                  className="block text-xs font-semibold text-[#141413]"
                >
                  Plot Size & Facing (Optional)
                </label>
                <input
                  id="inquiry-plot"
                  type="text"
                  value={plotSize}
                  onChange={(e) => setPlotSize(e.target.value)}
                  placeholder="e.g. 250 Gaj (30 × 75 ft), East Facing"
                  className="min-h-[44px] w-full rounded-sm border border-[#D4CCC0] bg-white px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#8E887E] focus:border-[#8A6B2F] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="inquiry-notes"
                  className="block text-xs font-semibold text-[#141413]"
                >
                  Project Brief (Optional)
                </label>
                <textarea
                  id="inquiry-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share bedrooms needed, parking, preferred elevation style, or timeline..."
                  className="w-full rounded-sm border border-[#D4CCC0] bg-white px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#8E887E] focus:border-[#8A6B2F] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-sm bg-[#141413] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#8A6B2F] focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  Submit Inquiry
                </button>
                <p className="text-xs text-[#5F5A51]">
                  Demo inquiries save locally in this browser.
                </p>
              </div>
            </form>

            {/* Instant Confirmation Banner */}
            {lastSubmitted && (
              <div
                role="status"
                className="flex flex-col gap-3 rounded-sm border border-[#8A6B2F]/40 bg-[#FAF6EC] p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#8A6B2F]"
                    aria-hidden="true"
                  />
                  <div className="space-y-0.5 text-sm">
                    <p className="font-semibold text-[#141413]">
                      Inquiry recorded for {lastSubmitted.fullName}
                    </p>
                    <p className="text-xs text-[#5F5A51]">
                      {lastSubmitted.service} · {lastSubmitted.location} · Saved below
                    </p>
                  </div>
                </div>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Er. Mandeep Sahota,\nName: ${lastSubmitted.fullName}\nPhone: ${lastSubmitted.phone}\nLocation: ${lastSubmitted.location}\nService: ${lastSubmitted.service}\nPlot: ${lastSubmitted.plotSize}\nNotes: ${lastSubmitted.notes || 'Looking forward to discussing.'}`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-sm bg-[#8A6B2F] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#735825]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Send via WhatsApp
                </a>
              </div>
            )}

            {/* Saved Requests List */}
            {savedRequests.length > 0 && (
              <div className="space-y-3 border-t border-[#E3DDD2] pt-5">
                <p className="text-xs font-semibold text-[#141413]">
                  Recent Consultation Requests ({savedRequests.length})
                </p>
                <ul className="divide-y divide-[#E3DDD2] rounded-sm border border-[#E3DDD2]">
                  {savedRequests.map((req) => (
                    <li
                      key={req.id}
                      className="flex flex-wrap items-center justify-between gap-2 bg-white px-4 py-3 text-xs"
                    >
                      <div className="space-y-0.5">
                        <p className="font-semibold text-[#141413]">
                          {req.fullName} · {req.service}
                        </p>
                        <p className="text-[#5F5A51]">
                          {req.location} · {req.plotSize}
                        </p>
                      </div>
                      <span className="font-mono tabular-nums text-[#5F5A51]">
                        {req.createdAt}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
