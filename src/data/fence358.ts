// Single Source of Truth for YC-358 High Security Fence (Prison Mesh)
// Dual-unit policy: Metric + Imperial (mm [in], m [ft], kg [lb])
// Aperture red line: Horizontal 76.2 mm [3.0"] (vertical wire spacing) x Vertical 12.7 mm [0.5"] (horizontal wire spacing)

export interface HeightSpecRow {
  heightM: number;
  heightFt: string;
  nominalSize: string;
  exactNaSize?: string;
  weightKg: number;
  weightLb: number;
  postSpec: string;
  postLengthMm: number;
  clampBarSpec: string;
  boltsPerPost: string;
  boltsAvg: number;
  panelsPer20GP: number;
  panelsPer40HQ: number;
  fobLowPerM: number;
  fobHighPerM: number;
}

export const HEIGHT_SPECS: HeightSpecRow[] = [
  {
    heightM: 1.8,
    heightFt: "5.9'",
    nominalSize: '1,800 × 2,515 mm [70.9" × 99.0"]',
    exactNaSize: 'NA Exact: 1,833 × 2,518 mm [72.2" × 99.1"]',
    weightKg: 41.3,
    weightLb: 91,
    postSpec: '2,400 × 60×60 × 2.0–2.5 mm [94.5" × 2.36"×2.36"]',
    postLengthMm: 2400,
    clampBarSpec: '1,800 × 40 × 5.0 mm [70.9" × 1.57" × 0.20"]',
    boltsPerPost: '6–7',
    boltsAvg: 7,
    panelsPer20GP: 360,
    panelsPer40HQ: 540,
    fobLowPerM: 28,
    fobHighPerM: 42,
  },
  {
    heightM: 2.0,
    heightFt: "6.6'",
    nominalSize: '2,000 × 2,515 mm [78.7" × 99.0"]',
    weightKg: 45.9,
    weightLb: 101,
    postSpec: '2,600 × 60×60 × 2.5 mm [102.4" × 2.36"×2.36"]',
    postLengthMm: 2600,
    clampBarSpec: '2,000 × 40/60 × 5.0 mm [78.7" × 1.57"/2.36" × 0.20"]',
    boltsPerPost: '7–8',
    boltsAvg: 8,
    panelsPer20GP: 330,
    panelsPer40HQ: 490,
    fobLowPerM: 31,
    fobHighPerM: 46,
  },
  {
    heightM: 2.4,
    heightFt: "7.9'",
    nominalSize: '2,400 × 2,515 mm [94.5" × 99.0"]',
    exactNaSize: 'NA 8\' Exact: 2,430/2,442 × 2,518 mm [95.7"/96.1" × 99.1"]',
    weightKg: 54.9,
    weightLb: 121,
    postSpec: '3,100 × 60×60×2.5 mm or 80×80×3.0 mm [122.0" × 2.36" / 3.15"]',
    postLengthMm: 3100,
    clampBarSpec: '2,400 × 60 × 5.0 mm [94.5" × 2.36" × 0.20"]',
    boltsPerPost: '9',
    boltsAvg: 9,
    panelsPer20GP: 280,
    panelsPer40HQ: 420,
    fobLowPerM: 38,
    fobHighPerM: 56,
  },
  {
    heightM: 3.0,
    heightFt: "9.8'",
    nominalSize: '3,000 × 2,515 mm [118.1" × 99.0"]',
    exactNaSize: 'NA 10\' Exact: 3,001 × 2,518 mm [118.1" × 99.1"]',
    weightKg: 68.9,
    weightLb: 152,
    postSpec: '3,800 × 80×80 × 3.0 mm [149.6" × 3.15"×3.15" × 0.12"]',
    postLengthMm: 3800,
    clampBarSpec: '3,000 × 80 × 6.0 mm [118.1" × 3.15" × 0.24"]',
    boltsPerPost: '11',
    boltsAvg: 11,
    panelsPer20GP: 220,
    panelsPer40HQ: 330,
    fobLowPerM: 49,
    fobHighPerM: 72,
  },
  {
    heightM: 3.6,
    heightFt: "11.8'",
    nominalSize: '3,600 × 2,515 mm [141.7" × 99.0"]',
    weightKg: 82.5,
    weightLb: 182,
    postSpec: '4,500 × 80×80×3.5 mm or 100×100×3.0 mm [177.2" × 3.15" / 3.94"]',
    postLengthMm: 4500,
    clampBarSpec: '3,600 × 80 × 6.0 mm [141.7" × 3.15" × 0.24"]',
    boltsPerPost: '13–14',
    boltsAvg: 14,
    panelsPer20GP: 180,
    panelsPer40HQ: 270,
    fobLowPerM: 62,
    fobHighPerM: 88,
  },
  {
    heightM: 4.0,
    heightFt: "13.1'",
    nominalSize: '4,000 × 2,515 mm [157.5" × 99.0"]',
    weightKg: 91.6,
    weightLb: 202,
    postSpec: '5,000 × 100×100 × 4.0 mm [196.9" × 3.94"×3.94" × 0.16"]',
    postLengthMm: 5000,
    clampBarSpec: '4,000 × 80/100 × 6.0–8.0 mm [157.5" × 3.15"/3.94"]',
    boltsPerPost: '15–16',
    boltsAvg: 16,
    panelsPer20GP: 155,
    panelsPer40HQ: 235,
    fobLowPerM: 74,
    fobHighPerM: 105,
  },
  {
    heightM: 5.2,
    heightFt: "17.1'",
    nominalSize: '5,200 × 2,515 mm [204.7" × 99.0"]',
    weightKg: 119.2,
    weightLb: 263,
    postSpec: '6,200 × 120×120 × 5.0 mm (or H-Beam) [244.1" × 4.72"×4.72"]',
    postLengthMm: 6200,
    clampBarSpec: '5,200 × 100 × 8.0 mm [204.7" × 3.94" × 0.31"]',
    boltsPerPost: '18–20',
    boltsAvg: 19,
    panelsPer20GP: 120,
    panelsPer40HQ: 180,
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
    wireSpec: '3.0 mm [10 GA]',
    areaDensity: '~5.1 kg/m² [1.04 lb/ft²]',
    weightFactor: 0.56,
    priceFactor: 0.78,
    panelMultiplier: 1,
    delayNote: 'Medium-security commercial perimeters & Clear View / ClearVu style boundaries.',
  },
  {
    id: '358',
    code: 'YC-358 Standard',
    label: 'Standard 358 Prison Mesh',
    wireSpec: '4.0 mm [8 GA]',
    areaDensity: '~9.1 kg/m² [1.86 lb/ft²]',
    weightFactor: 1.0,
    priceFactor: 1.0,
    panelMultiplier: 1,
    delayNote: 'Benchmark high-security anti-climb & hand-tool cut resistance for critical sites.',
  },
  {
    id: '356',
    code: 'YC-356 Heavy',
    label: 'Heavy-Duty 356 Mesh',
    wireSpec: '5.0 mm [6 GA]',
    areaDensity: '~14.2 kg/m² [2.91 lb/ft²]',
    weightFactor: 1.56,
    priceFactor: 1.38,
    panelMultiplier: 1,
    delayNote: 'Upgraded rigidity & elevated attack delay for substations, ports, and defense.',
  },
  {
    id: 'double-skin',
    code: 'YC-358 Double-Skin',
    label: 'Double-Skin Dual 358 System',
    wireSpec: 'Dual 4.0 mm [8 GA] (2 Layers)',
    areaDensity: '~18.2 kg/m² [3.73 lb/ft²]',
    weightFactor: 2.0,
    priceFactor: 1.85,
    panelMultiplier: 2,
    delayNote: 'Layered dual-panel configuration required for extended forced-entry delay specifications.',
  },
];

