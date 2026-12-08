// Single Source of Truth for YC-358 High Security Fence (Prison Mesh)
// Dual-unit policy: Metric + Imperial (mm [in], m [ft], kg [lb])
// Aperture red line: Horizontal 76.2 mm [3.0"] (vertical wire spacing) x Vertical 12.7 mm [0.5"] (horizontal wire spacing)
// Theoretical perpendicular open area = ((76.2 - 4.0) * (12.7 - 4.0)) / (76.2 * 12.7) = 64.91%

export interface HeightSpecRow {
  heightM: number;
  heightFt: string;
  nominalSize: string;
  exactNaSize?: string;
  weightKg: number;
  weightLb: number;
  bayWeightKg: number;
  postSpec: string;
  postLengthMm: number;
  clampBarSpec: string;
  boltsPerPost: string;
  boltsAvg: number;
  panelsOnly20GP: number;
  panelsOnly40HQ: number;
  completeBays20GP: number;
  completeBays40HQ: number;
  fobLowPerM: number;
  fobHighPerM: number;
}

export const CORE_FACT_ROWS = [
  { attribute: 'Product Name', value: '358 Security Fence' },
  { attribute: 'Alternative Names', value: 'Anti-Climb Fence, 358 Prison Mesh' },
  { attribute: 'Standard Mesh Pitch (H × V)', value: '76.2 × 12.7 mm [3.00" × 0.50"]' },
  { attribute: 'Theoretical Clear Opening', value: '72.2 × 8.7 mm [2.84" × 0.34"]' },
  { attribute: 'Standard Wire Diameter', value: '4.0 mm [nominal 8 GA] (mm governs orders)' },
  { attribute: 'Theoretical Open Area', value: '64.91% (perpendicular mesh geometry)' },
  { attribute: 'Theoretical Mesh Weight', value: 'Approx. 9.06 kg/m² [1.86 lb/ft²]' },
  { attribute: 'Standard Panel Width', value: '2,515 mm C/C · 2,518 mm [99.1"] overall' },
  { attribute: 'Base Material & Finish', value: 'Q195/Q235 Steel · Galvanized / Powder Coated / SS 316' },
  { attribute: 'Manufacturer & Origin', value: 'Anping Yuechu Metal Products Co., Ltd. (Anping, China)' },
];

