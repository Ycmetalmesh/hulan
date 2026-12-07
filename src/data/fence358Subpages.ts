// Structured engineering data for the 3 commercial 358 Security Fence subpages.
// All metrics reconcile strictly with src/data/fence358.ts:
// Pitch: 76.2 x 12.7 mm [3.00" x 0.50"] | Standard Wire: 4.0 mm (mm governs orders)
// Theoretical perpendicular open area (4.0 mm): 64.91% | Theoretical mesh weight: ~9.06 kg/m2 [1.86 lb/ft2]
// Flush-Finish centers: 2,540 mm [100.0"] | 75 mm Overlap centers: 2,440 mm [96.1"]

export const VARIANT_MATRIX = [
  {
    code: 'YC-3510',
    name: '3510 Light Commercial Anti-Climb',
    wireSpec: '3.0 mm [nominal 10 GA]',
    pitch: '76.2 × 12.7 mm [3.00" × 0.50"]',
    clearOpening: '73.2 × 9.7 mm [2.88" × 0.38"]',
    meshWeight: '~5.10 kg/m² [1.04 lb/ft²]',
    panel24Weight: '~31.5 kg [69 lb]',
    structure: 'Flat panel or 3D V-Beam reinforced',
    typicalUse: 'Commercial parks, schools, logistics depots, solar perimeter boundaries',
  },
  {
    code: 'YC-358 Standard',
    name: '358 Standard High Security Mesh',
    wireSpec: '4.0 mm [nominal 8 GA]',
    pitch: '76.2 × 12.7 mm [3.00" × 0.50"]',
    clearOpening: '72.2 × 8.7 mm [2.84" × 0.34"]',
    meshWeight: '~9.06 kg/m² [1.86 lb/ft²]',
    panel24Weight: '55.9 kg [123 lb]',
    structure: 'Flat rigid panel (most exported spec)',
    typicalUse: 'Substations, data centers, airports, ports, utilities, industrial plants',
  },
  {
    code: 'YC-356 Heavy',
    name: '356 Heavy-Duty High Security',
    wireSpec: '5.0 mm [nominal 6 GA]',
    pitch: '76.2 × 12.7 mm [3.00" × 0.50"]',
    clearOpening: '71.2 × 7.7 mm [2.80" × 0.30"]',
    meshWeight: '~14.16 kg/m² [2.90 lb/ft²]',
    panel24Weight: '~87.3 kg [192 lb]',
    structure: 'Flat heavy-gauge welded panel',
    typicalUse: 'Correctional facilities, defense depots, high-threat energy terminals',
  },
  {
    code: 'YC-358-2D',
    name: '2D Double Horizontal Wire 358',
    wireSpec: '4.0 mm H + 4.0 mm V + 6.0 mm twin stiffening wires',
    pitch: '76.2 × 12.7 mm [3.00" × 0.50"] (stiffener @ 152.4 mm)',
    clearOpening: '72.2 × 8.7 mm [2.84" × 0.34"]',
    meshWeight: '~11.40 kg/m² [2.33 lb/ft²]',
    panel24Weight: '~70.3 kg [155 lb]',
    structure: 'Flat panel with horizontal twin-wire reinforcement',
    typicalUse: 'High-wind coastal zones, tall 3.6 m–5.2 m runs, vibration-sensitive PIDS lines',
  },
  {
    code: 'YC-358-3D',
    name: '3D V-Beam / Clear View Style',
    wireSpec: '3.0 mm (3510) or 4.0 mm (358)',
    pitch: '76.2 × 12.7 mm [3.00" × 0.50"]',
    clearOpening: '72.2 × 8.7 mm [2.84" × 0.34"] (4.0 mm)',
    meshWeight: '~5.10–9.06 kg/m² [1.04–1.86 lb/ft²]',
    panel24Weight: '~31.5–55.9 kg [69–123 lb]',
    structure: '2–4 pressed horizontal V-bends (50–70 mm depth)',
    typicalUse: 'Architectural commercial campuses, business parks, estates using spider clips',
  },
  {
    code: 'YC-358-DS',
    name: 'Double-Skin (Dual-Layer) 358',
    wireSpec: '2 × 4.0 mm panels (front & rear of post)',
    pitch: '76.2 × 12.7 mm [3.00" × 0.50"] × 2 layers',
    clearOpening: 'Staggered dual-plane anti-cut barrier',
    meshWeight: '~18.12 kg/m² [3.71 lb/ft²]',
    panel24Weight: '2 × 55.9 kg [246 lb total/bay]',
    structure: 'Back-to-back panels on heavy SHS/I-beam posts',
    typicalUse: 'Maximum forced-entry delay corridors, critical defense & detention perimeters',
  },
];

