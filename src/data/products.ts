import type { Locale } from '../i18n/ui';

export interface ProductSpecRow {
  param: string;
  standard: string;
  options: string;
}

export interface ProductLocalized {
  name: string;
  shortName: string;
  categoryLabel: string;
  tagline: string;
  seoTitle: string;
  seoDescription: string;
  summaryBullets: string[];
  specs: ProductSpecRow[];
  features: { title: string; desc: string }[];
  applications: string[];
  accessories: { name: string; spec: string }[];
  projects: { title: string; location: string; scope: string }[];
  packaging: { item: string; detail: string }[];
  faqs: { q: string; a: string }[];
}

export interface ProductItem {
  slug: string;
  categoryKey: 'perimeter' | 'welded' | 'sports' | 'residential';
  priority: number;
  hsCode: string;
  moq: string;
  leadTime: string;
  standardRef: string;
  diagramType: '358' | '3d' | 'stadium' | 'zinc' | 'iron' | 'airport';
  locales: Record<Locale, ProductLocalized>;
}

export const PRODUCTS: ProductItem[] = [
  {
    slug: '358-anti-climb-fence',
    categoryKey: 'perimeter',
    priority: 1,
    hsCode: '7314.20 / 7314.39',
    moq: '50 Panels (20GP Recommended)',
    leadTime: '15–20 Days',
    standardRef: 'BS 1722-14 / EN 10223-7',
    diagramType: '358',
    locales: {
      en: {
        name: '358 Anti-Climb Security Fence (Prison Mesh)',
        shortName: '358 Anti-Climb Fence',
        categoryLabel: 'Perimeter Security Fencing',
        tagline:
          'High-density 76.2 × 12.7 mm welded security mesh engineered to prevent climbing, cutting, and intrusion across critical sites.',
        seoTitle: '358 Anti-Climb Security Fence Manufacturer & Supplier | YueChu Fence',
        seoDescription:
          'Factory-direct 358 anti-climb security fence (76.2×12.7mm, 4.0mm wire) from Anping YueChu Fence. Hot-dip galvanized + powder coated, SGS tested, 1000h+ salt spray. Request FOB/CIF quote.',
        summaryBullets: [
          'Aperture: 76.2 × 12.7 mm (3" × 0.5") — finger-proof & bolt-cutter resistant',
          'Wire Diameter: 4.0 mm standard (3.5 mm / 4.5 mm / 5.0 mm custom)',
          'Coating: Hot-Dip Galvanized (≥275 g/m²) + AkzoNobel/Polyester Powder (≥100 μm)',
          'Salt Spray Resistance: ≥1,000 hours (SGS / BV test report available)',
        ],
        specs: [
          { param: 'Mesh Aperture', standard: '76.2 × 12.7 mm (3" × 0.5")', options: '76.2 × 25.4 mm (3510 / 2D)' },
          { param: 'Wire Diameter', standard: '4.0 mm (±0.05 mm)', options: '3.5 mm / 4.5 mm / 5.0 mm' },
          { param: 'Panel Height', standard: '2,400 mm / 3,000 mm', options: '1,800 mm – 5,200 mm' },
          { param: 'Panel Width', standard: '2,515 mm', options: '2,000 mm / 2,500 mm / 3,000 mm' },
          { param: 'Weld Shear Strength', standard: '≥ 75% of wire tensile strength', options: 'Tested per BS 1722-14' },
          { param: 'Post Section (SHS/RHS)', standard: '80 × 80 × 3.0 mm', options: '60×60 / 80×60 / 100×100 / IPE' },
          { param: 'Surface Treatment', standard: 'HDG + Polyester Powder Coated', options: 'Pre-Galv + PVC / Marine Grade' },
          { param: 'Standard Colors', standard: 'RAL 6005 Green / RAL 9005 Black', options: 'RAL 7016 Grey / Any RAL' },
          { param: 'HS Code', standard: '7314.20 / 7314.39', options: 'Export customs verified' },
        ],
        features: [
          {
            title: 'Anti-Climb & Anti-Cut Geometry',
            desc: 'Narrow 12.7 mm vertical spacing blocks toe/finger holds and prevents standard bolt cutters or wire shears from entering the aperture.',
          },
          {
            title: 'Clear CCTV & Visual Line of Sight',
            desc: 'High open-area visibility allows security cameras and guards to monitor perimeter activity clearly day and night.',
          },
          {
            title: '15+ Year Corrosion Protection',
            desc: 'Hot-dip galvanizing paired with UV-resistant architectural powder coating passes 1,000h+ neutral salt spray testing for desert & coastal climates.',
          },
          {
            title: 'Tamper-Proof Clamp Bar Fixing',
            desc: 'Full-length 40×5 mm steel clamp bars with M8 stainless steel cup-head bolts and shear nuts prevent panel removal from the attack side.',
          },
        ],
        applications: [
          'Airports & Aviation Perimeters',
          'Power Substations & Data Centers',
          'Prisons, Detention & Military Bases',
          'Oil, Gas & Petrochemical Plants (GCC)',
          'Seaports, Borders & Logistics Parks',
          'Railway Corridors & Bridges',
        ],
        accessories: [
          { name: 'SHS / RHS Security Posts', spec: '60×60 / 80×80 / 100×100 mm, flanged baseplate or buried +500–800 mm' },
          { name: 'Full-Length Clamp Bar', spec: '40 × 5 mm or 50 × 5 mm flat steel bar with slotted holes' },
          { name: 'Tamper-Proof Fasteners', spec: 'SS304 M8 carriage bolts, washers & shear / security nuts' },
          { name: 'Cranked Extension Arms', spec: '45° single or Y-shaped arm for 3-line barbed wire or BTO-22 concertina razor coil' },
          { name: 'Matching Security Gates', spec: 'Heavy-duty single/double swing & cantilever sliding gates with 358 infill' },
        ],
        projects: [
          { title: 'Riyadh Industrial Logistics Perimeter', location: 'Riyadh, Saudi Arabia', scope: '4,800 m · 3.0 m High 358 Fence + Concertina Coil' },
          { title: 'Solar Substation High-Security Boundary', location: 'Atacama Region, Chile', scope: '3,200 m · 2.4 m High HDG + RAL 7016 358 Fence' },
          { title: 'Port Bonded Warehouse Zone', location: 'Jebel Ali, UAE', scope: '2,150 m · 2.8 m Marine-Coated 358 Mesh + Swing Gates' },
        ],
        packaging: [
          { item: '20GP Container Capacity', detail: 'Approx. 280 – 360 panels (at 2.4m × 2.515m) with matching posts & clamp bars' },
          { item: '40HQ Container Capacity', detail: 'Approx. 620 – 780 panels with full accessories & steel pallets' },
          { item: 'Export Packaging', detail: 'Wrapped in waterproof plastic film, banded on heavy-duty steel pallets with corner guards' },
          { item: 'MOQ & Production Time', detail: 'MOQ 50 panels · Standard lead time 15–20 working days from deposit' },
        ],
        faqs: [
          {
            q: 'Why is 358 security fence called "358"?',
            a: 'The name comes from its imperial measurements: 3" × 0.5" mesh aperture (76.2 × 12.7 mm) welded from 8-gauge wire (4.0 mm diameter).',
          },
          {
            q: 'Can you provide SGS / BV reports and SASO / SABER compliance for Saudi Arabia?',
            a: 'Yes. We provide SGS or BV inspection reports covering wire diameter, tensile strength, zinc coating thickness, and 1,000h+ salt spray, and support SASO/SABER certification.',
          },
          {
            q: 'What surface coating is best for coastal Middle East or South America projects?',
            a: 'For high-salinity coastal areas (e.g. Dammam, Dubai, Lima, Valparaíso), we recommend Hot-Dip Galvanizing (≥275 g/m²) plus ≥100 μm super-durable polyester powder coating.',
          },
          {
            q: 'How is pricing calculated? Why are no prices listed?',
            a: '358 fence cost depends on wire gauge, panel height, post thickness, zinc coating weight, and total container volume. Send your specs for an exact FOB/CIF quote within 12 hours.',
          },
        ],
      },
      ar: {
        name: 'سياج 358 الأمني المضاد للتسلق (شبك الحماية القصوى)',
        shortName: 'سياج 358 المضاد للتسلق',
        categoryLabel: 'السياج الأمني المحيطي',
        tagline:
          'شبك أمني ملحوم عالي الكثافة بفتحات 76.2 × 12.7 مم مصمم لمنع التسلق والقص والاختراق في المنشآت الحيوية.',
        seoTitle: 'مصنع سياج 358 الأمني المضاد للتسلق | YueChu Fence',
        seoDescription:
          'سياج 358 أمني مضاد للتسلق مباشرة من مصنع أنبينغ يوتشو (فتحة 76.2×12.7 مم، سلك 4.0 مم). مجلفن على الساخن ومطلي بودرة، فحص SGS واختبار رش ملحي +1000 ساعة. اطلب عرض سعر.',
        summaryBullets: [
          'مقاس الفتحة: 76.2 × 12.7 مم — يمنع التسلق ويقاوم قواطع الأسلاك',
          'قطر السلك: 4.0 مم قياسي (يتوفر 3.5 / 4.5 / 5.0 مم حسب الطلب)',
          'الطلاء: جلفنة على الساخن (≥275 جم/م²) + طلاء بودرة بوليستر (≥100 ميكرون)',
          'مقاومة الرش الملحي: أكثر من 1,000 ساعة مع تقارير فحص SGS / BV',
        ],
        specs: [
          { param: 'مقاس فتحة الشبك', standard: '76.2 × 12.7 مم', options: '76.2 × 25.4 مم (3510)' },
          { param: 'قطر السلك', standard: '4.0 مم (±0.05 مم)', options: '3.5 / 4.5 / 5.0 مم' },
          { param: 'ارتفاع اللوح', standard: '2,400 مم / 3,000 مم', options: '1,800 مم – 5,200 مم' },
          { param: 'عرض اللوح', standard: '2,515 مم', options: '2,000 / 2,500 / 3,000 مم' },
          { param: 'قوة اللحام', standard: '≥ 75% من قوة شد السلك', options: 'وفق معيار BS 1722-14' },
          { param: 'قطاع العمود', standard: '80 × 80 × 3.0 مم', options: '60×60 / 80×60 / 100×100 مم' },
          { param: 'المعالجة السطحية', standard: 'جلفنة على الساخن + بودرة بوليستر', options: 'طلاء بحري مقاوم للملوحة' },
          { param: 'الألوان القياسية', standard: 'أخضر RAL 6005 / أسود RAL 9005', options: 'رمادي RAL 7016 / أي لون RAL' },
          { param: 'الرمز الجمركي HS', standard: '7314.20 / 7314.39', options: 'معتمد للتخليص الجمركي' },
        ],
        features: [
          {
            title: 'تصميم هندسي مضاد للتسلق والقص',
            desc: 'الفتحات الضيقة بمسافة 12.7 مم تمنع تثبيت الأصابع أو القدمين وتمنع دخول مقصات الحديد التقليدية.',
          },
          {
            title: 'رؤية واضحة لكاميرات المراقبة CCTV',
            desc: 'يسمح الشبك برؤية واضحة عبر المحيط الأمني ليلاً ونهاراً دون حجب مجال كاميرات المراقبة.',
          },
          {
            title: 'مقاومة عالية للتآكل لأكثر من 15 عاماً',
            desc: 'الجلفنة على الساخن مع طلاء البودرة المقاوم للأشعة فوق البنفسجية تجتاز اختبار الرش الملحي لأكثر من 1,000 ساعة لبيئة الخليج الساحلية والصحراوية.',
          },
          {
            title: 'تثبيت بقضبان ضغط ومسامير أمان',
            desc: 'قضيب ضغط معدني بطول العمود مع مسامير ستانلس ستيل M8 وصواميل أمان غير قابلة للفك من الخارج.',
          },
        ],
        applications: [
          'المطارات ومحيط المنشآت الجوية',
          'محطات الكهرباء ومراكز البيانات',
          'السجون والمنشآت العسكرية والأمنية',
          'مشاريع النفط والغاز والبتروكيماويات في الخليج',
          'الموانئ والمناطق اللوجستية والحدود',
          'ممرات السكك الحديدية والجسور',
        ],
        accessories: [
          { name: 'أعمدة فولاذية مربعة/مستطيلة', spec: '60×60 / 80×80 / 100×100 مم بقاعدة تثبيت أو دفن خرساني' },
          { name: 'قضيب تثبيت بطول العمود', spec: 'فولاذ مسطح 40×5 مم أو 50×5 مم' },
          { name: 'مسامير وصواميل أمان', spec: 'ستانلس ستيل SS304 مقاس M8 مقاومة للعبث' },
          { name: 'أذرع علوية للأسلاك الشائكة', spec: 'ذراع مائل 45° أو حرف Y لتركيب أسلاك شائكة أو لولبية BTO-22' },
          { name: 'بوابات أمنية متوافقة', spec: 'بوابات مفصلية أو منزلقة ثقيلة بنفس شبك 358' },
        ],
        projects: [
          { title: 'سياج المنطقة اللوجستية الصناعية بالرياض', location: 'الرياض، المملكة العربية السعودية', scope: '4,800 م · ارتفاع 3.0 م سياج 358 + سلك لولبي' },
          { title: 'محيط محطة طاقة شمسية عالية الأمان', location: 'منطقة أتاكاما، تشيلي', scope: '3,200 م · ارتفاع 2.4 م مجلفن + RAL 7016' },
          { title: 'منطقة مستودعات الميناء الحرة', location: 'جبل علي، الإمارات العربية المتحدة', scope: '2,150 م · ارتفاع 2.8 م طلاء بحري + بوابات' },
        ],
        packaging: [
          { item: 'سعة حاوية 20 قدم (20GP)', detail: 'حوالي 280 – 360 لوح (مقاس 2.4×2.515 م) مع الأعمدة والإكسسوارات' },
          { item: 'سعة حاوية 40 قدم (40HQ)', detail: 'حوالي 620 – 780 لوح مع الطبليات الفولاذية وكامل الملحقات' },
          { item: 'التغليف للتصدير', detail: 'تغليف بغشاء بلاستيكي مقاوم للرطوبة وتثبيت على طبليات حديدية مع حواف حماية' },
          { item: 'الحد الأدنى ومدة التسليم', detail: 'الحد الأدنى 50 لوح · مدة التصنيع 15–20 يوم عمل' },
        ],
        faqs: [
          {
            q: 'هل توفرون تقارير فحص SGS / BV وشهادة SASO / SABER للسعودية؟',
            a: 'نعم، نوفر تقارير فحص SGS أو BV لسمك الزنك وقطر السلك وقوة الشد واختبار الرش الملحي، مع دعم كامل لمتطلبات سابر (SABER) في السعودية وESMA في الإمارات.',
          },
          {
            q: 'ما هو أفضل طلاء للمناطق الساحلية في الخليج العربي؟',
            a: 'للمناطق الساحلية عالية الرطوبة والملوحة (مثل الدمام، جدة، دبي، الدوحة) نوصي بالجلفنة على الساخن (≥275 جم/م²) مع طلاء بودرة بوليستر بسمك لا يقل عن 100 ميكرون.',
          },
          {
            q: 'كيف يتم احتساب السعر ولماذا لا تُعرض الأسعار بالمتر؟',
            a: 'يعتمد السعر على قطر السلك وارتفاع اللوح وسمك العمود ونوع الطلاء وإجمالي الكمية. أرسل مواصفات مشروعك وسنرسل لك عرض سعر FOB/CIF خلال 12 ساعة.',
          },
        ],
      },
      es: {
        name: 'Malla Antiescalada 358 de Alta Seguridad',
        shortName: 'Malla Antiescalada 358',
        categoryLabel: 'Seguridad Perimetral',
        tagline:
          'Panel electrosoldado de alta densidad (76.2 × 12.7 mm) diseñado contra escalamiento y corte para infraestructura crítica.',
        seoTitle: 'Fabricante de Malla Antiescalada 358 | YueChu Fence',
        seoDescription:
          'Malla de alta seguridad 358 directa de fábrica en Anping (76.2×12.7mm, alambre 4.0mm). Galvanizado en caliente + pintura poliéster, informes SGS. Solicite cotización FOB/CIF.',
        summaryBullets: [
          'Abertura: 76.2 × 12.7 mm — impide el agarre y el uso de cizallas',
          'Alambre: 4.0 mm estándar (opciones 3.5 / 4.5 / 5.0 mm)',
          'Recubrimiento: Galvanizado en caliente (≥275 g/m²) + Poliéster (≥100 μm)',
          'Niebla Salina: ≥1,000 horas con informe de prueba SGS / BV',
        ],
        specs: [
          { param: 'Abertura de Malla', standard: '76.2 × 12.7 mm', options: '76.2 × 25.4 mm' },
          { param: 'Diámetro de Alambre', standard: '4.0 mm', options: '3.5 / 4.5 / 5.0 mm' },
          { param: 'Altura del Panel', standard: '2,400 mm / 3,000 mm', options: '1,800 – 5,200 mm' },
          { param: 'Ancho del Panel', standard: '2,515 mm', options: '2,000 / 2,500 / 3,000 mm' },
          { param: 'Poste Metálico', standard: '80 × 80 × 3.0 mm', options: '60×60 / 100×100 mm' },
          { param: 'Recubrimiento', standard: 'Galvanizado + Poliéster RAL', options: 'Grado Marino' },
          { param: 'Código HS', standard: '7314.20 / 7314.39', options: 'Verificado exportación' },
        ],
        features: [
          { title: 'Antiescalada y Anticorte', desc: 'Abertura estrecha de 12.7 mm que bloquea pies, dedos y herramientas de corte.' },
          { title: 'Alta Visibilidad CCTV', desc: 'Permite monitoreo perimetral continuo sin obstrucciones.' },
          { title: 'Durabilidad >15 Años', desc: 'Doble protección galvanizada y pintura electrostática UV para climas exigentes.' },
          { title: 'Fijación Antivandálica', desc: 'Pletina continua con pernos inoxidables M8 y tuercas de seguridad.' },
        ],
        applications: ['Aeropuertos', 'Subestaciones Eléctricas', 'Centros de Datos', 'Puertos y Minería', 'Prisiones e Infraestructura'],
        accessories: [
          { name: 'Postes SHS / RHS', spec: '60×60 / 80×80 / 100×100 mm con placa base o empotrados' },
          { name: 'Pletina de Fijación', spec: '40 × 5 mm de longitud completa con pernos SS304 M8' },
          { name: 'Brazos para Concertina', spec: 'Brazo inclinado 45° o tipo Y para concertina BTO-22' },
        ],
        projects: [
          { title: 'Subestación Solar Norte', location: 'Atacama, Chile', scope: '3,200 m · Altura 2.4 m RAL 7016' },
          { title: 'Parque Logístico Industrial', location: 'Riad, Arabia Saudita', scope: '4,800 m · Altura 3.0 m + Concertina' },
        ],
        packaging: [
          { item: 'Contenedor 20GP', detail: 'Aprox. 280 – 360 paneles con postes y accesorios' },
          { item: 'Contenedor 40HQ', detail: 'Aprox. 620 – 780 paneles en pallets metálicos' },
          { item: 'Plazo de Entrega', detail: '15–20 días hábiles desde confirmación' },
        ],
        faqs: [
          {
            q: '¿Entregan certificados SGS o BV para exportación a Sudamérica?',
            a: 'Sí, emitimos informes SGS/BV de calibre de alambre, espesor de zinc y niebla salina de 1,000+ horas.',
          },
        ],
      },
    },
  },
  {
    slug: '3d-welded-wire-mesh-fence',
    categoryKey: 'welded',
    priority: 2,
    hsCode: '7314.20 / 7314.39',
    moq: '100 Panels',
    leadTime: '12–18 Days',
    standardRef: 'ASTM F2453 / ISO 1461 / EN 10223-7',
    diagramType: '3d',
    locales: {
      en: {
        name: '3D Welded Wire Mesh Fence (3D Curved V-Mesh Panels)',
        shortName: '3D Welded Wire Mesh Fence',
        categoryLabel: 'Welded Mesh Fence',
        tagline: 'Rigid V-bend reinforced welded mesh panels with Peach, Square, or Round posts for industrial parks, schools, and highways.',
        seoTitle: '3D Curved Welded Wire Mesh Fence Factory Supplier | YueChu Fence',
        seoDescription: 'Factory-direct 3D curved V-bend welded mesh fence with posts and clips. 50×200mm aperture, 4.0–5.0mm wire, HDG + RAL powder coated.',
        summaryBullets: [
          'Aperture: 50 × 200 mm (50 × 100 mm / 50 × 150 mm available)',
          'Wire Diameter: 4.0 mm / 4.5 mm / 5.0 mm with 2–4 V-shaped rigidity bends',
          'Matching Posts: Peach Post, 60×60 mm Square Post, or Ø48/60 mm Round Post',
          'Surface: Hot-Dip Galvanized or Electro-Galvanized + Polyester Powder Coating',
        ],
        specs: [
          { param: 'Mesh Aperture', standard: '50 × 200 mm', options: '50 × 100 mm / 55 × 200 mm' },
          { param: 'Wire Diameter', standard: '4.0 mm / 5.0 mm', options: '3.5 mm – 6.0 mm' },
          { param: 'Panel Height', standard: '1,830 mm / 2,030 mm', options: '1,030 mm – 2,430 mm' },
          { param: 'Panel Width', standard: '2,500 mm', options: '2,000 mm / 3,000 mm' },
          { param: 'V-Bends per Panel', standard: '3 or 4 Bends', options: 'Based on panel height' },
          { param: 'HS Code', standard: '7314.20 / 7314.39', options: 'Export verified' },
        ],
        features: [
          { title: 'V-Bend Structural Rigidity', desc: 'Pressed triangular V-folds increase panel strength against wind load and impact.' },
          { title: 'Fast Modular Installation', desc: 'Pre-punched posts and metal/UV-nylon clips cut on-site installation labor by up to 40%.' },
        ],
        applications: ['Industrial & Logistics Parks', 'Highways & Railways', 'Schools & Universities', 'Commercial Warehouses', 'Public Parks'],
        accessories: [
          { name: 'Peach / Square / Round Posts', spec: '60×60×2.0 mm SHS or 70×100 mm Peach Post with waterproof cap' },
          { name: 'Mounting Clips & Bolts', spec: 'Stainless steel / UV-stabilized plastic clips + M8 security bolts' },
        ],
        projects: [
          { title: 'Dammam Industrial Park Phase II', location: 'Dammam, Saudi Arabia', scope: '6,500 m · 2.03m 3D Curved Fence RAL 6005' },
        ],
        packaging: [
          { item: '20GP Container Capacity', detail: 'Approx. 550 – 700 panels with matching posts & clips' },
          { item: '40HQ Container Capacity', detail: 'Approx. 1,200 – 1,500 panels on steel pallets' },
        ],
        faqs: [
          { q: 'Which post type is better: Peach Post or Square Post?', a: 'Peach posts allow fast clip-free hooking for smooth terrain, while 60×60 mm square posts with metal clips offer higher security and easier stepping on slopes.' },
        ],
      },
      ar: {
        name: 'سياج الشبك الملحوم المنحني ثلاثي الأبعاد (3D V-Bend)',
        shortName: 'سياج شبكي منحني 3D',
        categoryLabel: 'سياج الشبك الملحوم',
        tagline: 'ألواح شبك ملحوم مقواة بثنيات حرف V مع أعمدة خوخية أو مربعة للمجمعات الصناعية والمدارس والطرق.',
        seoTitle: 'مصنع سياج شبكي منحني 3D | YueChu Fence',
        seoDescription: 'سياج شبكي منحني ثلاثي الأبعاد 3D مباشر من المصنع مع الأعمدة والمثبتات. فتحة 50×200 مم وسلك 4.0-5.0 مم.',
        summaryBullets: [
          'مقاس الفتحة: 50 × 200 مم',
          'قطر السلك: 4.0 / 4.5 / 5.0 مم مع 2–4 ثنيات تقوية',
          'الأعمدة المتوافقة: عمود خوخي أو مربع 60×60 مم',
          'طلاء جلفنة + بودرة بوليستر بألوان RAL',
        ],
        specs: [
          { param: 'مقاس الفتحة', standard: '50 × 200 مم', options: '50 × 100 مم' },
          { param: 'قطر السلك', standard: '4.0 / 5.0 مم', options: '3.5 – 6.0 مم' },
          { param: 'ارتفاع اللوح', standard: '1,830 / 2,030 مم', options: '1,030 – 2,430 مم' },
          { param: 'الرمز الجمركي HS', standard: '7314.20 / 7314.39', options: 'معتمد للتصدير' },
        ],
        features: [
          { title: 'صلابة هيكلية بثنيات V', desc: 'ثنيات مثلثية مدمجة تزيد مقاومة اللوح للرياح والصدمات.' },
          { title: 'تركيب سريع واقتصادي', desc: 'نظام تثبيت معياري يقلل وقت وتكلفة التركيب في الموقع.' },
        ],
        applications: ['المناطق الصناعية', 'الطرق السريعة', 'المدارس والجامعات', 'المستودعات والحدائق'],
        accessories: [{ name: 'أعمدة ومثبتات', spec: 'أعمدة 60×60 مم مع مشابك تثبيت ومسامير أمان' }],
        projects: [{ title: 'توسعة المنطقة الصناعية بالدمام', location: 'الدمام، السعودية', scope: '6,500 م · ارتفاع 2.03 م' }],
        packaging: [{ item: 'سعة حاوية 40HQ', detail: 'حوالي 1,200 – 1,500 لوح مع الأعمدة' }],
        faqs: [{ q: 'ما هي الألوان المتوفرة؟', a: 'الأخضر RAL 6005 والأسود RAL 9005 والرمادي RAL 7016، أو أي لون RAL حسب المشروع.' }],
      },
      es: {
        name: 'Malla Plegada 3D Electrosoldada',
        shortName: 'Malla Plegada 3D',
        categoryLabel: 'Malla Electrosoldada',
        tagline: 'Paneles electrosoldados con pliegues en V para parques industriales, carreteras, colegios y bodegas.',
        seoTitle: 'Fabricante de Malla Plegada 3D | YueChu Fence',
        seoDescription: 'Malla plegada 3D directa de fábrica con postes y grapas. Abertura 50×200mm, alambre 4.0–5.0mm.',
        summaryBullets: ['Abertura 50×200 mm', 'Alambre 4.0 / 5.0 mm', 'Postes cuadrados o tipo durazno', 'Galvanizado + Poliéster RAL'],
        specs: [
          { param: 'Abertura', standard: '50 × 200 mm', options: '50 × 100 mm' },
          { param: 'Alambre', standard: '4.0 / 5.0 mm', options: '3.5 – 6.0 mm' },
          { param: 'Código HS', standard: '7314.20 / 7314.39', options: 'Exportación' },
        ],
        features: [{ title: 'Pliegues Estructurales en V', desc: 'Mayor rigidez estructural y estética limpia.' }],
        applications: ['Parques Industriales', 'Carreteras', 'Colegios', 'Bodegas'],
        accessories: [{ name: 'Postes y Grapas', spec: 'Poste 60×60 mm + grapas metálicas/nylon UV' }],
        projects: [{ title: 'Parque Industrial', location: 'Santiago, Chile', scope: '4,000 m · Altura 2.03 m' }],
        packaging: [{ item: 'Contenedor 40HQ', detail: '1,200 – 1,500 paneles completos' }],
        faqs: [{ q: '¿Incluye postes y fijaciones?', a: 'Sí, suministramos el sistema completo listo para instalar.' }],
      },
    },
  },
  {
    slug: 'stadium-sports-fence',
    categoryKey: 'sports',
    priority: 3,
    hsCode: '7314.20 / 7314.31 / 7308.90',
    moq: '300 m²',
    leadTime: '15–20 Days',
    standardRef: 'EN 10223-6 / ASTM A392',
    diagramType: 'stadium',
    locales: {
      en: {
        name: 'Stadium & Sports Court Fencing System',
        shortName: 'Stadium & Sports Fence',
        categoryLabel: 'Sports Fencing',
        tagline: 'High-impact PE/PVC coated chain link and welded sports enclosures (3m–6m) for football pitches, tennis courts, and padel venues.',
        seoTitle: 'Stadium & Sports Court Fence Manufacturer | YueChu Fence',
        seoDescription: 'Factory-direct 3m–6m stadium and playground fencing. PE/PVC coated chain link & rigid welded rebound panels for football, basketball, and tennis courts.',
        summaryBullets: [
          'Height: 3.0 m, 4.0 m, 5.0 m, 6.0 m modular pipe frame systems',
          'Infill: Heavy-duty PE/PVC Coated Chain Link (50×50 mm) or Welded Rebound Mesh',
          'Frame: Ø60 / Ø75 mm Hot-Dip Galvanized Steel Round Posts + Cross Rails',
          'HS Code: 7314.31 / 7308.90 (lower tariff exposure in multiple markets)',
        ],
        specs: [
          { param: 'System Height', standard: '4,000 mm', options: '3,000 mm – 6,000 mm' },
          { param: 'Mesh Type', standard: 'PE Coated Chain Link 50×50 mm', options: 'Welded Mesh 50×100 mm' },
          { param: 'Wire Diameter', standard: '3.8 mm (2.5 mm core + PE)', options: '3.5 – 4.5 mm' },
          { param: 'Main Post', standard: 'Ø75 × 2.5 mm Steel Pipe', options: 'Ø60 / Ø89 mm' },
          { param: 'HS Code', standard: '7314.20 / 7314.31 / 7308.90', options: 'Chain link & structure' },
        ],
        features: [
          { title: 'Ball-Impact Elastic Absorption', desc: 'Flexible PE-coated chain link absorbs high-speed ball impacts without permanent deformation.' },
          { title: 'Modular Knock-Down Assembly', desc: 'Flat-packed tubular frames and rolled mesh maximize container loading and simplify field installation.' },
        ],
        applications: ['Football & Futsal Pitches', 'Tennis & Basketball Courts', 'School Sports Complexes', 'Municipal Recreation Parks'],
        accessories: [{ name: 'Tubular Frame & Tension Wires', spec: 'Top/bottom rails, tension bars, wind screens & access gates' }],
        projects: [{ title: 'Municipal Sports Complex', location: 'Doha, Qatar', scope: '8 Courts · 4.0 m PE-Coated Stadium Fence' }],
        packaging: [{ item: 'Container Loading', detail: 'Knocked-down steel posts bundled + chain link rolls wrapped in woven bags' }],
        faqs: [{ q: 'Can you customize for padel or multi-sport courts?', a: 'Yes, we fabricate custom frame heights, integrated lighting poles, and anti-climb lower rebound zones.' }],
      },
      ar: {
        name: 'سياج الملاعب الرياضية والنوادي (3م – 6م)',
        shortName: 'سياج الملاعب الرياضية',
        categoryLabel: 'سياج الملاعب الرياضية',
        tagline: 'أنظمة سياج مرنة ومقاومة للصدمات بارتفاع 3 إلى 6 أمتار لملاعب كرة القدم والتنس وكرة السلة والمدارس.',
        seoTitle: 'مصنع سياج الملاعب الرياضية | YueChu Fence',
        seoDescription: 'سياج ملاعب رياضية بارتفاع 3-6 أمتار بشبك مكسو PE/PVC وإطار أنابيب مجلفن.',
        summaryBullets: ['ارتفاع 3م – 6م', 'شبك مجدول مكسو PE 50×50 مم أو شبك ملحوم', 'أعمدة أنبوبية مجلفنة Ø75 مم', 'مناسب لملاعب الخليج والمدارس'],
        specs: [
          { param: 'الارتفاع', standard: '4,000 مم', options: '3,000 – 6,000 مم' },
          { param: 'نوع الشبك', standard: 'شبك مجدول مكسو PE 50×50 مم', options: 'شبك ملحوم' },
          { param: 'الرمز الجمركي HS', standard: '7314.31 / 7308.90', options: 'معتمد للتصدير' },
        ],
        features: [{ title: 'امتصاص صدمات الكرة', desc: 'شبك مرن مقاوم للصدمات ولا يتشوه مع الاستخدام المكثف.' }],
        applications: ['ملاعب كرة القدم', 'ملاعب التنس والسلة', 'الأندية والمدارس'],
        accessories: [{ name: 'إطارات وأبواب ملاعب', spec: 'أنابيب علوية وسفلية وأسلاك شد وبوابات دخول' }],
        projects: [{ title: 'مجمع ملاعب بلدية', location: 'الدوحة، قطر', scope: '8 ملاعب · ارتفاع 4.0 م' }],
        packaging: [{ item: 'التغليف', detail: 'حزم أنابيب فولاذية مع لفات الشبك المكسو' }],
        faqs: [{ q: 'هل يتحمل الشبك حرارة الشمس في الخليج؟', a: 'نعم، نستخدم طلاء PE مقاوم للأشعة فوق البنفسجية لمنع التشقق وتغير اللون.' }],
      },
      es: {
        name: 'Cerco para Estadios y Canchas Deportivas',
        shortName: 'Cerco Deportivo',
        categoryLabel: 'Cercado Deportivo',
        tagline: 'Cerramientos deportivos de 3m a 6m en malla ciclónica recubierta PE/PVC o panel electrosoldado.',
        seoTitle: 'Fabricante de Cercos para Estadios y Canchas | YueChu Fence',
        seoDescription: 'Cercos deportivos de 3m a 6m directos de fábrica para canchas de fútbol, tenis y multicanchas.',
        summaryBullets: ['Altura 3m – 6m', 'Malla ciclónica PE 50×50 mm', 'Postes tubulares galvanizados Ø75 mm', 'Código HS 7314.31 / 7308.90'],
        specs: [
          { param: 'Altura', standard: '4,000 mm', options: '3,000 – 6,000 mm' },
          { param: 'Código HS', standard: '7314.31 / 7308.90', options: 'Exportación' },
        ],
        features: [{ title: 'Alta Resistencia al Impacto', desc: 'Diseñado para canchas deportivas de alto tráfico.' }],
        applications: ['Canchas de Fútbol', 'Tenis y Pádel', 'Colegios y Estadios'],
        accessories: [{ name: 'Marcos y Puertas', spec: 'Tubos galvanizados, tensores y portones de acceso' }],
        projects: [{ title: 'Complejo Deportivo', location: 'Lima, Perú', scope: '6 Canchas · Altura 4.0 m' }],
        packaging: [{ item: 'Carga en Contenedor', detail: 'Estructura desmontable + rollos de malla PE' }],
        faqs: [{ q: '¿Se puede personalizar el color?', a: 'Sí, verde deportivo RAL 6005, negro RAL 9005 o azul.' }],
      },
    },
  },
  {
    slug: 'zinc-steel-fence',
    categoryKey: 'residential',
    priority: 4,
    hsCode: '7308.90',
    moq: '100 Meters',
    leadTime: '15–20 Days',
    standardRef: 'HS 7308.90 Structural',
    diagramType: 'zinc',
    locales: {
      en: {
        name: 'Zinc Steel Spear-Top Security Fence',
        shortName: 'Zinc Steel Fence',
        categoryLabel: 'Residential & Commercial Fence',
        tagline: 'Assembly-type hot-dip galvanized tubular steel picket fencing with 4-layer anti-corrosion AkzoNobel powder coating.',
        seoTitle: 'Zinc Steel Fence & Spear-Top Picket Supplier | YueChu Fence',
        seoDescription: 'Factory-direct zinc steel tubular picket fence (HS 7308.90). Rust-free assembly design with pressed spear tops for villas, schools, and factories.',
        summaryBullets: [
          'HS Code 7308.90 — favorable tariff classification in most export markets',
          'Weld-free knock-down assembly saves 50%+ ocean freight volume',
          'Pickets: 16×16 / 19×19 / 25×25 mm hot-dip galvanized steel tubes',
          'Styles: Pressed Spear Top, Flat Top, Curved Top, 2/3/4 Horizontal Rails',
        ],
        specs: [
          { param: 'Picket Size', standard: '19 × 19 × 1.2 mm', options: '16×16 / 25×25 mm' },
          { param: 'Horizontal Rail', standard: '40 × 40 × 1.5 mm', options: '32×32 / 45×45 mm' },
          { param: 'Panel Height', standard: '1,800 mm / 2,100 mm', options: '1,200 – 2,400 mm' },
          { param: 'HS Code', standard: '7308.90', options: 'Steel structure fencing' },
        ],
        features: [
          { title: 'Weld-Free Anti-Rust Design', desc: 'Eliminates welded joint rust points and packs flat for high-density container shipping.' },
          { title: 'Architectural Aesthetics', desc: 'Clean matte black or charcoal finish suitable for residential compounds, schools, and commercial fronts.' },
        ],
        applications: ['Residential Villas & Compounds', 'Schools & Hospitals', 'Commercial Parks', 'Municipal Boulevards'],
        accessories: [{ name: 'Brackets, Rings & Matching Gates', spec: 'Die-cast aluminum brackets, stainless anti-theft screws, swing & sliding gates' }],
        projects: [{ title: 'Villa Compound Perimeter', location: 'Muscat, Oman', scope: '1,900 m · 2.1m Spear-Top Zinc Steel Fence' }],
        packaging: [{ item: 'Knock-Down Packing', detail: 'Pickets, rails, and posts packed separately in protective cartons on steel pallets' }],
        faqs: [{ q: 'Why choose HS 7308.90 zinc steel fence?', a: 'It offers strong visual deterrence, 15+ year rust resistance, and avoids welded-mesh anti-dumping duties in several markets.' }],
      },
      ar: {
        name: 'سياج الزنك ستيل المعماري (رؤوس رمحية)',
        shortName: 'سياج الزنك ستيل',
        categoryLabel: 'السياج السكني والتجاري',
        tagline: 'سياج أنبوبي مجلفن قابل للتجميع بدون لحام بطلاء بودرة مقاوم للصدأ للفلل والمجمعات والمدارس.',
        seoTitle: 'مصنع سياج الزنك ستيل | YueChu Fence',
        seoDescription: 'سياج زنك ستيل برؤوس رمحية (HS 7308.90) مقاوم للصدأ وسهل الشحن والتركيب.',
        summaryBullets: ['الرمز الجمركي 7308.90', 'تجميع بدون لحام يوفر 50% من حجم الشحن البحري', 'أنابيب مجلفنة 19×19 مم', 'تصميم رأس رمحي أو مسطح'],
        specs: [
          { param: 'مقاس القضبان', standard: '19 × 19 × 1.2 مم', options: '16×16 / 25×25 مم' },
          { param: 'الرمز الجمركي HS', standard: '7308.90', options: 'هياكل فولاذية' },
        ],
        features: [{ title: 'تجميع بدون لحام', desc: 'يمنع صدأ نقاط اللحام ويقلل تكلفة الشحن بالحاويات.' }],
        applications: ['المجمعات السكنية والفلل', 'المدارس والجامعات', 'المباني التجارية'],
        accessories: [{ name: 'مشابك وبوابات', spec: 'مشابك ألمنيوم وبراغي أمان وبوابات متطابقة' }],
        projects: [{ title: 'مجمع فلل سكني', location: 'مسقط، عُمان', scope: '1,900 م · ارتفاع 2.1 م' }],
        packaging: [{ item: 'التغليف', detail: 'تغليف مفكك في كراتين حماية على طبليات فولاذية' }],
        faqs: [{ q: 'هل يمكن توريد بوابات بنفس التصميم؟', a: 'نعم، نصنع بوابات مفصلية ومنزلقة بنفس نمط الزنك ستيل.' }],
      },
      es: {
        name: 'Cerco de Acero Galvanizado (Zinc Steel)',
        shortName: 'Cerco Zinc Steel',
        categoryLabel: 'Cercado Residencial y Comercial',
        tagline: 'Rejas tubulares galvanizadas armables sin soldadura con punta lanza y recubrimiento electrostático.',
        seoTitle: 'Fabricante de Cerco Zinc Steel | YueChu Fence',
        seoDescription: 'Rejas de acero galvanizado armables (HS 7308.90) para condominios, colegios y proyectos comerciales.',
        summaryBullets: ['Código HS 7308.90', 'Sistema armable que ahorra flete marítimo', 'Perfiles galvanizados 19×19 mm', 'Punta lanza o superior plano'],
        specs: [
          { param: 'Barrote Vertical', standard: '19 × 19 × 1.2 mm', options: '25×25 mm' },
          { param: 'Código HS', standard: '7308.90', options: 'Estructura metálica' },
        ],
        features: [{ title: 'Anticorrosión Total', desc: 'Sin soldaduras expuestas y recubrimiento de 4 capas.' }],
        applications: ['Condominios', 'Colegios', 'Parques Empresariales'],
        accessories: [{ name: 'Soportes y Portones', spec: 'Soportes de aluminio fundido y portones a juego' }],
        projects: [{ title: 'Condominio Residencial', location: 'Bogotá, Colombia', scope: '1,400 m · Altura 2.0 m' }],
        packaging: [{ item: 'Embalaje Desarmado', detail: 'Empaque compacto en cajas sobre pallets de acero' }],
        faqs: [{ q: '¿Cuál es el pedido mínimo?', a: '100 metros lineales.' }],
      },
    },
  },
  {
    slug: 'wrought-iron-fence',
    categoryKey: 'residential',
    priority: 5,
    hsCode: '7308.90 / 9403.20',
    moq: '50 Meters / Custom Gates',
    leadTime: '20–25 Days',
    standardRef: 'Custom Architectural Fabrication',
    diagramType: 'iron',
    locales: {
      en: {
        name: 'Custom Wrought Iron Fence & Driveway Gates',
        shortName: 'Wrought Iron Fence',
        categoryLabel: 'Residential & Architectural Fence',
        tagline: 'Bespoke ornamental wrought iron perimeter panels and automated driveway gates for luxury villas, hotels, and estates.',
        seoTitle: 'Custom Wrought Iron Fence & Gate Manufacturer | YueChu Fence',
        seoDescription: 'Custom ornamental wrought iron fences and driveway gates with hot-dip galvanizing and hand-forged detailing. Export quality from Anping.',
        summaryBullets: [
          'Custom CAD shop drawings before fabrication',
          'Full-immersion Hot-Dip Galvanized + Epoxy Primer + Architectural Topcoat',
          'Compatible with motorized sliding & swing gate openers',
          'HS Code: 7308.90 / 9403.20',
        ],
        specs: [
          { param: 'Material', standard: 'Heavy-Duty Wrought Steel', options: 'Solid bar / Hollow tube' },
          { param: 'Corrosion System', standard: 'HDG + Zinc-Rich Primer + Topcoat', options: 'Matte Black / Antique Bronze' },
          { param: 'HS Code', standard: '7308.90 / 9403.20', options: 'Architectural metalwork' },
        ],
        features: [{ title: 'Bespoke Design & CAD Approval', desc: 'Every custom estate gate and panel is drawn in CAD for client sign-off prior to production.' }],
        applications: ['Luxury Villas & Palaces', 'Boutique Hotels', 'Embassies & Heritage Sites'],
        accessories: [{ name: 'Gate Hardware & Automation Prep', spec: 'Heavy-duty hinges, magnetic locks, drop bolts & motor tracks' }],
        projects: [{ title: 'Private Estate Perimeter & Main Gate', location: 'Dubai, UAE', scope: '420 m Custom Ornamental Fence + 6m Automated Gate' }],
        packaging: [{ item: 'Export Crating', detail: 'Bubble-wrap + foam corner protection inside fumigated wooden or steel crates' }],
        faqs: [{ q: 'Can you fabricate from our architect drawings?', a: 'Yes, send DWG/PDF elevations and we will prepare fabrication drawings and quotation.' }],
      },
      ar: {
        name: 'سياج وبوابات الحديد المطاوع (تفصيل خاص)',
        shortName: 'سياج الحديد المطاوع',
        categoryLabel: 'السياج السكني والفاخر',
        tagline: 'تصنيع مخصص لسياج وبوابات الحديد المطاوع للفلل الفاخرة والقصور والفنادق مع جلفنة كاملة ضد الصدأ.',
        seoTitle: 'مصنع سياج وبوابات الحديد المطاوع | YueChu Fence',
        seoDescription: 'سياج وبوابات حديد مطاوع بتصاميم خاصة ومجلفنة على الساخن للفلل والمشاريع الفاخرة.',
        summaryBullets: ['رسومات CAD هندسية قبل التصنيع', 'جلفنة كاملة على الساخن + طلاء معماري', 'جاهز لمحركات البوابات الأوتوماتيكية', 'الرمز الجمركي 7308.90'],
        specs: [
          { param: 'المادة', standard: 'حديد مطاوع ثقيل', options: 'قضبان مصمتة أو أنابيب' },
          { param: 'الرمز الجمركي HS', standard: '7308.90 / 9403.20', options: 'أعمال معدنية معمارية' },
        ],
        features: [{ title: 'تصميم حسب الطلب', desc: 'تنفيذ دقيق وفق رسومات المهندس المعماري مع اعتماد المخططات قبل التصنيع.' }],
        applications: ['الفلل والقصور', 'الفنادق والمنتجعات', 'السفارات والمباني التراثية'],
        accessories: [{ name: 'ملحقات البوابات', spec: 'مفصلات ثقيلة وتجهيز محركات الفتح الآلي' }],
        projects: [{ title: 'سياج وبوابة فيلا فاخرة', location: 'دبي، الإمارات', scope: '420 م سياج مزخرف + بوابة 6 م' }],
        packaging: [{ item: 'التغليف', detail: 'تغليف فوم وصناديق خشبية أو فولاذية للتصدير' }],
        faqs: [{ q: 'هل تصنعون حسب تصميم المكتب الهندسي؟', a: 'نعم، أرسل ملف PDF أو DWG وسنعد لك عرض السعر والمخططات التنفيذية.' }],
      },
      es: {
        name: 'Rejas y Portones de Hierro Forjado a Medida',
        shortName: 'Hierro Forjado',
        categoryLabel: 'Cercado Residencial',
        tagline: 'Rejas ornamentales y portones automatizables fabricados a medida con galvanizado en caliente.',
        seoTitle: 'Fabricante de Rejas de Hierro Forjado | YueChu Fence',
        seoDescription: 'Rejas y portones de hierro forjado a medida para residencias y hoteles con protección anticorrosiva.',
        summaryBullets: ['Planos CAD previos', 'Galvanizado en caliente', 'Listo para automatización', 'HS 7308.90'],
        specs: [{ param: 'Código HS', standard: '7308.90 / 9403.20', options: 'Fabricación a medida' }],
        features: [{ title: 'Diseño Arquitectónico Personalizado', desc: 'Fabricación según planos del proyecto.' }],
        applications: ['Residencias', 'Hoteles', 'Embajadas'],
        accessories: [{ name: 'Herrajes Pesados', spec: 'Bisagras reforzadas y rieles para motor' }],
        projects: [{ title: 'Portón Residencial', location: 'Quito, Ecuador', scope: '260 m + Portón Corredizo' }],
        packaging: [{ item: 'Embalaje', detail: 'Cajas de exportación reforzadas con espuma protectora' }],
        faqs: [{ q: '¿Trabajan con planos DWG?', a: 'Sí, cotizamos directamente desde sus planos.' }],
      },
    },
  },
  {
    slug: 'airport-perimeter-fence',
    categoryKey: 'perimeter',
    priority: 6,
    hsCode: '7314.20 / 7308.90',
    moq: '500 Meters (Project Basis)',
    leadTime: '20–30 Days',
    standardRef: 'ICAO Annex 17 / BS 1722-14',
    diagramType: 'airport',
    locales: {
      en: {
        name: 'Airport Perimeter Security Fencing System',
        shortName: 'Airport Perimeter Fence',
        categoryLabel: 'Perimeter Security Fencing',
        tagline: 'Multi-layered aviation perimeter fencing combining 358 anti-climb or heavy 3D mesh, Y-posts, concertina razor wire, and buried anti-dig skirt.',
        seoTitle: 'Airport Perimeter Security Fence Manufacturer | YueChu Fence',
        seoDescription: 'Aviation-grade airport perimeter fencing with Y-shaped security posts, BTO-22 concertina razor coils, and anti-burrow apron. Built for Middle East & global tenders.',
        summaryBullets: [
          'System Height: 2.4 m – 3.5 m + 500 mm Y-Arm with Concertina Razor Wire',
          'Anti-Burrow Protection: 300–500 mm buried concrete sill or underground mesh apron',
          'PIDS Ready: Compatible with fiber-optic & vibration intrusion detection sensors',
          'Documentation: Full Mill Test Certificates, SGS/BV inspection & tender CAD pack',
        ],
        specs: [
          { param: 'Infill Panel', standard: '358 Anti-Climb (76.2×12.7×4.0 mm)', options: 'Heavy Welded Mesh 50×100×5.0 mm' },
          { param: 'Post System', standard: '80×80×3.0 mm Y-Post', options: '100×100 mm / IPE Steel Post' },
          { param: 'Topping', standard: 'BTO-22 / CBT-65 Concertina Coil (Ø450–730 mm)', options: '3–6 Strands Barbed Wire' },
          { param: 'HS Code', standard: '7314.20 / 7308.90', options: 'Project complete kit' },
        ],
        features: [
          { title: 'Layered Physical Deterrence', desc: 'Combines anti-dig base, anti-climb 358 panel, and stainless steel razor coil topping.' },
          { title: 'Tender & Engineering Support', desc: 'Complete BOQ pricing, wind-load calculations, and third-party SGS/BV pre-shipment verification.' },
        ],
        applications: ['International & Regional Airports', 'Air Force & Defense Bases', 'Border Control Zones', 'Critical Energy Corridors'],
        accessories: [{ name: 'Complete Perimeter Kit', spec: 'Y-Posts, BTO-22/CBT-65 SS304 razor coils, tension wires, crash-rated gate integration' }],
        projects: [{ title: 'Regional Aviation Perimeter Upgrade', location: 'GCC Region', scope: '8.5 km · Y-Post 358 System + SS304 Concertina' }],
        packaging: [{ item: 'Project Logistics', detail: 'Sequenced container loading by zone/kilometer for direct on-site deployment' }],
        faqs: [{ q: 'Can the fence integrate with PIDS intrusion detection cables?', a: 'Yes, 358 mesh panels provide ideal tension and rigidity for fence-mounted fiber-optic PIDS systems.' }],
      },
      ar: {
        name: 'نظام سياج محيط المطارات والمنشآت السيادية',
        shortName: 'سياج محيط المطارات',
        categoryLabel: 'السياج الأمني المحيطي',
        tagline: 'منظومة حماية محيطية متعددة الطبقات للمطارات تجمع بين شبك 358 وأعمدة حرف Y والأسلاك الشائكة اللولبية والحماية الأرضية ضد الحفر.',
        seoTitle: 'مصنع سياج محيط المطارات | YueChu Fence',
        seoDescription: 'أنظمة سياج محيط المطارات بأعمدة Y وشبك 358 وأسلاك شائكة لولبية BTO-22 مع تقارير SGS وBV.',
        summaryBullets: ['ارتفاع 2.4 – 3.5 م + ذراع Y علوي بأسلاك شائكة لولبية', 'حماية أرضية ضد الحفر والتسلل', 'متوافق مع أنظمة الاستشعار PIDS', 'دعم كامل لملفات المناقصات وفحص SGS/BV'],
        specs: [
          { param: 'لوح الشبك', standard: '358 مضاد للتسلق (76.2×12.7×4.0 مم)', options: 'شبك ثقيل 50×100×5.0 مم' },
          { param: 'نظام الأعمدة', standard: 'عمود Y مقاس 80×80×3.0 مم', options: '100×100 مم / IPE' },
          { param: 'الرمز الجمركي HS', standard: '7314.20 / 7308.90', options: 'نظام مشروع متكامل' },
        ],
        features: [{ title: 'حماية متعددة المستويات', desc: 'تجمع بين الحماية السفلية وشبك 358 والأسلاك الشائكة العلوية.' }],
        applications: ['المطارات الدولية والإقليمية', 'القواعد الجوية والعسكرية', 'المناطق الحدودية ومحطات الطاقة'],
        accessories: [{ name: 'منظومة محيطية كاملة', spec: 'أعمدة Y وأسلاك شائكة ستانلس ستيل SS304 وبوابات ثقيلة' }],
        projects: [{ title: 'مشروع تطوير سياج مطار إقليمي', location: 'دول الخليج العربي', scope: '8.5 كم · سياج 358 مع أعمدة Y' }],
        packaging: [{ item: 'شحن المشاريع', detail: 'تحميل حاويات مرتب حسب مراحل ومناطق التنفيذ' }],
        faqs: [{ q: 'هل يدعم النظام تركيب حساسات الاختراق PIDS؟', a: 'نعم، صلابة ألواح 358 مثالية لتركيب كابلات الألياف البصرية الاستشعارية.' }],
      },
      es: {
        name: 'Sistema de Cercado Perimetral Aeroportuario',
        shortName: 'Cerco Aeroportuario',
        categoryLabel: 'Seguridad Perimetral',
        tagline: 'Protección perimetral multicapa con malla 358, postes en Y, concertina de acero inoxidable y zócalo antiexcavación.',
        seoTitle: 'Fabricante de Cerco Perimetral Aeroportuario | YueChu Fence',
        seoDescription: 'Sistemas de cercado perimetral para aeropuertos con postes en Y, malla 358 y concertina BTO-22.',
        summaryBullets: ['Altura 2.4 – 3.5 m + brazo en Y con concertina', 'Protección subterránea antiexcavación', 'Compatible con sensores PIDS', 'Informes SGS/BV'],
        specs: [
          { param: 'Panel', standard: 'Malla 358 (76.2×12.7×4.0 mm)', options: 'Malla pesada 50×100 mm' },
          { param: 'Código HS', standard: '7314.20 / 7308.90', options: 'Kit completo de proyecto' },
        ],
        features: [{ title: 'Seguridad Multicapa', desc: 'Disuasión física completa certificada para licitaciones.' }],
        applications: ['Aeropuertos', 'Bases Militares', 'Fronteras e Infraestructura Crítica'],
        accessories: [{ name: 'Kit Completo', spec: 'Postes en Y, concertina SS304 y portones de alta seguridad' }],
        projects: [{ title: 'Perímetro Aeronáutico', location: 'Región GCC', scope: '8.5 km · Sistema 358 + Postes Y' }],
        packaging: [{ item: 'Logística de Proyecto', detail: 'Carga secuenciada por tramos en contenedores 40HQ' }],
        faqs: [{ q: '¿Es compatible con detección perimetral PIDS?', a: 'Sí, los paneles 358 ofrecen la rigidez adecuada para sensores de fibra óptica.' }],
      },
    },
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