export const HEIGHT_SPECS: HeightSpecRow[] = [
  {
    heightM: 1.8,
    heightFt: "5.9'",
    nominalSize: '1,800 × 2,518 mm [70.9" × 99.1"]',
    exactNaSize: 'Nominal 6\' Class: 1,833 mm [72.2"] panel height',
    weightKg: 41.3,
    weightLb: 91,
    bayWeightKg: 60,
    postSpec: '2,400 × 60×60 × 2.0–2.5 mm [94.5" × 2.36"×2.36"]',
    postLengthMm: 2400,
    clampBarSpec: '1,800 × 40 × 5.0 mm [70.9" × 1.57" × 0.20"]',
    boltsPerPost: '6–7',
    boltsAvg: 7,
    panelsOnly20GP: 440,
    panelsOnly40HQ: 540,
    completeBays20GP: 300,
    completeBays40HQ: 380,
    fobLowPerM: 28,
    fobHighPerM: 42,
  },
  {
    heightM: 2.0,
    heightFt: "6.6'",
    nominalSize: '2,000 × 2,518 mm [78.7" × 99.1"]',
    weightKg: 45.9,
    weightLb: 101,
    bayWeightKg: 66,
    postSpec: '2,600 × 60×60 × 2.5 mm [102.4" × 2.36"×2.36"]',
    postLengthMm: 2600,
    clampBarSpec: '2,000 × 40/60 × 5.0 mm [78.7" × 1.57"/2.36" × 0.20"]',
    boltsPerPost: '7–8',
    boltsAvg: 8,
    panelsOnly20GP: 400,
    panelsOnly40HQ: 490,
    completeBays20GP: 270,
    completeBays40HQ: 340,
    fobLowPerM: 31,
    fobHighPerM: 46,
  },
  {
    heightM: 2.4,
    heightFt: "7.9'",
    nominalSize: '2,400 × 2,518 mm [94.5" × 99.1"]',
    exactNaSize: 'Nominal 8\' Class: 2,430 mm [95.7"] panel (~2,481 mm installed w/ 51 mm gap)',
    weightKg: 55.9,
    weightLb: 123,
    bayWeightKg: 89,
    postSpec: '3,100 × 60×60×2.5 mm or 80×80×3.0 mm [122.0" × 2.36" / 3.15"]',
    postLengthMm: 3100,
    clampBarSpec: '2,400 × 60 × 5.0 mm [94.5" × 2.36" × 0.20"]',
    boltsPerPost: '8–9',
    boltsAvg: 9,
    panelsOnly20GP: 340,
    panelsOnly40HQ: 400,
    completeBays20GP: 200,
    completeBays40HQ: 240,
    fobLowPerM: 38,
    fobHighPerM: 56,
  },
  {
    heightM: 3.0,
    heightFt: "9.8'",
    nominalSize: '3,000 × 2,518 mm [118.1" × 99.1"]',
    exactNaSize: 'Nominal 10\' Class: 3,001 mm [118.1"] panel height',
    weightKg: 68.9,
    weightLb: 152,
    bayWeightKg: 109,
    postSpec: '3,800 × 80×80 × 3.0 mm [149.6" × 3.15"×3.15" × 0.12"]',
    postLengthMm: 3800,
    clampBarSpec: '3,000 × 80 × 6.0 mm [118.1" × 3.15" × 0.24"]',
    boltsPerPost: '10–11',
    boltsAvg: 10,
    panelsOnly20GP: 270,
    panelsOnly40HQ: 320,
    completeBays20GP: 165,
    completeBays40HQ: 200,
    fobLowPerM: 49,
    fobHighPerM: 72,
  },
  {
    heightM: 3.6,
    heightFt: "11.8'",
    nominalSize: '3,600 × 2,518 mm [141.7" × 99.1"]',
    exactNaSize: 'Single panel or stacked 2-panel system',
    weightKg: 82.5,
    weightLb: 182,
    bayWeightKg: 132,
    postSpec: '4,500 × 80×80×3.5 mm or 100×100×3.0 mm [177.2" × 3.15" / 3.94"]',
    postLengthMm: 4500,
    clampBarSpec: '3,600 × 80 × 6.0 mm [141.7" × 3.15" × 0.24"]',
    boltsPerPost: '12–13',
    boltsAvg: 12,
    panelsOnly20GP: 220,
    panelsOnly40HQ: 260,
    completeBays20GP: 135,
    completeBays40HQ: 165,
    fobLowPerM: 62,
    fobHighPerM: 88,
  },
  {
    heightM: 4.0,
    heightFt: "13.1'",
    nominalSize: '4,000 × 2,518 mm [157.5" × 99.1"]',
    exactNaSize: 'Single panel or stacked 2-panel system',
    weightKg: 91.6,
    weightLb: 202,
    bayWeightKg: 155,
    postSpec: '5,000 × 100×100 × 4.0 mm [196.9" × 3.94"×3.94" × 0.16"]',
    postLengthMm: 5000,
    clampBarSpec: '4,000 × 80/100 × 6.0–8.0 mm [157.5" × 3.15"/3.94"]',
    boltsPerPost: '14–16',
    boltsAvg: 15,
    panelsOnly20GP: 195,
    panelsOnly40HQ: 230,
    completeBays20GP: 115,
    completeBays40HQ: 145,
    fobLowPerM: 74,
    fobHighPerM: 105,
  },
  {
    heightM: 5.2,
    heightFt: "17.1'",
    nominalSize: '5,200 × 2,518 mm [204.7" × 99.1"]',
    exactNaSize: 'Stacked 2-panel high-security system',
    weightKg: 119.2,
    weightLb: 263,
    bayWeightKg: 210,
    postSpec: '6,200 × 120×120 × 5.0 mm (or H-Beam) [244.1" × 4.72"×4.72"]',
    postLengthMm: 6200,
    clampBarSpec: '5,200 × 100 × 8.0 mm [204.7" × 3.94" × 0.31"]',
    boltsPerPost: '18–20',
    boltsAvg: 18,
    panelsOnly20GP: 150,
    panelsOnly40HQ: 175,
    completeBays20GP: 85,
    completeBays40HQ: 105,
    fobLowPerM: 102,
    fobHighPerM: 148,
  },
];

export interface WireVariant {
  id: '3510' | '358' | '356' | 'double-skin';
  code: string;
  label: string;
  wireSpec: string;
  areaDensity: string;
  weightFactor: number;
  priceFactor: number;
  panelMultiplier: number;
  delayNote: string;
}

