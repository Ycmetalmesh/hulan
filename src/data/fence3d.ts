// Single Source of Truth for 3D Welded Wire Mesh Fence (3D Curved V-Mesh) Pillar Page
// Aligned with e:\gemini\skill\product-research\3d-curved-welded-wire-mesh-fence\03-page-blueprint.md

export const FENCE3D_SEO = {
  title: '3D Welded Wire Mesh Fence Manufacturer | 3D Curved Panels',
  description:
    'Direct 3D welded wire mesh fence & V-mesh security panel manufacturer. Galvanized, powder & PVC coated, ISO 1461 / ASTM F2453. Get factory bulk quote.',
  canonicalPath: '/products/3d-welded-wire-mesh-fence/',
  h1: '3D Welded Wire Mesh Fence Panels — Factory-Direct Curved V-Mesh Systems',
  eyebrow: 'ISO 9001:2015 Certified Manufacturer · Direct Container Supply',
  ogImage: '/images/3d-fence/hero-01-installed-green.jpg',
};

export interface GallerySlide3D {
  id: string;
  num: string;
  label: string;
  badge: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
}

export const HERO_GALLERY_3D: GallerySlide3D[] = [
  {
    id: 'installed',
    num: '01',
    label: 'Installed 3D Panel',
    badge: '01 · RAL 6005 3D CURVED WELDED MESH SYSTEM',
    src: '/images/3d-fence/hero-01-installed-green.jpg',
    alt: '3d curved welded wire mesh fence panel ral 6005 moss green installed with posts and gate',
    width: 1152,
    height: 864,
    caption: 'Installed 3D curved welded wire mesh fence panels with longitudinal V-bends and matched posts.',
  },
  {
    id: 'vbend',
    num: '02',
    label: 'V-Bend Close-Up',
    badge: '02 · COLD-FORMED V-BEND & WELD JOINT DETAIL',
    src: '/images/3d-fence/hero-02-v-bend-closeup.jpg',
    alt: '3d welded wire mesh fence horizontal v-bend fold and smooth resistance weld joints close-up',
    width: 1152,
    height: 864,
    caption: 'Cold-formed horizontal V-bends add structural rigidity without heavy perimeter framing.',
  },
  {
    id: 'clamp',
    num: '03',
    label: 'Post & Clamp',
    badge: '03 · SQUARE POST & ANTI-THEFT CLAMP FIXING',
    src: '/images/3d-fence/hero-03-post-clamp-detail.jpg',
    alt: 'charcoal grey 3d welded wire fence panel fixed to square steel post with anti-theft metal bracket',
    width: 1152,
    height: 864,
    caption: 'Anti-theft U-brackets and stainless M8 security bolts lock 3D panels tightly onto powder-coated steel posts.',
  },
  {
    id: 'peach',
    num: '04',
    label: 'Peach Post Kit',
    badge: '04 · BOLTLESS PEACH POST 3D FENCE SYSTEM',
    src: '/images/3d-fence/hero-04-peach-post-system.jpg',
    alt: '3d welded wire mesh fence with slotted peach posts waterproof caps and flanged base plates',
    width: 1152,
    height: 864,
    caption: 'Complete modular 3D curved fence kit with boltless Peach Posts, waterproof caps, and base plates.',
  },
  {
    id: 'hardware',
    num: '05',
    label: 'Posts & Clips',
    badge: '05 · MODULAR POST PROFILES & ANTI-THEFT HARDWARE',
    src: '/images/3d-fence/system-03-posts-clips.jpg',
    alt: 'peach square and round steel fence post profiles with anti-theft clamps and stainless m8 bolts',
    width: 1120,
    height: 630,
    caption: 'Matched Peach, Square, and Round steel post profiles supplied with anti-theft clamps and SS304 fasteners.',
  },
];

export const HERO_QUICK_METRICS = [
  { label: 'Wire Diameter', value: '3.0–5.0 mm (6 GA)', sub: 'Custom 2.0–6.5 mm (±0.05 mm)' },
  { label: 'Mesh Aperture', value: '50×200 mm (2"×8")', sub: '50×150 (2"×6") / 50×100 mm' },
  { label: 'Surface Coating', value: 'Up to 275 g/m² HDG', sub: '+ ≥100 µm Powder or PVC' },
  { label: 'Bulk Lead Time', value: '12–18 Working Days', sub: 'MOQ 100 Panels / 1×20GP OEM' },
];

