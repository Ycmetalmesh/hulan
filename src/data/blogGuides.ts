// Metadata registry for YueChu Fence technical guides (/blog/)
// All technical figures strictly match src/data/fence358.ts & src/data/fence358Subpages.ts.

export interface BlogGuideMeta {
  slug: string;
  href: string;
  category: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  readTime: string;
  ctaLabel: string;
  updated: string;
  updatedIso: string;
}

export const BLOG_GUIDES: BlogGuideMeta[] = [
  {
    slug: '358-fence-size-weight-chart',
    href: '/blog/358-fence-size-weight-chart/',
    category: 'Specs & Logistics',
    title: '358 Security Fence Size, Weight & Container Loading Chart (Metric & Imperial)',
    shortTitle: '358 Size, Weight & Container Chart',
    description:
      'Dual-unit 1.8 m–5.2 m 358 fence panel dimensions, NA nominal 6\'/8\'/10\' heights, 3.0–5.0 mm mesh weights, and 20GP/40HQ payload-limited container loading.',
    image: '/images/358/subpages/sub-variant-flat-green.jpg',
    imageAlt: 'Green RAL 6005 flat-top standard 358 welded anti-climb security fence panel',
    imageWidth: 960,
    imageHeight: 640,
    readTime: '6 min read',
    ctaLabel: 'Open Weight & Container Chart',
    updated: 'December 2026',
    updatedIso: '2026-12-06',
  },
  {
    slug: '358-fence-vs-3510-chain-link-clearvu',
    href: '/blog/358-fence-vs-3510-chain-link-clearvu/',
    category: 'System Comparison',
    title: '358 Security Fence vs. 3510, Chain-Link & Clear View: Engineering Comparison',
    shortTitle: '358 vs. 3510, Chain-Link & Clear View',
    description:
      'Compare 358 (4.0 mm), 3510 (3.0 mm), 3D Clear View style, and chain-link fencing across mesh spacing, steel weight, climb delay, CCTV visibility, and PIDS compatibility.',
    image: '/images/358/subpages/sub-variant-3d-clearview.jpg',
    imageAlt: 'Black 3D V-beam Clear View style 358 anti-climb fence around a commercial campus',
    imageWidth: 960,
    imageHeight: 640,
    readTime: '7 min read',
    ctaLabel: 'Compare 358 vs. 3510 & Chain-Link',
    updated: 'December 2026',
    updatedIso: '2026-12-06',
  },
  {
    slug: 'how-to-install-358-security-fence',
    href: '/blog/how-to-install-358-security-fence/',
    category: 'Installation Guide',
    title: 'How to Install 358 Security Fence: Post Centers, Footings & Clamp Bar Guide',
    shortTitle: 'How to Install 358 Security Fence',
    description:
      'Field installation guide for 358 anti-climb fencing covering 2,440 mm overlap vs 2,540 mm flush post centers, concrete footings, flanged baseplates, slopes, and shear nuts.',
    image: '/images/358/subpages/sub-post-clamp-bar.jpg',
    imageAlt: 'Black 358 security fence panel bolted to square steel post with full-height clamp bar',
    imageWidth: 960,
    imageHeight: 640,
    readTime: '8 min read',
    ctaLabel: 'View Post Centers & Install Steps',
    updated: 'December 2026',
    updatedIso: '2026-12-06',
  },
  {
    slug: '358-fence-qc-inspection-checklist',
    href: '/blog/358-fence-qc-inspection-checklist/',
    category: 'Quality & Inspection',
    title: '358 Security Fence Pre-Shipment QC Inspection Checklist (Factory & SGS/BV)',
    shortTitle: '358 Pre-Shipment QC Checklist',
    description:
      'Buyer inspection checklist for 358 security mesh: wire diameter and clear-opening tolerances, weld shear testing, zinc and powder coating DFT checks, and export pallet packing.',
    image: '/images/358/psi/psi-03-caliper-clear-opening-72-7mm.jpg',
    imageAlt: 'Digital caliper measuring horizontal clear opening on a galvanized 358 welded mesh panel',
    imageWidth: 960,
    imageHeight: 720,
    readTime: '6 min read',
    ctaLabel: 'Open 8-Point PSI Checklist',
    updated: 'December 2026',
    updatedIso: '2026-12-06',
  },
];