export const WIRE_VARIANTS: WireVariant[] = [
  {
    id: '3510',
    code: '3510',
    label: '3510 Commercial Anti-Climb',
    wireSpec: '3.0 mm [nominal 10 GA]',
    areaDensity: '~5.1 kg/m² [1.04 lb/ft²]',
    weightFactor: 0.56,
    priceFactor: 0.78,
    panelMultiplier: 1,
    delayNote: 'Medium-security commercial perimeters and Clear View / ClearVu style boundaries.',
  },
  {
    id: '358',
    code: 'YC-358 Standard',
    label: 'Standard 358 Security Mesh',
    wireSpec: '4.0 mm [nominal 8 GA]',
    areaDensity: '~9.06 kg/m² [1.86 lb/ft²]',
    weightFactor: 1.0,
    priceFactor: 1.0,
    panelMultiplier: 1,
    delayNote: 'Standard anti-climb and hand-tool cut resistance for industrial and infrastructure perimeters.',
  },
  {
    id: '356',
    code: 'YC-356 Heavy',
    label: 'Heavy-Duty 356 Mesh',
    wireSpec: '5.0 mm [nominal 6 GA]',
    areaDensity: '~14.2 kg/m² [2.91 lb/ft²]',
    weightFactor: 1.56,
    priceFactor: 1.38,
    panelMultiplier: 1,
    delayNote: 'Increased panel stiffness and cut resistance for substations, ports, and high-security sites.',
  },
  {
    id: 'double-skin',
    code: 'YC-358 Double-Skin',
    label: 'Double-Skin Dual 358 System',
    wireSpec: 'Dual 4.0 mm [nominal 8 GA]',
    areaDensity: '~18.1 kg/m² [3.71 lb/ft²]',
    weightFactor: 1.0,
    priceFactor: 1.85,
    panelMultiplier: 2,
    delayNote: 'Two-layer panel build used where project specifications call for extended forced-entry delay.',
  },
];

export interface CorrosionTier {
  id: 'tier1' | 'tier2' | 'tier3';
  name: string;
  shortName: string;
  zincSpec: string;
  powderSpec: string;
  environmentClass: string;
  priceFactor: number;
  bestFor: string;
}

export const CORROSION_TIERS: CorrosionTier[] = [
  {
    id: 'tier1',
    name: 'Option 1 — Pre-Galvanized Wire + Polyester Powder Coating',
    shortName: 'Option 1: Pre-Galv + Powder',
    zincSpec: 'Pre-galvanized wire: 40–60 g/m² [0.13–0.20 oz/ft²]',
    powderSpec: 'Electrostatic polyester powder: 80–100 μm [3.1–3.9 mil]',
    environmentClass: 'Inland & Dry Commercial (C2–C3)',
    priceFactor: 0.92,
    bestFor: 'Inland logistics parks, warehouses, commercial yards, and budget-sensitive tenders.',
  },
  {
    id: 'tier2',
    name: 'Option 2 — Hot-Dip Galvanized (HDG) + UV Polyester Powder',
    shortName: 'Option 2: Heavy HDG + Powder',
    zincSpec: 'Panels ≥ 250–280 g/m² [0.82–0.92 oz/ft²] · Posts ≥ 275 g/m² [0.90 oz/ft²] (ASTM A123 / ISO 1461)',
    powderSpec: 'Zinc-phosphate pretreatment + UV polyester powder ≥ 100 μm [≥ 3.9 mil] (tested to 1,000h neutral salt spray per ISO 9227 / ASTM B117)',
    environmentClass: 'Coastal & High-Humidity Industrial (C4–C5)',
    priceFactor: 1.0,
    bestFor: 'Coastal ports, power substations, data centers, airports, and humid industrial corridors.',
  },
  {
    id: 'tier3',
    name: 'Option 3 — Galfan (Zn-5%Al) or Stainless Steel 304 / 316',
    shortName: 'Option 3: Galfan / SS 304 / 316',
    zincSpec: 'Galfan (95% Zn / 5% Al) ≥ 275 g/m² — OR solid AISI 304 (general corrosion) / AISI 316 (marine & chloride resistance)',
    powderSpec: 'Mill/pickled stainless finish or optional marine polyester coating ≥ 100 μm (material grade selected per site chemistry)',
    environmentClass: 'Marine & Chemical Exposure (Project-Engineered)',
    priceFactor: 2.25,
    bestFor: 'Chemical plants and marine splash zones (AISI 316), coastal food/industrial facilities (AISI 304 / Galfan).',
  },
];