export const ANCHOR_NAV_3D = [
  { href: '#specs-table', label: 'Specs Table' },
  { href: '#cad-drawings', label: 'CAD Drawings' },
  { href: '#post-systems', label: 'Post Systems' },
  { href: '#surface-finishes', label: 'Surface Finishes' },
  { href: '#comparison-3d-2d', label: '3D vs 2D' },
  { href: '#packing-loading', label: 'Packing & Loading' },
  { href: '#faq-3d', label: 'FAQ' },
  { href: '#rfq-3d', label: 'Get Quote', isCta: true },
];

export const CAD_SHEETS_3D = [
  {
    code: 'YC-3D-PANEL-01',
    title: '3D Curved V-Bend Panel Detail (50×200 & 50×150 mm)',
    dims: 'Front elevation, side V-bend profile (100×40 mm rib), enlarged weld & mesh geometry, and 8-height clip schedule.',
    img: '/images/3d-fence/YC-3D-PANEL-01.png',
    pdf: '/downloads/3d-fence/YC-3D-PANEL-01.pdf',
    width: 2400,
    height: 1560,
  },
  {
    code: 'YC-3D-POST-01',
    title: 'Post Profiles, Anti-Theft Clips & Foundation Details',
    dims: 'Peach, Square, Rectangular & Round sections, boltless vs. U-clamp fixing, +500 mm embedment & 120×120×5 mm flange plate.',
    img: '/images/3d-fence/YC-3D-POST-01.png',
    pdf: '/downloads/3d-fence/YC-3D-POST-01.pdf',
    width: 2400,
    height: 1560,
  },
  {
    code: 'YC-3D-INSTALL-01',
    title: '2-Bay Elevation, 90° Corner & Matching 3D Gate Layout',
    dims: '2,520 mm nominal post C/C elevation, optional 45° barbed arm, 90° dual-clip corner plan, and double-leaf swing gate.',
    img: '/images/3d-fence/YC-3D-INSTALL-01.png',
    pdf: '/downloads/3d-fence/YC-3D-INSTALL-01.pdf',
    width: 2400,
    height: 1560,
  },
];

export const TRUST_KPIS_3D = [
  { value: '21+ Years', label: 'Direct Wire Mesh Manufacturing (Est. 2005)' },
  { value: '6,000 m²', label: 'Anping Welding & Coating Plant' },
  { value: '60+ Staff', label: 'Engineers & Production Technicians' },
  { value: '100,000+ m² / Yr', label: 'Annual 3D Fence Panel Output' },
  { value: '60+ Countries', label: 'Exported to US, EU, UK, AU & SEA' },
];

export const COMPLIANCE_BADGES_3D = [
  'ISO 9001:2015 (Cert 104035Q7671)',
  'ISO 1461 HDG',
  'ASTM F2453 / F2453M',
  'EN 10223-7',
  'Q235B Steel MTC',
  'SGS / BV Inspected',
];