export interface CorrosionTier {
  id: 'tier1' | 'tier2' | 'tier3';
  name: string;
  shortName: string;
  zincSpec: string;
  powderSpec: string;
  serviceLife: string;
  priceFactor: number;
  bestFor: string;
}

export const CORROSION_TIERS: CorrosionTier[] = [
  {
    id: 'tier1',
    name: 'Tier 1 — Pre-Galvanized Wire + Architectural Powder Coating',
    shortName: 'Tier 1: Pre-Galv + Powder',
    zincSpec: 'Pre-galvanized wire: 40–60 g/m² [0.13–0.20 oz/ft²]',
    powderSpec: 'Electrostatic polyester powder: ≥ 80–100 μm [3.1–3.9 mil]',
    serviceLife: '8–12 Years (Inland C2–C3)',
    priceFactor: 0.92,
    bestFor: 'Inland logistics parks, dry-climate commercial campuses, budget-controlled tenders.',
  },
  {
    id: 'tier2',
    name: 'Tier 2 — Heavy Hot-Dip Galvanized (HDG) + Super-Durable Powder',
    shortName: 'Tier 2: Heavy HDG + Powder',
    zincSpec: 'Panels ≥ 250–280 g/m² [0.82–0.92 oz/ft²] · Posts ≥ 275 g/m² [0.90 oz/ft²] (ASTM A123 / ISO 1461)',
    powderSpec: 'Zinc-rich primer + UV polyester powder: ≥ 100 μm [≥ 3.9 mil] (1,000h+ ASTM B117 salt spray)',
    serviceLife: '15–20+ Years (Coastal / Desert C4–C5)',
    priceFactor: 1.0,
    bestFor: 'GCC Middle East (Saudi, UAE, Qatar), South America coastal ports, data centers, airports.',
  },
  {
    id: 'tier3',
    name: 'Tier 3 — Galfan (Zn-5%Al) or Stainless Steel 304 / 316',
    shortName: 'Tier 3: Galfan / SS 316',
    zincSpec: 'Galfan (95% Zn / 5% Al) ≥ 275 g/m² OR solid AISI 304 / 316 stainless steel wire',
    powderSpec: 'Bare mill/pickled stainless OR optional marine-grade polyester coating ≥ 100 μm',
    serviceLife: '25–30+ Years (Severe Marine / Chemical CX)',
    priceFactor: 2.25,
    bestFor: 'Petrochemical & chemical plants (316 SS), desalination facilities, offshore & severe acid-mist zones.',
  },
];