export const VARIANT_FAQS = [
  {
    q: 'What is the practical difference between 3510, 358, and 356 mesh?',
    a: 'All three share the same 76.2 × 12.7 mm [3.00" × 0.50"] anti-climb spacing. The last digits indicate nominal wire gauge: 3510 uses 3.0 mm wire (~5.10 kg/m²) for commercial budgets, 358 uses 4.0 mm wire (~9.06 kg/m²) as the standard industrial and utility security specification, and 356 uses 5.0 mm wire (~14.16 kg/m²) for heavy-duty detention or defense sites.',
  },
  {
    q: 'Does adding 3D V-bends (Clear View style) weaken anti-climb performance?',
    a: 'Horizontal V-bends increase out-of-plane bending stiffness—allowing 3.0 mm or 4.0 mm panels to resist wind deflection without thicker posts—while preserving the 76.2 × 12.7 mm spacing. For maximum anti-climb security on prisons or substations, flat 4.0 mm panels with full-height clamp bars remain preferred because V-bends create minor horizontal ledges.',
  },
  {
    q: 'When should a project specify Double-Skin 358 instead of single 4.0 mm panels?',
    a: 'Single-skin 4.0 mm 358 resists hand tools and bolt cutters for standard commercial and utility sites. When a specification requires extended forced-entry delay against power tools or coordinated breaching (such as projects referencing ASTM F2781 or LPS 1175 system tests), Double-Skin dual panels or 5.0 mm 356 panels with heavy anti-pry bars are used.',
  },
  {
    q: 'Does wire gauge follow metric mm or imperial SWG/AWG?',
    a: 'Metric wire diameter in millimeters (3.0 mm, 4.0 mm, or 5.0 mm) governs all YueChu production orders, raw wire drawing, and pre-shipment caliper verification. Imperial gauge labels (10 GA, 8 GA, 6 GA) are listed as nominal market equivalents.',
  },
];

export const POST_SPECS = [
  {
    type: 'SHS Square Post (Standard)',
    section: '60×60×2.5 mm [2.36"×2.36"×0.10"] or 80×80×3.0 mm [3.15"×3.15"×0.12"]',
    heightRange: '1.8 m – 3.0 m [5.9\' – 9.8\']',
    centers: '2,440 mm [96.1"] Overlap / 2,540 mm [100.0"] Flush',
    foundation: '600–800 mm [24"–31"] concrete embed or 200×200×10 mm flange baseplate',
    bestFor: 'General industrial, substations, airports, and data centers',
  },
  {
    type: 'RHS Heavy Rectangular Post',
    section: '80×60×3.0 mm or 100×80×3.5–4.0 mm [3.94"×3.15"×0.14"–0.16"]',
    heightRange: '3.0 m – 4.0 m [9.8\' – 13.1\']',
    centers: '2,440 mm [96.1"] Overlap / 2,540 mm [100.0"] Flush',
    foundation: '800–1,000 mm [31"–39"] concrete footing (300×300 mm min)',
    bestFor: 'High-wind coastal lines, Y-arm concertina toppings, tall utility perimeters',
  },
  {
    type: 'IPE / H-Beam / Heavy SHS Post',
    section: '100×100×4.0–5.0 mm SHS or 120×64 mm IPE Steel Beam',
    heightRange: '4.0 m – 5.2 m [13.1\' – 17.1\']',
    centers: '2,440 mm [96.1"] Overlap / 2,540 mm [100.0"] Flush',
    foundation: '1,000–1,200 mm [39"–47"] engineered concrete footing + anti-dig sill',
    bestFor: 'Prisons, defense depots, Double-Skin 358, and 5.2 m stacked-panel perimeters',
  },
  {
    type: 'Round / Tubular Post',
    section: 'Ø 76×3.0 mm [3.0"] or Ø 89×3.5 mm [3.5"] steel pipe',
    heightRange: '1.8 m – 3.0 m [5.9\' – 9.8\']',
    centers: '2,540 mm [100.0"] Flush (with U-clamps or saddle clips)',
    foundation: '600–800 mm [24"–31"] concrete embed or round flange base',
    bestFor: 'Stepped slopes, curved boundaries, and projects replacing existing pipe-post lines',
  },
];

