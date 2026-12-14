export type PageRoute = 'home' | 'services' | 'projects' | 'about' | 'contact';

export interface ServiceVertical {
  id: string;
  index: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  summary: string;
  capacityRange: string;
  typicalTimeline: string;
  compliance: string;
  deliverables: string[];
  applications: string[];
  keyMetricLabel: string;
  keyMetricValue: string;
}

export interface ProjectCase {
  id: string;
  title: string;
  category: 'Solar EPC' | 'IPP' | 'O&M' | 'BESS' | 'Wind & Hybrid';
  location: string;
  capacity: string;
  commissioned: string;
  clientType: string;
  annualYield: string;
  co2Offset: string;
  summary: string;
  architecture: string[];
  impactOutcome: string;
}

export interface CompanyContact {
  name: string;
  role: string;
  phone: string;
}

export const COMPANY_INFO = {
  legalName: 'JD GLOBAL GREEN ENERGY PRIVATE LIMITED',
  shortName: 'JD Global Green',
  tagline: 'Powering a Greener Tomorrow',
  subTagline: 'Clean Energy for a Sustainable Future',
  footerMotto: 'Innovative Energy Solutions for a Sustainable Future',
  director: {
    name: 'Dharmesh Desani',
    title: 'Director',
  },
  contacts: [
    { name: 'Jitendra Gondaliya', role: 'Mobile', phone: '+91 9662311964' },
    { name: 'Dharmesh Desani', role: 'Mobile', phone: '+91 8320397049' },
    { name: 'Office', role: 'Office', phone: '+91 9687070881' },
  ] satisfies CompanyContact[],
  phones: ['+91 9662311964', '+91 8320397049', '+91 9687070881'],
  whatsapp: '+91 9662311964',
  emails: {
    general: 'info@jdglobalgreen.com',
    operations: 'om@jdglobalgreen.com',
  },
  website: 'www.jdglobalgreen.com',
  socials: [
    { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61597266283592' },
    { name: 'Instagram', href: 'https://www.instagram.com/jdglobalgreen' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/jdglobalgreen/' },
    { name: 'YouTube', href: 'https://www.youtube.com/@jdglobalgreen' },
  ] as const,
  registration: {
    cin: 'U95210GJ2026PTC187174',
    gstin: '24AAHCJ7387H1Z6',
    pan: 'AAHCJ7387H',
  },
  address:
    'Plot No. 246, 247 and 248, RS No. 211/P1 and P2, Galaxy Industrial Area, Near Railway Crossing, Kothariya, Rajkot, Gujarat – 360022',
  addressParts: {
    street:
      'Plot No. 246, 247 and 248, RS No. 211/P1 and P2, Galaxy Industrial Area, Near Railway Crossing, Kothariya',
    city: 'Rajkot',
    region: 'Gujarat',
    postalCode: '360022',
    country: 'India',
  },
  shortLocation: 'Kothariya, Rajkot',
  addressBar: 'Galaxy Industrial Area, Kothariya, Rajkot – 360022',
  pillars: [
    {
      title: 'Reliable Solutions',
      detail: 'Bankable Tier-1 components, IS/IEC compliant engineering, and strict QA/QC commissioning protocols.',
    },
    {
      title: 'Efficient Services',
      detail: 'End-to-end project schedules with single-point accountability from land/roof survey to grid sync.',
    },
    {
      title: 'Clean Energy',
      detail: 'High-yield solar PV, wind-solar hybrid parks, and lithium-iron-phosphate storage integration.',
    },
    {
      title: 'Green Future',
      detail: 'Measurable industrial decarbonization and predictable long-term energy tariff reduction.',
    },
  ],
};

export const SERVICES_DATA: ServiceVertical[] = [
  {
    id: 'solar-epc',
    index: '01',
    shortTitle: 'Solar EPC',
    title: 'Solar EPC (Design to Commission)',
    subtitle: 'Turnkey utility-scale ground-mounted & commercial-industrial solar power plants',
    summary:
      'Complete engineering, procurement, and construction execution built for maximum performance ratio. From PVsyst irradiation modeling and structural wind-tunnel validation to HT/LT evacuation and CEIG/DISCOM synchronization.',
    capacityRange: '100 kWp to 50+ MWp',
    typicalTimeline: '8 – 24 Weeks',
    compliance: 'CEA, GEDA, MNRE & IEC 61215/61730',
    deliverables: [
      'Site topography, shadow analysis & PVsyst bankable yield simulation',
      'Bifacial & TOPCon high-efficiency module procurement with Tier-1 inverters',
      'Hot-dip galvanized / aluminum mounting structures engineered for 180 km/h wind load',
      'SCADA telemetry, weather station integration & CEIG statutory approvals',
    ],
    applications: [
      'Captive Ground-Mounted Solar Parks',
      'Industrial Shed & RCC Rooftop Plants',
      'Solar Carports & Cold-Storage Facilities',
      'Textile, Foundry & Agro-Processing Units',
    ],
    keyMetricLabel: 'Target Performance Ratio',
    keyMetricValue: '81.5% – 84.0%',
  },
  {
    id: 'ipp',
    index: '02',
    shortTitle: 'IPP',
    title: 'IPP (Power Generation)',
    subtitle: 'Independent Power Producer & Open Access renewable energy supply',
    summary:
      'Developing, owning, and operating utility-grade solar and hybrid generation assets that supply clean electricity to industrial off-takers under transparent long-term Power Purchase Agreements (PPAs) with zero upfront client CapEx.',
    capacityRange: '1 MWac to 100 MWac',
    typicalTimeline: 'Long-Term PPA (15 – 25 Years)',
    compliance: 'GUVNL, GETCO, PGVCL / DGVCL Open Access Norms',
    deliverables: [
      'Land aggregation, bay allocation & 33kV/66kV/132kV substation connectivity',
      'Group Captive & Third-Party Open Access regulatory structuring',
      'Zero-CapEx OPEX / PPA tariff models yielding 25–40% grid savings',
      'Automated DSM (Deviation Settlement Mechanism) forecasting & scheduling',
    ],
    applications: [
      'High-Tension (HT) Manufacturing Consumers',
      'Steel Rolling Mills & Ceramic Clusters',
      'Pharmaceutical & Chemical Parks',
      'Commercial Campuses & Data Centers',
    ],
    keyMetricLabel: 'Tariff Advantage vs Grid',
    keyMetricValue: '25% – 38% Savings',
  },
  {
    id: 'om',
    index: '03',
    shortTitle: 'O&M',
    title: 'O&M (Operation & Maintenance)',
    subtitle: 'Preventive & corrective asset management with guaranteed plant uptime',
    summary:
      'Dedicated field engineering teams operating out of Saurashtra and pan-Gujarat hubs to protect generation yields across the 25-year plant lifecycle through real-time string diagnostics, IV-curve tracing, and scheduled cleaning.',
    capacityRange: '500 kWp to 250+ MWp Portfolio',
    typicalTimeline: '24/7 SCADA + On-Site SLA',
    compliance: 'ISO 45001 Safety & IEC 62446 Inspection Standards',
    deliverables: [
      'Continuous string-level SCADA monitoring & fault alert dispatch (om@jdglobalgreen.com)',
      'Drone thermography & EL testing to catch hotspots and PID degradation early',
      'Semi-automated dry/wet module cleaning schedules tailored to local dust index',
      'Transformer oil BDV testing, switchgear servicing & spare parts inventory',
    ],
    applications: [
      'Utility-Scale Ground-Mount Solar Farms',
      'Multi-Site C&I Rooftop Portfolios',
      'Wind-Solar Hybrid Substations',
      'Revamp & Repowering of Aging Plants',
    ],
    keyMetricLabel: 'Contracted Plant Availability',
    keyMetricValue: '99.4% Guaranteed',
  },
  {
    id: 'bess',
    index: '04',
    shortTitle: 'BESS',
    title: 'BESS (Battery Energy Storage Systems)',
    subtitle: 'Grid-scale and industrial lithium-iron-phosphate (LFP) storage architecture',
    summary:
      'Dispatchable clean power engineered with containerized LFP battery racks, bidirectional PCS inverters, and intelligent Energy Management Systems (EMS) for peak shaving, tariff arbitrage, and diesel generator replacement.',
    capacityRange: '250 kWh to 50+ MWh',
    typicalTimeline: '12 – 20 Weeks',
    compliance: 'UL 9540A, NFPA 855 & IEC 62619',
    deliverables: [
      'Liquid-cooled containerized LFP battery systems (6,000+ cycle life)',
      'Sub-20ms seamless grid-to-island microgrid failover',
      'Peak demand shaving & Time-of-Day (ToD) tariff optimization algorithms',
      'Integrated fire suppression, HVAC thermal management & BMS telemetry',
    ],
    applications: [
      'Solar + Storage Evening Peak Dispatch',
      'High-Tariff ToD Industrial Demand Shaving',
      'Critical Manufacturing Zero-Downtime Backup',
      'EV Fast-Charging Hub Grid Buffering',
    ],
    keyMetricLabel: 'Round-Trip Efficiency',
    keyMetricValue: '89.5% – 92.0%',
  },
  {
    id: 'wind-hybrid',
    index: '05',
    shortTitle: 'Wind & Hybrid',
    title: 'Wind & Hybrid Projects',
    subtitle: 'High-PLF wind-solar hybrid parks for round-the-clock industrial power',
    summary:
      'Combining Saurashtra and Kutch high-wind corridor aerodynamics with bifacial solar arrays on shared grid evacuation infrastructure to achieve superior Plant Load Factors (PLF) and smoother 24-hour generation curves.',
    capacityRange: '2.1 MW to 150 MW Hybrid',
    typicalTimeline: '6 – 14 Months',
    compliance: 'NIWE Wind Assessment & Gujarat Wind-Solar Hybrid Policy',
    deliverables: [
      'Wind resource mast analysis & hybrid generation complementarity modeling',
      'Shared pooling substation (33kV/66kV) and EHV transmission line execution',
      'Hybrid inverter/controller reactive power & voltage ride-through compliance',
      'Integrated hybrid + BESS scheduling for Round-The-Clock (RTC) green power',
    ],
    applications: [
      'Heavy Industrial Open Access Off-Takers',
      'Ceramic & Engineering Clusters (Morbi / Rajkot)',
      'Green Hydrogen & Ammonia Feedstock Power',
      'Utility-Scale Hybrid Renewable Parks',
    ],
    keyMetricLabel: 'Combined Hybrid PLF',
    keyMetricValue: '42% – 54% Annual',
  },
];

export const PROJECTS_DATA: ProjectCase[] = [
  {
    id: 'saurashtra-12mw',
    title: 'Saurashtra Utility-Scale Bifacial Solar Park',
    category: 'Solar EPC',
    location: 'Rajkot District, Gujarat',
    capacity: '12.5 MWp DC / 10.0 MWac',
    commissioned: 'March 2025',
    clientType: 'Industrial Captive Consortium',
    annualYield: '22,400 MWh / yr',
    co2Offset: '18,368 Tonnes / yr',
    summary:
      'Turnkey ground-mounted solar EPC plant utilizing 585Wp N-Type TOPCon bifacial modules on seasonal-tilt structures with 33kV GETCO substation evacuation.',
    architecture: [
      '21,368 × 585Wp N-Type Bifacial Modules',
      'Centralized String Inverter Architecture + 33kV Pooling',
      'Automated Weather Station & SCADA Telemetry',
    ],
    impactOutcome: 'Delivered 4.6% above PVsyst P50 generation estimate in the first 12 months.',
  },
  {
    id: 'galaxy-industrial-rooftop',
    title: 'Precision Foundry & Forging Rooftop Array',
    category: 'Solar EPC',
    location: 'Metoda & Shapar GIDC, Rajkot',
    capacity: '3.2 MWp DC',
    commissioned: 'November 2024',
    clientType: 'Automotive Forging Manufacturer',
    annualYield: '5,120 MWh / yr',
    co2Offset: '4,198 Tonnes / yr',
    summary:
      'Non-penetrating standing-seam industrial shed installation engineered to offset daytime induction furnace loads without interrupting continuous factory shifts.',
    architecture: [
      'Anodized Aluminum Rail-Free Clamping System',
      '125 kW High-Efficiency String Inverters',
      'DG-PV Synchronization & Zero-Export Controller',
    ],
    impactOutcome: 'Reduced daytime grid electricity expenditure by 39% with a 3.1-year payback trajectory.',
  },
  {
    id: 'kutch-hybrid-park',
    title: 'Kutch Wind-Solar Hybrid Captive Feeder',
    category: 'Wind & Hybrid',
    location: 'Kutch Corridor, Gujarat',
    capacity: '18.6 MW Hybrid (10 MW Solar + 8.6 MW Wind)',
    commissioned: 'August 2025',
    clientType: 'Ceramic & Export Manufacturing Group',
    annualYield: '56,800 MWh / yr',
    co2Offset: '46,576 Tonnes / yr',
    summary:
      'Co-located wind turbine and ground-mount solar array sharing a single 66kV evacuation bay, maximizing daytime and nocturnal generation symmetry.',
    architecture: [
      '4 × 2.15 MW Lattice-Tubular Wind Turbines',
      '10 MWp Fixed-Tilt Bifacial Solar Block',
      'Unified Hybrid PPC (Power Plant Controller)',
    ],
    impactOutcome: 'Achieved 48.2% blended annual PLF, cutting open-access power wheeling losses.',
  },
  {
    id: 'morbi-bess-microgrid',
    title: 'Industrial Peak-Shaving BESS Integration',
    category: 'BESS',
    location: 'Morbi Industrial Belt, Gujarat',
    capacity: '4.0 MW / 8.0 MWh LFP Storage',
    commissioned: 'January 2026',
    clientType: 'Continuous Process Ceramic Kiln',
    annualYield: '2,920 MWh Dispatched / yr',
    co2Offset: '2,410 Tonnes / yr',
    summary:
      'Containerized liquid-cooled LFP Battery Energy Storage System integrated alongside captive solar to eliminate peak-hour ToD grid surcharges and diesel usage.',
    architecture: [
      '2 × 4.0 MWh Liquid-Cooled LFP Battery Containers',
      '4 MW Bidirectional Grid-Forming PCS',
      'Automated ToD Tariff & Demand Shaving EMS',
    ],
    impactOutcome: 'Eliminated 100% of diesel generator runtime during feeder outages and peak tariff hours.',
  },
  {
    id: 'gujarat-ipp-open-access',
    title: 'Group Captive IPP Solar Generation Asset',
    category: 'IPP',
    location: 'Surendranagar, Gujarat',
    capacity: '15.0 MWac',
    commissioned: 'June 2025',
    clientType: 'Multi-Tenant Textile & Packaging Off-Takers',
    annualYield: '31,500 MWh / yr',
    co2Offset: '25,830 Tonnes / yr',
    summary:
      'Long-term 20-year Group Captive IPP solar park supplying clean daytime power to four industrial manufacturing units under a fixed-escalation PPA.',
    architecture: [
      'Single-Axis Horizontal Tracker Array',
      '66kV Dedicated Bay & Bi-Directional ABT Metering',
      'Automated DSM Forecasting Desk',
    ],
    impactOutcome: 'Locked in ₹3.95/kWh landed renewable tariff, delivering 34% savings against DISCOM HT rates.',
  },
  {
    id: 'saurashtra-om-portfolio',
    title: 'Multi-Plant SCADA & Robotic O&M Portfolio',
    category: 'O&M',
    location: 'Rajkot, Jamnagar & Bhavnagar',
    capacity: '64.0 MWp Under Contract',
    commissioned: 'Ongoing SLA (2024 – 2029)',
    clientType: 'Industrial & Institutional Asset Owners',
    annualYield: '108,800 MWh Managed / yr',
    co2Offset: '89,216 Tonnes / yr',
    summary:
      'Comprehensive preventive and predictive maintenance covering 14 industrial and utility solar installations with centralized fault diagnostics and drone thermal audits.',
    architecture: [
      '24/7 Centralized SCADA Alert & Ticket Engine',
      'Quarterly Drone IR Thermography & IV-Curve Audits',
      'Dedicated Rapid-Response Field Vans in Rajkot',
    ],
    impactOutcome: 'Raised average fleet availability from 96.8% to 99.6%, recovering 3.1% lost annual yield.',
  },
];

export const ENGINEERING_WORKFLOW = [
  {
    step: '01',
    title: 'Site Audit & PVsyst Yield Study',
    description:
      'Topographical drone survey, irradiation modeling, geotechnical soil testing, and financial payback simulation.',
  },
  {
    step: '02',
    title: 'Electrical & Structural Engineering',
    description:
      'Single-line diagrams (SLD), earthing/lightning protection design, and wind-certified mounting blueprints.',
  },
  {
    step: '03',
    title: 'Tier-1 Procurement & QA',
    description:
      'ALMM/BIS-certified TOPCon modules, high-efficiency inverters, LFP battery racks, and pre-dispatch factory inspections.',
  },
  {
    step: '04',
    title: 'Execution, CEIG & Grid Sync',
    description:
      'Safe mechanical erection, DC/AC cabling, protection relay testing, statutory CEIG/DISCOM clearance, and commissioning.',
  },
  {
    step: '05',
    title: 'Lifecycle O&M & Telemetry',
    description:
      '25-year performance monitoring, scheduled preventive maintenance, and SLA-backed generation reporting.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'JD Global Green Energy executed our 3.2 MWp industrial shed solar plant ahead of schedule without halting our foundry shift operations. Daytime power costs dropped by nearly 39% in the very first quarter.',
    author: 'Rajeshbhai Patel',
    role: 'Managing Director',
    organization: 'Shreeji Precision Castings Pvt. Ltd., Rajkot',
    metric: '39% Daytime Tariff Reduction · 3.2 MWp',
  },
  {
    quote:
      'Moving our O&M portfolio to their Rajkot engineering team raised our plant availability above 99.5%. Their thermal inspection caught string mismatches we had missed for over a year.',
    author: 'Aniruddhsinh Jadeja',
    role: 'Head of Plant Utilities',
    organization: 'Saurashtra Agro & Ceramic Cluster, Morbi',
    metric: '99.6% Fleet Availability · 14 Sites',
  },
];

export function phoneHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

export function whatsappHref(phone: string = COMPANY_INFO.whatsapp): string {
  const digits = phone.replace(/\D/g, '');
  const text = encodeURIComponent(
    'Hello JD Global Green Energy, I would like to discuss a renewable energy project.'
  );
  return `https://wa.me/${digits}?text=${text}`;
}