export const RAL_COLORS = [
  { code: 'RAL 5005', name: 'Signal Blue', hex: '#003870', note: 'YueChu industrial blue' },
  { code: 'RAL 9005', name: 'Jet Black', hex: '#14171a', note: 'Best CCTV contrast' },
  { code: 'RAL 6005', name: 'Moss Green', hex: '#114232', note: 'Standard infrastructure' },
  { code: 'RAL 6009', name: 'Fir Green', hex: '#1f362b', note: 'Deep woodland blend' },
  { code: 'RAL 7016', name: 'Anthracite Grey', hex: '#383e42', note: 'Data centers & modern EPC' },
  { code: 'RAL 1001', name: 'Beige / Desert Sand', hex: '#d0b084', note: 'Middle East / defense' },
  { code: 'RAL 6002', name: 'Leaf / Olive Green', hex: '#2d572c', note: 'Military & perimeter' },
];

export const HARDWARE_TIERS = [
  {
    tier: 'Tier A — Spider Bracket System',
    clampSpec: 'Heavy-duty UV-stabilized / galvanized spider clips spaced every 300 mm [11.8"]',
    positions: 'Line / End / Corner (flexible on stepped slopes)',
    fastenerStd: 'M8 one-way tamper-resistant screw',
    fastenerUpgrade: 'M8 AISI 304 stainless steel security pin-hex bolt',
    securityLevel: 'Commercial & Clear View / Flush-Finish projects',
  },
  {
    tier: 'Tier B — Light-to-Standard Clamp Bar',
    clampSpec: '30 × 6 mm [1.18" × 0.24"] or 40–60 × 5 mm [1.57"–2.36" × 0.20"] flat steel bar',
    positions: 'Line (front-fixed), End (half-bar), Corner (dual-face bar)',
    fastenerStd: 'M8 one-way tamper-resistant cup-head bolt',
    fastenerUpgrade: 'M8 AISI 304 stainless steel shear nut (break-off cone)',
    securityLevel: 'Standard 1.8 m – 3.0 m [5.9\' – 9.8\'] industrial & utility perimeters',
  },
  {
    tier: 'Tier C — Heavy Full-Height Anti-Pry Clamp Bar',
    clampSpec: '80–120 × 6–8 mm [3.15"–4.72" × 0.24"–0.31"] full-height cover bar + corner armor plate',
    positions: 'Line / End / 90° & Acute Corner with anti-pry shroud',
    fastenerStd: 'M8 AISI 304 cup-head through-bolt + shear nut',
    fastenerUpgrade: 'M10 AISI 316 stainless steel shear nut + anti-drill washer',
    securityLevel: 'High-security 3.0 m – 5.2 m [9.8\' – 17.1\'] prisons, airports & defense',
  },
];

