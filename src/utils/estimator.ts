export type AreaUnit = 'sqft' | 'gaj' | 'marla';

export type ProjectScope =
  | 'map_vastu'
  | 'elevation_3d'
  | 'interior_design'
  | 'full_turnkey';

export type FinishTier = 'classic' | 'premium' | 'signature';

export interface EstimateInput {
  plotArea: number;
  unit: AreaUnit;
  floors: number;
  scope: ProjectScope;
  tier: FinishTier;
}

export interface EstimateResult {
  plotSqFt: number;
  plotGaj: number;
  builtUpSqFt: number;
  minTotalINR: number;
  maxTotalINR: number;
  minPerSqFt: number;
  maxPerSqFt: number;
  timelineWeeks: string;
  deliverables: string[];
  label: string;
}

export interface InquiryRecord {
  id: string;
  fullName: string;
  phone: string;
  location: string;
  service: string;
  plotSize: string;
  notes: string;
  createdAt: string;
}

export interface InquiryValidationErrors {
  fullName?: string;
  phone?: string;
  location?: string;
  service?: string;
}

export const UNIT_TO_SQFT: Record<AreaUnit, number> = {
  sqft: 1,
  gaj: 9,
  marla: 225, // Standard 25-gaj Punjab / North India marla
};

export const SCOPE_META: Record<
  ProjectScope,
  {
    label: string;
    shortDesc: string;
    isConstructionCost: boolean;
    coverageFactor: number;
    rates: Record<FinishTier, [number, number]>;
    baseWeeks: number;
    deliverables: string[];
  }
> = {
  map_vastu: {
    label: 'Map Planning & Vastushastra',
    shortDesc: '2D architectural layouts aligned with directional energy and bylaws.',
    isConstructionCost: false,
    coverageFactor: 0.78,
    rates: {
      classic: [14, 20],
      premium: [20, 30],
      signature: [30, 45],
    },
    baseWeeks: 2,
    deliverables: [
      '2D Vastu-Aligned Floor Plans',
      'Column & Foundation Layout',
      'Furniture Placement Schedule',
      'Door, Window & Staircase Details',
    ],
  },
  elevation_3d: {
    label: 'Planning + 3D Elevation',
    shortDesc: 'Complete working drawings paired with photorealistic facade renders.',
    isConstructionCost: false,
    coverageFactor: 0.8,
    rates: {
      classic: [28, 38],
      premium: [38, 52],
      signature: [52, 72],
    },
    baseWeeks: 4,
    deliverables: [
      'Working Floor Plans & Sections',
      'Day & Dusk 3D Exterior Elevation',
      'Material, Tile & Paint Spec Sheet',
      'Boundary Wall & Gate Design',
    ],
  },
  interior_design: {
    label: 'Complete Interior Design',
    shortDesc: 'Turnkey design concepts for kitchens, living suites, lighting, and joinery.',
    isConstructionCost: true,
    coverageFactor: 0.82,
    rates: {
      classic: [850, 1150],
      premium: [1200, 1650],
      signature: [1700, 2400],
    },
    baseWeeks: 8,
    deliverables: [
      '3D Views for All Key Rooms',
      'Modular Kitchen & Wardrobe Drawings',
      'False Ceiling & Cove Lighting Plan',
      'On-Site Vendor & Finish Schedule',
    ],
  },
  full_turnkey: {
    label: 'Estimated Construction Budget',
    shortDesc: 'Projected grey-structure to finished residence civil cost estimate.',
    isConstructionCost: true,
    coverageFactor: 0.78,
    rates: {
      classic: [1650, 1950],
      premium: [2000, 2450],
      signature: [2550, 3200],
    },
    baseWeeks: 28,
    deliverables: [
      'Detailed BOQ & Cost Estimate',
      'Structural & RCC Drawings',
      'Electrical, Plumbing & Drainage Maps',
      'Periodic Valuation & Stage Reviews',
    ],
  },
};

export function convertToSqFt(value: number, unit: AreaUnit): number {
  if (!Number.isFinite(value) || value <= 0) return 0;
  return Math.round(value * UNIT_TO_SQFT[unit]);
}

export function calculateEstimate(input: EstimateInput): EstimateResult {
  const safeFloors = Math.max(1, Math.min(4, Math.round(input.floors || 1)));
  const plotSqFt = convertToSqFt(input.plotArea, input.unit);
  const plotGaj = Math.round((plotSqFt / 9) * 10) / 10;
  const meta = SCOPE_META[input.scope];

  // Ground coverage is slightly adjusted on upper floors for setbacks/terraces
  const floorMultiplier =
    safeFloors === 1 ? 1 : 1 + (safeFloors - 1) * 0.88;
  const builtUpSqFt = Math.round(plotSqFt * meta.coverageFactor * floorMultiplier);

  const [minRate, maxRate] = meta.rates[input.tier];
  const minTotalINR = builtUpSqFt * minRate;
  const maxTotalINR = builtUpSqFt * maxRate;

  const extraWeeks =
    input.scope === 'full_turnkey'
      ? (safeFloors - 1) * 10
      : input.scope === 'interior_design'
        ? (safeFloors - 1) * 3
        : (safeFloors - 1) * 1;
  const minWeeks = meta.baseWeeks + extraWeeks;
  const maxWeeks = minWeeks + (input.scope === 'full_turnkey' ? 8 : 2);

  return {
    plotSqFt,
    plotGaj,
    builtUpSqFt,
    minTotalINR,
    maxTotalINR,
    minPerSqFt: minRate,
    maxPerSqFt: maxRate,
    timelineWeeks: `${minWeeks}–${maxWeeks} weeks`,
    deliverables: meta.deliverables,
    label: meta.isConstructionCost
      ? 'Projected Execution Budget'
      : 'Indicative Architectural Fee',
  };
}

export function formatINR(amount: number): string {
  if (!Number.isFinite(amount) || amount <= 0) return '₹0';
  if (amount >= 10000000) {
    const cr = amount / 10000000;
    return `₹${cr.toFixed(cr >= 10 ? 1 : 2).replace(/\.00$/, '')} Cr`;
  }
  if (amount >= 100000) {
    const lakh = amount / 100000;
    return `₹${lakh.toFixed(lakh >= 10 ? 1 : 2).replace(/\.00$/, '')} L`;
  }
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function validateInquiry(data: {
  fullName: string;
  phone: string;
  location: string;
  service: string;
}): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};

  if (!data.fullName.trim() || data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const digits = data.phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 13) {
    errors.phone = 'Please enter a valid 10-digit phone number.';
  }

  if (!data.location.trim()) {
    errors.location = 'Please enter your city or state.';
  }

  if (!data.service.trim()) {
    errors.service = 'Please select a service.';
  }

  return errors;
}

export const WHATSAPP_PHONE = '918837730862';

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encoded}`;
}

export const INQUIRY_STORAGE_KEY = 'sahota_architects_inquiries_v1';

export function loadSavedInquiries(): InquiryRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(INQUIRY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveInquiry(record: InquiryRecord): InquiryRecord[] {
  const existing = loadSavedInquiries();
  const next = [record, ...existing].slice(0, 6);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(INQUIRY_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors in restricted browsers
    }
  }
  return next;
}