export interface SystemLineupCard {
  id: string;
  tag: string;
  title: string;
  img: string;
  imgPos?: string;
  width: number;
  height: number;
  alt: string;
  bullets: string[];
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export const SYSTEM_LINEUP_CARDS: SystemLineupCard[] = [
  {
    id: 'standard-3d',
    tag: 'CORE PANEL SERIES',
    title: 'Standard 3D Curved Mesh Panels (V-Mesh)',
    img: '/images/3d-fence/system-01-standard-3d-panel.jpg',
    width: 1120,
    height: 630,
    alt: 'standard black 3d curved welded wire mesh fence panel with horizontal v-bends',
    bullets: [
      'Wire: 3.0–5.0 mm (Raw/Coated: 3.0/4.0, 4.0/5.0 mm; US 6/6 GA)',
      'Mesh: 50×200 mm (2"×8") / 75×150 mm (3"×6") · Width: 2.0 / 2.2 / 2.5 / 3.0 m (8 ft / 8\'2")',
      'Bends: 2–4 cold-formed horizontal V-folds (Nylofor 3D & Prism 3D compatible)',
    ],
    primaryLabel: 'Request Panel Quote',
    primaryHref: '#rfq-3d',
    secondaryLabel: 'View Specs',
    secondaryHref: '#specs-table',
  },
  {
    id: 'heavy-3d',
    tag: 'HIGH-RIGIDITY / FINE MESH',
    title: 'Heavy-Duty & Fine-Mesh 3D Security Panels',
    img: '/images/3d-fence/system-02-heavy-fine-mesh.jpg',
    width: 1120,
    height: 630,
    alt: 'heavy duty 3d welded wire security fence panels with fine mesh aperture',
    bullets: [
      'Wire: 5.0–6.5 mm custom heavy gauge in Galvanized, Galfan, or Stainless Steel',
      'Mesh: 50×100 mm (2"×4") or 50×150 mm (2"×6" Prism 3D specification)',
      'Engineered for industrial parks, logistics hubs, utilities & higher-security sites',
    ],
    primaryLabel: 'Request Heavy-Duty Quote',
    primaryHref: '#rfq-3d',
    secondaryLabel: 'View Specs',
    secondaryHref: '#specs-table',
  },
  {
    id: 'posts-clips',
    tag: 'MODULAR HARDWARE',
    title: 'Matched Fence Posts & Anti-Theft Clips',
    img: '/images/3d-fence/system-03-posts-clips.jpg',
    width: 1120,
    height: 630,
    alt: 'matched peach square and round steel fence posts with anti-theft v-mesh clips',
    bullets: [
      'Profiles: Peach (50×70 / 70×100 mm), Square (40×40–80×80 mm), Rectangular & Round',
      'Wall thickness: 1.0–3.0 mm with waterproof metal/plastic post caps',
      'Concrete embedment (+500 mm) or welded steel flange base plates with anchors',
    ],
    primaryLabel: 'View Post Matrix',
    primaryHref: '#post-systems',
    secondaryLabel: 'Get Price',
    secondaryHref: '#rfq-3d',
  },
  {
    id: 'gates-3d',
    tag: 'ACCESS CONTROL',
    title: 'Matching Swing & Sliding 3D Fence Gates',
    img: '/images/3d-fence/hero-01-installed-green.jpg',
    imgPos: '82% center',
    width: 1152,
    height: 864,
    alt: '3d welded wire mesh fence matching double leaf swing vehicle access gate in ral 6005 green',
    bullets: [
      'Single-leaf pedestrian gates (1.0–1.5 m) & double-leaf vehicle gates (3.0–6.0 m)',
      'Fabricated with matched 3D V-mesh infill and heavy-duty SHS tubular frames',
      'Supplied with adjustable hinges, drop bolts, and Locinox-style security locks',
    ],
    primaryLabel: 'Inquire About Gates',
    primaryHref: '#rfq-3d',
    secondaryLabel: 'View Specs',
    secondaryHref: '#specs-table',
  },
];

// Table A-1: 12-Model Global Metric & Imperial Dual-Unit Specification Table
export const TABLE_A1_PANELS = [
  { code: '3D-063', height: '630 mm (2.1 ft)', width: '2000 / 2200 / 2500 / 3000 mm (6.5–9.8 ft)', aperture: '50×200 mm (2"×8")', wire: '3.0/4.0 mm or 4.0/5.0 mm', bends: '2', clips: '3' },
  { code: '3D-083', height: '830 mm (2.7 ft)', width: '2000 / 2200 / 2500 / 3000 mm (6.5–9.8 ft)', aperture: '50×200 mm (2"×8")', wire: '3.0/4.0 mm or 4.0/5.0 mm', bends: '2', clips: '3' },
  { code: '3D-103', height: '1030 mm (3.4 ft)', width: '2000 / 2200 / 2500 / 3000 mm (6.5–9.8 ft)', aperture: '50×200 mm (2"×8")', wire: '3.0/4.0 mm or 4.0/5.0 mm', bends: '2', clips: '3' },
  { code: '3D-123', height: '1230 mm (4.0 ft)', width: '2500 mm (8\'2") / 2438 mm (8 ft)', aperture: '50×200 (2"×8") or 50×150 mm (2"×6")', wire: '4.0/5.0 mm (6–8 GA)', bends: '2', clips: '3' },
  { code: '3D-143', height: '1430 mm (4.7 ft)', width: '2000 / 2200 / 2500 / 3000 mm (6.5–9.8 ft)', aperture: '50×200 mm (2"×8")', wire: '4.0/5.0 mm (6–8 GA)', bends: '2 (opt. 3)', clips: '3–4' },
  { code: '3D-153', height: '1530 mm (5.0 ft)', width: '2500 mm (8\'2") / 2438 mm (8 ft)', aperture: '50×200 (2"×8") or 50×150 mm (2"×6")', wire: '4.0/5.0 mm (6–8 GA)', bends: '2–3', clips: '4' },
  { code: '3D-163', height: '1630 mm (5.3 ft)', width: '2000 / 2200 / 2500 / 3000 mm (6.5–9.8 ft)', aperture: '50×200 mm (2"×8")', wire: '4.0/5.0 mm (6–8 GA)', bends: '2–3', clips: '4' },
  { code: '3D-173', height: '1730 mm (5.7 ft)', width: '2500 mm (8\'2") / 2000 mm (6.5 ft)', aperture: '50×200 mm (2"×8")', wire: '4.0/5.0 mm (6–8 GA)', bends: '3', clips: '4' },
  { code: '3D-183', height: '1830 mm (6.0 ft)', width: '2500 mm (8\'2") / 2438 mm (8 ft)', aperture: '50×200 (2"×8") or 50×150 mm (2"×6")', wire: '4.0/5.0 mm or 6/6 GA', bends: '3–4', clips: '5' },
  { code: '3D-203', height: '2030 mm (6.7 ft)', width: '2500 / 3000 mm (8\'2" / 9.8 ft)', aperture: '50×200 (2"×8") or 50×100 mm (2"×4")', wire: '4.0/5.0 mm – 6.0 mm', bends: '3–4', clips: '5–6' },
  { code: '3D-223', height: '2230 mm (7.3 ft)', width: '2000 / 2200 / 2500 / 3000 mm (6.5–9.8 ft)', aperture: '50×200 (2"×8") or 50×100 mm (2"×4")', wire: '4.5–6.0 mm', bends: '4', clips: '6' },
  { code: '3D-243', height: '2430 mm (8.0 ft)', width: '2500 mm (8\'2") / 2438 mm (8 ft)', aperture: '50×200 (2"×8") or 50×100 mm (2"×4")', wire: '5.0–6.0 mm (6 GA)', bends: '4', clips: '6–7' },
];

// Table A-2: North American Imperial Quick-Order Matrix (Prism 3-D Compatible)
export const TABLE_A2_IMPERIAL = [
  { height: '4 ft', width: '8 ft / 8\'2"', opening: '2" × 6" or 2" × 8"', gauge: '6 GA (6/6 GA)', bends: '2', brackets: '3' },
  { height: '5 ft', width: '8 ft / 8\'2"', opening: '2" × 6" or 2" × 8"', gauge: '6 GA (6/6 GA)', bends: '3', brackets: '4' },
  { height: '6 ft', width: '8 ft / 8\'2"', opening: '2" × 6" or 2" × 8"', gauge: '6 GA (6/6 GA)', bends: '4', brackets: '5' },
  { height: '8 ft', width: '8 ft / 8\'2"', opening: '2" × 6" or 2" × 8"', gauge: '6 GA (6/6 GA)', bends: '4', brackets: '7' },
];

// Table B: Compatible Post Systems & Fixing Hardware Matrix
export const TABLE_B_POSTS = [
  {
    profile: 'Peach Post',
    sizes: '50×70, 70×100 mm',
    wall: '1.2 mm (custom 1.0–1.5 mm)',
    mounting: 'Plastic / Metal Cap; In-Ground (+500 mm)',
    fixing: 'Integrated hook slots (boltless, anti-theft)',
    bestFor: 'Residential, parks, schools, fast installation',
  },
  {
    profile: 'Square Post',
    sizes: '40×40, 50×50, 60×60 (std), 70×70, 80×80 mm',
    wall: '1.5 / 2.0 / 2.5 mm (range 1.0–3.0 mm)',
    mounting: 'Plastic / Metal Cap; In-Ground or Flanged Base',
    fixing: 'Metal / UV-Nylon clamps + M8 security bolts',
    bestFor: 'Industrial parks, warehouses, commercial sites',
  },
  {
    profile: 'Rectangular Post',
    sizes: '40×60, 60×80 mm',
    wall: '1.5 / 2.0 mm (custom up to 2.5 mm)',
    mounting: 'Plastic / Metal Cap; In-Ground or Flanged Base',
    fixing: 'Spider clamps / full-length steel clamp bar',
    bestFor: 'Municipal perimeters, railways, high-wind zones',
  },
  {
    profile: 'Round Post',
    sizes: 'Ø38, Ø40, Ø42, Ø60 mm (std)',
    wall: '1.5 / 2.0 mm (range 1.0–2.5 mm)',
    mounting: 'Plastic / Metal Cap; In-Ground or Flanged Base',
    fixing: 'U-clips / stainless steel collar clamps',
    bestFor: 'Gardens, sports grounds, sloped terrain',
  },
];

// Table C: 3D Curved vs. 2D Twin Wire vs. Flat Welded Mesh Comparison
export const TABLE_C_COMPARISON = [
  {
    feature: 'Structural Profile',
    d3: 'Cold-formed horizontal V-bends (2–4 ribs)',
    d2: 'Flat panel with double horizontal wires',
    flat: 'Flat single vertical & horizontal wire',
  },
  {
    feature: 'Rigidity & Wind Load',
    d3: 'High rigidity via 3D V-fold geometry',
    d2: 'Ultra-high impact & rigidity (heavy steel)',
    flat: 'Low–medium; prone to sagging over wide spans',
  },
  {
    feature: 'Cost-Effectiveness',
    d3: 'Best overall value (lower steel weight & freight)',
    d2: 'Higher material & container weight cost',
    flat: 'Lowest upfront cost, requires extra bracing',
  },
  {
    feature: 'Security Level',
    d3: 'Medium to High (upgradeable with barbed/razor wire)',
    d2: 'High (sports balls, prisons, heavy industrial)',
    flat: 'Low to Medium (general boundary/enclosure)',
  },
  {
    feature: 'Ideal Projects',
    d3: 'Factories, schools, logistics, residential, highways',
    d2: 'Stadiums (MUGA), prisons, heavy machinery sites',
    flat: 'Temporary boundaries, light garden partitions',
  },
];

// Table D: Anti-Corrosion Surface Treatment & Environment Selection Matrix
export const TABLE_D_FINISHES = [
  {
    system: 'Pre-Galvanized + Polyester Powder Coated',
    zinc: '40–60 g/m²',
    topcoat: '100–120 µm (UV-stabilized)',
    standard: 'EN 10244-2 / ASTM F2453',
    env: 'Inland residential, schools, commercial parks',
    life: '10–12 Years',
  },
  {
    system: 'Hot-Dip Galvanized (HDG) Only',
    zinc: '200–275+ g/m²',
    topcoat: 'Bare bright/matte zinc',
    standard: 'ISO 1461 / ASTM A123',
    env: 'Industrial, highways, railways, agricultural',
    life: '15–20 Years',
  },
  {
    system: 'HDG + Polyester Powder Coated (Duplex)',
    zinc: '150–275 g/m²',
    topcoat: '100–150 µm (RAL 6005/7016/9005)',
    standard: 'ISO 1461 + EN 13438',
    env: 'Public tenders, high-humidity & urban industrial',
    life: '15+ Years (1,000h+ NSS)',
  },
  {
    system: 'Galvanized + Fluidized-Bed PVC Coated',
    zinc: '60–200 g/m²',
    topcoat: '0.8–1.2 mm (thick polymer)',
    standard: 'EN 10245-2',
    env: 'Coastal, marine, salt-spray & chemical zones',
    life: '15–25 Years',
  },
];

// Table E: B2B Commercial Terms, Packaging & Container Loading Reference
export const TABLE_E_COMMERCIAL = [
  {
    term: 'MOQ',
    standard: '100 Panels / Sets',
    custom: '1×20GP Container',
    notes: 'Mixed heights & colors allowed in full container loads',
  },
  {
    term: 'Sample Policy',
    standard: 'Free 300×300 mm Panel + Post Cut',
    custom: '3–5 Days Custom Finish',
    notes: 'Express freight collect (credited toward first bulk order)',
  },
  {
    term: 'Production Lead Time',
    standard: '12–18 Working Days',
    custom: '15–20 Working Days',
    notes: 'Based on 1×40HQ capacity; rush tender schedules available',
  },
  {
    term: '20GP Container Capacity',
    standard: 'Approx. 550–700 Panels (with posts & clips)',
    custom: 'Varies by height & wire gauge',
    notes: 'Exact container loading plan provided with quotation',
  },
  {
    term: '40HQ Container Capacity',
    standard: 'Approx. 1,200–1,500 Panels (on steel pallets)',
    custom: 'Varies by height & wire gauge',
    notes: 'Steel pallets stacked 2–3 tiers with forklift pockets',
  },
  {
    term: 'Export Packaging',
    standard: 'Steel pallet + rubber/cardboard cushion + plastic film + steel belt',
    custom: 'Custom pallet branding & barcode labels',
    notes: 'Fittings packed in waterproof cartons inside plywood boxes',
  },
  {
    term: 'Certifications & QC',
    standard: 'ISO 9001:2015, ISO 1461, Q235B Mill Test Certificate (MTC)',
    custom: 'SGS / BV Third-Party Pre-Shipment Inspection',
    notes: 'Batch caliper, coating thickness & loading reports provided',
  },
  {
    term: 'Trade & Payment Terms',
    standard: 'EXW / FOB Tianjin Xingang Port / CIF / DDP',
    custom: '30% T/T Deposit, 70% vs. B/L Copy / L/C',
    notes: 'Full export docs: CI, PL, B/L, CO / Form E (HS 7314.20 / 7314.39)',
  },
];

export const OEM_OPTIONS_3D = [
  {
    num: '01',
    title: 'Custom Wire Material, Gauge & Aperture',
    desc: '2.0–6.5 mm low-carbon galvanized, Galfan, or stainless steel wire; vertical spacing 50 / 55 / 60 / 75 / 80 mm; standard 50×200, 50×100, 75×150 mm & 2"×6" openings.',
  },
  {
    num: '02',
    title: 'Full RAL Color Matching',
    desc: 'Stock RAL 6005 Moss Green, RAL 7016 Anthracite Grey, RAL 9005 Jet Black + any custom architectural RAL shade.',
  },
  {
    num: '03',
    title: 'Top & Bottom Security Options',
    desc: '30 mm flush top or anti-climb barb overhang; optional 45° cranked arm or Y-arm for razor wire & barbed wire extension.',
  },
  {
    num: '04',
    title: 'Post Mounting Options',
    desc: 'Extended +500 mm for direct concrete embedment or welded steel flange base plates with expansion anchor bolts.',
  },
  {
    num: '05',
    title: 'CAD Layout & Takeoff Support',
    desc: 'Free panel, post, clip, and corner-bracket quantity calculation from your perimeter length or project drawing.',
  },
  {
    num: '06',
    title: 'Private-Label Export Packaging',
    desc: 'Custom pallet stencils, barcode tags, and OEM branded installation manuals for regional fencing wholesalers.',
  },
];

export const OEM_WORKFLOW_3D = [
  { step: '01', title: 'BOQ & CAD Review', desc: 'Send perimeter length, height, terrain, or tender specs for exact panel/post takeoff.' },
  { step: '02', title: 'Sample Approval', desc: 'Confirm raw/coated wire diameter, RAL finish, and post clip fit prior to mass run.' },
  { step: '03', title: 'Automated Production & QC', desc: 'CNC resistance welding, cold V-bending, coating thickness checks, and batch audit.' },
  { step: '04', title: 'Palletized Container Loading', desc: 'Film-wrapped steel pallets loaded into 20GP / 40HQ with full shipping documentation.' },
];

export const MANUFACTURING_STAGES_3D = [
  { num: '01', title: 'Q195 / Q235 Wire Drawing', desc: 'Precision cold-drawn steel wire controlled to ±0.05 mm diameter tolerance.' },
  { num: '02', title: 'CNC Resistance Welding', desc: 'Automated multi-spot welding produces smooth, burr-free intersections.' },
  { num: '03', title: 'Precision Cold V-Bending', desc: 'Hydraulic forming presses 2 to 4 uniform longitudinal V-folds per panel.' },
  { num: '04', title: 'HDG / Acid Pickling & Phosphating', desc: 'Hot-dip galvanizing per ISO 1461 or zinc-phosphate surface pretreatment.' },
  { num: '05', title: 'Powder / Fluidized PVC Coating', desc: '≥100 µm UV-stabilized polyester powder or 0.8–1.2 mm thick PVC finish.' },
  { num: '06', title: 'Multi-Point QC & Steel Pallet Packing', desc: 'Dimensional check, film wrapping, edge guards & forklift-ready pallet strapping.' },
];

export const QC_CHECKPOINTS_3D = [
  {
    title: 'Wire Diameter Verification',
    desc: 'Digital micrometer check on raw steel wire and finished coated wire (±0.05 mm tolerance — zero negative-tolerance shortcuts).',
  },
  {
    title: 'Weld Shear Strength Test',
    desc: 'Every production batch tested for clean, burr-free weld integrity across V-bend stress zones.',
  },
  {
    title: 'Zinc & Coating Thickness Gauge',
    desc: 'Verified via magnetic thickness meter (HDG up to 275 g/m² per ISO 1461; ≥100 µm UV-resistant polyester powder or 0.8–1.2 mm PVC).',
  },
  {
    title: 'Pre-Shipment Inspection & Loading Audit',
    desc: 'Full dimensional, pallet strapping, edge protector, and container loading documentation before balance payment.',
  },
];

export interface QcProofMediaItem {
  src: string;
  width: number;
  height: number;
  alt: string;
  label: string;
  caption: string;
}

// Reserved for verified in-house YueChu factory QC, steel pallet packing & container loading photos
export const QC_PROOF_MEDIA_3D: QcProofMediaItem[] = [];

export const APPLICATIONS_3D = [
  {
    title: 'Industrial Parks & Logistics Warehouses',
    img: '/images/3d-fence/app-01-industrial.jpg',
    width: 1120,
    height: 630,
    alt: '3d welded wire mesh security fence installed around industrial warehouse concrete perimeter',
    spec: 'Recommended: 2.03–2.43 m High, 5.0 mm Wire, 4 V-Bends, Square Post + Barbed Wire Top',
  },
  {
    title: 'Schools, Universities & Campus Grounds',
    img: '/images/3d-fence/system-01-standard-3d-panel.jpg',
    width: 1120,
    height: 630,
    alt: 'v mesh security fencing panels installed around modern school and university campus lawn',
    spec: 'Recommended: 1.53–1.83 m High, 4.0–4.5 mm Wire, Flush Top Safety Edge, RAL 6005 / 7016 / 9005',
  },
  {
    title: 'Residential Communities, Villas & Gardens',
    img: '/images/3d-fence/app-03-residential-garden.jpg',
    width: 1120,
    height: 630,
    alt: '3d garden fence welded wire mesh panels around residential community boundary',
    spec: 'Recommended: 1.23–1.73 m High, 4.0 mm Wire, Peach Post (Boltless Clean Look)',
  },
  {
    title: 'Highways, Railways & Airport Perimeters',
    img: '/images/3d-fence/app-04-highway-toll.jpg',
    width: 1120,
    height: 630,
    alt: '3d curved welded wire mesh fence along highway corridor right of way',
    spec: 'Recommended: 1.83–2.43 m High, HDG + Powder Coated (ISO 1461), 50×200 mm Mesh',
  },
  {
    title: 'Commercial Parking Lots & Retail Centers',
    img: '/images/3d-fence/app-05-commercial-parking.jpg',
    width: 1120,
    height: 630,
    alt: '3d security fence panels with flanged posts bordering commercial car parking lot',
    spec: 'Recommended: 1.53–2.03 m High, Flanged Base Plate Posts for Concrete Slabs',
  },
  {
    title: 'Sports Fields, Parks & Public Infrastructure',
    img: '/images/3d-fence/app-06-sports-park.jpg',
    width: 1120,
    height: 630,
    alt: '3d weld mesh fencing panels enclosing athletic track and municipal sports park',
    spec: 'Recommended: 2.03–3.00 m High, Heavy-Duty 5.0 mm Wire, High-Visibility Open Grid',
  },
];

export const WHY_PARTNER_3D = [
  {
    num: '01',
    title: 'True Wire Diameter Guarantee',
    desc: 'Raw steel wire and finished coated wire diameters are specified and verified separately at ±0.05 mm tolerance.',
  },
  {
    num: '02',
    title: 'Container Space Optimization',
    desc: 'Nested V-bend panel stacking and steel pallet layouts maximize 20GP / 40HQ loading and lower landed freight cost.',
  },
  {
    num: '03',
    title: 'Fast 12–18 Working-Day Bulk Dispatch',
    desc: 'Direct Anping production scheduling with stock RAL 6005 / 7016 / 9005 powder lines and flexible OEM runs.',
  },
  {
    num: '04',
    title: 'Dedicated Export & Customs Documentation',
    desc: 'Complete CI, PL, B/L, CO / Form E, Q235B Mill Test Certificates, and third-party SGS / BV pre-shipment support.',
  },
];

export const FAQ_3D = [
  {
    q: 'What is a 3D welded wire mesh fence (V-mesh fencing), and why does it have horizontal bends?',
    a: 'A 3D welded wire mesh fence—widely known as a 3D curved fence or V-mesh security fencing—is a rigid welded steel panel with 2 to 4 cold-formed horizontal V-shaped folds. These longitudinal ribs dramatically increase panel stiffness and wind-load resistance compared to flat mesh, allowing lighter wire gauges and faster, lower-cost installation without internal steel framing.',
  },
  {
    q: 'How many V-bends and fixing clips do I need for different fence heights?',
    a: 'Bend and clip counts scale directly with panel height: 0.63–1.23 m (2–4 ft) panels use 2 V-bends and 3 clips per post; 1.53–1.73 m (5–5.7 ft) panels use 3 V-bends and 4 clips; 1.93–2.43 m (6.3–8 ft) panels use 4 V-bends and 5–7 clips per post.',
  },
  {
    q: 'Should I specify powder coating or PVC coating over galvanized wire?',
    a: 'For inland commercial, school, and residential sites, hot-dip or electro-galvanized wire + ≥100 µm UV-stabilized polyester powder coating offers the sharpest architectural finish and 10–15+ years of durability. For coastal, marine, or high-chemical industrial zones, we recommend heavy hot-dip galvanizing (ISO 1461) paired with thick fluidized-bed PVC coating (0.8–1.2 mm) for maximum salt-spray protection.',
  },
  {
    q: 'What is your MOQ and standard production lead time for bulk container orders?',
    a: 'Our standard MOQ is 100 panels/sets for stock specifications or 1×20GP container for custom RAL colors and non-standard wire gauges. Typical production lead time is 12–18 working days for stock specs (and 15–20 working days for custom OEM 1×40HQ orders) after deposit and drawing confirmation.',
  },
  {
    q: 'How are 3D fence panels and posts packed to prevent coating damage during sea freight?',
    a: 'Panels are stacked flat on reinforced steel pallets with cardboard/rubber bottom cushions, plastic film wrapping, and heavy-duty steel strapping (typically 50–100 panels per pallet). Posts are individually sleeved in plastic bags and bundled on steel racks, while clamps and bolts ship in waterproof cartons inside plywood cases.',
  },
  {
    q: 'How do I install 3D welded wire mesh fencing (Peach Post vs. Square Post)?',
    a: 'Set posts at standard 2.5 m (or 2.0 m / 8 ft) centers—either embedded 500 mm into concrete footings or bolted onto concrete slabs via welded base plates. With Peach Posts, panels hook directly into integrated side slots without separate bolts for ultra-fast installation; with Square, Rectangular, or Round Posts, panels lock onto the post using metal or UV-nylon anti-theft clamps and M8 security bolts.',
  },
  {
    q: 'Can you manufacture panels compatible with Betafence Nylofor 3D or Prism 3D specifications?',
    a: 'Yes. We routinely produce export-grade 3D panels matching standard European Nylofor 3D (2.5 m width, 50×200 mm aperture, 4.0–5.0 mm wire) and North American Prism 3D (8 ft width, 2"×6" or 2"×8" aperture, 6 GA wire) dimensions, along with compatible post and bracket kits.',
  },
  {
    q: 'Can we request a free sample or third-party inspection (SGS/BV) before mass shipment?',
    a: 'Yes. We provide free 300×300 mm cut-panel coating and post-profile samples (courier freight collect or credited on bulk order), and we welcome SGS, BV, TUV, or client-appointed pre-shipment inspections at our Anping factory.',
  },
];

export const QUOTATION_CHECKLIST_3D = [
  '1. Panel Height & Width (e.g., 1.83 × 2.5 m or 6 ft × 8 ft)',
  '2. Wire Diameter Before & After Coating (e.g., 4.0/5.0 mm or 6 GA)',
  '3. Surface Finish & RAL Color (HDG, Duplex Powder, or PVC; RAL 6005/7016/9005)',
  '4. Post Profile & Mounting Style (Peach / Square / Round; In-Ground or Flanged Base)',
  '5. Total Linear Meters, Panel Quantity, or Target Container Qty (20GP / 40HQ)',
  '6. Destination Port / Delivery City & Matching Gate Quantities',
];

export const RELATED_PRODUCTS_3D = [
  {
    title: '358 High Security Anti-Climb Fence',
    tag: 'HIGH SECURITY · 76.2×12.7 MM',
    desc: 'Heavy 4.0 mm anti-climb, bolt-cutter-resistant prison mesh for data centers, utilities, airports, and substations.',
    href: '/358-security-fence/',
  },
  {
    title: 'Stadium & Sports Court Fence',
    tag: 'SPORTS ENCLOSURE · 3M–6M',
    desc: 'High-impact PE/PVC coated chain link and welded rebound enclosures for football, tennis, and padel courts.',
    href: '/products/stadium-sports-fence/',
  },
  {
    title: 'Zinc Steel Spear-Top Security Fence',
    tag: 'ARCHITECTURAL · HS 7308.90',
    desc: 'Weld-free knock-down galvanized tubular picket fencing for villas, schools, and commercial developments.',
    href: '/products/zinc-steel-fence/',
  },
  {
    title: 'Custom Wrought Iron Fence & Gates',
    tag: 'ORNAMENTAL · CAD FABRICATED',
    desc: 'Bespoke hot-dip galvanized ornamental steel panels and automated driveway gates for estates and hotels.',
    href: '/products/wrought-iron-fence/',
  },
];