export const PSI_TOLERANCES = [
  { item: 'Wire Diameter (Before Coating)', spec: '4.00 mm [0.157"]', tolerance: '±0.05 – 0.10 mm [±0.002" – 0.004"]', method: 'Digital micrometer across 5 random points per batch' },
  { item: 'Mesh Aperture (H × V Center-to-Center)', spec: '76.2 × 12.7 mm [3.00" × 0.50"]', tolerance: '±2.0 mm [±0.08"] (H) / ±1.0 mm [±0.04"] (V)', method: 'Calibrated steel scale & vernier caliper check' },
  { item: 'Panel Height & Width', spec: '1,800–5,200 × 2,515 mm', tolerance: '±10 mm [±0.39"]', method: 'Steel tape measurement on flat inspection table' },
  { item: 'Diagonal Squareness', spec: 'Equal corner-to-corner', tolerance: '≤ ±0.2% of diagonal length', method: 'Cross-diagonal tape check per ASTM F2453' },
  { item: 'Panel Flatness (Bow / Camber)', spec: 'Flat welded plane', tolerance: '≤ ±50 mm [±1.97"] over full span', method: 'Straight-edge deflection check on pallet' },
  { item: 'Weld Shear Strength', spec: '540–615 MPa wire (≥510 MPa)', tolerance: '≥ 75% of wire breaking tensile load', method: 'Universal tensile/shear testing rig per BS 1722-14' },
  { item: 'Zinc & Powder Film Thickness', spec: 'HDG ≥250–280 g/m² · Powder ≥100 μm', tolerance: 'Zero bare spots; Cross-hatch adhesion ASTM D3359 ≥ 4B', method: 'Magnetic dry film thickness (DFT) gauge + cross-cut tape test' },
];

export const STANDARDS_LIST = [
  { code: 'ASTM F2453 / F2453M', scope: 'Standard specification for welded wire mesh fence fabric (aperture, wire, weld shear)' },
  { code: 'ASTM A641 / ASTM A123', scope: 'Zinc-coated carbon steel wire & hot-dip galvanized structural steel posts/panels' },
  { code: 'ASTM B117 / ASTM D3359', scope: '1,000h+ neutral salt spray resistance & cross-hatch powder coating adhesion' },
  { code: 'BS 1722-14 / BS EN 10223-7', scope: 'British & European standards for open-mesh steel panel fences and welded panels' },
  { code: 'BS EN 13438', scope: 'Organic polyester powder coatings on galvanized steel products for construction' },
  { code: 'CSI MasterFormat 32 31 16', scope: 'North American architectural tender specification format for welded wire fences & gates' },
  { code: 'LPS 1175 / ASTM F2781 (System-Rated)', scope: 'Forced-entry delay ratings depend on complete system build; high delay tiers require composite reinforcement or Double-Skin dual panels rather than single-skin 4.0 mm mesh' },
];