export const RAL_COLORS = [
  { code: 'RAL 5005', name: 'Signal Blue', hex: '#003870', note: 'YueChu industrial blue' },
  { code: 'RAL 9005', name: 'Jet Black', hex: '#14171a', note: 'Low-glare matte black' },
  { code: 'RAL 6005', name: 'Moss Green', hex: '#114232', note: 'Standard infrastructure' },
  { code: 'RAL 6009', name: 'Fir Green', hex: '#1f362b', note: 'Deep woodland blend' },
  { code: 'RAL 7016', name: 'Anthracite Grey', hex: '#383e42', note: 'Modern commercial & industrial' },
  { code: 'RAL 1001', name: 'Beige / Desert Sand', hex: '#d0b084', note: 'Arid & desert sites' },
  { code: 'RAL 6002', name: 'Leaf / Olive Green', hex: '#2d572c', note: 'Perimeter & utility sites' },
];

export const HARDWARE_TIERS = [
  {
    tier: 'Tier A — Spider Bracket System',
    clampSpec: 'Stamped galvanized / powder-coated spider clips spaced ~300 mm [11.8"] apart',
    positions: 'Line / End / Corner (adaptable on stepped slopes)',
    fastenerStd: 'M8 one-way tamper-resistant screw',
    fastenerUpgrade: 'M8 AISI 304 stainless steel pin-hex security bolt',
    securityLevel: 'Commercial & Flush-Finish projects (1.8 m – 2.4 m)',
  },
  {
    tier: 'Tier B — Standard Clamp Bar',
    clampSpec: '40–60 × 5 mm [1.57"–2.36" × 0.20"] flat steel clamp bar',
    positions: 'Line (front-fixed), End (half-bar), Corner (dual-face)',
    fastenerStd: 'M8 cup-head carriage bolt + lock nut',
    fastenerUpgrade: 'M8 AISI 304 stainless steel breakaway shear nut',
    securityLevel: 'Standard 1.8 m – 3.0 m [5.9\' – 9.8\'] industrial & utility perimeters',
  },
  {
    tier: 'Tier C — Heavy Full-Height Clamp Bar',
    clampSpec: '80–100 × 6–8 mm [3.15"–3.94" × 0.24"–0.31"] full-height cover bar',
    positions: 'Line / End / 90° & Acute Corner with continuous seam cover',
    fastenerStd: 'M8 AISI 304 cup-head through-bolt + shear nut',
    fastenerUpgrade: 'M10 AISI 316 stainless steel shear nut + heavy washer',
    securityLevel: 'High-security 3.0 m – 5.2 m [9.8\' – 17.1\'] prisons, airports & critical sites',
  },
];

export const PSI_TOLERANCES = [
  { item: 'Wire Diameter (Pre-Coating)', spec: '4.00 mm [0.157"] (mm governs)', tolerance: '±0.05 – 0.10 mm [±0.002" – 0.004"]', method: 'Digital micrometer across 5 random points per batch' },
  { item: 'Mesh Pitch (H × V C/C)', spec: '76.2 × 12.7 mm [3.00" × 0.50"]', tolerance: 'Factory target ±1.5 mm; acceptance ±2.0 mm (H) / ±1.0 mm (V)', method: 'Calibrated steel scale & digital vernier caliper' },
  { item: 'Panel Width & Height', spec: '1,200–5,200 × 2,518 mm overall', tolerance: '±10 mm [±0.39"] (33 × 76.2 = 2,514.6 mm C/C)', method: 'Steel tape measurement on flat inspection table' },
  { item: 'Diagonal Squareness', spec: 'Equal corner-to-corner', tolerance: '≤ ±0.2% of diagonal length', method: 'Cross-diagonal tape check per ASTM F2453' },
  { item: 'Panel Flatness (Bow / Camber)', spec: 'Flat welded plane', tolerance: '≤ 15 mm/m [0.18 in/ft] (≤ 50 mm across full span)', method: 'Straight-edge deflection check on flat pallet' },
  { item: 'Weld Shear Strength', spec: '4.0 mm wire (min. breaking load ~6,400–7,700 N)', tolerance: 'Weld shear ≥ 75% of wire breaking load (~4,800+ N)', method: 'Batch weld-shear tensile rig per BS 1722-14 / ASTM F2453' },
  { item: 'Zinc & Powder Film Thickness', spec: 'HDG ≥250–280 g/m² · Powder ≥80–120 μm', tolerance: 'Zero bare spots; Cross-hatch adhesion ASTM D3359 ≥ 4B', method: 'Magnetic dry film thickness (DFT) gauge + cross-cut tape test' },
];

