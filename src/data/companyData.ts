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
    id: 'tracker-ground-mount-om',
    title: '1.805 MWp Tracker Ground-Mounted Plant',
    category: 'O&M',
    location: 'Location withheld',
    capacity: '1.805 MWp DC',
    commissioned: '5-year O&M from August 2026',
    clientType: 'Industrial captive solar owner',
    annualYield: '2.0 MW ABB string inverter',
    co2Offset: 'Single-axis tracker',
    summary:
      'Five-year operation and maintenance of a ground-mounted solar plant, with the first year running from August 2026 to July 2027. The plant has a single-axis tracker, compact substation, module-cleaning water system, weather station, and 11 kV evacuation line. The site name and client are withheld.',
    architecture: [
      '5,309 × 340/330 Wp modules (REC / Pixon)',
      'ABB 2 MW string inverter and Electrotherm 2.5 MVA, 11/0.66 kV compact substation',
      'Scorpius single-axis tracker, RO plant, borewell, weather station, and 5 PTZ cameras',
      'Preventive maintenance, corrective repair, spare-parts control, and SCADA monitoring',
    ],
    impactOutcome:
      'Fault response committed at 1 hour for critical outages, 4 hours for major faults, and 8 hours for minor faults, with daily generation, PR, and availability reports.',
  },
  {
    id: 'utility-ground-mount-om',
    title: '29.586 MWp Ground-Mounted Solar Plant',
    category: 'O&M',
    location: 'Location withheld',
    capacity: '29.586 MWp DC / 22.175 MW AC',
    commissioned: 'O&M scope on record',
    clientType: 'Utility-scale solar asset owner',
    annualYield: '82 string inverters',
    co2Offset: 'Fixed tilt and tracker',
    summary:
      'Operation and maintenance scope for a 1500 V DC ground-mounted plant on four land parcels, with inverter rooms, inverter-duty transformers, a 33 kV metering yard, and module-cleaning pipework. The site name is withheld.',
    architecture: [
      'EMMVEE and Waaree modules from 545 Wp to 590 Wp',
      'Wattpower, Sineng, and Sungrow string inverters',
      '7 inverter rooms, inverter-duty transformers, and 4 × 33 kV switchyard bays',
      'Daily operations, preventive and breakdown maintenance, thermography, and transformer oil testing',
    ],
    impactOutcome:
      'Scope includes wet and dry module cleaning, vegetation control, 33 kV line checks, daily generation reporting, and statutory coordination with the DISCOM and transmission utility.',
  },
  {
    id: 'inverter-amc-six',
    title: 'Bonfiglioli Inverter AMC, 6 Units',
    category: 'O&M',
    location: 'Location withheld',
    capacity: '6 Bonfiglioli inverters',
    commissioned: 'AMC from March 2026 to March 2027',
    clientType: 'Solar plant owner',
    annualYield: '6 site visits included',
    co2Offset: 'Inverter AMC',
    summary:
      'Annual maintenance contract for six Bonfiglioli inverters, including six site visits. Extra visits, AEC unit repair, and HPC card repair are available if required. The site name and client are withheld.',
    architecture: [
      'AMC covering 6 Bonfiglioli inverters',
      'Six site visits included in the contract period',
      'Optional AEC unit repair, up to 5 units',
      'Optional HPC card repair, up to 5 cards',
    ],
    impactOutcome: 'Contract period runs from 25 March 2026 to 24 March 2027.',
  },
  {
    id: 'inverter-repair-15mw',
    title: '15 MW Plant Inverter Repair',
    category: 'O&M',
    location: 'Location withheld',
    capacity: '15 MW plant',
    commissioned: 'Service order July 2026',
    clientType: 'Utility-scale solar asset owner',
    annualYield: '8 AEC units repaired',
    co2Offset: 'Bonfiglioli inverters',
    summary:
      'On-site repair of Bonfiglioli inverter AEC units and communication cards at a 15 MW solar plant. The site name and client are withheld.',
    architecture: [
      '5 AEC units with Type 01 faults and 3 AEC units with Type 02 faults',
      '4 HPC cards, 12 EM I/O cards, 12 CM cards, and 8 CM PDU cards',
      'Work scheduled for completion by 31 July 2026',
      'Six-month warranty on the repair',
    ],
    impactOutcome: 'Service order dated 8 July 2026, with completion required by 31 July 2026.',
  },
  {
    id: 'inverter-repair-rate-contract',
    title: 'Bonfiglioli Inverter Repair Rate Contract',
    category: 'O&M',
    location: 'Location withheld',
    capacity: 'Multiple solar SPVs',
    commissioned: 'April 2024 to September 2024',
    clientType: 'Solar asset portfolio owner',
    annualYield: 'AEC and card repair',
    co2Offset: 'Bonfiglioli inverters',
    summary:
      'Rate contract for repairing AEC units and other Bonfiglioli inverter spares across a portfolio of solar plants. Repair was scheduled within 7 to 15 days of confirmation. Plant names and locations are withheld.',
    architecture: [
      'AEC repair for listed inverter fault codes, including critical fault F0730',
      'HPC, PSU, EM-IO, communication, and G-26 card repair',
      'Heat-sink fan, cabinet fan, and CM PVS relay repair',
      'Three-month warranty after site testing',
    ],
    impactOutcome: 'Rate contract valid from 1 April 2024 to 30 September 2024, covering inverter repair for the portfolio.',
  },
];

export const OM_DAILY_REPORT_FIELDS = [
  'Estimate generation from the pyranometer',
  'Inverter export for the day',
  'Monthly and yearly cumulative generation',
  'Average irradiation',
  'Performance ratio and plant load factor',
  'Breakdown time',
  'Grid, plant, and tracker availability',
  'Plant, grid, cleaning, and tracker activity log',
] as const;

export const OM_REPORTING_CADENCE = [
  {
    period: 'Daily',
    detail:
      'Generation, breakdown, and correction report covering inverter output, export meter reading, irradiation, auxiliary consumption, grid availability, plant availability, PR, and module cleaning.',
  },
  {
    period: 'Weekly',
    detail:
      'Performance-trend review, routine checks on string monitoring boxes, electrical connections, inverter, and transformer, plus weather-station inspection and line patrolling.',
  },
  {
    period: 'Monthly',
    detail:
      'Performance report with energy and efficiency review, inverter-setting check, and the monthly pack of generation, maintenance, KPI, and warranty-status records.',
  },
  {
    period: 'Quarterly',
    detail:
      'Energy compared with the expected benchmark, plant-health review, and inspection of module interconnects, junction boxes, and DC cable heating.',
  },
] as const;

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
