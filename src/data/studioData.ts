export type ProjectCategory = 'All' | 'Elevations' | 'Interiors' | 'Floor Plans';

export interface ArchitecturalProject {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  location: string;
  state: string;
  year: string;
  plotSize: string;
  builtUpArea: string;
  facing: string;
  floors: string;
  style: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  summary: string;
  highlights: string[];
  deliverables: string[];
}

export interface ServiceItem {
  index: string;
  title: string;
  summary: string;
  deliverable: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  location: string;
  projectType: string;
}

export const STUDIO_PROFILE = {
  brandName: "Sahota Creations Architect's",
  shortBrand: 'Sahota Creations',
  principal: 'Er. Mandeep Sahota',
  handle: '@sahota.creations.architects',
  instagramUrl: 'https://www.instagram.com/sahota.creations.architects/',
  phoneDisplay: '+91 88377 30862',
  phoneHref: 'tel:+918837730862',
  whatsappDirectUrl: 'https://wa.me/message/UG7RVKPODOYJC1',
  postsCount: '261',
  followersCount: '7,488',
  statesCount: '6',
  regions: [
    { state: 'Punjab', cities: 'Ludhiana · Chandigarh · Amritsar · Jalandhar · Patiala' },
    { state: 'Haryana', cities: 'Panchkula · Karnal · Ambala · Hisar · Gurugram' },
    { state: 'Rajasthan', cities: 'Sri Ganganagar · Jaipur · Hanumangarh · Jodhpur' },
    { state: 'Uttar Pradesh', cities: 'Noida · Dehradun Border · Meerut · Lucknow' },
    { state: 'Himachal Pradesh', cities: 'Solan · Kangra · Una · Shimla Foothills' },
    { state: 'Uttarakhand', cities: 'Dehradun · Haridwar · Rishikesh · Rudrapur' },
  ],
};

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_modern_villa_1797917740093.jpg',
  alt: 'Modern cantilevered luxury residence with warm cedar soffits, louvered screen, glass balconies, and landscaped palms',
};