export const STANDARDS_GROUPS = [
  {
    group: 'Applicable Product & Coating Standards',
    items: [
      { code: 'ASTM F2453 / F2453M', scope: 'Product specification for welded wire mesh fence fabric (mesh geometry, wire size, weld shear).' },
      { code: 'ASTM A641 / ASTM A123', scope: 'Zinc-coated carbon steel wire and hot-dip galvanized structural steel posts & panels.' },
      { code: 'BS 1722-14 / BS EN 10223-7', scope: 'British and European standards for open-mesh steel panel fences and welded mesh panels.' },
      { code: 'BS EN 13438 / ASTM B117 / D3359', scope: 'Polyester powder coating performance, laboratory salt spray test method, and cross-hatch adhesion.' },
      { code: 'CSI MasterFormat 32 31 16', scope: 'Architectural specification section format used in North American commercial & infrastructure tenders.' },
    ],
  },
  {
    group: 'System-Level Security Test Standards (Project-Specific)',
    items: [
      { code: 'ASTM F2781 / LPS 1175', scope: 'Forced-entry delay standards apply to complete installed fence systems (posts, foundations, toppings, and mesh). Single-skin 4.0 mm panels are not individually certified to Level IV; high-delay builds require 5.0 mm or Double-Skin system engineering.' },
    ],
  },
  {
    group: 'Factory Management & Available Third-Party Inspection',
    items: [
      { code: 'ISO 9001 Quality Management', scope: 'In-house batch traceability from wire rod to welding, coating thickness checks, and export packing.' },
      { code: 'SGS / Bureau Veritas (BV) Inspection', scope: 'Independent pre-shipment inspection (wire gauge, coating DFT, weld shear, quantity) can be arranged per order prior to container loading.' },
    ],
  },
];

export const ENGINEER_CHECKLIST = [
  { step: '01', title: 'Confirm Mesh Gauge & Security Level', detail: 'Select 3.0 mm (3510), standard 4.0 mm (358), 5.0 mm (356), or Double-Skin based on site risk and budget.' },
  { step: '02', title: 'Match Height & Post Section', detail: 'Pair height (1.8–5.2 m [5.9\'–17.1\']) with 60×60 to 120×120 mm SHS posts, accounting for wind load if adding razor wire or privacy slats.' },
  { step: '03', title: 'Choose Surface Treatment Option', detail: 'Match Option 1 (Pre-Galv + Powder), Option 2 (Heavy HDG + Powder), or Option 3 (Galfan / SS 304 / SS 316) to site exposure.' },
  { step: '04', title: 'Confirm Mounting & Foundation', detail: 'Specify 75 mm [3"] overlap or flush-finish, spider clips or full-height clamp bars, and concrete embedment or 152×152×6 mm flange plates.' },
  { step: '05', title: 'Align Gates, Toppings & Packing', detail: 'Include matching 358 swing/sliding gates, Y-arm or 45° barbed wire arms, and container load optimization (20GP / 40HQ).' },
];