export const FIXING_TIERS = [
  {
    tier: 'Tier A · Spider Clip Bracket',
    hardware: 'Pressed galvanized or AISI 304 stainless steel spider clip + M8 security bolt',
    seamProtection: 'Point-clamp (7–11 clips per post)',
    fasteners: 'M8×30–40 mm Cup-Head / Torx Pin / Shear Nut',
    application: 'Commercial parks, 3D V-Beam Clear View systems, stepped terrain',
  },
  {
    tier: 'Tier B · Full-Height Clamp Bar (Standard)',
    hardware: '40×5 mm or 60×5 mm [1.57"–2.36" × 0.20"] flat steel bar with slotted holes',
    seamProtection: 'Continuous vertical seam coverage along full panel height',
    fasteners: 'M8×90–110 mm Galvanized or SS304 Carriage Bolt + Shear-Off Nut',
    application: 'Substations, data centers, airports, ports, standard 2.4 m–3.6 m 358 builds',
  },
  {
    tier: 'Tier C · Heavy Anti-Pry Clamp Bar',
    hardware: '80×6 mm to 120×8 mm [3.15"–4.72" × 0.24"–0.31"] beveled anti-pry steel plate',
    seamProtection: 'Full overlap lock + recessed bolt head against crowbar leverage',
    fasteners: 'M10 High-Tensile / SS304 Through-Bolt + Breakaway Shear Nut',
    application: 'Prisons, border zones, defense perimeters, Double-Skin 358 systems',
  },
];

export const GATE_SPECS = [
  {
    type: 'Pedestrian Single Swing Gate',
    clearOpening: '1.0 m – 1.5 m [3.3\' – 4.9\']',
    height: '1.8 m – 3.0 m [5.9\' – 9.8\'] (matches fence line)',
    frame: '50×50×2.5 mm or 60×60×3.0 mm welded SHS frame with 358 mesh infill',
    hardware: 'Heavy-duty adjustable 180° hinges, Locinox / mortise lockbox, optional panic bar',
  },
  {
    type: 'Double-Leaf Vehicle Swing Gate',
    clearOpening: '4.0 m – 8.0 m [13.1\' – 26.2\']',
    height: '2.0 m – 3.6 m [6.6\' – 11.8\']',
    frame: '80×60×3.0 mm or 80×80×3.5 mm SHS leaf frame + 150×150×5.0 mm gate posts',
    hardware: 'Center drop bolts, padlockable slide latch, optional hydraulic/electromechanical openers',
  },
  {
    type: 'Cantilever Sliding Security Gate',
    clearOpening: '4.0 m – 12.0 m [13.1\' – 39.4\']',
    height: '2.0 m – 3.6 m [6.6\' – 11.8\']',
    frame: 'Bottom cantilever C-track beam + 80×60×3.0 mm truss frame + 358 mesh infill',
    hardware: 'No ground track required across roadway; compatible with rack-and-pinion automation & safety photocells',
  },
  {
    type: 'Tracked Sliding Heavy Gate',
    clearOpening: '6.0 m – 14.0 m [19.7\' – 45.9\']',
    height: '2.4 m – 4.0 m [7.9\' – 13.1\']',
    frame: '100×80×4.0 mm heavy welded frame + V-groove steel wheels on inverted angle rail',
    hardware: 'Guide rollers, catch post, heavy electric motor drive, optional top razor coil extension',
  },
];