export const ENGINEER_CHECKLIST = [
  { step: '01', title: 'Define Threat Delay & Aperture', detail: 'Confirm standard 76.2 × 12.7 mm [3" × 0.5"] 4.0 mm [8 GA] vs. 5.0 mm [6 GA] or Double-Skin if extended forced-entry delay is mandated.' },
  { step: '02', title: 'Lock Exact Height & Wind-Load Post', detail: 'Match height (1.8–5.2 m [5.9\'–17.1\']) with SHS post section (60×60×2.5 mm up to 120×120×5.0 mm or H-Beam), factoring in PE privacy inserts or razor wire wind load.' },
  { step: '03', title: 'Select One Isolated Corrosion Tier', detail: 'Specify Tier 1 (Inland Pre-Galv), Tier 2 (Coastal HDG ≥250–280 g/m² + ≥100 μm powder), or Tier 3 (Galfan / AISI 316 SS for chemical plants).' },
  { step: '04', title: 'Specify Mounting & Anti-Dig Base', detail: 'Choose 75 mm [3"] overlap vs. flush-finish, spider/light/heavy clamp bar, and concrete embedment (600–1,000 mm [23.6"–39.4"]) or anti-dig concrete curb.' },
  { step: '05', title: 'Coordinate Gates, PIDS & PSI Criteria', detail: 'Align matching 358 anti-pry swing/sliding gates, fiber-optic PIDS cable tensioning, and SGS/BV Pre-Shipment Inspection (PSI) tolerances.' },
];