export const TYPICAL_APPLICATIONS = [
  {
    sector: 'Data Centers & Power Substations',
    badge: 'Reference Application',
    title: 'Utility Substations & Commercial Data Centers',
    image: '/images/358/case-datacenter.jpg',
    alt: 'Galvanized 358 security fence with Y-arm barbed wire around an industrial utility building',
    specs: 'Typical build: 2.4 m–3.0 m [7.9\'–9.8\'] · 4.0 mm 358 Mesh · Hot-Dip Galvanized or RAL 7016 / 9005 · 80×80×3.0 mm Posts · Y-Arm Topping',
    note: 'Provides clear perimeter sightlines for CCTV cameras while preventing unauthorized climbing around electrical equipment.',
  },
  {
    sector: 'Airports, Ports & Logistics',
    badge: 'Reference Application',
    title: 'Long-Perimeter Aviation, Port & Border Boundaries',
    image: '/images/358/case-airport.jpg',
    alt: 'Green 358 anti-climb perimeter fence with concertina razor wire along an open corridor',
    specs: 'Typical build: 2.4 m–3.6 m [7.9\'–11.8\'] · RAL 6005 Green HDG + Powder · 500 mm [19.7"] Y-Arm + BTO-22 Concertina Razor Wire · Clamp Bar',
    note: 'High structural rigidity over multi-kilometer runs with modular 2,518 mm bays and container-sequenced export pallet packing.',
  },
  {
    sector: 'Coastal & Chemical Facilities',
    badge: 'Reference Application',
    title: 'High-Corrosion Coastal & Industrial Sites',
    image: '/images/358/case-chemical-316.jpg',
    alt: 'Metallic silver 358 security mesh panels with full-height clamp bars and stainless bolts',
    specs: 'Typical build: 2.4 m [7.9\'] · Heavy HDG (≥250 g/m²), Galfan, or Solid AISI 316 Stainless Steel · Matching Stainless Clamp Bars & M8 Shear Nuts',
    note: 'Engineered for salt-laden coastal air or chemical-mist zones where standard pre-galvanized fencing corrodes prematurely.',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Does 76.2 × 12.7 mm [3" × 0.5"] 358 mesh block perimeter visibility or CCTV monitoring?',
    a: 'No. Based on standard 4.0 mm wire at 76.2 × 12.7 mm center-to-center spacing, 358 welded mesh has a theoretical perpendicular open area of 64.91% (72.2 × 8.7 mm clear opening). Actual camera visibility depends on viewing angle, lighting, posts, and finish—matte dark colors like RAL 9005 Black or RAL 7016 Grey are commonly selected to reduce surface reflection.',
  },
  {
    q: 'Which surface treatment should I choose for inland, coastal, or chemical environments?',
    a: 'For inland commercial sites, Option 1 (pre-galvanized wire + 80–100 μm polyester powder) balances cost and durability. For coastal or humid industrial sites, specify Option 2 (hot-dip galvanized ≥250–280 g/m² + ≥100 μm UV polyester powder). For severe marine splash or chemical exposure, specify Option 3 (Galfan, AISI 304, or AISI 316 stainless steel matched to site chemistry).',
  },
  {
    q: 'Can 358 security fence be used with fence-mounted intrusion detection sensors (PIDS)?',
    a: 'Yes. Because 358 panels are rigidly resistance-welded at every wire intersection and securely clamped to square HSS posts, they provide a stable mechanical surface commonly used with fiber-optic or microphonic perimeter detection cables.',
  },
  {
    q: 'Can single-skin 4.0 mm 358 mesh meet ASTM F2781 Level IV or high LPS 1175 delay ratings?',
    a: 'No. Forced-entry standards such as ASTM F2781 and LPS 1175 evaluate complete installed fence systems rather than standalone mesh sheets. Single-skin 4.0 mm 358 mesh deters climbing and standard hand tools, while higher forced-entry delay specifications require heavier 5.0 mm (356) wire, reinforced fixings, or a Double-Skin dual-panel system.',
  },
  {
    q: 'What is the weight of a 358 panel and how many bays fit in a 20GP or 40HQ container?',
    a: 'At 4.0 mm wire (~9.06 kg/m²) and 2,518 mm [99.1"] overall width, a 2.4 m panel weighs ~55.9 kg [123 lb] and a 3.0 m panel weighs ~68.9 kg [152 lb]. Bounded by ocean container payload limits (~21.5 t for 20GP / ~25.5 t for 40HQ), a 40HQ holds approx. 400 panels only (2.4 m) or 240 complete bays including posts, clamp bars, bolts, and pallets (for 3.0 m: ~320 panels only or ~200 complete bays).',
  },
  {
    q: 'What is the difference between 358, 3510, and Clear View / ClearVu style fencing?',
    a: 'Standard 358 uses 4.0 mm wire (~9.06 kg/m²) for high-security perimeters. 3510 uses lighter 3.0 mm wire (~5.1 kg/m²) for commercial boundaries. Clear View / ClearVu style refers to the same 76.2 × 12.7 mm anti-climb mesh paired with flush-finish spider clips or slim clamp bars for a clean architectural appearance.',
  },
  {
    q: 'Should we install 358 panels with a 75 mm [3"] overlap or flush-finish?',
    a: '75 mm [3"] overlap clamps two adjacent panel edges under one full-height bar on the post face (post centers ~2,440 mm [96.1"]) for maximum seam rigidity. Flush-finish aligns panels cleanly at the post centerline (2,540 mm [100"] line-post centers for 2,518 mm panels) for faster installation and a streamlined look.',
  },
  {
    q: 'What are your MOQ, production lead time, and inspection options?',
    a: 'Standard MOQ is 50 panels (a 20GP or 40HQ container is recommended to lower sea freight per meter). Standard specifications ship in 15–20 working days after deposit and drawing approval. In-house QC verifies wire diameter, pitch, weld shear, and coating thickness, and third-party SGS or Bureau Veritas (BV) pre-shipment inspection can be arranged upon request.',
  },
];