export const HARDWARE_FAQS = [
  {
    q: 'Should we specify 75 mm Overlap or Flush-Finish post spacing?',
    a: '75 mm [2.95"] Overlap uses 2,440 mm [96.1"] post centers and locks two adjacent panels together under one clamp bar, maximizing joint rigidity and pry resistance. Flush-Finish uses 2,540 mm [100.0"] post centers (2,518 mm overall panel width plus a 22 mm seam covered by the clamp bar or spider clip), reducing panel count by ~4% on long runs.',
  },
  {
    q: 'How do M8 shear-off nuts prevent unauthorized removal?',
    a: 'A shear-off nut has a hexagonal driving portion machined onto a smooth conical body. Once tightened to torque, the hex section snaps off cleanly, leaving a smooth tapered cone that standard wrenches and pliers cannot grip.',
  },
  {
    q: 'Can matching 358 gates be supplied in the same container as the fence panels?',
    a: 'Yes. We fabricate matching single swing, double swing, and cantilever sliding gates in-house with identical 76.2 × 12.7 mm 358 mesh infill and matching RAL powder coating, packed on the same steel pallets or inside the same 20GP/40HQ container.',
  },
];

export const APPLICATION_SECTORS = [
  {
    id: 'data-centers',
    sector: 'Data Centers & Power Substations',
    badge: 'Reference Application',
    image: '/images/358/case-datacenter.jpg',
    alt: 'Galvanized 358 security fence with Y-arm barbed wire around an industrial utility building',
    recommendedHeight: '2.4 m – 3.0 m [7.9\' – 9.8\']',
    recommendedMesh: '4.0 mm YC-358 Standard (or 2D stiffened for PIDS fiber sensors)',
    recommendedCoating: 'Tier 2 Heavy HDG (≥250–280 g/m²) + RAL 7016 / 9005 Polyester Powder',
    recommendedHardware: '80×80×3.0 mm SHS posts, 60×5 mm full-height clamp bar, M8 SS304 shear nuts, Y-arm topping',
    engineeringNotes: [
      'Maintains 64.91% theoretical perpendicular open area so perimeter CCTV and thermal analytics retain clear sightlines.',
      'Rigid welded junctions reduce false wind alarms on fence-mounted fiber-optic or microphonic intrusion detection cables.',
      'Supports grounding / earthing lug provisions on steel posts around high-voltage transformer yards.',
    ],
  },
  {
    id: 'airports-rail',
    sector: 'Airports, Ports & Rail Corridors',
    badge: 'Reference Application',
    image: '/images/358/subpages/sub-app-rail-transit.jpg',
    alt: 'Black 358 anti-climb perimeter fence installed along a rail and transit corridor',
    recommendedHeight: '2.4 m – 3.6 m [7.9\' – 11.8\']',
    recommendedMesh: '4.0 mm YC-358 Standard (Flush-Finish 2,540 mm [100.0"] centers for multi-km runs)',
    recommendedCoating: 'Tier 2 Heavy HDG + RAL 6005 / 9005 UV-stabilized powder (or Zn-Al-Mg / Galfan)',
    recommendedHardware: '80×80×3.0 mm or 100×80×3.5 mm posts, 500 mm Y-arm + BTO-22 concertina razor wire',
    engineeringNotes: [
      'Modular 2,518 mm [99.1"] panel widths and container-sequenced pallet packing streamline installation over multi-kilometer airside and trackside runs.',
      'Tight 8.7 mm [0.34"] vertical clear opening prevents trespassers from climbing or passing contraband across restricted transport corridors.',
      'Optional buried 300 mm anti-dig mesh apron or concrete curb stops under-fence tunneling.',
    ],
  },
  {
    id: 'prisons-defense',
    sector: 'Correctional Facilities & Defense Perimeters',
    badge: 'Field Installation',
    image: '/images/358/real/real-prison-perimeter-full-bay.jpg',
    alt: 'Installed dark green 358 anti-climb security fence with Y-arm concertina razor wire along a correctional perimeter',
    recommendedHeight: '3.6 m – 5.2 m [11.8\' – 17.1\'] (single or stacked panels)',
    recommendedMesh: '5.0 mm YC-356 Heavy or Double-Skin (2 × 4.0 mm) 358 Mesh',
    recommendedCoating: 'Tier 2 Heavy HDG + Polyester Powder (RAL 6005 / 7016 / 9005)',
    recommendedHardware: '100×100×4.0–5.0 mm SHS or IPE posts, Tier C 80–120×6–8 mm anti-pry clamp bar + M10 SS304 shear nuts',
    engineeringNotes: [
      'Stacked panel joints are bolted behind continuous heavy anti-pry bars with zero exposed climbing ledges.',
      'Compatible with double-coil 730–980 mm BTO-22/CBT-65 concertina toppings, anti-scale rotary toppers, and concrete anti-dig footings.',
      'Project-specific third-party witnessing (SGS / BV) and batch mill test certificates (EN 10204 3.1) supplied prior to dispatch.',
    ],
  },
  {
    id: 'coastal-chemical',
    sector: 'Coastal, Petrochemical & Industrial Parks',
    badge: 'Reference Application',
    image: '/images/358/subpages/sub-app-industrial-green.jpg',
    alt: 'Green powder-coated 358 welded wire security fence along an industrial facility boundary',
    recommendedHeight: '2.4 m – 3.0 m [7.9\' – 9.8\']',
    recommendedMesh: '4.0 mm YC-358 in Tier 2 Heavy HDG + Powder (C4–C5) or Tier 3 AISI 316 Stainless Steel',
    recommendedCoating: 'AISI 316 / 316L Stainless Steel (salt-spray & chemical splash) or Heavy HDG + AkzoNobel / Jotun grade powder',
    recommendedHardware: 'AISI 316 stainless steel clamp bars, spider clips, and M8/M10 shear fasteners to prevent galvanic corrosion',
    engineeringNotes: [
      'Eliminates zinc-to-carbon galvanic rust streaks on desalination plants, LNG terminals, refineries, and port quays.',
      'Matching AISI 316 stainless fasteners and post baseplates prevent premature hardware failure in humid salt-laden atmospheres.',
      'Color-matched RAL 6005 Green, RAL 7016 Anthracite, or RAL 1001 Desert Beige finishes blend with industrial site standards.',
    ],
  },
];

export const APPLICATION_FAQS = [
  {
    q: 'Which coating tier is recommended within 5 km of the coastline?',
    a: 'For coastal C4–C5 zones, specify Tier 2 Heavy Hot-Dip Galvanized (≥250–280 g/m² zinc) plus polyester powder coating (≥80–100 µm) with AISI 304/316 stainless fasteners. For direct sea-spray quays, desalination plants, or chemical splash zones, specify Tier 3 AISI 316 stainless steel mesh and hardware.',
  },
  {
    q: 'Are 358 fences compatible with PIDS (Perimeter Intrusion Detection Systems)?',
    a: 'Yes. Because 358 panels are rigidly welded at every 76.2 × 12.7 mm intersection, they transmit cut or climb vibrations consistently to fence-mounted fiber-optic or microphonic sensor cables while minimizing wind-induced false alarms compared to chain-link fencing.',
  },
  {
    q: 'Can YueChu supply different heights or coatings in the same project shipment?',
    a: 'Yes. Mixed orders—for example 2.4 m standard perimeter bays combined with 3.0 m high-risk substation zones and matching gates—can be manufactured and packed in sequenced pallets inside the same 20GP or 40HQ container, subject to a 50-panel minimum order.',
  },
];