export const PROJECTS: ArchitecturalProject[] = [
  {
    id: 'cantilever-villa',
    title: 'The Cantilever Courtyard Villa',
    category: 'Elevations',
    location: 'Ludhiana',
    state: 'Punjab',
    year: '2026',
    plotSize: '500 Gaj (4,500 sq. ft.)',
    builtUpArea: '6,150 sq. ft.',
    facing: 'East Facing (Vastu)',
    floors: 'G + 1 + Terrace Lounge',
    style: 'Modern Tropical',
    image: '/src/assets/images/hero_modern_villa_1797917740093.jpg',
    imageAlt: 'Cantilevered modern villa in warm plaster, cedar soffits, and vertical charcoal louvers at golden hour',
    featured: true,
    summary:
      'Designed around deep cantilevered overhangs to shade Punjab summers, balancing crisp stone-grey and ivory plaster volumes with warm cedar soffits and vertical louvered privacy screens.',
    highlights: [
      'Deep 8-foot terrace overhang reduces direct west glare across master suites.',
      'Full Vastu zoning places the double-height living court in the northeast axis.',
      'Integrated rainwater planter beds along the swimming deck edge.',
    ],
    deliverables: ['2D Vastu Map', '3D Elevation Renders', 'Structural Drawings', 'Electrical & Lighting'],
  },
  {
    id: 'heritage-stone-kothi',
    title: 'Heritage Limestone Kothi',
    category: 'Elevations',
    location: 'Patiala',
    state: 'Punjab',
    year: '2026',
    plotSize: '400 Gaj (3,600 sq. ft.)',
    builtUpArea: '4,820 sq. ft.',
    facing: 'North Facing (Vastu)',
    floors: 'G + 1 + Attic Mansard',
    style: 'Neo-Classical',
    image: '/src/assets/images/project_neoclassical_kothi_1797917740628.jpg',
    imageAlt: 'Neo-classical Indian residential kothi with beige stone cladding, arched entry porch, dark sloped tile roof, and warm sconces',
    summary:
      'A stately family residence uniting carved limestone pilasters, triple arched entry colonnades, and a dark sloped tile mansard roof illuminated by warm brass wall sconces at dusk.',
    highlights: [
      'Symmetrical triple-arch portico frames a sheltered arrival driveway.',
      'Natural beige stone cladding crafted for low maintenance across monsoons.',
      'Wrought-iron balconies paired with classical balustrade parapets.',
    ],
    deliverables: ['Master Map Plan', 'Classical Facade Detailing', 'Estimate & BOQ', 'Elevation Renders'],
  },
  {
    id: 'arched-jaali-house',
    title: 'Arch & Jaali Urban Residence',
    category: 'Elevations',
    location: 'Karnal',
    state: 'Haryana',
    year: '2025',
    plotSize: '150 Gaj (1,350 sq. ft.)',
    builtUpArea: '2,450 sq. ft.',
    facing: 'North-East Facing',
    floors: 'G + 2',
    style: 'Contemporary Soft Minimal',
    image: '/src/assets/images/project_arched_elevation_1797917740831.jpg',
    imageAlt: 'Contemporary sage-grey and alabaster house elevation with recessed arched balcony window and carved jaali railing',
    summary:
      'Proving narrow urban plots can carry sculptural presence. Muted sage-grey lime plaster and alabaster framing carve out a recessed arched balcony shielded by a delicate geometric stone jaali.',
    highlights: [
      'Compact 22-foot frontage maximized with recessed arch depth and vertical fluting.',
      'Cross-ventilated stair atrium brings daylight down to the ground floor lobby.',
      'Warm curved teak window framing softens the lower street-level facade.',
    ],
    deliverables: ['Compact Plot Map', 'Front Elevation', 'Jaali Fabrication Drawing', 'Lighting Plan'],
  },
  {
    id: 'fluted-ivory-kitchen',
    title: 'Fluted Ivory & Walnut Kitchen',
    category: 'Interiors',
    location: 'Panchkula',
    state: 'Haryana',
    year: '2026',
    plotSize: '300 Gaj Residence',
    builtUpArea: '440 sq. ft. Kitchen Suite',
    facing: 'South-East (Agni Corner)',
    floors: 'Ground Floor',
    style: 'Warm Contemporary Interior',
    image: '/src/assets/images/project_luxury_kitchen_1797917740379.jpg',
    imageAlt: 'Luxury modular kitchen with fluted ivory island, warm greige shaker cabinetry, backlit ribbed glass display, and walnut ceiling recess',
    summary:
      'Positioned in the Vastu Agni corner, this heart-of-the-home kitchen pairs a fluted quartz island with shaker-profile warm greige cabinetry, a backlit ribbed glass pantry wall, and a walnut ceiling recess.',
    highlights: [
      'Full ergonomic work triangle with concealed built-in oven and tall larder units.',
      'Warm 3000K linear cove lighting inside ribbed glass crockery cabinets.',
      'Natural garden view framed directly above the brass undermount sink.',
    ],
    deliverables: ['3D Interior Views', 'Carpentry & Joinery Drawings', 'MEP Points', 'Finish Board'],
  },
  {
    id: 'travertine-living-court',
    title: 'Travertine Double-Height Lounge',
    category: 'Interiors',
    location: 'Jaipur',
    state: 'Rajasthan',
    year: '2025',
    plotSize: '450 Gaj Villa',
    builtUpArea: '680 sq. ft. Living Court',
    facing: 'East Facing',
    floors: 'Double Height Volume',
    style: 'Architectural Minimal Luxury',
    image: '/src/assets/images/project_living_interior_1797917741519.jpg',
    imageAlt: 'Double-height living room with travertine feature wall, fluted oak paneling, antique brass inlays, linen sofa, and sheer curtains',
    summary:
      'A serene entertaining space anchored by book-matched travertine slabs, slim fluted oak paneling, and delicate antique brass inlays bathed in diffused afternoon light.',
    highlights: [
      'Floor-to-ceiling sheer drapery tempers bright Rajasthan sunlight.',
      'Custom recessed brass fireplace niche anchors the travertine focal wall.',
      'Acoustic warmth achieved via natural jute rug and timber wall slats.',
    ],
    deliverables: ['Spatial Styling', '3D Interior Renders', 'Wall Paneling Elevations', 'Furniture Specs'],
  },
  {
    id: 'vastu-foundation-blueprint',
    title: 'Vastu Layout & Site Blueprint Set',
    category: 'Floor Plans',
    location: 'Dehradun',
    state: 'Uttarakhand',
    year: '2026',
    plotSize: '250 Gaj (2,250 sq. ft.)',
    builtUpArea: '3,600 sq. ft.',
    facing: 'North-East Corner Plot',
    floors: 'G + 1',
    style: 'Technical Working Drawings',
    image: '/src/assets/images/project_architectural_plan_1797917742082.jpg',
    imageAlt: 'Architectural floorplan blueprint drawings with brass scale ruler, fine-liner pen, compass, travertine and oak material samples',
    summary:
      'Precision construction-ready drawing packages prepared for site engineers and masons—complete with foundation centerlines, Vastu room placements, cross sections, and material sample schedules.',
    highlights: [
      'Exact column center-line grid eliminates on-site layout ambiguity.',
      'Plumbing shafts and rainwater harvesting lines routed discreetly.',
      'Prepared in coordination with local municipal setback guidelines.',
    ],
    deliverables: ['Submission Map', 'Working Structural Grid', 'Staircase & Slab Details', 'Quantity Estimate'],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'Map Planning',
    summary:
      'Thoughtful 2D floor plans for residential kothis, farmhouses, and commercial plots tailored to natural ventilation, privacy, and local building bylaws.',
    deliverable: 'Submission & Working Drawings',
  },
  {
    index: '02',
    title: 'Vastushastra',
    summary:
      'Practical directional zoning for entrances, kitchens, bedrooms, staircases, and water utilities without sacrificing modern spatial flow.',
    deliverable: 'Directional Audit & Revised Layouts',
  },
  {
    index: '03',
    title: '3D Elevation',
    summary:
      'Distinctive modern, neo-classical, and arched facades presented in crisp daylight and twilight renders with exterior lighting and stone schedules.',
    deliverable: 'Photorealistic Facade Package',
  },
  {
    index: '04',
    title: 'Interior Design',
    summary:
      'Cohesive modular kitchens, fluted living walls, master bedrooms, false ceilings, and lighting plans crafted around warm, enduring materials.',
    deliverable: 'Room-by-Room 3D & Carpentry Sets',
  },
  {
    index: '05',
    title: 'Estimates & BOQ',
    summary:
      'Clear stage-wise construction budgeting covering cement, steel, brickwork, finishing allowances, and labor schedules before breaking ground.',
    deliverable: 'Itemized Cost Estimate Report',
  },
  {
    index: '06',
    title: 'Property Valuation',
    summary:
      'Structured technical valuation assessments for residential, agricultural-adjacent, and commercial properties for banking, finance, and documentation.',
    deliverable: 'Engineer-Certified Valuation File',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Plot Brief & Site Study',
    description:
      'We review plot dimensions, road width, sun path, family requirements, and Vastu orientation over phone, WhatsApp, or an on-site consultation.',
  },
  {
    step: '02',
    title: 'Map Planning & Revisions',
    description:
      'Clear 2D furniture-laid floor plans are drafted and refined with you until circulation, room sizes, and natural daylight feel effortless.',
  },
  {
    step: '03',
    title: '3D Elevation & Interiors',
    description:
      'Realistic facade and interior renders lock in proportions, stone cladding, wood soffits, lighting, and color harmonies before construction begins.',
  },
  {
    step: '04',
    title: 'Working Drawings & Estimate',
    description:
      'Complete site-ready foundation, column, electrical, plumbing, and BOQ estimate files keep contractors aligned from excavation to handover.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Our 350 Gaj east-facing plot in Ludhiana had tricky corner setbacks. Mandeep ji gave us a bright, Vastu-aligned map and an elevation that neighbors still stop to photograph.',
    name: 'Gurpreet Singh Brar',
    role: 'Homeowner',
    location: 'Ludhiana, Punjab',
    projectType: 'Map, Vastu & 3D Elevation',
  },
  {
    quote:
      'We handled the kitchen and living room remotely over WhatsApp and calls. Every joinery measurement and lighting point matched our site carpenter’s drawings down to the inch.',
    name: 'Ritu & Vikramaditya Mehta',
    role: 'Residence Owners',
    location: 'Panchkula, Haryana',
    projectType: 'Full Interior Package',
  },
  {
    quote:
      'Having the construction estimate and valuation file prepared before starting helped us plan our bank loan and contractor payments smoothly with zero mid-project surprises.',
    name: 'Rajeshwar Choudhary',
    role: 'Business Owner',
    location: 'Sri Ganganagar, Rajasthan',
    projectType: 'Estimate & Valuation',
  },
];
