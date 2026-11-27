export type Locale = 'en' | 'ar' | 'es';

export const LOCALES: readonly Locale[] = ['en', 'ar', 'es'] as const;
export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_META: Record<Locale, { label: string; nativeLabel: string; dir: 'ltr' | 'rtl'; htmlLang: string }> = {
  en: { label: 'English', nativeLabel: 'EN', dir: 'ltr', htmlLang: 'en' },
  ar: { label: 'Arabic', nativeLabel: 'العربية', dir: 'rtl', htmlLang: 'ar' },
  es: { label: 'Español', nativeLabel: 'ES', dir: 'ltr', htmlLang: 'es' },
};

export function getDir(locale: Locale): 'ltr' | 'rtl' {
  return LOCALE_META[locale].dir;
}

/**
 * Build a localized path from a canonical English path (e.g., "/" or "/products/358-anti-climb-fence/").
 */
export function getLocalizedPath(canonicalPath: string, locale: Locale): string {
  const clean = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
  const withSlash = clean.endsWith('/') ? clean : `${clean}/`;
  if (locale === 'en') return withSlash;
  return withSlash === '/' ? `/${locale}/` : `/${locale}${withSlash}`;
}

export function getAlternateLinks(canonicalPath: string, siteUrl: string) {
  const base = siteUrl.replace(/\/$/, '');
  return {
    en: `${base}${getLocalizedPath(canonicalPath, 'en')}`,
    ar: `${base}${getLocalizedPath(canonicalPath, 'ar')}`,
    es: `${base}${getLocalizedPath(canonicalPath, 'es')}`,
    xDefault: `${base}${getLocalizedPath(canonicalPath, 'en')}`,
  };
}

