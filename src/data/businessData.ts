export type ServiceCategory = 'all' | 'cctv' | 'solar' | 'maintenance';

export interface ServiceOffering {
  id: string;
  indexLabel: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  title: string;
  summary: string;
  specLine: string;
  deliverables: string[];
  idealFor: string;
  turnaround: string;
  featured?: boolean;
}

export interface DeploymentCaseStudy {
  id: string;
  code: string;
  location: string;
  sector: string;
  title: string;
  challenge: string;
  solution: string;
  metrics: { label: string; value: string }[];
  diagramType: 'retail-cctv' | 'solar-backup' | 'warehouse-perimeter';
}

export const BUSINESS_INFO = {
  shortName: "Villanueva's CCTV & Computer Installation Services",
  legalName: "Villanueva's CCTV and Computer Installation Services",
  proprietor: 'Joffrey M. Villanueva',
  role: 'Proprietor & Lead Technician',
  tin: '254-630-581-00000',
  taxStatus: 'Non-VAT Registered',
  addressLine1: 'Purok Ulimek, Poblacion South',
  addressLine2: '2311 Ramos, Tarlac',
  fullAddress: 'Purok Ulimek, Poblacion South, 2311 Ramos, Tarlac',
  phoneDisplay: '09292476676',
  phoneHref: 'tel:09292476676',
  facebookUrl: 'https://www.facebook.com/7g7401',
  messengerUrl: 'https://m.me/7g7401',
  facebookHandle: 'facebook.com/7g7401',
  invoiceImagePath: '/assets/aistudio/3b3fef90-05ed-4f7f-ac6b-537e8de73e5f_3a962823.jpg',
  billingTerms: ['Cash Sales', 'Charge Sales (Official Service Invoice)'],
  operatingHours: 'Monday – Saturday, 8:00 AM – 6:00 PM',
  onSitePolicy: 'Same-week ocular inspection & installation across Ramos and Tarlac Province',
  serviceAreas: [
    'Ramos (Base Location)',
    'Paniqui',
    'Moncada',
    'Pura',
    'Gerona',
    'Victoria',
    'Anao',
    'Tarlac City',
  ],
};

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'cctv', label: 'CCTV Surveillance' },
  { id: 'solar', label: 'Solar Installation' },
  { id: 'maintenance', label: 'Maintenance' },
];

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    id: 'cctv-commercial-residential',
    indexLabel: '01.',
    category: 'cctv',
    categoryLabel: 'CCTV Surveillance',
    title: 'HD & IP CCTV Camera Package Installation',
    summary:
      'Complete indoor and weatherproof outdoor camera deployment with clean conduit routing, DVR/NVR recording setup, and smartphone remote viewing.',
    specLine: '4 / 8 / 16 Channels · 1080p–5MP · Night Vision',
    deliverables: [
      'Ocular blind-spot mapping & optimal camera angle placement',
      'PVC / metal conduit wiring with weather-sealed junction boxes',
      'DVR or PoE NVR configuration with continuous & motion recording',
      'Mobile app pairing for live remote monitoring on iOS & Android',
    ],
    idealFor: 'Homes, retail stores, rice mills, warehouses, and gates',
    turnaround: '1–2 Days On-Site',
    featured: true,
  },
  {
    id: 'solar-power-installation',
    indexLabel: '02.',
    category: 'solar',
    categoryLabel: 'Solar Installation',
    title: 'Solar Panel, Inverter & Battery Backup Installation',
    summary:
      'Off-grid and hybrid solar power installations designed to keep homes, stores, and surveillance systems running reliably during brownouts and high daytime loads.',
    specLine: 'Solar Array · MPPT / Hybrid Inverter · Battery Bank',
    deliverables: [
      'Roof or ground mounting frame installation with weatherproof sealing',
      'MPPT charge controller, inverter, and LiFePO4/deep-cycle battery wiring',
      'DC/AC circuit breakers, surge protection devices, and proper grounding',
      'Load balancing and runtime walkthrough prior to project handover',
    ],
    idealFor: 'Homes, sari-sari & retail stores, farms, and backup power setups',
    turnaround: '1–3 Days On-Site',
    featured: true,
  },
  {
    id: 'solar-offgrid-cctv',
    indexLabel: '03.',
    category: 'solar',
    categoryLabel: 'Solar Installation',
    title: 'Solar-Powered Perimeter & Remote Gate CCTV',
    summary:
      'Self-contained solar camera installations for gates, agricultural lots, poultry farms, and remote compounds with no nearby AC power outlet.',
    specLine: 'Solar Panel + Battery · Outdoor Mount · Remote View',
    deliverables: [
      'Elevated galvanized pole or wall bracket mounting for unobstructed sun',
      'Solar panel sizing matched to 24/7 night-vision camera draw',
      'Weatherproof battery enclosure and low-voltage surge protection',
      'Angle alignment and smartphone live-view verification on-site',
    ],
    idealFor: 'Farms, rice fields, perimeter gates, fishponds, and warehouses',
    turnaround: '1 Day On-Site',
  },
  {
    id: 'cctv-upgrade-relocation',
    indexLabel: '04.',
    category: 'cctv',
    categoryLabel: 'CCTV Surveillance',
    title: 'Surveillance Expansion, HDD Upgrades & Realignment',
    summary:
      'Upgrade aging analog cameras, expand recording retention capacity, or relocate existing surveillance hardware cleanly during renovations.',
    specLine: 'Surveillance-Grade HDD · BNC/UTP Repair · Power Box',
    deliverables: [
      'Surveillance-grade hard drive installation (1TB to 8TB retention)',
      'Centralized 12V DC power supply box replacement for stable feeds',
      'Faulty BNC/video balun and corroded outdoor connector replacement',
      'Camera lens refocusing, IR night check, and timestamp synchronization',
    ],
    idealFor: 'Existing CCTV owners with blurry feeds or short playback history',
    turnaround: 'Half Day – 1 Day',
  },
  {
    id: 'solar-diagnostics-servicing',
    indexLabel: '05.',
    category: 'maintenance',
    categoryLabel: 'Maintenance',
    title: 'Solar Battery, Inverter & Panel Diagnostics',
    summary:
      'Targeted troubleshooting for undercharging solar arrays, loose MC4 connectors, tripped breakers, and battery health checks to restore steady solar output.',
    specLine: 'Voltage & Load Check · MC4 & Breakers · Panel Cleaning',
    deliverables: [
      'Solar array open-circuit voltage and charge controller output testing',
      'Battery state-of-charge balancing and terminal corrosion servicing',
      'Replacement of burnt MC4 plugs, DC fuses, or worn cabling',
      'Panel surface cleaning and shading check for peak daytime harvest',
    ],
    idealFor: 'Existing solar setups experiencing low backup runtime',
    turnaround: 'Half Day – 1 Day',
  },
  {
    id: 'preventive-service-contracts',
    indexLabel: '06.',
    category: 'maintenance',
    categoryLabel: 'Maintenance',
    title: 'Scheduled CCTV & Solar Preventive Maintenance',
    summary:
      'Periodic inspection of camera lenses, recording drives, solar panels, and backup batteries with official Service Invoice documentation for Cash or Charge accounts.',
    specLine: 'Quarterly / Bi-Annual · Official Service Invoice · Tarlac',
    deliverables: [
      'Recording integrity audit so footage is actually available when needed',
      'Exterior camera housing cleaning and moisture-seal inspection',
      'Solar inverter, breaker, and backup battery runtime check',
      'Itemized service checklist and official Non-VAT Service Invoice',
    ],
    idealFor: 'Local businesses, cooperatives, warehouses, and institutions',
    turnaround: 'Scheduled Visits',
  },
];