export const CASE_STUDIES = [
  {
    sector: 'Data Center & Substation',
    title: 'Tier-III Hyperscale Data Center & 132 kV Substation Perimeter',
    location: 'Riyadh, Saudi Arabia',
    specs: '4,800 m [15,748 ft] · 3.0 m [9.8\'] YC-358 (4.0 mm) · RAL 9005 Jet Black · 80×80×3.0 mm Posts · Heavy Clamp Bar + PIDS Fiber Sensor Ready',
    outcome: 'Passed SASO/SABER & client CCTV 41% open-area visibility audit; zero corrosion after coastal-desert humidity cycling.',
  },
  {
    sector: 'Aviation & Port Infrastructure',
    title: 'Regional Airport Airside & Bonded Logistics Boundary',
    location: 'Jebel Ali / GCC Corridor',
    specs: '3,400 m [11,155 ft] · 2.4 m [7.9\'] YC-358 + 500 mm [19.7"] Y-Arm BTO-22 SS304 Concertina · Anti-Dig Concrete Curb · 75 mm Overlap',
    outcome: 'Sequenced 40HQ container deliveries on steel anti-scratch pallets cut contractor field installation time by 28%.',
  },
  {
    sector: 'Chemical & Coastal Plant (SS 316)',
    title: 'Coastal Petrochemical Tank Farm High-Corrosion Perimeter',
    location: 'Antofagasta / Coastal Industrial Zone',
    specs: '1,650 m [5,413 ft] · 2.4 m [7.9\'] AISI 316 Stainless Steel 358 Mesh (4.0 mm) · SS316 Clamp Bars & M8 Shear Nuts',
    outcome: 'Eliminated acid-mist and marine-salt flaking where galvanized carbon steel fences previously required replacement every 4 years.',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Does the dense 76.2 × 12.7 mm [3" × 0.5"] 358 mesh obstruct CCTV cameras or night-vision surveillance?',
    a: 'No. Despite its tight anti-climb spacing, standard 4.0 mm [8 GA] 358 welded mesh retains approximately 41% open-area visibility—significantly clearer for long-range CCTV and thermal cameras than chain-link or palisade fencing, especially when finished in matte RAL 9005 Jet Black or RAL 7016 Anthracite Grey to eliminate glare.',
  },
  {
    q: 'How should I specify corrosion protection for coastal Middle East ports or chemical plants?',
    a: 'For standard coastal environments (e.g. Dammam, Dubai, Doha, Lima), specify Tier 2: Hot-Dip Galvanized panels (≥250–280 g/m²) and posts (≥275 g/m²) plus ≥100 μm UV-resistant polyester powder coating rated for 1,000h+ ASTM B117 salt spray. For chemical plants, acid-mist zones, or desalination facilities, specify Tier 3 solid AISI 316 stainless steel 358 panels and SS316 shear fasteners.',
  },
  {
    q: 'Is YC-358 fence compatible with PIDS (Perimeter Intrusion Detection Systems) fiber-optic or microphonic cables?',
    a: 'Yes. Because 358 mesh panels are rigidly resistance-welded at every intersection (≥75% wire tensile shear strength) and clamped continuously along heavy SHS posts, they transmit climbing or cutting vibration cleanly without wind-induced false alarms—making 358 the preferred physical substrate for fence-mounted PIDS.',
  },
  {
    q: 'Can single-skin 4.0 mm [8 GA] 358 mesh meet ASTM F2781 Level IV (6-minute heavy-tool delay)?',
    a: 'No—and buyers should beware suppliers who claim otherwise. Single-skin 4.0 mm [8 GA] 358 mesh provides strong deterrence against climbing and standard hand tools, but high forced-entry delay ratings such as ASTM F2781 Level IV or senior LPS 1175 tiers require composite reinforcement, heavier 5.0 mm [6 GA] steel, or a Double-Skin (dual-layer) 358 system with anti-pry cover bars.',
  },
  {
    q: 'What is the weight of a single 358 fence panel and how many panels fit in a 20GP or 40HQ container?',
    a: 'For standard 4.0 mm [8 GA] black wire at 2,515 mm [99.0"] width, a 2.4 m [7.9\'] panel weighs ~54.9 kg [121 lb] (fitting ~280 panels in a 20GP or ~420 panels in a 40HQ with matching posts & clamp bars), and a 3.0 m [9.8\'] panel weighs ~68.9 kg [152 lb] (~220 panels per 20GP / ~330 per 40HQ), constrained by container payload weight.',
  },
  {
    q: 'What is the difference between 358, 3510, and Clear View / ClearVu style fencing?',
    a: 'Standard 358 uses 4.0 mm [8 GA] wire (~9.1 kg/m² [1.86 lb/ft²]) for high-security perimeters. 3510 uses lighter 3.0 mm [10 GA] wire (~5.1 kg/m² [1.04 lb/ft²]) for cost-sensitive commercial sites. Clear View / ClearVu style fencing refers to the same 76.2 × 12.7 mm anti-climb mesh paired with flush-finish hidden spider brackets or sleek clamp bars for architectural aesthetics.',
  },
  {
    q: 'Should we install 358 panels with a 75 mm [3"] overlap or flush-finish?',
    a: '75 mm [3"] panel overlap clamps two panel edges together behind a single full-height bar on the post face, delivering maximum anti-pry rigidity for prisons, airports, and defense sites (post centers at 2,440 mm [96.1"]). Flush-finish butts panels cleanly against the post for faster installation and a streamlined architectural look (post centers at 2,515 mm [99.0"]).',
  },
  {
    q: 'What is your MOQ, lead time, and SGS / BV Pre-Shipment Inspection (PSI) process?',
    a: 'Standard MOQ is 50 panels (20GP container recommended to optimize ocean freight per meter). Standard stocked specifications ship in 15–25 working days. Before loading, our QC team inspects wire gauge (±0.05–0.10 mm), weld shear (≥75%), DFT coating thickness, and flatness, and we welcome third-party SGS or Bureau Veritas (BV) pre-shipment inspection at our Anping factory.',
  },
];