export const UI_COPY = {
  en: {
    brand: 'YueChu Fence',
    tagline: 'Perimeter Security Fencing Manufacturer',
    nav: {
      home: 'Home',
      products: 'Products',
      perimeter: 'Perimeter Security Fencing',
      welded: 'Welded Mesh Fence',
      sports: 'Sports Fencing',
      residential: 'Residential Fence',
      accessories: 'Accessories & Gates',
      factory: 'Factory',
      certificates: 'Certificates',
      projects: 'Projects',
      blog: 'Blog',
      contact: 'Contact',
      getQuote: 'Get a Quote',
    },
    hero: {
      eyebrow: 'Anping Direct Factory · 21+ Years Manufacturing',
      title: 'High-Security Perimeter Fencing Engineered for Critical Infrastructure',
      subtitle:
        'Factory-direct 358 Anti-Climb Security Fence, 3D Curved Welded Mesh, Stadium & Airport Perimeter Systems. ISO 9001 certified with SGS/BV test reports and SASO/SABER export readiness for the Middle East & South America.',
      ctaPrimary: 'Get a Quote',
      ctaSecondary: 'Download Catalog (PDF)',
      trustPoints: [
        '21+ Years Factory (6,000 ㎡)',
        'ISO 9001 & SGS / BV Tested',
        '1,000h+ Salt Spray Coating',
        'SASO / SABER & EN 10223 Ready',
      ],
    },
    trustStrip: [
      { label: 'ISO 9001:2015', sub: 'Quality Management' },
      { label: 'SGS & BV', sub: 'Third-Party Inspection' },
      { label: '1,000h+ Salt Spray', sub: 'HDG + Powder Coated' },
      { label: 'SASO / SABER', sub: 'Middle East Export Ready' },
      { label: '60+ Countries', sub: 'Global Project Delivery' },
    ],
    sections: {
      productsEyebrow: 'Core Product Range',
      productsTitle: 'Engineered Metal Fencing Systems',
      productsSub:
        'Manufactured in Anping, China with strict wire gauge, weld shear, and hot-dip galvanizing control. No listed retail prices—contact our export engineers for project-based FOB/CIF quotations.',
      viewSpecs: 'View Specifications',
      requestQuote: 'Request Quote',
      whyEyebrow: 'Why YueChu Fence',
      whyTitle: 'Built for Contractors, Distributors & Government Tenders',
      factoryEyebrow: 'Manufacturing Strength',
      factoryTitle: 'Direct From Our 6,000 ㎡ Anping Production Base',
      factorySub:
        'Over 21 years of metal mesh and perimeter fencing production with 60+ skilled engineers and technicians, supporting custom panel heights, RAL powder colors, and container-optimized export loading.',
      processEyebrow: 'Quality Control Workflow',
      processTitle: '6-Stage Automated Production & Inspection',
      certsEyebrow: 'Compliance & Testing',
      certsTitle: 'Certificates & Third-Party Test Reports',
      certsSub:
        'Full documentation for customs clearance and tender pre-qualification across Saudi Arabia, UAE, Qatar, Chile, Peru, and Europe.',
      projectsEyebrow: 'Global Track Record',
      projectsTitle: 'Representative Perimeter & Sports Projects',
      rfqEyebrow: 'Fast Project Quotation',
      rfqTitle: 'Request a Factory-Direct Quote Within 12 Hours',
      rfqSub:
        'Share your fence type, height, total length, and destination port. Our export team will reply with CAD drawings, 20GP/40HQ loading plans, and FOB/CIF pricing.',
    },
    form: {
      name: 'Your Name *',
      namePlaceholder: 'e.g. Ahmed Al-Mansoor / Carlos Silva',
      contact: 'Work Email or WhatsApp *',
      contactPlaceholder: 'name@company.com or +966 5X XXX XXXX',
      product: 'Product Category *',
      specs: 'Height, Length & Destination Port',
      specsPlaceholder: 'e.g. 2.4m height, 1,200m total, Dammam Port',
      message: 'Project Details / Coating Requirement',
      messagePlaceholder: 'RAL 6005 / RAL 9005, HDG + Powder Coated, Razor wire topping...',
      turnstile: 'Cloudflare Turnstile anti-spam verification ready',
      submit: 'Request Quote',
      whatsappBtn: 'Chat on WhatsApp',
      successMsg:
        'Thank you! Your RFQ has been received. Our export engineer will respond within 12 hours, or message us directly on WhatsApp for urgent tenders.',
    },
    catalogModal: {
      title: 'Download 2026 Perimeter Fencing Technical Catalog (PDF)',
      desc: 'Enter your work email or WhatsApp number to receive the full technical catalog, CAD drawings, and SGS test report summary.',
      btn: 'Send Catalog & Reports',
      close: 'Close',
    },
    productPage: {
      sidebarTitle: 'Product Categories',
      specsTitle: 'Technical Specifications',
      featuresTitle: 'Key Engineering Features',
      applicationsTitle: 'Typical Applications',
      accessoriesTitle: 'Matching Posts & Security Accessories',
      reportsTitle: 'Certificates & Test Reports',
      reportsDesc: 'Available upon request for tender pre-qualification and customs clearance (SGS / BV / SASO / EN 10223).',
      downloadReport: 'Request Test Reports & Catalog',
      projectsTitle: 'Related Project References',
      packagingTitle: 'Packaging, Container Loading & Lead Time',
      faqTitle: 'Frequently Asked Questions',
      relatedTitle: 'Related Fencing Systems',
      rfqTitle: 'Quick RFQ — Direct Factory',
      rfqNote: 'No retail prices listed. Get exact FOB / CIF quotation with 20GP/40HQ loading plan.',
      hsCode: 'HS Code',
      moq: 'MOQ',
      leadTime: 'Lead Time',
      standard: 'Standard',
    },
    footer: {
      partOf: 'Part of YueChu Metal',
      parentDesc:
        'Anping Yuechu Metal Products Co., Ltd. — 21+ years manufacturer of perimeter security fencing, welded wire mesh, and industrial metal products.',
      quickLinks: 'Fencing Systems',
      company: 'Company & Compliance',
      contactTitle: 'Export Sales Office',
      address: 'Anping County, Hengshui, Hebei, China',
      whatsappLabel: 'WhatsApp / Tel',
      copyright: '© 2026 YueChu Fence (Anping Yuechu Metal Products Co., Ltd.). All rights reserved.',
    },
  },
  ar: {
    brand: 'يوتشو فينس (YueChu Fence)',
    tagline: 'مصنع متخصص في أنظمة السياج الأمني المحيطي',
    nav: {
      home: 'الرئيسية',
      products: 'المنتجات',
      perimeter: 'السياج الأمني المحيطي',
      welded: 'سياج الشبك الملحوم',
      sports: 'سياج الملاعب الرياضية',
      residential: 'السياج السكني والزنك ستيل',
      accessories: 'الأعمدة والإكسسوارات والبوابات',
      factory: 'المصنع',
      certificates: 'الشهادات وتقارير الفحص',
      projects: 'المشاريع',
      blog: 'المدونة',
      contact: 'اتصل بنا',
      getQuote: 'اطلب عرض سعر',
    },
    hero: {
      eyebrow: 'مصنع مباشر في أنبينغ · أكثر من 21 عاماً من الخبرة',
      title: 'أنظمة سياج أمني محيطي عالية الحماية للبنية التحتية والمنشآت الحيوية',
      subtitle:
        'تصنيع مباشر من المصنع لسياج 358 المضاد للتسلق، السياج الشبكي المنحني ثلاثي الأبعاد 3D، وسياج الملاعب والمطارات. معتمد بـ ISO 9001 مع تقارير فحص SGS/BV وجاهزية التصدير لمتطلبات SASO/SABER في الشرق الأوسط.',
      ctaPrimary: 'اطلب عرض سعر',
      ctaSecondary: 'تحميل الكتالوج (PDF)',
      trustPoints: [
        'خبرة مصنع +21 عاماً (6,000 م²)',
        'شهادة ISO 9001 وفحص SGS / BV',
        'اختبار الرش الملحي +1,000 ساعة',
        'متوافق مع SASO / SABER و EN 10223',
      ],
    },
    trustStrip: [
      { label: 'ISO 9001:2015', sub: 'نظام إدارة الجودة' },
      { label: 'SGS و BV', sub: 'فحص طرف ثالث معتمد' },
      { label: '+1,000 ساعة', sub: 'مقاومة الرش الملحي' },
      { label: 'SASO / SABER', sub: 'جاهز لتصدير الخليج' },
      { label: '+60 دولة', sub: 'توريد مشاريع عالمية' },
    ],
    sections: {
      productsEyebrow: 'المنتجات الرئيسية',
      productsTitle: 'أنظمة السياج المعدني الهندسية',
      productsSub:
        'تصنيع متكامل في أنبينغ، الصين وفق أدق معايير قطر السلك وقوة اللحام والجلفنة على الساخن. لا نعرض أسعاراً ثابتة—تواصل مع مهندسي التصدير للحصول على عرض سعر FOB/CIF مخصص لمشروعك.',
      viewSpecs: 'عرض المواصفات الفنية',
      requestQuote: 'اطلب عرض سعر',
      whyEyebrow: 'لماذا يوتشو فينس',
      whyTitle: 'مصمم للمقاولين والموزعين والمناقصات الحكومية',
      factoryEyebrow: 'القدرة التصنيعية',
      factoryTitle: 'مباشرة من مصنعنا بمساحة 6,000 متر مربع في أنبينغ',
      factorySub:
        'أكثر من 21 عاماً في تصنيع الشبك المعدني وأنظمة الحماية المحيطية بفريق يضم أكثر من 60 مهندساً وفنياً، مع دعم كامل لتخصيص الارتفاعات وألوان البودرة RAL وتحميل الحاويات.',
      processEyebrow: 'خطوات ضبط الجودة',
      processTitle: '6 مراحل إنتاج وفحص آلي متكامل',
      certsEyebrow: 'الاعتمادات والفحوصات',
      certsTitle: 'الشهادات وتقارير الاختبار المعتمدة',
      certsSub:
        'مستندات متكاملة للتخليص الجمركي والتأهيل المسبق للمناقصات في السعودية، الإمارات، قطر، عُمان، الكويت، وأمريكا الجنوبية.',
      projectsEyebrow: 'سجل المشاريع',
      projectsTitle: 'نماذج من مشاريع السياج الأمني والملاعب',
      rfqEyebrow: 'عرض سعر سريع للمشاريع',
      rfqTitle: 'احصل على عرض سعر مباشر من المصنع خلال 12 ساعة',
      rfqSub:
        'أرسل نوع السياج والارتفاع والطول الإجمالي وميناء الوصول. سيقوم فريق التصدير بالرد بالرسومات الهندسية وخطة تحميل حاويات 20GP/40HQ وعرض السعر.',
    },
    form: {
      name: 'الاسم الكامل *',
      namePlaceholder: 'مثال: أحمد المنصور',
      contact: 'البريد الإلكتروني أو رقم الواتساب *',
      contactPlaceholder: 'name@company.com أو +966 5X XXX XXXX',
      product: 'نوع السياج المطلوب *',
      specs: 'الارتفاع والطول وميناء الوصول',
      specsPlaceholder: 'مثال: ارتفاع 2.4م، طول 1,200م، ميناء الدمام',
      message: 'تفاصيل المشروع / الطلاء المطلوب',
      messagePlaceholder: 'لون RAL 6005 أو RAL 9005، جلفنة على الساخن + بودرة، أسلاك شائكة علوية...',
      turnstile: 'حماية Cloudflare Turnstile ضد الرسائل المزعجة جاهزة',
      submit: 'اطلب عرض سعر الآن',
      whatsappBtn: 'تواصل عبر واتساب',
      successMsg:
        'شكراً لتواصلك! تم استلام طلب عرض السعر بنجاح. سيرد عليك مهندس التصدير خلال 12 ساعة، أو يمكنك مراسلتنا مباشرة على واتساب للطلبات العاجلة.',
    },
    catalogModal: {
      title: 'تحميل الكتالوج الفني لأنظمة السياج 2026 (PDF)',
      desc: 'أدخل بريدك الإلكتروني أو رقم الواتساب لاستلام الكتالوج الفني الكامل وملخص تقارير فحص SGS.',
      btn: 'إرسال الكتالوج والتقارير',
      close: 'إغلاق',
    },
    productPage: {
      sidebarTitle: 'تصنيفات المنتجات',
      specsTitle: 'المواصفات الفنية والقياسية',
      featuresTitle: 'المميزات الهندسية الرئيسية',
      applicationsTitle: 'التطبيقات والاستخدامات',
      accessoriesTitle: 'الأعمدة المتوافقة وإكسسوارات الحماية',
      reportsTitle: 'الشهادات وتقارير الفحص',
      reportsDesc: 'متوفرة عند الطلب للتأهيل المسبق للمناقصات والتخليص الجمركي (SGS / BV / SASO / EN 10223).',
      downloadReport: 'اطلب تقارير الفحص والكتالوج',
      projectsTitle: 'مشاريع ذات صلة',
      packagingTitle: 'التغليف وتحميل الحاويات ومدة التوريد',
      faqTitle: 'الأسئلة الشائعة',
      relatedTitle: 'أنظمة سياج ذات صلة',
      rfqTitle: 'طلب عرض سعر سريع — مباشر من المصنع',
      rfqNote: 'لا توجد أسعار تجزئة. احصل على عرض سعر FOB / CIF دقيق مع خطة تحميل 20GP/40HQ.',
      hsCode: 'الرمز الجمركي HS',
      moq: 'الحد الأدنى للطلب',
      leadTime: 'مدة التصنيع',
      standard: 'المعيار القياسي',
    },
    footer: {
      partOf: 'جزء من مجموعة YueChu Metal',
      parentDesc:
        'شركة أنبينغ يوتشو للمنتجات المعدنية المحدودة — أكثر من 21 عاماً في تصنيع السياج الأمني المحيطي والشبك المعدني الملحوم.',
      quickLinks: 'أنظمة السياج',
      company: 'الشركة والاعتمادات',
      contactTitle: 'مكتب مبيعات التصدير',
      address: 'مقاطعة أنبينغ، هنغشوي، خبي، الصين',
      whatsappLabel: 'واتساب / هاتف',
      copyright: '© 2026 YueChu Fence (Anping Yuechu Metal Products Co., Ltd.). جميع الحقوق محفوظة.',
    },
  },
  es: {
    brand: 'YueChu Fence',
    tagline: 'Fabricante de Cercado Perimetral de Seguridad',
    nav: {
      home: 'Inicio',
      products: 'Productos',
      perimeter: 'Seguridad Perimetral',
      welded: 'Malla Electrosoldada',
      sports: 'Cercado Deportivo',
      residential: 'Cercado Residencial',
      accessories: 'Accesorios y Puertas',
      factory: 'Fábrica',
      certificates: 'Certificados',
      projects: 'Proyectos',
      blog: 'Blog',
      contact: 'Contacto',
      getQuote: 'Solicitar Cotización',
    },
    hero: {
      eyebrow: 'Fábrica Directa en Anping · +21 Años de Experiencia',
      title: 'Cercado Perimetral de Alta Seguridad para Infraestructura Crítica',
      subtitle:
        'Fabricación directa de Malla Antiescalada 358, Malla Plegada 3D, Cercos para Estadios y Aeropuertos. Certificación ISO 9001 e informes SGS/BV para exportación a Chile, Perú, Colombia, Ecuador y Medio Oriente.',
      ctaPrimary: 'Solicitar Cotización',
      ctaSecondary: 'Descargar Catálogo (PDF)',
      trustPoints: [
        '+21 Años de Fábrica (6,000 ㎡)',
        'ISO 9001 y Pruebas SGS / BV',
        '+1,000h Niebla Salina',
        'Listo para Exportación LATAM y MENA',
      ],
    },
    trustStrip: [
      { label: 'ISO 9001:2015', sub: 'Gestión de Calidad' },
      { label: 'SGS & BV', sub: 'Inspección Independiente' },
      { label: '+1,000h Salina', sub: 'Galvanizado + Poliéster' },
      { label: 'FOB / CIF', sub: 'Envíos a Sudamérica' },
      { label: '+60 Países', sub: 'Proyectos Globales' },
    ],
    sections: {
      productsEyebrow: 'Línea Principal',
      productsTitle: 'Sistemas de Cercado Metálico Industrial',
      productsSub:
        'Fabricados en Anping, China con estricto control de calibre, soldadura y galvanizado en caliente. Solicite cotización FOB/CIF directa de fábrica.',
      viewSpecs: 'Ver Especificaciones',
      requestQuote: 'Solicitar Cotización',
      whyEyebrow: 'Por Qué YueChu Fence',
      whyTitle: 'Diseñado para Contratistas, Distribuidores y Licitaciones',
      factoryEyebrow: 'Capacidad Industrial',
      factoryTitle: 'Directo desde Nuestra Planta de 6,000 ㎡ en Anping',
      factorySub:
        'Más de 21 años fabricando cercos metálicos con más de 60 especialistas, personalización de alturas, colores RAL y carga optimizada en contenedores 20GP/40HQ.',
      processEyebrow: 'Control de Calidad',
      processTitle: 'Proceso Automatizado de 6 Etapas',
      certsEyebrow: 'Normativas y Ensayos',
      certsTitle: 'Certificados e Informes de Laboratorio',
      certsSub: 'Documentación completa para aduanas y licitaciones internacionales.',
      projectsEyebrow: 'Proyectos Destacados',
      projectsTitle: 'Referencias de Cercado Perimetral y Deportivo',
      rfqEyebrow: 'Cotización Rápida',
      rfqTitle: 'Reciba su Cotización de Fábrica en Menos de 12 Horas',
      rfqSub:
        'Indique el tipo de cerco, altura, metros lineales y puerto de destino para recibir planos y precios FOB/CIF.',
    },
    form: {
      name: 'Nombre Completo *',
      namePlaceholder: 'Ej. Carlos Silva',
      contact: 'Correo Corporativo o WhatsApp *',
      contactPlaceholder: 'nombre@empresa.com o +56 9 XXXX XXXX',
      product: 'Producto *',
      specs: 'Altura, Cantidad y Puerto de Destino',
      specsPlaceholder: 'Ej. Altura 2.4m, 1,200m, Puerto de San Antonio',
      message: 'Detalles del Proyecto / Recubrimiento',
      messagePlaceholder: 'RAL 6005 / RAL 9005, Galvanizado + Pintura electrostática...',
      turnstile: 'Verificación anti-spam Cloudflare Turnstile lista',
      submit: 'Solicitar Cotización',
      whatsappBtn: 'Hablar por WhatsApp',
      successMsg:
        '¡Gracias! Hemos recibido su solicitud. Nuestro ingeniero de exportación responderá en menos de 12 horas.',
    },
    catalogModal: {
      title: 'Descargar Catálogo Técnico 2026 (PDF)',
      desc: 'Ingrese su correo o WhatsApp para recibir el catálogo completo e informes SGS.',
      btn: 'Enviar Catálogo',
      close: 'Cerrar',
    },
    productPage: {
      sidebarTitle: 'Categorías de Productos',
      specsTitle: 'Especificaciones Técnicas',
      featuresTitle: 'Ventajas Técnicas',
      applicationsTitle: 'Aplicaciones Principales',
      accessoriesTitle: 'Postes y Accesorios Compatibles',
      reportsTitle: 'Certificados e Informes',
      reportsDesc: 'Disponibles bajo solicitud para licitaciones y despacho aduanero.',
      downloadReport: 'Solicitar Informes y Catálogo',
      projectsTitle: 'Proyectos Relacionados',
      packagingTitle: 'Embalaje, Carga en Contenedor y Plazo',
      faqTitle: 'Preguntas Frecuentes',
      relatedTitle: 'Productos Relacionados',
      rfqTitle: 'Cotización Directa de Fábrica',
      rfqNote: 'Sin precios minoristas. Solicite oferta FOB / CIF con cubicaje 20GP/40HQ.',
      hsCode: 'Código HS',
      moq: 'Pedido Mínimo',
      leadTime: 'Tiempo de Entrega',
      standard: 'Norma',
    },
    footer: {
      partOf: 'Parte de YueChu Metal',
      parentDesc:
        'Anping Yuechu Metal Products Co., Ltd. — Más de 21 años fabricando cercos de seguridad perimetral y malla metálica.',
      quickLinks: 'Sistemas de Cercado',
      company: 'Empresa y Certificaciones',
      contactTitle: 'Ventas de Exportación',
      address: 'Condado de Anping, Hengshui, Hebei, China',
      whatsappLabel: 'WhatsApp / Tel',
      copyright: '© 2026 YueChu Fence (Anping Yuechu Metal Products Co., Ltd.). Todos los derechos reservados.',
    },
  },
} as const;