export const DEPLOYMENT_CASE_STUDIES: DeploymentCaseStudy[] = [
  {
    id: 'poblacion-retail',
    code: 'CASE-01',
    location: 'Ramos, Tarlac',
    sector: 'Commercial Retail & Pharmacy',
    title: '8-Channel Indoor/Outdoor Perimeter & Cashier Coverage',
    challenge:
      'Street-facing storefront needed clear facial capture at the entrance, real-time cashier counter visibility, and 30-day playback retention.',
    solution:
      'Installed 6 indoor wide-dynamic-range domes and 2 weatherproof bullet cameras routed through concealed PVC conduit to a locked 4TB NVR cabinet with mobile viewing.',
    metrics: [
      { label: 'Cameras Deployed', value: '8 Units' },
      { label: 'Playback Retention', value: '32 Days' },
      { label: 'Completion Time', value: '1 Day' },
    ],
    diagramType: 'retail-cctv',
  },
  {
    id: 'paniqui-solar-backup',
    code: 'CASE-02',
    location: 'Paniqui, Tarlac',
    sector: 'Residential & Store Solar Setup',
    title: 'Hybrid Solar Array, Inverter & 24/7 CCTV Backup Power',
    challenge:
      'Frequent daytime brownouts interrupted storefront lighting, cooling fans, and the 8-channel CCTV recorder.',
    solution:
      'Mounted monocrystalline solar panels with an MPPT hybrid inverter, LiFePO4 battery bank, DC/AC surge breakers, and dedicated backup feed for the NVR and store loads.',
    metrics: [
      { label: 'Inverter Output', value: '3.2 kW' },
      { label: 'Battery Storage', value: '5.1 kWh' },
      { label: 'Install Time', value: '2 Days' },
    ],
    diagramType: 'solar-backup',
  },
  {
    id: 'moncada-warehouse',
    code: 'CASE-03',
    location: 'Moncada, Tarlac',
    sector: 'Agricultural Storage & Rice Mill',
    title: '16-Channel Long-Span Warehouse & Gate Surveillance',
    challenge:
      'Wide loading bays and perimeter fencing suffered from unmonitored nighttime blind spots and unstable power surges.',
    solution:
      'Deployed 16 long-range IR cameras on galvanized mounts with centralized surge-protected power distribution and dual-bay 8TB continuous storage.',
    metrics: [
      { label: 'Cameras Deployed', value: '16 Units' },
      { label: 'Night IR Range', value: '30 m' },
      { label: 'Storage Array', value: '8 TB' },
    ],
    diagramType: 'warehouse-perimeter',
  },
];
