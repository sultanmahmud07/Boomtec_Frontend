export type MachineCategory =
  | "all"
  | "orc"
  | "steam"
  | "natural-gas"
  | "special-storage"
  | "compressors-chillers"
  | "gas-turbine";

export interface ProductGalleryItem {
  src: string;
  alt: string;
  caption: string;
}

export interface ProductParameterTable {
  title: string;
  subtitle?: string;
  columns: string[];
  rows: { parameter: string; unit?: string; values: string[] }[];
}

export interface ProductProjectCase {
  client: string;
  project: string;
  heatSource: string;
  parameters: string;
  capacity: string;
  highlight: string;
}

export interface DeliverySystemItem {
  step: string;
  title: string;
  description: string;
}

export interface ApplicationField {
  code: string;
  title: string;
  highlights: string[];
  productSlug: string;
  matchedLabel: string;
}

export interface MachineUnit {
  id: string;
  slug: string;
  model: string;
  name: string;
  category: Exclude<MachineCategory, "all">;
  categoryLabel: string;
  seriesBadge: string;
  tagline: string;
  image: string;
  imageAlt: string;
  gallery: ProductGalleryItem[];
  capacityRange: string;
  tempRange: string;
  pressureRating: string;
  efficiency: string;
  footprint: string;
  standards: string[];
  description: string;
  overviewParagraphs: string[];
  keySpecs: { label: string; value: string }[];
  highlights: string[];
  parameterTable: ProductParameterTable;
  secondaryParameterTable?: ProductParameterTable;
  applications: string[];
  projectCases: ProductProjectCase[];
  deliveryScope: string[];
}

export interface IndustrialReference {
  id: string;
  sector: "Petrochemical" | "Metallurgy" | "Paper & Pulp" | "Chemical";
  region: string;
  title: string;
  heatSource: string;
  pressureCondition: string;
  processConstraint: string;
  operatingTarget: string;
  machineryRoute: string;
  thermalRecovery: string;
  availability: string;
  image: string;
}

export interface EngineeringPlatform {
  step: string;
  code: string;
  title: string;
  subtitle: string;
  summary: string;
  deliverables: string[];
}

export interface BlogComment {
  id: string;
  author: string;
  initials: string;
  title: string;
  date: string;
  body: string;
  replies?: BlogComment[];
}

export interface NewsItem {
  id: string;
  slug: string;
  date: string;
  fullDate: string;
  day: string;
  month: string;
  tag: "Products" | "Case Studies" | "Engineering" | "Telemetry";
  author: string;
  authorRole: string;
  authorInitials: string;
  title: string;
  excerpt: string;
  image: string;
  secondaryImages: [string, string];
  tags: string[];
  paragraphs: string[];
  quote: {
    text: string;
    author: string;
  };
  keyLessonsHeading: string;
  keyLessonsText: string;
  takeaways: string[];
  comments: BlogComment[];
}

export interface ChooseFeature {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: "cog" | "award" | "users" | "headset";
}

export interface ClientTestimonial {
  id: string;
  name: string;
  role: string;
  plant: string;
  quote: string;
  initials: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  initials: string;
  image: string;
}

export type CaseSector =
  | "all"
  | "petrochemical"
  | "coal-chemical"
  | "natural-gas"
  | "metallurgy"
  | "geothermal-fiber";

export interface ProjectCaseItem {
  id: string;
  slug: string;
  client: string;
  region: string;
  year: string;
  sector: Exclude<CaseSector, "all">;
  sectorLabel: string;
  title: string;
  summary: string;
  installedCapacity: string;
  heatSource: string;
  inletParameters: string;
  configuration: string;
  matchedProductSlug: string;
  matchedModel: string;
  image: string;
  imageAlt: string;
  gallery: ProductGalleryItem[];
  keyMetrics: { label: string; value: string }[];
  boundaryTable: { parameter: string; value: string }[];
  backgroundParagraphs: string[];
  challenge: string;
  solutionHighlights: string[];
  results: string[];
  quote: {
    text: string;
    attribution: string;
  };
}

export interface GroupCustomerRecord {
  group: string;
  recordCount: string;
  years: string;
  totalCapacity: string;
  entities: string;
  scopeSummary: string;
}

export interface ProjectSiteHighlight {
  title: string;
  caption: string;
  capacity: string;
  image: string;
  slug: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export const NAV_LINKS = [
  { label: "Products", href: "/products" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Platforms", href: "/platforms" },
  { label: "About", href: "/about" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
] as const;

export const HERO_METRICS = [
  { value: "85°C – 650°C", label: "Thermal Source Band" },
  { value: "0.4 – 4.2 MPa", label: "Design Pressure Envelope" },
  { value: "350 kW – 18 MW", label: "Modular Skid Output" },
  { value: "ASME / GB150", label: "Pressure Vessel Compliance" },
] as const;

export const TRUST_PARTNER_BADGES = [
  "ASME SEC. VIII",
  "GB/T 150 CODE",
  "API 619 ROTARY",
  "TEMA CLASS R",
  "ISO 9001 QA",
  "IECEx ZONE 2",
] as const;

export const CHOOSE_FEATURES: ChooseFeature[] = [
  {
    id: "modular-skids",
    title: "Modular Skid Solutions",
    description:
      "Pre-piped, factory-tested turbine and compressor skids engineered to bolt cleanly into active industrial loops.",
    href: "/products",
    icon: "cog",
  },
  {
    id: "certified-duty",
    title: "ASME & GB150 Certified",
    description:
      "Every vessel and rotor housing ships with complete radiographic NDT, hydro-test dossiers, and Zone 2 compliance.",
    href: "/about",
    icon: "award",
  },
  {
    id: "process-engineers",
    title: "Process Engineering Team",
    description:
      "Dedicated thermodynamics and rotating-machinery specialists match each cycle directly to your pressure limits.",
    href: "/platforms",
    icon: "users",
  },
  {
    id: "scada-support",
    title: "24/7 Telemetry Support",
    description:
      "Real-time Modbus & OPC-UA vibration, bearing, and fouling telemetry keeps recovery output synchronized with DCS.",
    href: "/contact",
    icon: "headset",
  },
];

export const PRODUCT_CATEGORY_TABS: { value: MachineCategory; label: string }[] = [
  { value: "all", label: "All Products" },
  { value: "orc", label: "ORC Turbines" },
  { value: "steam", label: "Steam Turbines" },
  { value: "natural-gas", label: "Natural Gas" },
  { value: "special-storage", label: "Special & Storage" },
  { value: "compressors-chillers", label: "Compressors & Chillers" },
  { value: "gas-turbine", label: "Gas Turbines" },
];

export const APPLICATION_FIELDS: ApplicationField[] = [
  {
    code: "01",
    title: "Natural Gas Value Chain",
    highlights: [
      "Natural gas turbines",
      "Natural gas compressors",
      "LNG regasification cold-energy power generation",
      "Skid-mounted gas turbines",
      "Gas turbine exhaust power generation",
    ],
    productSlug: "magnetic-bearing-natural-gas-turbine",
    matchedLabel: "BT-NG Series",
  },
  {
    code: "02",
    title: "Industrial Energy Saving",
    highlights: [
      "Hot-water power generation",
      "Steam condensing / back-pressure power generation",
      "Process gas waste heat & pressure power generation",
      "Flue gas waste heat power generation",
    ],
    productSlug: "magnetic-bearing-orc-turbine",
    matchedLabel: "MB-ORC Series",
  },
  {
    code: "03",
    title: "New Energy",
    highlights: [
      "Geothermal power plants",
      "Solar thermal power plants",
      "Wave energy power stations",
    ],
    productSlug: "reaction-axial-flow-orc-turbine",
    matchedLabel: "AX-ORC Series",
  },
  {
    code: "04",
    title: "Air Separation Power Equipment",
    highlights: [
      "Air compressors",
      "Booster compressors",
      "Integrated air expander-compressors",
      "Integrated nitrogen booster turbines",
    ],
    productSlug: "maglev-centrifugal-air-compressor",
    matchedLabel: "AC-4 / AC-8",
  },
  {
    code: "05",
    title: "Transportation Energy Saving",
    highlights: [
      "Ship system waste heat",
      "Aircraft engine exhaust waste heat",
      "Heavy-truck exhaust waste heat",
      "Offshore platform waste heat",
    ],
    productSlug: "magnetic-bearing-orc-turbine",
    matchedLabel: "MB-ORC Series",
  },
  {
    code: "06",
    title: "Boiler Power Plants",
    highlights: [
      "Captive boiler power plants",
      "Waste and biomass power plants",
      "Boiler cogeneration energy stations",
      "Integrated gas energy stations",
    ],
    productSlug: "saturated-back-pressure-steam-turbine",
    matchedLabel: "BT-ST Series",
  },
  {
    code: "07",
    title: "Physical Energy Storage",
    highlights: [
      "Compressed air energy storage",
      "Compressed CO₂ energy storage",
    ],
    productSlug: "special-process-energy-storage-turbines",
    matchedLabel: "BT-SP / CO₂",
  },
  {
    code: "08",
    title: "Special-Medium Compressors",
    highlights: [
      "Gas booster compressors",
      "Process gas compressors",
    ],
    productSlug: "maglev-centrifugal-chiller",
    matchedLabel: "CT Chiller Series",
  },
];

export const BROCHURE_CREDENTIALS = [
  {
    value: "300 MW+",
    label: "Delivered Capacity",
    detail: "Energy-saving equipment commissioned globally",
  },
  {
    value: "60%+",
    label: "Mag-Bearing ORC Share",
    detail: "Leading domestic market share in magnetic-bearing ORC",
  },
  {
    value: "47",
    label: "Patents & Copyrights",
    detail: "10 invention patents, 29 utility models & design software",
  },
  {
    value: ">100M",
    label: "RMB Energy Stations",
    detail: "Invested & operated across 6 industrial sites",
  },
] as const;

export const DELIVERY_SYSTEMS: DeliverySystemItem[] = [
  {
    step: "01",
    title: "Core Power Products",
    description:
      "Main power-source machinery including magnetic-bearing turbines, axial-flow turbines, and centrifugal compressors developed in-house by Boomtec.",
  },
  {
    step: "02",
    title: "Electrical System",
    description:
      "Generators, switchgear, grid-connection cabinets, VFD drives, and protection devices engineered for safe distribution and power export.",
  },
  {
    step: "03",
    title: "Auxiliary System",
    description:
      "Matched supporting loops covering heat exchange, condensers, cooling water, lubricating oil, and instrument compressed air.",
  },
  {
    step: "04",
    title: "Instrumentation & Control",
    description:
      "Unified DCS, PLC, vibration monitoring, field sensors, actuators, and HMI panels providing seamless plant-loop synchronization.",
  },
  {
    step: "05",
    title: "Engineering Services",
    description:
      "Process thermodynamics, 3D skid design, installation supervision, commissioning, performance testing, and operator training.",
  },
  {
    step: "06",
    title: "O&M & Energy Stations",
    description:
      "Investment and operation, maintenance guarantees, O&M outsourcing, and diagnostic early-warning telemetry throughout asset life.",
  },
];

export const MACHINERY_CATALOG: MachineUnit[] = [
  {
    id: "magnetic-bearing-orc-turbine",
    slug: "magnetic-bearing-orc-turbine",
    model: "MB-ORC 300–2000",
    name: "Magnetic-Bearing ORC Turbine Generator",
    category: "orc",
    categoryLabel: "ORC Turbines",
    seriesBadge: "National First-of-Its-Kind",
    tagline:
      "Hermetically sealed, oil-free active magnetic-levitation ORC unit converting 89–133°C waste heat into continuous electrical power.",
    image: "/images/orc-turbine-skid.jpg",
    imageAlt:
      "Boomtec MB-ORC 300–2000 magnetic-bearing ORC turbine generator skid on an industrial plant floor",
    gallery: [
      {
        src: "/images/orc-turbine-skid.jpg",
        alt: "Magnetic-bearing ORC turbine-generator skid assembly",
        caption: "Factory-assembled magnetic-bearing ORC generator module with integrated piping",
      },
      {
        src: "/images/heat-exchanger-module.jpg",
        alt: "ORC evaporator and condenser heat recovery module",
        caption: "Paired evaporator and condenser heat exchange train for corrosive or wet streams",
      },
      {
        src: "/images/hero-plant.jpg",
        alt: "Industrial petrochemical waste heat recovery station",
        caption: "Turnkey waste-heat energy station integrated into active chemical plant loops",
      },
    ],
    capacityRange: "300 – 2,000 kW",
    tempRange: "89°C – 133°C",
    pressureRating: "0.1 – 1.97 MPa",
    efficiency: "60%+ Market Share",
    footprint: "Modular Single Skid",
    standards: ["First-of-Its-Kind Certified", "GB/T 150", "CE / IEC 60034"],
    description:
      "Certified as a China national first-of-its-kind (first set) unit, the Boomtec magnetic-bearing ORC turbine integrates high-speed turbine, permanent-magnet generator, and active magnetic bearings in a single oil-free, leak-free housing.",
    overviewParagraphs: [
      "Engineered specifically for fluctuating low-to-medium temperature waste heat streams—including urea high-temperature water, esterification steam, methanol vapor, low-flash steam, and offshore crude thermal oil—the MB-ORC platform eliminates lubricating oil stations, mechanical shaft seals, and gearboxes.",
      "With active magnetic bearings holding the rotor frictionless in real time, the unit delivers variable-speed generation that tracks shifting heat source flows and ambient cooling temperatures without sacrificing efficiency or uptime. Boomtec holds over 60% domestic market share in magnetic-bearing ORC installations.",
    ],
    keySpecs: [
      { label: "Unit Power Range", value: "300 – 2,000 kW" },
      { label: "Heat Source Temp", value: "89°C – 133°C" },
      { label: "Bearing System", value: "Active Magnetic (Oil-Free)" },
      { label: "Shaft Sealing", value: "Hermetic / Leak-Free" },
      { label: "Speed Control", value: "Full Variable-Speed" },
      { label: "Certification", value: "National First-of-Its-Kind" },
    ],
    highlights: [
      "100% oil-free magnetic-levitation rotor eliminates lube oil stations and contamination risk",
      "Hermetically integrated permanent-magnet generator prevents working-fluid leakage",
      "High-speed variable-frequency operation adapts seamlessly to variable waste-heat loads",
      "Handles corrosive esterification steam and gas-liquid two-phase exhaust sources",
      "Compact skid-mounted package enables rapid tie-in during short plant turnarounds",
      "Supported by Boomtec proprietary magnetic-levitation ORC cycle calculation software",
    ],
    parameterTable: {
      title: "Magnetic-Bearing ORC Configuration Envelope",
      subtitle: "Verified performance envelopes across Boomtec industrial installations",
      columns: ["MB-ORC 400", "MB-ORC 750", "MB-ORC 1300", "MB-ORC 2000"],
      rows: [
        { parameter: "Rated Output Class", unit: "kW", values: ["300 – 400", "550 – 750", "1,000 – 1,300", "1,500 – 2,000"] },
        { parameter: "Typical Heat Source", values: ["Methanol / deaerator steam", "Urea water / hot water", "Esterification / flash steam", "Multi-stream industrial heat"] },
        { parameter: "Source Temperature", unit: "°C", values: ["89 – 132", "105 – 133", "100 – 126", "110 – 150"] },
        { parameter: "Bearing / Seal Type", values: ["Active magnetic / hermetic", "Active magnetic / hermetic", "Active magnetic / hermetic", "Active magnetic / hermetic"] },
        { parameter: "Lube Oil Station", values: ["Not required", "Not required", "Not required", "Not required"] },
        { parameter: "Control Mode", values: ["Auto VFD / grid-tied", "Auto VFD / grid-tied", "Auto VFD / grid-tied", "Auto VFD / grid-tied"] },
      ],
    },
    applications: [
      "Coal chemical & urea high-temperature water recovery",
      "Polyester & chemical fiber corrosive esterification steam",
      "Petrochemical feedstock hot-water & condensate loops",
      "Offshore oil & gas platform thermal oil waste heat",
      "Metallurgy & aluminum plant low-grade steam exhaust",
      "Deaerator exhaust & two-phase flash steam utilization",
    ],
    projectCases: [
      {
        client: "Anhui Haoyuan",
        project: "Hot-Water Magnetic-Bearing ORC Power Generation",
        heatSource: "Urea high-temp water & steam condensate",
        parameters: "133°C / 800 kPa(A) / 170 t/h + 125°C / 75 t/h",
        capacity: "750 kW",
        highlight: "Dual heat-source magnetic-bearing unit, oil-station-free and leak-free.",
      },
      {
        client: "Huaya Chemical Fiber",
        project: "Esterification Steam Magnetic-Bearing ORC Station",
        heatSource: "Corrosive esterification steam",
        parameters: "100°C · ~15 t/h flow · 52 kWh/ton gross output",
        capacity: "1,300 kW",
        highlight: "High-efficiency recovery under corrosive process steam conditions.",
      },
      {
        client: "Henan Xinlianxin",
        project: "Urea High-Temperature Water ORC Power Project",
        heatSource: "Urea high-temperature water",
        parameters: "126°C · 1.97 MPa · 122.4 t/h flow",
        capacity: "1,300 kW",
        highlight: "Continuous variable-speed baseload power offsetting plant electricity use.",
      },
      {
        client: "Ningbo Zhongjin Petrochemical",
        project: "Waste-Heat Magnetic-Bearing ORC Energy Station",
        heatSource: "Heat-medium water",
        parameters: "124.5°C · 0.25 MPa · 110 t/h flow",
        capacity: "650 kW",
        highlight: "Boomtec-invested and operated energy station cutting cooling electricity.",
      },
    ],
    deliveryScope: [
      "Integrated magnetic-bearing turbine-generator",
      "Evaporator, preheater & condenser heat exchangers",
      "Active magnetic bearing controller & VFD cabinet",
      "Grid-connection switchgear & PLC/SCADA telemetry",
      "Working fluid charging, commissioning & training",
    ],
  },
  {
    id: "reaction-axial-flow-orc-turbine",
    slug: "reaction-axial-flow-orc-turbine",
    model: "AX-ORC 2000–10000",
    name: "Reaction Axial-Flow ORC Turbine Generator",
    category: "orc",
    categoryLabel: "ORC Turbines",
    seriesBadge: "2 – 10 MW High-Efficiency",
    tagline:
      "Multi-stage high-reaction axial-flow ORC turbine delivering >90% internal efficiency for large-scale industrial and geothermal heat sources.",
    image: "/images/special-co2-turbine.jpg",
    imageAlt:
      "Boomtec AX-ORC 2000–10000 multi-stage reaction axial-flow ORC turbine generator skid",
    gallery: [
      {
        src: "/images/special-co2-turbine.jpg",
        alt: "Multi-stage reaction axial-flow ORC turbine on steel baseplate",
        caption: "Multi-stage axial-flow expander casing engineered for 2–10 MW waste heat blocks",
      },
      {
        src: "/images/orc-turbine-skid.jpg",
        alt: "ORC skid piping and auxiliary manifold",
        caption: "High-flow organic fluid inlet manifold and integrated governor package",
      },
      {
        src: "/images/heat-exchanger-module.jpg",
        alt: "Shell-and-tube evaporator recovery module",
        caption: "Low-approach heat exchange train matched to high-volume geothermal and flash sources",
      },
    ],
    capacityRange: "2 – 10 MW",
    tempRange: "108°C – 184°C",
    pressureRating: "Up to 1.1 MPa(A)",
    efficiency: ">90% Internal Eff.",
    footprint: "Split / Skid-Mounted",
    standards: ["GB/T 150", "ASME Sec. VIII", "ISO 9001 QA"],
    description:
      "Designed for multi-megawatt coal chemical, petrochemical, offshore, and geothermal heat sources, the AX-ORC series utilizes multi-stage reaction pre-twisted blades and mature mechanical seals for outstanding off-design performance.",
    overviewParagraphs: [
      "When waste-heat or geothermal power blocks scale beyond 2 MW, axial-flow architecture unlocks substantially higher mass-flow capacity and aerodynamic efficiency than radial stages. Boomtec's reaction axial-flow rotor geometry maintains stable expansion efficiency across seasonal ambient shifts and fluctuating plant steam loads.",
      "Proven across high-altitude geothermal fields (3,550 kW in Naqu, Tibet), gasification black-water flash steam recovery (2,200 kW at Jinmei Huayu), and dual-path petrochemical condensate flash energy stations (Rongxiang Thermal Power), every unit ships with complete engineering validation and mature mechanical sealing.",
    ],
    keySpecs: [
      { label: "Unit Power Range", value: "2 – 10 MW" },
      { label: "Internal Efficiency", value: ">90% (Reaction Blades)" },
      { label: "Heat Source Temp", value: "108°C – 184°C" },
      { label: "Rotor Architecture", value: "Multi-Stage Axial-Flow" },
      { label: "Shaft Sealing", value: "Mature Mechanical Seal" },
      { label: "Largest ORC Case", value: "3,550 kW (Naqu Tibet)" },
    ],
    highlights: [
      "Reaction-type pre-twisted blades achieve >90% main-unit internal efficiency",
      "Multi-stage flow path maintains high efficiency under part-load & off-design operation",
      "Mature, field-proven mechanical seal system engineered for continuous industrial duty",
      "Split-type layout supports high-volume geothermal water and offshore oil & gas platforms",
      "Seamless pairing with steam turbines in dual-path flash steam + flash water energy stations",
    ],
    parameterTable: {
      title: "Reaction Axial-Flow ORC Series Selection Guide",
      subtitle: "Representative multi-megawatt configurations delivered across industrial & geothermal sites",
      columns: ["AX-ORC 1500", "AX-ORC 2500", "AX-ORC 3550", "AX-ORC 10000"],
      rows: [
        { parameter: "Rated Output Class", unit: "kW", values: ["1,500", "2,200 – 2,500", "3,550", "Up to 10,000"] },
        { parameter: "Blade Design", values: ["Multi-stage reaction", "Pre-twisted reaction", "Split-type axial reaction", "Custom multi-stage axial"] },
        { parameter: "Internal Efficiency", unit: "%", values: [">88", ">90", ">90", ">90"] },
        { parameter: "Typical Source", values: ["Flash hot water / offshore", "Black-water flash / offshore", "Geothermal water (1,500 t/h)", "Large petrochemical waste heat"] },
        { parameter: "Shaft Seal", values: ["Mechanical seal", "Mechanical seal", "Mechanical seal", "Mechanical seal"] },
        { parameter: "Arrangement", values: ["Compact skid", "Compact skid", "Split-type station", "Custom powerhouse"] },
      ],
    },
    applications: [
      "Coal-gasification black-water low-flash steam power generation",
      "Hydrothermal geothermal power stations (up to 1,500 t/h brine)",
      "Petrochemical high-pressure condensate dual-path recovery",
      "Offshore oil & gas platform exhaust thermal-oil ORC packages",
      "Polyester esterification steam large-block waste heat recovery",
    ],
    projectCases: [
      {
        client: "Tibet Jierejie Energy (Naqu)",
        project: "Geothermal Water ORC Waste Heat Power Project",
        heatSource: "Geothermal water",
        parameters: "108°C · 1,500 t/h flow · Axial-flow split-type ORC",
        capacity: "3,550 kW",
        highlight: "Large-flow high-altitude geothermal recovery delivering reliable baseload electricity.",
      },
      {
        client: "Jinmei Huayu",
        project: "Gasification Black-Water Flash Steam ORC Power Project",
        heatSource: "Coal-gasification low-flash steam",
        parameters: "115°C · 24 t/h flow · Reaction pre-twisted blades",
        capacity: "2,200 kW",
        highlight: "Main unit internal efficiency exceeding 90% under methanol plant flash steam.",
      },
      {
        client: "Rongxiang Petrochemical",
        project: "High-Pressure Condensate Utilization Energy Station",
        heatSource: "Flash hot-water branch (184°C, 1,100 kPa)",
        parameters: "83.55 t/h flash water + paired 4,500 kW flash steam turbine",
        capacity: "1,500 kW",
        highlight: "Cascade dual-path recovery combining flash-steam turbine and axial-flow ORC.",
      },
      {
        client: "CNOOC Engineering",
        project: "Offshore Oil & Gas ORC Configuration Series",
        heatSource: "Crude/gas exhaust thermal oil",
        parameters: "Multi-frame axial-flow ORC specifications",
        capacity: "1,500 – 2,500 kW",
        highlight: "Engineered for compact offshore deck weight and safety constraints.",
      },
    ],
    deliveryScope: [
      "Multi-stage reaction axial-flow ORC expander",
      "Synchronous generator, gearbox & coupling package",
      "Mechanical seal & dedicated lubricating oil console",
      "Evaporator, regenerator & air/water condenser systems",
      "Full DCS/PLC integration, commissioning & O&M support",
    ],
  },
  {
    id: "saturated-back-pressure-steam-turbine",
    slug: "saturated-back-pressure-steam-turbine",
    model: "BT-ST 0.7–20 MW",
    name: "Saturated & Back-Pressure Steam Turbine Series",
    category: "steam",
    categoryLabel: "Steam Turbines",
    seriesBadge: "Up to 20 MW · 150 t/h Flow",
    tagline:
      "Industry-leading ultra-low-pressure negative-pressure (80 kPa.A), saturated, and high-pressure back-pressure steam turbines and dual-drive pump units.",
    image: "/images/steam-compressor-unit.jpg",
    imageAlt:
      "Boomtec BT-ST saturated and back-pressure industrial steam turbine generator set",
    gallery: [
      {
        src: "/images/steam-compressor-unit.jpg",
        alt: "Saturated steam turbine generator set installed in plant hall",
        caption: "High-humidity saturated steam turbine unit with reinforced erosion-resistant blading",
      },
      {
        src: "/images/hero-plant.jpg",
        alt: "Petrochemical steam recovery plant piping",
        caption: "Plant-wide pipe-rack drain flash steam recovery and white-plume elimination retrofit",
      },
      {
        src: "/images/heat-exchanger-module.jpg",
        alt: "Condensate and exhaust steam heat recovery train",
        caption: "Exhaust condensing and condensate recovery auxiliaries for closed-loop steam balance",
      },
    ],
    capacityRange: "700 kW – 20 MW",
    tempRange: "91°C – 535°C",
    pressureRating: "80 kPa(A) – 9.4 MPa",
    efficiency: "Up to 17% Exhaust Humidity",
    footprint: "Axial / Radial Exhaust",
    standards: ["GB/T 2612", "API 611 / 612", "ASME Sec. VIII"],
    description:
      "Covering negative-pressure vacuum-flash steam (down to 80 kPa.A), medium-pressure axial-exhaust saturated steam, and high-pressure back-pressure steam turbines up to 20 MW, with deep water-erosion engineering experience for wet chemical steam.",
    overviewParagraphs: [
      "Conventional steam turbines struggle with high exhaust moisture and low-pressure saturated steam from PTA oxidation units, DMO steam drums, and coal-gasification vacuum flash tanks. Boomtec engineers fully customized variable-reaction flow paths capable of continuous operation at up to 17% exhaust humidity and 150 t/h saturated steam flow.",
      "Beyond generator sets, the series includes mechanical-drive and steam-electric dual-drive back-pressure turbines that replace pressure-reducing valves (PRVs) and power circulating-water, methylamine, and boiler feed-water pumps across large chemical and petrochemical bases.",
    ],
    keySpecs: [
      { label: "Unit Power Cap", value: "Up to 20 MW" },
      { label: "Max Saturated Flow", value: "Up to 150 t/h" },
      { label: "Min Negative Pressure", value: "80 kPa(A)" },
      { label: "Max Exhaust Humidity", value: "17% Wet Steam" },
      { label: "Drive Options", value: "Generator / Dual-Drive Pump" },
      { label: "Exhaust Design", value: "Axial & Downward Condensing" },
    ],
    highlights: [
      "Certified Zhejiang Province First-of-Its-Kind negative-pressure saturated steam turbine",
      "Extensive water-erosion protection and moisture removal engineering for 17% wet steam",
      "Axial-exhaust configuration simplifies foundation geometry and lowers condensing losses",
      "Steam-electric dual-drive architecture upgrades utility pumps without shutdown risk",
      "Replaces steam network PRVs to harvest shaft power while stabilizing header pressure",
    ],
    parameterTable: {
      title: "Steam Turbine Series Capability Matrix",
      subtitle: "Four pressure classes spanning ultra-low vacuum flash to high-pressure network steam",
      columns: ["Ultra-Low / Negative-P", "Low-Pressure Sat.", "Medium-Pressure Sat.", "High-Pressure Back-P"],
      rows: [
        { parameter: "Inlet Pressure", values: ["80 kPa(A)", "0.10 – 0.25 MPa(A)", "1.1 – 3.6 MPa(A)", "3.8 – 9.4 MPa(A)"] },
        { parameter: "Steam Temperature", unit: "°C", values: ["~91 (vacuum flash)", "99 – 139", "184 – 245", "248 – 535"] },
        { parameter: "Typical Flow", unit: "t/h", values: ["30 – 45", "17 – 150", "30 – 65", "27 – 126"] },
        { parameter: "Output Range", unit: "kW", values: ["1,000 – 2,000", "1,000 – 12,000 × 2", "1,800 – 12,000", "800 – 20,000"] },
        { parameter: "Typical Application", values: ["Gasification vacuum flash", "PTA / drain flash steam", "Methanol drum / condensate", "DMC / PRV / pump drives"] },
      ],
    },
    applications: [
      "PTA oxidation by-product saturated steam power generation",
      "Plant-wide pipe-rack drain flash recovery & white-plume elimination",
      "Coal-gasification vacuum-flash & DMO steam-drum recovery",
      "Steam-electric dual-drive retrofits for cooling & feed-water pumps",
      "Replacing pressure-reducing valves (PRV) across HP/MP/LP headers",
      "Municipal waste-to-energy & biomass captive boiler power plants",
    ],
    projectCases: [
      {
        client: "Dalian Yisheng",
        project: "PTA Oxidation Saturated Steam Power Project",
        heatSource: "PTA oxidation by-product steam",
        parameters: "0.15 MPa.a · 100.5–102°C · 120 t/h · Exhaust 7 kPa.a",
        capacity: "2 × 12,000 kW",
        highlight: "24 MW total saturated steam power recovery from low-pressure PTA exhaust.",
      },
      {
        client: "Qianxi Coal Chemical",
        project: "Gasification Vacuum-Flash Negative-Pressure Steam Station",
        heatSource: "Negative-pressure saturated steam",
        parameters: "80 kPa(A) · 91°C · 36 t/h",
        capacity: "1,800 kW",
        highlight: "Variable-reaction water-erosion-resistant design for ultra-low-pressure steam.",
      },
      {
        client: "Shaanxi Coal Weihua",
        project: "Medium-Pressure Saturated Steam Turbine",
        heatSource: "Methanol synthesis steam-drum saturated steam",
        parameters: "244.18°C · 3,600 → 1,820 kPa(A) · 60 t/h",
        capacity: "12,000 kW",
        highlight: "High-humidity axial-exhaust turbine with comprehensive erosion hardening.",
      },
      {
        client: "Zhejiang Petrochemical (ZPC)",
        project: "Exhaust Steam Recovery & White-Plume Elimination",
        heatSource: "Steam network drain flash steam",
        parameters: "0.1 MPa · 99°C · 150 t/h · Exhaust 10 kPa",
        capacity: "1,000 kW",
        highlight: "Recovers condensate and eliminates visible exhaust plumes across pipe racks.",
      },
    ],
    deliveryScope: [
      "Custom saturated or back-pressure steam turbine main unit",
      "Synchronous generator or steam-electric dual-drive coupling",
      "Condenser, steam-ejector & condensate recovery auxiliaries",
      "Electro-hydraulic governor & DCS/PLC safety interlocks",
      "Foundation guidance, commissioning & O&M lifecycle support",
    ],
  },
  {
    id: "magnetic-bearing-natural-gas-turbine",
    slug: "magnetic-bearing-natural-gas-turbine",
    model: "BT-NG 360–2000",
    name: "Magnetic-Bearing Natural Gas Turbo-Expander",
    category: "natural-gas",
    categoryLabel: "Natural Gas",
    seriesBadge: "Up to 33,000 rpm · Ex-Proof",
    tagline:
      "China's first high-power, high-speed (33,000 rpm) full-unit explosion-proof magnetic-bearing natural gas pressure-recovery generator.",
    image: "/images/natural-gas-expander.jpg",
    imageAlt:
      "Boomtec BT-NG explosion-proof magnetic-bearing natural gas turbo-expander generator skid",
    gallery: [
      {
        src: "/images/natural-gas-expander.jpg",
        alt: "Magnetic-bearing natural gas turbo-expander skid with stainless piping",
        caption: "Explosion-proof Ex db eb IIB T4 Gb magnetic-bearing natural gas expander skid",
      },
      {
        src: "/images/orc-turbine-skid.jpg",
        alt: "High-speed magnetic-bearing generator housing",
        caption: "Independently developed active magnetic bearings and high-speed PM generator",
      },
      {
        src: "/images/hero-plant.jpg",
        alt: "Natural gas pressure reduction station integration",
        caption: "Parallel tie-in across city-gate and transmission pipeline pressure-letdown stations",
      },
    ],
    capacityRange: "360 kW – 2 MW",
    tempRange: "38.5°C Inlet / Reheat",
    pressureRating: "1.8 – 5.1 MPa.a",
    efficiency: "33,000 rpm Direct Drive",
    footprint: "Explosion-Proof Skid",
    standards: ["Ex db eb IIB T4 Gb", "GB/T 3836", "Full-Unit Certified"],
    description:
      "Harvests wasted pressure energy at natural gas transmission city-gates, oilfield manifolds, and LNG regasification stations. All three core subsystems—magnetic bearings, high-speed generator/motor, and turbine—are independently designed and manufactured by Boomtec.",
    overviewParagraphs: [
      "Recovering energy from high-pressure natural gas pipelines poses strict safety demands around flammable gas sealing, high rotational speeds, and explosion-proof certification. Boomtec resolved all three barriers with a certified full-unit explosion-proof (Ex db eb IIB T4 Gb) magnetic-bearing expander rated up to 33,000 rpm.",
      "Operating without lubricating oil or dynamic shaft seals removes methane fugitive emissions and hydrocarbon oil-fouling inside downstream gas grids. The modular platform also extends to magnetic-bearing natural gas turbo-compressors and LNG cold-energy power recovery.",
    ],
    keySpecs: [
      { label: "Top Rotor Speed", value: "33,000 rpm" },
      { label: "Explosion Protection", value: "Ex db eb IIB T4 Gb" },
      { label: "Inlet / Outlet Ref.", value: "5.1 → 1.8 MPa.a" },
      { label: "Seal Architecture", value: "Zero-Leakage Magnetic" },
      { label: "Core IP Ownership", value: "Bearings · Motor · Turbine" },
      { label: "Extendable Duty", value: "Compressor & LNG Cold" },
    ],
    highlights: [
      "China's first high-power, high-speed magnetic-bearing natural gas generator unit",
      "Certified full-unit explosion-proof conformity per GB/T 3836.1 / 3836.2 / 3836.24",
      "Zero mechanical seals and zero lubricating oil prevent fugitive emissions and contamination",
      "Inter-stage reheating prevents gas hydrate formation during high expansion ratios",
      "All core components (magnetic bearings, generator/motor, turbine) built in-house",
    ],
    parameterTable: {
      title: "Magnetic-Bearing Natural Gas Unit Specifications",
      subtitle: "Certified explosion-proof reference envelope (Certificate No. CJEx25.0622X)",
      columns: ["Model Reference", "Sinopec SW Project", "Extendable Range"],
      rows: [
        { parameter: "Rated Model / Class", values: ["BD4-360-695 (360 kW)", "400 kW Expander", "360 – 2,000 kW"] },
        { parameter: "Voltage Class", unit: "V", values: ["660", "660 / 380", "380 – 10,500"] },
        { parameter: "Explosion Marking", values: ["Ex db eb IIB T4 Gb", "Ex db eb IIB T4 Gb", "Full-unit Ex-proof"] },
        { parameter: "Inlet / Exhaust Pressure", unit: "MPa.a", values: ["Custom site ratio", "5.1 → 1.8", "Up to 10.0"] },
        { parameter: "Gas Flow Rate", unit: "t/h", values: ["Site matched", "13.25", "5 – 80"] },
        { parameter: "Bearing & Seal", values: ["Oil-free magnetic", "Oil-free magnetic", "Oil-free magnetic"] },
      ],
    },
    applications: [
      "Natural gas pipeline pressure-reduction city-gate stations",
      "Oil & gas field gathering manifold residual pressure recovery",
      "LNG regasification cold-energy power generation loops",
      "Extended magnetic-bearing natural gas boosting compressors",
      "Reformed-gas & chemical plant fuel-gas pressure let-down",
    ],
    projectCases: [
      {
        client: "Sinopec Southwest Oil & Gas Branch",
        project: "Magnetic-Bearing Turbo-Expander Generator Project",
        heatSource: "High-pressure natural gas",
        parameters: "5.1 MPa.a inlet · 38.5°C · 13.25 t/h · 1.8 MPa.a exhaust",
        capacity: "400 kW",
        highlight: "Natural gas residual pressure recovery with inter-stage reheating and zero oil leaks.",
      },
      {
        client: "Sulige Natural Gas Chemical",
        project: "Reformed-Gas Waste Heat Recovery",
        heatSource: "Reformed gas waste heat",
        parameters: "Continuous chemical gas-train integration",
        capacity: "700 kW",
        highlight: "Magnetic-bearing recovery unit operating cleanly inside gas chemical corridor.",
      },
    ],
    deliveryScope: [
      "Explosion-proof magnetic-bearing turbo-expander generator",
      "Inter-stage heat exchanger / reheating loop (as required)",
      "Active magnetic bearing & VFD explosion-proof cabinets",
      "Pipeline bypass valve & emergency shutoff interlocks",
      "Site commissioning, certification dossier & operator training",
    ],
  },
  {
    id: "special-process-energy-storage-turbines",
    slug: "special-process-energy-storage-turbines",
    model: "BT-SP / CO₂ / TRT",
    name: "Special Process-Gas & Energy Storage Turbines",
    category: "special-storage",
    categoryLabel: "Special & Storage",
    seriesBadge: "CO₂ · H₂ · NH₃ · TRT · CAES",
    tagline:
      "Custom axial and radial turbines for CO₂ (90% internal efficiency), ethylene, ammonia, hydrogen-rich syngas, blast-furnace TRT, CAES, and wave energy.",
    image: "/images/special-co2-turbine.jpg",
    imageAlt:
      "Boomtec special process-gas CO2 axial-flow turbine and blast furnace TRT recovery unit",
    gallery: [
      {
        src: "/images/special-co2-turbine.jpg",
        alt: "Large-flow CO2 axial-flow turbine generator assembly",
        caption: "Variable-reaction CO2 axial-flow turbine achieving 90% internal efficiency",
      },
      {
        src: "/images/natural-gas-expander.jpg",
        alt: "High-speed sealed process-gas radial turbine skid",
        caption: "Process-gas ethylene, ammonia, and hydrogen radial expander architectures",
      },
      {
        src: "/images/hero-plant.jpg",
        alt: "Metallurgical and energy storage plant installation",
        caption: "Blast furnace gas TRT/BPRT and compressed-air energy storage integration",
      },
    ],
    capacityRange: "10 kW – 10 MW",
    tempRange: "31°C – Process Gas",
    pressureRating: "280 kPa(A) – High-P",
    efficiency: "90% CO₂ Internal Eff.",
    footprint: "Custom Engineered",
    standards: ["API 617 / 612", "Dry Gas Seal", "Import Substitution"],
    description:
      "Boomtec engineers specialized rotating machinery for challenging process media and emerging physical energy storage systems—spanning CO₂, ethylene, titanium-alloy ammonia, hydrogen-rich syngas, blast-furnace gas TRT/BPRT, compressed-air energy storage, and marine wave energy.",
    overviewParagraphs: [
      "Standard steam or air turbines cannot safely expand toxic, flammable, corrosive, or supercritical gases. Boomtec pairs variable-reaction axial flow paths (90% internal efficiency for large-flow CO₂), titanium-alloy radial wheels (geothermal ammonia vapor), dry gas seals (hydrogen-rich syngas), and seal-less magnetic bearings (ethylene ≤1 MW) to achieve full import substitution.",
      "In physical energy storage and national clean-energy R&D, Boomtec delivers radial/axial combined air turbines for compressed-air energy storage (CAES) alongside the national \"Dongbo No. 1\" wave-energy turbine program.",
    ],
    keySpecs: [
      { label: "CO₂ Internal Eff.", value: "90% (Variable-Reaction)" },
      { label: "Ethylene Mag-Bearing", value: "≤ 1 MW (Seal-Less)" },
      { label: "Hydrogen Turbine", value: "Dry Gas Seal System" },
      { label: "Ammonia Unit", value: "2-Stage Titanium Radial" },
      { label: "TRT / BPRT Track", value: "1,450 kW Blast Furnace" },
      { label: "Wave Energy R&D", value: "≤ 100 kW (Dongbo No. 1)" },
    ],
    highlights: [
      "CO₂ axial-flow turbine achieves 90% internal efficiency with multi-stage off-design adaptability",
      "Ethylene magnetic-bearing turbo-compressor eliminates mechanical seals for zero leakage",
      "Hydrogen high-speed radial turbine uses mature dry gas seals for hydrogen-rich syngas",
      "Ammonia two-stage titanium-alloy radial turbine supports ultra-low-grade 56°C sources",
      "Coaxial or multi-shaft CAES air & CO₂ turbines engineered to physical energy storage specs",
    ],
    parameterTable: {
      title: "Special Process-Gas & Storage Turbine Portfolio",
      subtitle: "Dedicated media-specific configurations from Brochure P17–P18",
      columns: ["CO₂ Axial Turbine", "Ethylene Unit", "Ammonia Radial", "Hydrogen Radial", "CAES Air / Wave"],
      rows: [
        { parameter: "Working Medium", values: ["Rectisol / industrial CO₂", "Ethylene process gas", "Ammonia vapor", "Hydrogen-rich syngas", "Compressed air / ocean wave"] },
        { parameter: "Architecture", values: ["Multi-stage axial-flow", "Magnetic-bearing radial", "2-stage radial + gen.", "Radial + gearbox", "Radial-axial / ≤100 kW"] },
        { parameter: "Power Range", values: ["1.5 – 10 MW class", "Within 1 MW", "13 kW – MW class", "Custom high-pressure", "Custom / ≤100 kW"] },
        { parameter: "Sealing / Bearings", values: ["Process-matched seal", "No mechanical seal", "Mechanical seal", "Dry gas seal", "Coaxial or multi-shaft"] },
        { parameter: "Key Advantage", values: ["90% internal efficiency", "Zero leakage, high safety", "Titanium corrosion resist.", "Import substitution", "National R&D proven"] },
      ],
    },
    applications: [
      "Rectisol CO₂ residual pressure recovery in coal chemicals",
      "Ethylene plant process-gas compression & expansion",
      "Blast furnace gas TRT / BPRT energy recovery in steel mills",
      "Hydrogen-rich syngas high-pressure expansion (import substitution)",
      "Compressed air (CAES) & compressed CO₂ physical energy storage",
      "Geothermal ammonia-vapor & ocean wave-energy power stations",
    ],
    projectCases: [
      {
        client: "Henan Xinlianxin",
        project: "Rectisol CO₂ Residual Pressure Utilization",
        heatSource: "Rectisol CO₂ gas",
        parameters: "31°C · 280 kPa(A) · 126 t/h · Preheated before expansion",
        capacity: "1,500 kW",
        highlight: "Axial-flow CO₂ turbo-expander controlling ΔP and outlet temperature precisely.",
      },
      {
        client: "Fujian Qingtuo Nickel",
        project: "Blast Furnace Gas TRT Power Generation",
        heatSource: "Blast furnace gas residual pressure",
        parameters: "Two-stage adjustable-stator TRT main unit",
        capacity: "1,450 kW",
        highlight: "Metallurgical residual-pressure recovery inside Tsingshan steel base.",
      },
      {
        client: "Guangzhou Inst. of Energy Conversion (CAS)",
        project: "Geothermal Ammonia-Vapor Power Station",
        heatSource: "Geothermal heat-pipe ammonia vapor",
        parameters: "56°C · 2-stage titanium-alloy radial direct-drive",
        capacity: "13 kW",
        highlight: "China's first-of-its-kind national research geothermal ammonia-vapor unit.",
      },
      {
        client: "Dongfang Electric Fujian Innovation Inst.",
        project: "Ocean Wave-Energy Turbine Program",
        heatSource: "Oscillating water column wave energy",
        parameters: "Custom bi-directional wave-energy air turbine",
        capacity: "10 kW",
        highlight: "National project contribution supporting marine clean-power R&D.",
      },
    ],
    deliveryScope: [
      "Media-compatible custom alloy axial or radial turbine",
      "Dry gas seal, magnetic bearing, or mechanical seal system",
      "Process preheater, control valve & bypass pressure protection",
      "Gearbox, generator, switchgear & safety instrumented controls",
      "String-test validation, commissioning & diagnostics support",
    ],
  },
  {
    id: "maglev-centrifugal-air-compressor",
    slug: "maglev-centrifugal-air-compressor",
    model: "AC-4 / AC-8 Series",
    name: "Magnetic-Levitation Centrifugal Air Compressor",
    category: "compressors-chillers",
    categoryLabel: "Compressors & Chillers",
    seriesBadge: "100% Oil-Free · 20% Energy Saving",
    tagline:
      "Frictionless magnetic bearings with high-speed direct drive delivering 100% oil-free compressed air across 4 bar and 8 bar industrial duties.",
    image: "/images/hero-plant.jpg",
    imageAlt:
      "Boomtec AC-4 and AC-8 oil-free magnetic-levitation centrifugal air compressor series",
    gallery: [
      {
        src: "/images/hero-plant.jpg",
        alt: "Clean industrial air compressor installation",
        caption: "Compact oil-free mag-lev centrifugal air compressor skid for continuous duty",
      },
      {
        src: "/images/orc-turbine-skid.jpg",
        alt: "High-speed magnetic bearing rotor shaft assembly",
        caption: "Direct-drive frictionless magnetic bearing architecture with zero lube oil",
      },
      {
        src: "/images/maglev-chiller-unit.jpg",
        alt: "VFD control cabinet and plant mechanical room",
        caption: "Wide full-frequency regulation range delivering 20% average energy savings",
      },
    ],
    capacityRange: "40 – 130 m³/min",
    tempRange: "Water + Air Cooling",
    pressureRating: "4 bar / 8 bar (gauge)",
    efficiency: "20% Energy Saving",
    footprint: "Compact Skid · Low Noise",
    standards: ["IP54 / Class H", "380V / 3P", "100% Oil-Free"],
    description:
      "Engineered for high-purity compressed air in pharmaceuticals, food & beverage, wastewater aeration, steel instrument air, and chemical parks. Direct-drive magnetic levitation eliminates mechanical contact, oil contamination, and gearbox losses.",
    overviewParagraphs: [
      "Conventional lubricated screw or geared centrifugal compressors suffer bearing drag, oil carry-over, and degraded efficiency at part load. Boomtec's AC-4 (4 bar low-pressure) and AC-8 (8 bar standard plant air) series mount precision impellers directly onto an active magnetic-bearing high-speed motor shaft.",
      "With full-range variable-frequency modulation, water + air dual cooling, and IP54 / Class H motor insulation, plants realize approximately 20% overall energy savings alongside ultra-low acoustic noise and maintenance-free bearing life.",
    ],
    keySpecs: [
      { label: "Flow Rate Range", value: "40 – 130 m³/min" },
      { label: "Discharge Pressure", value: "4 bar & 8 bar (g)" },
      { label: "Rated Motor Power", value: "200 – 800 kW" },
      { label: "Air Purity", value: "100% Oil-Free" },
      { label: "Power Supply", value: "380 V / 3P" },
      { label: "Protection / Class", value: "IP54 / Class H" },
    ],
    highlights: [
      "Magnetic bearings + high-speed direct drive ensure 100% oil-free, frictionless operation",
      "Wide full-frequency regulation range cuts power draw by ~20% vs. conventional compressors",
      "Dual water + air cooling method simplifies thermal rejection in varied climates",
      "Compact integrated skid minimizes floor footprint and eliminates heavy concrete pads",
      "Low noise and zero oil-change maintenance reduce lifecycle operating cost",
    ],
    parameterTable: {
      title: "4 bar Series Selection Parameters (Brochure P22)",
      subtitle: "Low-pressure oil-free air supply for aeration, blowing, conveying & desulfurization",
      columns: ["AC-4-40", "AC-4-60", "AC-4-80", "AC-4-100", "AC-4-130"],
      rows: [
        { parameter: "Flow Rate", unit: "m³/min", values: ["40", "60", "80", "100", "130"] },
        { parameter: "Discharge Pressure (gauge)", unit: "bar", values: ["4", "4", "4", "4", "4"] },
        { parameter: "Rated Motor Power", unit: "kW", values: ["200", "300", "400", "500", "600"] },
        { parameter: "Power Supply", values: ["380 V / 3P", "380 V / 3P", "380 V / 3P", "380 V / 3P", "380 V / 3P"] },
        { parameter: "Cooling Method", values: ["Water + air", "Water + air", "Water + air", "Water + air", "Water + air"] },
        { parameter: "Protection / Insulation", values: ["IP54 / H", "IP54 / H", "IP54 / H", "IP54 / H", "IP54 / H"] },
      ],
    },
    secondaryParameterTable: {
      title: "8 bar Series Selection Parameters (Brochure P23)",
      subtitle: "Medium-pressure plant instrument air, automotive, food bottling & shipyard duties",
      columns: ["AC-40", "AC-60", "AC-130"],
      rows: [
        { parameter: "Flow Rate", unit: "m³/min", values: ["40", "60", "130"] },
        { parameter: "Discharge Pressure (gauge)", unit: "bar", values: ["8", "8", "8"] },
        { parameter: "Rated Motor Power", unit: "kW", values: ["250", "355", "800"] },
        { parameter: "Power Supply", values: ["380 V / 3P", "380 V / 3P", "380 V / 3P"] },
        { parameter: "Cooling Method", values: ["Water + air", "Water + air", "Water + air"] },
        { parameter: "Protection / Insulation", values: ["IP54 / H", "IP54 / H", "IP54 / H"] },
      ],
    },
    applications: [
      "Large wastewater treatment aeration & thermal-plant desulfurization",
      "Glass bottle blowing & pneumatic powder conveying (cement / flour)",
      "Centralized low-pressure gas supply for chemical industrial parks",
      "Pharmaceutical & food-grade oil-free bottle blowing and packaging",
      "Plant-wide instrument air for large steel & petrochemical bases",
      "Automotive lines, textile texturing & shipyard sandblasting",
    ],
    projectCases: [
      {
        client: "Yanchang Petroleum Materials Group",
        project: "Natural Gas Distribution Centrifugal Blower",
        heatSource: "Process / distribution blower duty",
        parameters: "Provincial natural gas distribution equipment",
        capacity: "55 kW",
        highlight: "Compact high-efficiency centrifugal machine integrated into gas station loop.",
      },
      {
        client: "Xi'an Thermal Power Research Institute",
        project: "Carnot Battery Magnetic-Bearing Compression System",
        heatSource: "Physical energy storage compression",
        parameters: "Integrated compression & condensing test equipment",
        capacity: "100 kW",
        highlight: "Next-generation magnetic-bearing compression platform for energy storage R&D.",
      },
    ],
    deliveryScope: [
      "Magnetic-levitation centrifugal compressor skid with enclosure",
      "High-speed permanent-magnet motor & VFD drive panel",
      "Active magnetic bearing controller & HMI touchscreen",
      "Integrated water + air cooling manifold & inlet filtration",
      "Factory string test, startup commissioning & remote diagnostics",
    ],
  },
  {
    id: "maglev-centrifugal-chiller",
    slug: "maglev-centrifugal-chiller",
    model: "CT300 – CT2000",
    name: "Magnetic-Levitation Centrifugal Chiller",
    category: "compressors-chillers",
    categoryLabel: "Compressors & Chillers",
    seriesBadge: "COP up to 6.63 · IPLV 7.2",
    tagline:
      "Oil-free variable-frequency centrifugal chillers delivering 300–2,000 kW (85–568 RT) cooling with zero efficiency degradation and ultra-low noise.",
    image: "/images/maglev-chiller-unit.jpg",
    imageAlt:
      "Boomtec CT300–CT2000 magnetic-levitation variable-frequency centrifugal chiller unit",
    gallery: [
      {
        src: "/images/maglev-chiller-unit.jpg",
        alt: "Magnetic-levitation centrifugal chiller twin-vessel unit",
        caption: "Twin-shell evaporator/condenser package with oil-free mag-lev compressor stage",
      },
      {
        src: "/images/heat-exchanger-module.jpg",
        alt: "Stainless steel shell-and-tube thermal heat exchanger",
        caption: "High-efficiency heat transfer tubes maintaining zero oil-film fouling",
      },
      {
        src: "/images/steam-compressor-unit.jpg",
        alt: "Mechanical room chiller installation",
        caption: "Compact, extremely low-noise footprint for data centers and cleanrooms",
      },
    ],
    capacityRange: "300 – 2,000 kW",
    tempRange: "12/7°C Chilled · 30/35°C",
    pressureRating: "R134a · 380V/3P/50Hz",
    efficiency: "COP 6.2 / IPLV 7.2",
    footprint: "Compact · Ultra-Low Noise",
    standards: ["IP54 / Class F", "R134a", "Oil-Free Design"],
    description:
      "Built for hyperscale data centers, semiconductor cleanrooms, hospitals, and industrial process cooling. Zero oil inside the refrigerant loop prevents heat-transfer degradation while variable-speed magnetic-bearing drive unlocks industry-leading part-load IPLV.",
    overviewParagraphs: [
      "Over years of service, conventional oil-lubricated chillers lose 10%–15% heat-exchange efficiency as oil coats evaporator and condenser tubes. Boomtec's CT Series operates completely oil-free, preserving rated full-load efficiency (up to 6.55–6.63 on high-efficiency builds and 5.55–6.20 standard) for the entire machine lifetime.",
      "Variable-speed modulation adapts smoothly across fluctuating building and cleanroom cooling loads—achieving IPLV ratings up to 7.2 on the CT700—with whisper-quiet, vibration-free operation.",
    ],
    keySpecs: [
      { label: "Cooling Capacity", value: "300 – 2,000 kW (85–568 RT)" },
      { label: "Peak Standard IPLV", value: "7.2 (CT700)" },
      { label: "Chilled Water In/Out", value: "12°C / 7°C" },
      { label: "Cooling Water In/Out", value: "30°C / 35°C" },
      { label: "Refrigerant", value: "R134a (Oil-Free)" },
      { label: "Protection / Class", value: "IP54 / Class F" },
    ],
    highlights: [
      "100% oil-free refrigerant circuit guarantees zero heat-exchanger efficiency degradation",
      "Variable-speed magnetic-bearing drive delivers exceptional IPLV up to 7.2",
      "High-efficiency full-load COP configurations reaching 6.55–6.63",
      "Virtually zero vibration and extremely low acoustic noise for urban & data center sites",
      "Compact unit envelope passes easily through standard mechanical-room access doors",
    ],
    parameterTable: {
      title: "Chiller Selection Parameter Table (Brochure P24)",
      subtitle: "Standard rating conditions: 12/7°C chilled water · 30/35°C cooling water · 380V/3P/50Hz · R134a",
      columns: ["CT300", "CT500", "CT700", "CT1000", "CT1500", "CT2000"],
      rows: [
        { parameter: "Cooling Capacity", unit: "kW / RT", values: ["300 / 85", "500 / 142", "700 / 199", "1,000 / 284", "1,500 / 426", "2,000 / 568"] },
        { parameter: "Input Power", unit: "kW", values: ["50", "82", "113", "180", "260", "340"] },
        { parameter: "COP (Full Load)", values: ["6.00", "6.10", "6.20", "5.55", "5.76", "5.88"] },
        { parameter: "IPLV (Part Load)", values: ["6.8", "7.0", "7.2", "6.2", "6.5", "6.8"] },
        { parameter: "Chilled Water (in/out)", unit: "°C", values: ["12 / 7", "12 / 7", "12 / 7", "12 / 7", "12 / 7", "12 / 7"] },
        { parameter: "Cooling Water (in/out)", unit: "°C", values: ["30 / 35", "30 / 35", "30 / 35", "30 / 35", "30 / 35", "30 / 35"] },
        { parameter: "Protection / Insulation", values: ["IP54 / F", "IP54 / F", "IP54 / F", "IP54 / F", "IP54 / F", "IP54 / F"] },
      ],
    },
    applications: [
      "Hyperscale & modular data centers (precision temp & humidity)",
      "Electronics & semiconductor cleanroom process cooling",
      "Large hospitals, university campuses & commercial complexes",
      "District cooling stations & office towers",
      "Chemical & pharmaceutical chilled-water process loops",
      "Supermarkets, boutique hotels & mid-size factory cooling",
    ],
    projectCases: [
      {
        client: "Industrial & Commercial HVAC Series",
        project: "CT300 – CT700 Precision Cooling Deployment",
        heatSource: "Process / HVAC chilled water loop",
        parameters: "300–700 kW · COP 6.0–6.2 · IPLV up to 7.2",
        capacity: "300 – 700 kW",
        highlight: "Ideal for data centers, hospitals, cleanrooms, and mid-size commercial buildings.",
      },
      {
        client: "District & Process Cooling Series",
        project: "CT1000 – CT2000 Heavy Chilled-Water Systems",
        heatSource: "Centralized plant & district cooling",
        parameters: "1,000–2,000 kW · 284–568 RT · Oil-free R134a",
        capacity: "1,000 – 2,000 kW",
        highlight: "Low-noise centralized refrigeration for large chemical and pharmaceutical plants.",
      },
    ],
    deliveryScope: [
      "Factory-charged oil-free magnetic-levitation chiller unit",
      "Integrated VFD cabinet & magnetic bearing controller",
      "Touchscreen PLC unit controller with BMS / Modbus interface",
      "Evaporator & condenser water-box instrumentation",
      "Rigging guidance, commissioning & annual health diagnostics",
    ],
  },
  {
    id: "gas-turbine-chp-series",
    slug: "gas-turbine-chp-series",
    model: "CGT-2 / 5 / 20 / 30",
    name: "Gas Turbine Cascade-Utilization Series",
    category: "gas-turbine",
    categoryLabel: "Gas Turbines",
    seriesBadge: "2 – 30 MW · DLE Low-NOx",
    tagline:
      "Modular distributed-energy and CHP gas turbines spanning 2 MW to 30 MW with up to 41.3% simple-cycle efficiency and DLE low-NOx emissions.",
    image: "/images/gas-turbine-chp.jpg",
    imageAlt:
      "Boomtec CGT gas turbine combined heat and power generator package skid",
    gallery: [
      {
        src: "/images/gas-turbine-chp.jpg",
        alt: "Modular CGT gas turbine CHP acoustic package",
        caption: "Modular acoustic enclosure and exhaust ducting for rapid distributed-energy deployment",
      },
      {
        src: "/images/steam-compressor-unit.jpg",
        alt: "Paired steam turbine in combined-cycle CHP configuration",
        caption: "Cascade integration with HRSG and steam/ORC bottoming cycles",
      },
      {
        src: "/images/hero-plant.jpg",
        alt: "Industrial power station and captive energy center",
        caption: "Turnkey CHP and CCPP plant integration for industrial bases and microgrids",
      },
    ],
    capacityRange: "2 MW – 30 MW",
    tempRange: "470°C – 545°C Exhaust",
    pressureRating: "PR up to 24.5",
    efficiency: "28.1% – 41.3% Thermal",
    footprint: "Modular Acoustic Package",
    standards: ["DLE Low-NOx (<9 ppm)", "Dual-Fuel Optional", "CHP / CCPP Ready"],
    description:
      "Designed for distributed energy, peaking power plants, and combined heat & power (CHP) stations. Four standardized frames—CGT-2, CGT-5, CGT-20, and CGT-30—combine fast start-up, clean DLE combustion, and high-grade 470–545°C exhaust for cascade recovery.",
    overviewParagraphs: [
      "Boomtec's CGT gas turbine lineup bridges industrial captive power and full combined-cycle power plants (CCPP). Every frame pairs high aerodynamic efficiency (up to 41.3% simple-cycle on CGT-30) with Dry Low Emissions (DLE) combustion achieving NOx as low as <9 ppm on CGT-2.",
      "Exhaust temperatures of 470°C–545°C seamlessly feed Heat Recovery Steam Generators (HRSGs), absorption chillers (CCHP), or Boomtec steam and ORC bottoming turbines—maximizing total fuel utilization across hospitals, data centers, chemical parks, and steel bases.",
    ],
    keySpecs: [
      { label: "Power Classes", value: "2 / 5 / 20 / 30 MW" },
      { label: "Thermal Efficiency", value: "28.1% – 41.3%" },
      { label: "Exhaust Temp.", value: "470°C – 545°C" },
      { label: "NOx Emissions", value: "<9 to 25 ppm (DLE)" },
      { label: "Fuel Options", value: "Natural Gas / Dual-Fuel" },
      { label: "Max Pressure Ratio", value: "24.5 (CGT-30)" },
    ],
    highlights: [
      "Efficient aerothermodynamic cycle yields up to 41.3% simple-cycle efficiency (CGT-30)",
      "Fast start-up and rapid load-following response ideal for peaking and island microgrids",
      "Dry Low Emissions (DLE) combustion cuts NOx down to <9 ppm on CGT-2 and <15 ppm on CGT-30",
      "Modular compact enclosure enables flexible natural gas and dual-fuel switching (CGT-5)",
      "High-enthalpy exhaust enables efficient cascade CCHP / combined-cycle integration",
    ],
    parameterTable: {
      title: "Gas Turbine Selection Parameter Table (Brochure P21)",
      subtitle: "Standardized frames from 2 MW hospital/data-center CCHP to 30 MW combined-cycle power plants",
      columns: ["CGT-2", "CGT-5", "CGT-20", "CGT-30"],
      rows: [
        { parameter: "Power Class", unit: "MW", values: ["~2 MW class", "~5 MW class", "~20 MW class", "~30 MW class"] },
        { parameter: "Exhaust Temperature", unit: "°C", values: ["522", "505 – 511", "545", "470 – 502"] },
        { parameter: "Thermal Efficiency", unit: "%", values: ["28.1", "32.6 – 33.0", "34.0", "39.6 – 41.3"] },
        { parameter: "Fuel & NOx Emissions", values: ["Natural gas · NOx <9 ppm", "NG / dual-fuel · 25 ppm (DLE)", "Natural gas · 23 ppm (DLE)", "Natural gas · <15 ppm (DLE)"] },
        { parameter: "Shaft / Rotor Structure", values: ["Single shaft, 2-st. cent. + 3-st. axial", "Single shaft, compact package", "Single shaft (9,420 rpm), 11-st. axial", "Twin shaft (5,600 rpm), 14-st. axial, PR 24.5"] },
        { parameter: "Typical Applications", values: ["Hospital / data center CCHP, remote oil & gas", "Chemical / paper CHP, district heat, biogas", "Large petrochem / steel, island microgrids", "Combined-cycle (CCPP), heavy industry, peaking"] },
      ],
    },
    applications: [
      "Hospital & data center combined cooling, heat & power (CCHP)",
      "Remote oil & gas field captive power generation",
      "Mid-size chemical & paper plant captive CHP and biogas power",
      "District heating stations & large regional energy centers",
      "Large petrochemical & steel base main power / island microgrids",
      "Grid peaking stations & large combined-cycle power plants (CCPP)",
    ],
    projectCases: [
      {
        client: "Distributed CCHP Package",
        project: "CGT-2 / CGT-5 Modular CHP Deployment",
        heatSource: "Natural gas / dual-fuel / biogas",
        parameters: "505–522°C exhaust · 28.1%–33% simple-cycle eff.",
        capacity: "2 – 5 MW",
        highlight: "Ultra-low <9 ppm NOx (CGT-2) with compact fast-start enclosure.",
      },
      {
        client: "Heavy Industrial & CCPP Package",
        project: "CGT-20 / CGT-30 Base Power & Peaking",
        heatSource: "Natural gas pipeline supply",
        parameters: "PR 24.5 (CGT-30) · 34%–41.3% simple-cycle eff.",
        capacity: "20 – 30 MW",
        highlight: "Ideal prime mover paired with HRSG & Boomtec bottoming steam/ORC turbines.",
      },
    ],
    deliveryScope: [
      "Gas turbine acoustic package with air-intake & exhaust ducting",
      "High-efficiency generator, excitation & grid switchgear",
      "Fuel-gas conditioning, fire protection & ventilation skid",
      "Integrated turbine control, DCS interface & HMI console",
      "Optional HRSG / steam / ORC cascade bottoming cycle integration",
    ],
  },
];

export function getProductBySlug(slug: string): MachineUnit | undefined {
  return MACHINERY_CATALOG.find((item) => item.slug === slug);
}

export const INDUSTRIAL_REFERENCES: IndustrialReference[] = [
  {
    id: "ref-shandong-petro",
    sector: "Petrochemical",
    region: "Shandong, China",
    title: "Catalytic Reformer Overhead Condenser Recovery",
    heatSource: "152°C hydrocarbon vapor & pressurized hot water loop",
    pressureCondition: "1.85 MPa loop header · ΔP cap ≤ 35 kPa",
    processConstraint: "Zero cross-contamination tolerance; strict hazardous area Zone 2",
    operatingTarget: "Continuous baseload power offsetting 1,850 kW plant auxiliary load",
    machineryRoute: "BT-PHE 4500 Dual-Barrier + BT-ORC 2400 Skid",
    thermalRecovery: "11.4 MWth recovered",
    availability: "8,320 hrs/yr logged",
    image: "/images/orc-turbine-skid.jpg",
  },
  {
    id: "ref-jiangsu-chem",
    sector: "Chemical",
    region: "Jiangsu, China",
    title: "Flash Steam Recompression for Evaporator Train",
    heatSource: "104°C saturated flash vapor from multi-effect crystallizer",
    pressureCondition: "0.11 MPa suction → 0.48 MPa process supply",
    processConstraint: "Trace entrained condensate droplets; 55%–100% batch load swings",
    operatingTarget: "Replace 14.2 t/h live boiler steam import with closed-loop vapor",
    machineryRoute: "BT-MVR 1800 Twin-Screw + Desuperheater Manifold",
    thermalRecovery: "9.6 MWth equivalent",
    availability: "8,150 hrs/yr logged",
    image: "/images/steam-compressor-unit.jpg",
  },
  {
    id: "ref-hebei-steel",
    sector: "Metallurgy",
    region: "Hebei, China",
    title: "Sinter Cooler Exhaust & Pressure Let-Down Integration",
    heatSource: "285°C medium-dust exhaust duct + 2.4 MPa plant steam header",
    pressureCondition: "2.40 MPa → 0.85 MPa downstream mill requirement",
    processConstraint: "Particulate abrasion risk on flue side; zero steam pressure droop",
    operatingTarget: "Co-generate 2.6 MW shaft power while stabilizing mill steam rail",
    machineryRoute: "BT-PHE 4500 Finned Core + BT-EXP 950 Parallel PRV Skid",
    thermalRecovery: "14.8 MWth recovered",
    availability: "8,400 hrs/yr logged",
    image: "/images/heat-exchanger-module.jpg",
  },
  {
    id: "ref-guangdong-paper",
    sector: "Paper & Pulp",
    region: "Guangdong, China",
    title: "Digester Blow-Heat & Dryer Hood Condensate Recovery",
    heatSource: "118°C wet hood exhaust & pressurized condensate flash",
    pressureCondition: "0.18 MPa flash tank · high moisture fiber carryover",
    processConstraint: "Self-cleaning wet channels required to prevent fiber bridging",
    operatingTarget: "Preheat boiler feedwater + supply 0.55 MPa drying cylinder steam",
    machineryRoute: "BT-PHE 4500 Wide-Gap + BT-MVR 1800 Booster",
    thermalRecovery: "7.2 MWth recovered",
    availability: "8,040 hrs/yr logged",
    image: "/images/hero-plant.jpg",
  },
];

export const ENGINEERING_PLATFORMS: EngineeringPlatform[] = [
  {
    step: "01",
    code: "AUDIT // SITE MAPPING",
    title: "Thermal & Pressure Envelope Profiling",
    subtitle: "Boundary conditions first",
    summary:
      "We map source mass flow, temperature decay curves, allowable back-pressure, and seasonal turndown before sizing a single vessel.",
    deliverables: [
      "Pinch & exergy balance sheet",
      "Header ΔP impact simulation",
      "Metallurgy corrosion screening",
    ],
  },
  {
    step: "02",
    code: "ROUTE // SKID SELECTION",
    title: "Machinery Architecture Matching",
    subtitle: "Right cycle for the duty",
    summary:
      "Whether your plant needs direct mechanical vapor recompression, an ORC turbine skid, or a parallel steam expander, the route fits existing process physics.",
    deliverables: [
      "Cycle comparison (ORC vs MVR vs PRV)",
      "P&ID tie-in & bypass logic",
      "CAPEX / payback sensitivity model",
    ],
  },
  {
    step: "03",
    code: "BUILD // FACTORY SKIDS",
    title: "Modular Pre-Commissioned Fabrication",
    subtitle: "Drop-in plant readiness",
    summary:
      "Machinery is fabricated, hydro-tested, instrumented, and factory-run on unified structural steel skids to slash on-site piping and crane hours.",
    deliverables: [
      "ASME / GB150 NDT dossiers",
      "Skid-mounted PLC & VFD cabinet",
      "72-hour witnessed factory string test",
    ],
  },
  {
    step: "04",
    code: "OPERATE // TELEMETRY",
    title: "Commissioning & Predictive Diagnostics",
    subtitle: "Sustained availability",
    summary:
      "Real-time bearing vibration, rotor clearance, and fouling-factor monitoring keep recovery equipment synchronized with host plant DCS systems.",
    deliverables: [
      "Modbus / OPC-UA DCS handoff",
      "Fouling & ΔP trend alerts",
      "Turnaround maintenance kits",
    ],
  },
];

export const TESTIMONIALS: ClientTestimonial[] = [
  {
    id: "t1",
    name: "Guy Hawkins",
    role: "Chief Plant Engineer",
    plant: "Shandong Petrochemical Complex",
    initials: "GH",
    quote:
      "Deploying Boomtec's BT-PHE 4500 and ORC skid let us recover overhead condenser heat without touching upstream tower pressure stability. Their engineering team matched every boundary condition.",
  },
  {
    id: "t2",
    name: "Wei Chen",
    role: "Utilities Director",
    plant: "Jiangsu Fine Chemical Base",
    initials: "WC",
    quote:
      "Our evaporator train used to vent 14 tons/hour of flash steam. The BT-MVR 1800 rotary screw compressor skid now upgrades that vapor straight back to our 0.48 MPa header with rock-solid turndown.",
  },
  {
    id: "t3",
    name: "Li Ming",
    role: "Power & Steam Superintendent",
    plant: "Hebei Metallurgy Works",
    initials: "LM",
    quote:
      "Hot-tap installation alongside our existing PRV station kept mill steam uninterrupted while adding 2.6 MW of clean shaft power from pressure let-down.",
  },
];

export const ENGINEERING_TEAM: TeamMember[] = [
  {
    id: "m1",
    name: "Dr. Zhang Hao",
    role: "Chief Thermal Architect",
    specialty: "ORC & Exergy Systems",
    initials: "ZH",
    image: "/images/team-1.jpg",
  },
  {
    id: "m2",
    name: "Lin Xue",
    role: "Rotating Machinery Lead",
    specialty: "Twin-Screw MVR Rotors",
    initials: "LX",
    image: "/images/team-2.jpg",
  },
  {
    id: "m3",
    name: "Sun Yan",
    role: "Controls & DCS Director",
    specialty: "PLC Bypass & Telemetry",
    initials: "SY",
    image: "/images/team-3.jpg",
  },
  {
    id: "m4",
    name: "Chen Bo",
    role: "Pressure Vessel Director",
    specialty: "ASME / GB150 Compliance",
    initials: "CB",
    image: "/images/team-4.jpg",
  },
];

export const NEWS_DISPATCHES: NewsItem[] = [
  {
    id: "news-1",
    slug: "bt-mvr-1800-continuous-run-crystallizer-duty",
    date: "2026-11-18",
    fullDate: "18 November, 2026",
    day: "18",
    month: "NOV",
    tag: "Products",
    author: "Dr. Zhang Hao",
    authorRole: "Chief Thermal Architect",
    authorInitials: "ZH",
    title: "BT-MVR 1800 Achieves 10,000-Hour Continuous Run in Crystallizer Duty.",
    excerpt:
      "Field telemetry from Jiangsu confirms sub-0.4 mm/s rotor vibration across 45%–100% seasonal evaporator turndown.",
    image: "/images/steam-compressor-unit.jpg",
    secondaryImages: ["/images/orc-turbine-skid.jpg", "/images/hero-plant.jpg"],
    tags: ["MVR Compressor", "Vapor Recovery", "Chemical", "Telemetry"],
    paragraphs: [
      "Continuous mechanical vapor recompression across multi-effect chemical crystallizers demands both rotor precision and tight desuperheating control. In Jiangsu, Boomtec commissioned a BT-MVR 1800 twin-screw skid operating on 104°C saturated flash vapor with entrained condensate droplets.",
      "Over 10,000 cumulative operating hours, automated water-injection nozzles maintained discharge temperature within ±1.5°C of header setpoint while variable frequency drive modulation handled 45% to 100% batch evaporator swings without surge or shaft seal weeping.",
    ],
    quote: {
      text: "True industrial reliability isn't proven at steady nameplate design—it's proven when batch evaporators drop to 45% load at 3 a.m. and header pressure never flinches.",
      author: "Lin Xue, Rotating Machinery Lead",
    },
    keyLessonsHeading: "Key Lessons from Long-Duration MVR Operation",
    keyLessonsText:
      "Maintaining sub-0.4 mm/s bearing housing vibration over an entire production year depends on matching rotor tip clearances to thermal growth curves and protecting suction manifolds against slug liquid carryover during rapid vessel depressurization.",
    takeaways: [
      "Replace up to 14.2 t/h of live boiler steam import with closed-loop flash recompression.",
      "CNC-ground stainless rotors tolerate wet saturated steam without blade erosion.",
      "Modbus TCP / OPC-UA diagnostics flag fouling or ΔP drift weeks ahead of scheduled turnarounds.",
    ],
    comments: [
      {
        id: "c-101",
        author: "Wei Chen",
        initials: "WC",
        title: "Remarkable turndown stability!",
        date: "November 20, 2026 at 09:30 am",
        body: "Keeping vibration under 0.4 mm/s across 45%–100% load swings solves the exact bottleneck we experienced on single-stage centrifugal blowers.",
        replies: [
          {
            id: "c-102",
            author: "Lin Xue",
            initials: "LX",
            title: "Positive displacement advantage on wet vapor",
            date: "November 20, 2026 at 02:15 pm",
            body: "Exactly—positive-displacement twin-screw geometry keeps pressure ratio steady even when evaporator suction density shifts during batch transitions.",
          },
        ],
      },
      {
        id: "c-103",
        author: "Guy Hawkins",
        initials: "GH",
        title: "Helpful desuperheating benchmark",
        date: "November 22, 2026 at 04:40 pm",
        body: "The ±1.5°C header temperature hold after injection is a solid benchmark for downstream crystallizer heat transfer.",
      },
    ],
  },
  {
    id: "news-2",
    slug: "parallel-prv-steam-expander-without-boiler-shutdown",
    date: "2026-10-04",
    fullDate: "04 October, 2026",
    day: "04",
    month: "OCT",
    tag: "Case Studies",
    author: "Chen Bo",
    authorRole: "Pressure Vessel & Piping Lead",
    authorInitials: "CB",
    title: "Parallel PRV Steam Expander Commissioned Without Mill Boiler Shutdown.",
    excerpt:
      "Hot-tap tie-ins enabled the Hebei metallurgy site to bring 2.6 MW of pressure-letdown recovery online during active shift production.",
    image: "/images/hero-plant.jpg",
    secondaryImages: ["/images/heat-exchanger-module.jpg", "/images/orc-turbine-skid.jpg"],
    tags: ["Steam Expander", "Metallurgy", "PRV", "Commissioning"],
    paragraphs: [
      "Across steelworks and petrochemical complexes, high-pressure steam headers routinely step down through throttling PRV valves—discarding shaft energy across every ton of steam. Yet scheduling a main boiler outage for tie-ins often stalls recovery projects for years.",
      "At a Hebei metallurgy facility, Boomtec engineered a drop-in BT-EXP 950 parallel skid connected via hot-tap isolation flanges around the existing 2.40 MPa → 0.85 MPa PRV station. An electro-hydraulic governor splits flow smoothly while keeping the legacy PRV on hot standby.",
    ],
    quote: {
      text: "The host steam rail must never feel the recovery skid switch in or trip out. Parallel PRV failover guarantees mill production stays completely isolated from generator events.",
      author: "Chen Bo, Boomtec Piping Engineering",
    },
    keyLessonsHeading: "Designing Zero-Interruption Pressure Let-Down Skids",
    keyLessonsText:
      "Parallel expansion works best when valve authority and governor ramp rates are tuned directly to host header volume. Pre-wired factory lube consoles and skid-mounted PLC cabinets reduced on-site crane and cabling time to a single maintenance window.",
    takeaways: [
      "2.6 MW continuous shaft power harvested from existing 2.40 MPa → 0.85 MPa pressure drop.",
      "Downstream header stability maintained within ±0.02 MPa during load steps.",
      "Pre-tested skid footprint fits adjacent to existing pipe-rack PRV stations.",
    ],
    comments: [
      {
        id: "c-201",
        author: "Li Ming",
        initials: "LM",
        title: "Zero impact on rolling mill shifts",
        date: "October 08, 2026 at 11:10 am",
        body: "Commissioning while our main mill rail stayed at 0.85 MPa saved us an entire planned outage window.",
      },
    ],
  },
  {
    id: "news-3",
    slug: "welded-plate-vs-shell-and-tube-above-2-5-mpa",
    date: "2026-08-27",
    fullDate: "27 August, 2026",
    day: "27",
    month: "AUG",
    tag: "Engineering",
    author: "Sun Yan",
    authorRole: "Thermal Systems Specialist",
    authorInitials: "SY",
    title: "Selecting Welded Plate vs Shell-and-Tube Trains Above 2.5 MPa.",
    excerpt:
      "Practical design guidelines for balancing thermal approach temperature against particulate cleaning intervals.",
    image: "/images/heat-exchanger-module.jpg",
    secondaryImages: ["/images/steam-compressor-unit.jpg", "/images/hero-plant.jpg"],
    tags: ["Heat Exchanger", "ASME Sec. VIII", "Metallurgy", "Design Guide"],
    paragraphs: [
      "When industrial heat recovery operates above 2.5 MPa with particulate-laden flue gas or sour condensate, selecting between gasket-free welded plate cores and heavy-wall shell-and-tube bundles determines both capital payback and cleaning cadence.",
      "Our thermal systems group evaluated 18 months of fouling-factor curves across Boomtec BT-PHE 4500 hybrid skids. Pairing a removable-bundle shell preheater on the dirty side with a high-approach welded plate core on the clean secondary loop captures 92% thermal approach without sacrificing turnaround access.",
    ],
    quote: {
      text: "High thermal effectiveness on day one means nothing if particulate bridging doubles your blower ΔP by month six. Design the cleaning door before sizing the heat transfer area.",
      author: "Sun Yan, Thermal Systems Lab",
    },
    keyLessonsHeading: "Balancing Approach Temperature & Fouling Allowance",
    keyLessonsText:
      "By staging heat transfer across Duplex 2205 / 316L wetted metallurgy and incorporating hinged inspection ports with CIP flushing manifolds, plants preserve blower headroom and keep turnaround cleaning under one shift.",
    takeaways: [
      "Hybrid shell + welded plate staging achieves up to 92% thermal approach above 2.5 MPa.",
      "Low ΔP channel geometry preserves existing induced-draft fan capacity.",
      "Hinged doors and CIP ports slash turnaround descaling downtime.",
    ],
    comments: [
      {
        id: "c-301",
        author: "Zhao Qiang",
        initials: "ZQ",
        title: "Great engineering breakdown!",
        date: "August 30, 2026 at 03:20 pm",
        body: "Staging a sacrificial shell preheater ahead of the welded plate core is a smart way to handle sinter dust carryover.",
      },
    ],
  },
  {
    id: "news-4",
    slug: "orc-overhead-condenser-recovery-shandong-refinery",
    date: "2026-07-14",
    fullDate: "14 July, 2026",
    day: "14",
    month: "JUL",
    tag: "Case Studies",
    author: "Dr. Zhang Hao",
    authorRole: "Chief Thermal Architect",
    authorInitials: "ZH",
    title: "Recovering 11.4 MWth from Catalytic Reformer Overhead Condensers.",
    excerpt:
      "How dual-barrier intermediate thermal loops safely isolate Zone 2 hydrocarbon vapors from ORC power generation.",
    image: "/images/orc-turbine-skid.jpg",
    secondaryImages: ["/images/heat-exchanger-module.jpg", "/images/steam-compressor-unit.jpg"],
    tags: ["ORC Skid", "Petrochemical", "Zone 2", "Power Recovery"],
    paragraphs: [
      "Refinery overhead vapor streams carry tremendous low-to-medium grade thermal energy at 140°C–165°C, yet hazardous area classification and strict zero cross-contamination rules forbid bringing working organic fluids directly into process towers.",
      "In Shandong, Boomtec deployed a BT-PHE 4500 pressurized water barrier loop feeding a BT-ORC 2400 turbine-generator skid—delivering 1,850 kW of continuous baseload electricity while cutting cooling-tower makeup water consumption.",
    ],
    quote: {
      text: "Physical isolation via an intermediate pressurized water barrier turns complex refinery overhead duty into clean, predictable ORC baseload generation.",
      author: "Dr. Zhang Hao, Boomtec",
    },
    keyLessonsHeading: "Safety Isolation in Hazardous Zone 2 Recovery",
    keyLessonsText:
      "Keeping the ORC power block outside the Zone 2 battery limit while locating only passive ASME Sec. VIII barrier exchangers near the column overhead simplifies permitting and accelerates field commissioning.",
    takeaways: [
      "11.4 MWth thermal load captured cleanly at 152°C source temperature.",
      "1,850 kW baseload electricity offsets plant auxiliary pump loads.",
      "8,320 operating hours logged annually with full Zone 2 compliance.",
    ],
    comments: [],
  },
  {
    id: "news-5",
    slug: "predictive-vibration-dcs-telemetry-scada-skids",
    date: "2026-06-09",
    fullDate: "09 June, 2026",
    day: "09",
    month: "JUN",
    tag: "Telemetry",
    author: "Sun Yan",
    authorRole: "Controls & DCS Integration",
    authorInitials: "SY",
    title: "Integrating Skid PLC Diagnostics Directly into Plant DCS via OPC-UA.",
    excerpt:
      "Why standardized Modbus and OPC-UA bearing and fouling telemetry prevents unplanned recovery skid trips.",
    image: "/images/hero-plant.jpg",
    secondaryImages: ["/images/orc-turbine-skid.jpg", "/images/steam-compressor-unit.jpg"],
    tags: ["Telemetry", "SCADA", "OPC-UA", "Maintenance"],
    paragraphs: [
      "Modern recovery machinery shouldn't operate as an opaque black box detached from the plant control room. Boomtec ships every skid with redundant pressure, bearing temperature, and FFT vibration transmitters wired straight to a unified PLC.",
      "Using native OPC-UA and Modbus TCP maps, central control operators view live enthalpy recovery, valve bypass status, and fouling-trend alerts right alongside host boiler and compressor screens.",
    ],
    quote: {
      text: "When plant operators see bypass health and fouling ΔP trends inside their primary DCS graphic, recovery skids become trusted core assets.",
      author: "Sun Yan, Controls Lead",
    },
    keyLessonsHeading: "Actionable Diagnostics Over Raw Sensor Noise",
    keyLessonsText:
      "Rather than flooding operators with hundreds of raw tags, Boomtec structures health indices into three clear tiers: thermal approach drift, rotor vibration envelope, and bypass valve stroke readiness.",
    takeaways: [
      "Single-cable redundant Ethernet handoff to plant DCS.",
      "Automated pre-alarm notifications before ΔP reaches bypass threshold.",
      "Full 72-hour witnessed FAT telemetry verification prior to shipment.",
    ],
    comments: [],
  },
  {
    id: "news-6",
    slug: "wide-gap-heat-recovery-paper-pulp-dryer-hoods",
    date: "2026-05-19",
    fullDate: "19 May, 2026",
    day: "19",
    month: "MAY",
    tag: "Engineering",
    author: "Lin Xue",
    authorRole: "Rotating Machinery Lead",
    authorInitials: "LX",
    title: "Wide-Gap Thermal Recovery for Moisture-Heavy Paper Dryer Hoods.",
    excerpt:
      "Preventing fiber bridging in 118°C wet exhaust heat exchangers while boosting drying cylinder steam pressure.",
    image: "/images/steam-compressor-unit.jpg",
    secondaryImages: ["/images/heat-exchanger-module.jpg", "/images/orc-turbine-skid.jpg"],
    tags: ["Paper & Pulp", "Heat Exchanger", "MVR Compressor"],
    paragraphs: [
      "Paper and pulp dryer hoods discharge high-humidity air and pressurized flash condensate laden with fine cellulose fibers. Standard narrow-gap plate heat exchangers clog rapidly under these wet-fiber conditions.",
      "By combining wide-gap BT-PHE 4500 self-cleaning channels with a BT-MVR 1800 flash booster, Boomtec's Guangdong installation recovers 7.2 MWth continuously while supplying clean 0.55 MPa steam back to the drying cylinders.",
    ],
    quote: {
      text: "Wide-gap channel velocity keeps wet cellulose fibers suspended in condensate drainage instead of bridging across heat transfer plates.",
      author: "Lin Xue, Boomtec",
    },
    keyLessonsHeading: "Self-Cleaning Wet Channel Velocities",
    keyLessonsText:
      "Selecting channel spacing above 12 mm combined with automated periodic spray-wash cycles sustains heat transfer effectiveness across long paper-machine campaign runs.",
    takeaways: [
      "7.2 MWth recovered from wet hood exhaust & flash condensate.",
      "Zero fiber bridging across 8,040 annual operating hours.",
      "Supplies 0.55 MPa upgraded steam directly to drying cylinders.",
    ],
    comments: [],
  },
];

export const HOME_FAQS: FaqEntry[] = [
  {
    id: "faq-1",
    question: "How does Boomtec select between an ORC skid and an MVR compressor?",
    answer:
      "We start from your host plant energy balance: if the plant imports live boiler steam while venting low-pressure flash vapor, MVR recompression typically yields the highest value. If surplus medium-grade thermal oil or exhaust heat exists alongside high power tariffs, an ORC turbine skid is matched.",
  },
  {
    id: "faq-2",
    question: "Will adding heat recovery machinery disrupt our upstream process pressure?",
    answer:
      "No. Every Boomtec skid incorporates an automated bypass manifold and PLC/DCS pressure-control loop so upstream flue draft, tower overhead pressure, or header steam supply remains undisturbed during startup, turndown, or trip events.",
  },
  {
    id: "faq-3",
    question: "What pressure and temperature codes do Boomtec vessels meet?",
    answer:
      "Pressure-retaining shells, welded plate cores, and rotor casings are engineered and documented to ASME Section VIII Div. 1, TEMA Class R, API 619/611, and GB/T 150 standards, with IECEx Zone 2 electrical builds where required.",
  },
  {
    id: "faq-4",
    question: "How long does on-site installation take during a turnaround?",
    answer:
      "Because vessels, instrumentation, lube consoles, and VFD/PLC cabinets are pre-assembled and string-tested on modular structural steel skids, mechanical tie-in typically requires only flange connections and power/DCS termination.",
  },
  {
    id: "faq-5",
    question: "What plant data should we share for an initial route assessment?",
    answer:
      "Share stream fluid composition, nominal and min/max flow rates, inlet temperature, allowable pressure drop (ΔP), hazardous zone classification, and your target electrical or steam pressure output.",
  },
];

export const PROJECT_CASE_TABS: { value: CaseSector; label: string }[] = [
  { value: "all", label: "All Case Studies" },
  { value: "petrochemical", label: "Petrochemical" },
  { value: "coal-chemical", label: "Coal Chemical" },
  { value: "natural-gas", label: "Natural Gas" },
  { value: "metallurgy", label: "Metallurgy & Steel" },
  { value: "geothermal-fiber", label: "Geothermal & Fiber" },
];

export const PROJECT_TRACK_STATS = [
  {
    value: "300 MW+",
    label: "Delivered Capacity",
    detail: "Energy-saving equipment commissioned across industry",
  },
  {
    value: "10",
    label: "Group Repeat Customers",
    detail: "Multi-year, multi-entity partnerships (2023–2026)",
  },
  {
    value: "36+",
    label: "Repeat Order Records",
    detail: "Verified project deliveries across core chemical bases",
  },
  {
    value: "6",
    label: "Boomtec Energy Stations",
    detail: "Over 100M RMB invested & operated in-house",
  },
] as const;

export const PROJECT_CASES: ProjectCaseItem[] = [
  {
    id: "case-dalian-yisheng",
    slug: "dalian-yisheng-pta-saturated-steam",
    client: "Dalian Yisheng",
    region: "Dalian, Liaoning",
    year: "2025",
    sector: "petrochemical",
    sectorLabel: "Petrochemical",
    title: "Dalian Yisheng PTA Saturated Steam Power Project",
    summary:
      "Two 12,000 kW low-pressure saturated steam turbine generator sets recovering 120 t/h of PTA oxidation unit by-product steam at 100.5–102°C.",
    installedCapacity: "2 × 12,000 kW",
    heatSource: "PTA oxidation by-product steam",
    inletParameters: "0.15 MPa.a · 100.5–102°C · 120 t/h",
    configuration: "Low-pressure saturated steam turbine sets",
    matchedProductSlug: "saturated-back-pressure-steam-turbine",
    matchedModel: "BT-ST 0.7–20 MW",
    image: "/images/case-petrochem-station.jpg",
    imageAlt:
      "Dalian Yisheng PTA saturated steam power recovery installation with insulated piping",
    gallery: [
      {
        src: "/images/case-petrochem-station.jpg",
        alt: "Outdoor petrochemical saturated steam recovery installation",
        caption: "24 MW total saturated steam power recovery at Yisheng Dalian PTA complex",
      },
      {
        src: "/images/steam-compressor-unit.jpg",
        alt: "Low-pressure saturated steam turbine generator train",
        caption: "Reinforced water-erosion-resistant rotor stages for high-humidity exhaust",
      },
      {
        src: "/images/heat-exchanger-module.jpg",
        alt: "Condensing and condensate return module",
        caption: "Low back-pressure exhaust condensing at 7 kPa.a maximizing power extraction",
      },
    ],
    keyMetrics: [
      { label: "Total Installed", value: "24,000 kW" },
      { label: "Inlet Pressure", value: "0.15 MPa.a" },
      { label: "Steam Temp", value: "100.5–102°C" },
      { label: "Steam Flow", value: "120 t/h" },
      { label: "Exhaust Pressure", value: "7 kPa.a" },
      { label: "Delivery Year", value: "2025" },
    ],
    boundaryTable: [
      { parameter: "Customer & Group", value: "Yisheng Dalian (Rongsheng Group System)" },
      { parameter: "Heat Source Type", value: "PTA oxidation unit by-product saturated steam" },
      { parameter: "Main Steam Pressure", value: "0.15 MPa.a" },
      { parameter: "Main Steam Temperature", value: "100.5 – 102°C" },
      { parameter: "Rated Steam Flow", value: "120 t/h" },
      { parameter: "Exhaust Pressure", value: "7 kPa.a" },
      { parameter: "Product Configuration", value: "Low-pressure saturated steam turbine generator sets (12,000 kW × 2)" },
    ],
    backgroundParagraphs: [
      "Purified terephthalic acid (PTA) oxidation reactors reject huge volumes of low-pressure saturated steam just above atmospheric pressure. Without dedicated low-pressure expansion turbines, plants condense or vent this enthalpy while importing grid electricity.",
      "Within the Rongsheng Group system, Boomtec engineered dual 12,000 kW low-pressure saturated steam turbine generator sets tailored precisely to 0.15 MPa.a inlet pressure and deep 7 kPa.a condensing exhaust.",
    ],
    challenge:
      "Handling 120 t/h of near-saturated steam at 100.5–102°C creates severe exhaust moisture and volumetric flow demands, requiring custom last-stage blade geometry and moisture-removal drainage to prevent erosion.",
    solutionHighlights: [
      "Custom variable-reaction low-pressure saturated steam flow path for 24 MW combined output",
      "Comprehensive internal dehumidification and hardened blade erosion protection",
      "Deep 7 kPa.a condensing exhaust maximizing net enthalpy drop across 0.15 MPa.a steam",
      "Synchronized bypass control safeguarding continuous PTA oxidation reactor pressure",
    ],
    results: [
      "24,000 kW of baseload electrical generation harvested from low-grade PTA by-product steam",
      "Zero disruption to upstream PTA oxidation reactor stability",
      "Flagship large-scale reference inside the 7-record Rongsheng Group partnership",
    ],
    quote: {
      text: "Recovering 24 MW from 101°C saturated PTA steam proves how high-humidity turbine design turns a plant cooling burden into a primary power asset.",
      attribution: "Boomtec Saturated Steam Engineering Team",
    },
  },
  {
    id: "case-rongxiang-condensate",
    slug: "rongxiang-petrochemical-condensate-energy-station",
    client: "Rongxiang Petrochemical",
    region: "Zhejiang, China",
    year: "2025",
    sector: "petrochemical",
    sectorLabel: "Petrochemical",
    title: "Rongxiang High-Pressure Condensate Dual-Path Energy Station",
    summary:
      "Cascade dual-path recovery flashing 298°C / 14 MPa condensate into a 4,500 kW flash-steam turbine plus a 1,500 kW axial-flow ORC generator.",
    installedCapacity: "6,000 kW",
    heatSource: "High-pressure condensate (298°C / 14 MPa)",
    inletParameters: "184°C · 1,100 kPa(A) · 115 t/h split",
    configuration: "4.5 MW Steam Turbine + 1.5 MW Axial ORC",
    matchedProductSlug: "reaction-axial-flow-orc-turbine",
    matchedModel: "AX-ORC 2000–10000",
    image: "/images/orc-turbine-skid.jpg",
    imageAlt:
      "Rongxiang Petrochemical dual-path condensate flash steam and axial-flow ORC energy station",
    gallery: [
      {
        src: "/images/orc-turbine-skid.jpg",
        alt: "Axial-flow ORC turbine skid in dual-path energy station",
        caption: "1,500 kW axial-flow ORC unit utilizing the 83.55 t/h flash hot-water branch",
      },
      {
        src: "/images/case-petrochem-station.jpg",
        alt: "High-pressure condensate flash recovery piping",
        caption: "Flash tank separating 298°C / 14 MPa condensate into steam and hot water",
      },
      {
        src: "/images/steam-compressor-unit.jpg",
        alt: "Flash steam turbine generator set",
        caption: "4,500 kW flash-steam turbine expanding the 31.45 t/h vapor branch",
      },
    ],
    keyMetrics: [
      { label: "Steam Turbine", value: "4,500 kW" },
      { label: "Axial-Flow ORC", value: "1,500 kW" },
      { label: "Condensate Inlet", value: "298°C / 14 MPa" },
      { label: "Flash Steam", value: "31.45 t/h" },
      { label: "Flash Hot Water", value: "83.55 t/h" },
      { label: "Flash Pressure", value: "1,100 kPa(A)" },
    ],
    boundaryTable: [
      { parameter: "Customer & Group", value: "Zhejiang Rongxiang Thermal Power (Rongsheng Group)" },
      { parameter: "Primary Heat Source", value: "High-pressure condensate at 298°C / 14 MPa" },
      { parameter: "Flash Steam Branch", value: "184°C · 1,100 kPa(A) · 31.45 t/h" },
      { parameter: "Flash Hot-Water Branch", value: "184°C · 1,100 kPa(A) · 83.55 t/h" },
      { parameter: "Steam Turbine Output", value: "4,500 kW flash-steam turbine" },
      { parameter: "ORC Generator Output", value: "1,500 kW reaction axial-flow ORC" },
    ],
    backgroundParagraphs: [
      "At Rongxiang Thermal Power, high-pressure condensate leaving process boilers at 298°C and 14 MPa held enormous recoverable sensible and latent energy. Rather than dropping pressure passively, Boomtec deployed a two-stage cascade station.",
      "High-pressure flashing splits the stream at 1,100 kPa(A) and 184°C: 31.45 t/h of flash steam drives a 4,500 kW steam turbine, while the remaining 83.55 t/h of saturated hot water feeds a 1,500 kW axial-flow ORC turbine.",
    ],
    challenge:
      "Coupling a flash-steam turbine and an ORC bottoming cycle inside a single high-pressure condensate loop requires tight pressure-balance coordination across fluctuating boiler blowdown and condensate flows.",
    solutionHighlights: [
      "Dual-path architecture harvests both flash vapor and residual liquid enthalpy simultaneously",
      "Unified PLC/DCS control coordinates flash tank level, steam turbine load, and ORC output",
      "1,500 kW axial-flow ORC recovers low-grade sensible heat that steam turbines cannot expand",
      "Combined 6,000 kW output achieved from one integrated condensate recovery station",
    ],
    results: [
      "6,000 kW total electrical output across coupled steam turbine (4.5 MW) + ORC (1.5 MW)",
      "Maximized thermodynamic cascade efficiency vs. single-cycle flash recovery",
      "Clean benchmark for dual-path petrochemical condensate stations worldwide",
    ],
    quote: {
      text: "Flashing high-pressure condensate into paired steam and ORC trains captures every practical kilowatt from both the vapor and liquid phases.",
      attribution: "Boomtec Thermal Cycle Architecture Group",
    },
  },
  {
    id: "case-zpc-white-plume",
    slug: "zhejiang-petrochemical-exhaust-steam-white-plume",
    client: "Zhejiang Petrochemical (ZPC)",
    region: "Zhoushan, Zhejiang",
    year: "2025",
    sector: "petrochemical",
    sectorLabel: "Petrochemical",
    title: "ZPC Exhaust Steam Recovery & White-Plume Elimination",
    summary:
      "Boomtec-invested waste-heat energy station recovering 150 t/h of 99°C pipe-rack drain flash steam for 1,000 kW generation and condensate return.",
    installedCapacity: "1,000 kW",
    heatSource: "Pipe-rack drain flash steam",
    inletParameters: "0.1 MPa · 99°C · 150 t/h",
    configuration: "Low-pressure saturated steam turbine set",
    matchedProductSlug: "saturated-back-pressure-steam-turbine",
    matchedModel: "BT-ST 0.7–20 MW",
    image: "/images/hero-plant.jpg",
    imageAlt:
      "Zhejiang Petrochemical plant-wide pipe-rack exhaust steam recovery and energy station",
    gallery: [
      {
        src: "/images/hero-plant.jpg",
        alt: "Plant-wide petrochemical steam recovery piping network",
        caption: "ZPC exhaust steam collection across plant-wide pipe racks",
      },
      {
        src: "/images/steam-compressor-unit.jpg",
        alt: "Low-pressure condensing steam turbine unit",
        caption: "1,000 kW saturated steam turbine exhausting at 10 kPa for condensate recovery",
      },
      {
        src: "/images/heat-exchanger-module.jpg",
        alt: "Condensate heat recovery train",
        caption: "Closed-loop condensate recovery eliminating visible exhaust plumes",
      },
    ],
    keyMetrics: [
      { label: "Installed Power", value: "1,000 kW" },
      { label: "Inlet Pressure", value: "0.1 MPa" },
      { label: "Steam Temp", value: "99°C" },
      { label: "Steam Flow", value: "150 t/h" },
      { label: "Exhaust Pressure", value: "10 kPa" },
      { label: "Business Model", value: "Energy Station" },
    ],
    boundaryTable: [
      { parameter: "Customer & Group", value: "Zhejiang Petrochemical (Rongsheng Group)" },
      { parameter: "Heat Source Type", value: "Steam network drain flash steam" },
      { parameter: "Main Steam Pressure", value: "0.1 MPa" },
      { parameter: "Main Steam Temperature", value: "99°C" },
      { parameter: "Rated Flow Rate", value: "150 t/h" },
      { parameter: "Exhaust Pressure", value: "10 kPa" },
      { parameter: "Sister ZPC Project", value: "4,000 kW DMC Unit Back-Pressure Steam Turbine (2026)" },
    ],
    backgroundParagraphs: [
      "Large refining bases continuously vent atmospheric drain flash steam from plant-wide pipe racks, wasting energy, fresh demineralized water, and creating visible white exhaust plumes.",
      "Operating as one of Boomtec's self-invested industrial energy stations, the ZPC retrofit collects 150 t/h of 99°C drain flash steam through a custom low-pressure saturated steam turbine exhausting at 10 kPa.",
    ],
    challenge:
      "Collecting scattered near-atmospheric drain steam across wide pipe racks requires ultra-low inlet pressure drop and complete protection against condensate slugging.",
    solutionHighlights: [
      "1,000 kW atmospheric-inlet condensing steam turbine tailored to 99°C flash vapor",
      "Full condensate recovery loop returning clean water back to plant utility systems",
      "Eliminates visible white exhaust plumes across main petrochemical pipe racks",
      "Followed by ZPC's 2026 repeat order for a 4,000 kW DMC high-pressure back-pressure unit",
    ],
    results: [
      "Continuous 1,000 kW power recovery from formerly vented pipe-rack flash steam",
      "Substantial water savings through closed-loop condensate return",
      "Visible environmental improvement via full white-plume elimination",
    ],
    quote: {
      text: "Eliminating white plumes while generating 1 MW and returning pure condensate shows why energy-station ownership pays off for both plant and environment.",
      attribution: "Boomtec Energy Station Operations",
    },
  },
  {
    id: "case-anhui-haoyuan-orc",
    slug: "anhui-haoyuan-urea-maglev-orc",
    client: "Anhui Haoyuan",
    region: "Fuyang, Anhui",
    year: "2024",
    sector: "coal-chemical",
    sectorLabel: "Coal Chemical",
    title: "Anhui Haoyuan Dual-Source Magnetic-Bearing ORC",
    summary:
      "750 kW oil-free magnetic-bearing ORC unit combining urea high-temp water (133°C, 170 t/h) and steam condensate (125°C, 75 t/h) inside a 7-order partnership.",
    installedCapacity: "750 kW",
    heatSource: "Urea water (133°C) + condensate (125°C)",
    inletParameters: "800 kPa(A) · 170 t/h + 75 t/h",
    configuration: "Magnetic-levitation integrated ORC",
    matchedProductSlug: "magnetic-bearing-orc-turbine",
    matchedModel: "MB-ORC 300–2000",
    image: "/images/orc-turbine-skid.jpg",
    imageAlt:
      "Anhui Haoyuan 750 kW dual-source magnetic-bearing ORC turbine generator skid",
    gallery: [
      {
        src: "/images/orc-turbine-skid.jpg",
        alt: "Magnetic-bearing integrated ORC turbine skid",
        caption: "750 kW oil-station-free, leak-free magnetic-bearing ORC unit at Anhui Haoyuan",
      },
      {
        src: "/images/heat-exchanger-module.jpg",
        alt: "Dual-source heat recovery evaporator",
        caption: "Paired heat exchangers coupling 133°C urea water and 125°C steam condensate",
      },
      {
        src: "/images/hero-plant.jpg",
        alt: "Coal chemical utility piping loop",
        caption: "Integrated inside Haoyuan Group's 7-record multi-year energy-saving program",
      },
    ],
    keyMetrics: [
      { label: "Installed Output", value: "750 kW" },
      { label: "Urea Water", value: "133°C / 170 t/h" },
      { label: "Condensate", value: "125°C / 75 t/h" },
      { label: "Bearing System", value: "Active Magnetic" },
      { label: "Group Orders", value: "7 (2023–2026)" },
      { label: "Oil Station", value: "None (Oil-Free)" },
    ],
    boundaryTable: [
      { parameter: "Customer & Group", value: "Anhui Haoyuan (Haoyuan Group — 7 records)" },
      { parameter: "Urea High-Temp Water", value: "133°C · 800 kPa(A) · 170 t/h" },
      { parameter: "Steam Condensate", value: "125°C · 300 kPa(A) · 75 t/h" },
      { parameter: "Installed Configuration", value: "750 kW magnetic-levitation integrated ORC generator unit" },
      { parameter: "Key System Highlights", value: "High efficiency, leak-free, oil-station-free, variable speed" },
      { parameter: "Follow-On Orders", value: "2,000 kW low-flash ORC & 400 kW HMD ORC (2026)" },
    ],
    backgroundParagraphs: [
      "Haoyuan Group represents one of Boomtec's deepest multi-year partnerships, spanning seven consecutive project records from 2023 through 2026 across pump drives, urea hot water, hexamethylenediamine waste heat, and coal-gasification low-flash steam.",
      "This 750 kW flagship installation couples two separate hot-liquid waste heat streams—133°C urea high-temperature water and 125°C steam condensate—into a single hermetically sealed magnetic-bearing ORC turbine generator.",
    ],
    challenge:
      "Two separate liquid waste-heat streams with different temperatures and pressures fluctuate independently with urea unit throughput, demanding variable-speed rotor stability and zero cross-contamination.",
    solutionHighlights: [
      "Dual-stream evaporator integration recovering both 133°C urea water and 125°C condensate",
      "Hermetic magnetic-bearing turbine-generator eliminates lube oil stations and shaft seals",
      "Full variable-speed control tracks shifting thermal loads across seasons automatically",
      "Proven uptime directly catalyzed six additional Haoyuan pump-drive and ORC repeat orders",
    ],
    results: [
      "Continuous 750 kW clean power generation with zero lube-oil maintenance",
      "Anchored a 7-project, 2023–2026 repeat-order partnership totaling 7,561 kW",
      "Expanded from utility pump dual-drives into full urea and gasification waste-heat ORC",
    ],
    quote: {
      text: "Seven repeat orders from the same chemical base between 2023 and 2026 is the strongest proof of reliability any rotating machinery supplier can earn.",
      attribution: "Boomtec Industrial Accounts Division",
    },
  },
  {
    id: "case-qianxi-negative-pressure",
    slug: "qianxi-coal-chemical-negative-pressure-steam",
    client: "Qianxi Coal Chemical",
    region: "Guizhou, China",
    year: "2024",
    sector: "coal-chemical",
    sectorLabel: "Coal Chemical",
    title: "Qianxi Gasification Vacuum-Flash Negative-Pressure Steam",
    summary:
      "1,800 kW variable-reaction axial-flow negative-pressure saturated steam turbine recovering 91°C / 80 kPa(A) gasification flash steam (plus 3,500 kW DMO unit).",
    installedCapacity: "1,800 kW",
    heatSource: "Gasification vacuum-flash negative-pressure steam",
    inletParameters: "80 kPa(A) · 91°C · 36 t/h",
    configuration: "Variable-reaction axial-flow steam station",
    matchedProductSlug: "saturated-back-pressure-steam-turbine",
    matchedModel: "BT-ST 0.7–20 MW",
    image: "/images/steam-compressor-unit.jpg",
    imageAlt:
      "Qianxi Coal Chemical negative-pressure saturated steam turbine generator set",
    gallery: [
      {
        src: "/images/steam-compressor-unit.jpg",
        alt: "Negative-pressure saturated steam turbine generator",
        caption: "1,800 kW ultra-low-pressure turbine operating on 80 kPa(A) vacuum-flash steam",
      },
      {
        src: "/images/hero-plant.jpg",
        alt: "Coal chemical ethylene glycol base piping",
        caption: "Two independent process-section stations totaling 5,300 kW at Qianxi",
      },
      {
        src: "/images/heat-exchanger-module.jpg",
        alt: "Vacuum condensing heat exchanger loop",
        caption: "Moisture-resistant flow path engineered for negative-pressure steam stability",
      },
    ],
    keyMetrics: [
      { label: "Vacuum-Flash Unit", value: "1,800 kW" },
      { label: "Inlet Pressure", value: "80 kPa(A)" },
      { label: "Steam Temp", value: "91°C" },
      { label: "Flow Rate", value: "36 t/h" },
      { label: "Sister DMO Unit", value: "3,500 kW" },
      { label: "Design Award", value: "First-of-Its-Kind" },
    ],
    boundaryTable: [
      { parameter: "Customer & Base", value: "Qianxi Coal Chemical (Ethylene Glycol Base)" },
      { parameter: "Heat Source Type", value: "Gasification vacuum-flash steam (negative pressure)" },
      { parameter: "Inlet Temperature", value: "91°C" },
      { parameter: "Inlet Pressure", value: "80 kPa(A) (sub-atmospheric)" },
      { parameter: "Rated Flow Rate", value: "36 t/h" },
      { parameter: "Configuration", value: "Variable-reaction axial-flow saturated steam power station" },
      { parameter: "Sister Unit (2024)", value: "DMO Steam-Drum By-Product Steam Turbine — 3,500 kW" },
    ],
    backgroundParagraphs: [
      "Sub-atmospheric gasification vacuum-flash steam at 80 kPa(A) and 91°C has traditionally been considered too low-grade for direct steam-turbine expansion due to extreme specific volume and air-ingress sealing risks.",
      "Certified as a Zhejiang Province First-of-Its-Kind innovation, Boomtec delivered this 1,800 kW negative-pressure saturated steam power station alongside a separate 3,500 kW DMO steam-drum turbine on the same ethylene glycol base.",
    ],
    challenge:
      "Expanding sub-atmospheric 80 kPa(A) steam requires airtight vacuum casing integrity, low-loss inlet volutes for high specific volume, and hardened wet-steam erosion protection.",
    solutionHighlights: [
      "Variable-reaction axial-flow blading tuned for sub-atmospheric 80 kPa(A) inlet conditions",
      "Comprehensive water-erosion-resistant metallurgy and moisture extraction slots",
      "Hermetic vacuum-side shaft sealing preventing air ingress into the condenser",
      "Self-invested energy station model reducing overall plant electricity consumption",
    ],
    results: [
      "1,800 kW direct electrical generation from 91°C negative-pressure vacuum-flash steam",
      "5,300 kW combined site recovery alongside the 3,500 kW DMO steam-drum turbine",
      "Established benchmark for negative-pressure steam recovery in coal gasification",
    ],
    quote: {
      text: "Expanding steam that starts below atmospheric pressure unlocks an entire tier of coal-chemical waste heat that plants used to simply cool away.",
      attribution: "Boomtec First-of-Its-Kind R&D Team",
    },
  },
  {
    id: "case-xinlianxin-co2",
    slug: "henan-xinlianxin-rectisol-co2-recovery",
    client: "Henan Xinlianxin",
    region: "Xinxiang, Henan",
    year: "2025",
    sector: "coal-chemical",
    sectorLabel: "Coal Chemical",
    title: "Henan Xinlianxin Rectisol CO₂ Residual Pressure Recovery",
    summary:
      "1,500 kW axial-flow CO₂ turbo-expander generator recovering pressure energy from 126 t/h of preheated Rectisol CO₂ at 280 kPa(A).",
    installedCapacity: "1,500 kW",
    heatSource: "Rectisol CO₂ process gas",
    inletParameters: "31°C · 280 kPa(A) · 126 t/h",
    configuration: "Axial-flow CO₂ turbo-expander generator set",
    matchedProductSlug: "special-process-energy-storage-turbines",
    matchedModel: "BT-SP / CO₂ / TRT",
    image: "/images/special-co2-turbine.jpg",
    imageAlt:
      "Henan Xinlianxin 1,500 kW axial-flow CO2 turbo-expander generator skid",
    gallery: [
      {
        src: "/images/special-co2-turbine.jpg",
        alt: "Multi-stage axial-flow CO2 turbo-expander generator",
        caption: "1,500 kW variable-reaction axial-flow CO₂ expander (90% internal efficiency)",
      },
      {
        src: "/images/heat-exchanger-module.jpg",
        alt: "Hot-water CO2 preheating exchanger",
        caption: "Upstream hot-water preheater controlling CO₂ temperature prior to expansion",
      },
      {
        src: "/images/orc-turbine-skid.jpg",
        alt: "Sister Xinlianxin ORC recovery skid",
        caption: "Part of Xinlianxin Group's 3-record partnership (incl. 1,300 kW urea ORC)",
      },
    ],
    keyMetrics: [
      { label: "Installed Power", value: "1,500 kW" },
      { label: "Gas Flow Rate", value: "126 t/h" },
      { label: "Inlet Pressure", value: "280 kPa(A)" },
      { label: "Source Temp", value: "31°C" },
      { label: "Internal Eff.", value: "90%" },
      { label: "Process Gas", value: "Rectisol CO₂" },
    ],
    boundaryTable: [
      { parameter: "Customer & Group", value: "Henan Xinlianxin (Xinlianxin Group — 3 records)" },
      { parameter: "Process Medium", value: "Rectisol CO₂ residual-pressure gas" },
      { parameter: "Inlet Temperature", value: "31°C (preheated with hot water upstream)" },
      { parameter: "Inlet Pressure", value: "280 kPa(A)" },
      { parameter: "Mass Flow Rate", value: "126 t/h" },
      { parameter: "Product Supply", value: "One new axial-flow CO₂ turbo-expander generator set" },
    ],
    backgroundParagraphs: [
      "Rectisol acid-gas removal units in modern coal-chemical complexes discharge large, steady mass flows of high-purity CO₂ at moderate residual pressure. Expanding this stream directly converts pressure loss into plant electricity.",
      "Part of the 3-record Xinlianxin Group collaboration (alongside the 1,300 kW Henan urea ORC and 400 kW Guangxi Phase I ORC), this unit pairs hot-water preheating with a custom axial-flow CO₂ turbine.",
    ],
    challenge:
      "CO₂ cools sharply during expansion and downstream chemical processes enforce strict outlet temperature limits alongside low permissible heat-exchanger pressure drop.",
    solutionHighlights: [
      "Preheating CO₂ with plant hot water prior to turbine entry prevents dry-ice or icing hazards",
      "Tightly controlled preheater ΔP preserves maximum expansion ratio across 280 kPa(A)",
      "Multi-stage variable-reaction axial flow path delivering 90% internal efficiency",
      "Accurate outlet temperature regulation meeting downstream CO₂ process requirements",
    ],
    results: [
      "1,500 kW clean power recovered continuously from Rectisol CO₂ pressure differential",
      "Strict compliance with downstream gas outlet temperature specifications",
      "Extended Xinlianxin Group partnership across Henan and Guangxi chemical bases",
    ],
    quote: {
      text: "Integrating hot-water preheating with high-efficiency axial CO₂ expansion safely turns Rectisol vent pressure into reliable megawatt-scale power.",
      attribution: "Boomtec Special-Gas Turbine Team",
    },
  },
  {
    id: "case-sinopec-ng",
    slug: "sinopec-southwest-natural-gas-expander",
    client: "Sinopec Southwest Oil & Gas",
    region: "Sichuan Basin, China",
    year: "2025",
    sector: "natural-gas",
    sectorLabel: "Natural Gas",
    title: "Sinopec Southwest Natural Gas Turbo-Expander Generator",
    summary:
      "400 kW full-unit explosion-proof (Ex db eb IIB T4 Gb) magnetic-bearing natural gas expander recovering 5.1 → 1.8 MPa.a pipeline pressure drop.",
    installedCapacity: "400 kW",
    heatSource: "High-pressure natural gas let-down",
    inletParameters: "5.1 → 1.8 MPa.a · 38.5°C · 13.25 t/h",
    configuration: "Ex-proof mag-bearing turbo-expander set",
    matchedProductSlug: "magnetic-bearing-natural-gas-turbine",
    matchedModel: "BT-NG 360–2000",
    image: "/images/natural-gas-expander.jpg",
    imageAlt:
      "Sinopec Southwest Oil and Gas explosion-proof magnetic-bearing natural gas turbo-expander skid",
    gallery: [
      {
        src: "/images/natural-gas-expander.jpg",
        alt: "Explosion-proof magnetic-bearing natural gas turbo-expander",
        caption: "Full-unit Ex db eb IIB T4 Gb natural gas pressure-recovery skid",
      },
      {
        src: "/images/orc-turbine-skid.jpg",
        alt: "High-speed magnetic bearing rotor package",
        caption: "Oil-free, seal-less magnetic bearings operating cleanly in flammable gas duty",
      },
      {
        src: "/images/hero-plant.jpg",
        alt: "Pipeline pressure reduction manifold integration",
        caption: "Parallel pressure-letdown installation with inter-stage reheating loop",
      },
    ],
    keyMetrics: [
      { label: "Installed Power", value: "400 kW" },
      { label: "Inlet Pressure", value: "5.1 MPa.a" },
      { label: "Exhaust Pressure", value: "1.8 MPa.a" },
      { label: "Gas Flow", value: "13.25 t/h" },
      { label: "Inlet Temp", value: "38.5°C" },
      { label: "Ex Rating", value: "IIB T4 Gb" },
    ],
    boundaryTable: [
      { parameter: "Customer", value: "Sinopec Southwest Oil & Gas Branch" },
      { parameter: "Working Medium", value: "High-pressure pipeline natural gas" },
      { parameter: "Rated Inlet Pressure", value: "5.1 MPa.a" },
      { parameter: "Exhaust Pressure", value: "1.8 MPa.a" },
      { parameter: "Inlet Temperature", value: "38.5°C (with inter-stage reheating)" },
      { parameter: "Gas Flow Rate", value: "13.25 t/h" },
      { parameter: "Certification", value: "Ex db eb IIB T4 Gb (full-unit explosion-proof)" },
    ],
    backgroundParagraphs: [
      "Natural gas transmission stations routinely throttle high-pressure gas from 5.1 MPa.a down to 1.8 MPa.a, wasting significant pressure energy while risking pipeline hydrate formation from Joule-Thomson cooling.",
      "Boomtec supplied China's pioneering high-speed, full-unit explosion-proof magnetic-bearing natural gas turbo-expander—engineered with in-house magnetic bearings, PM generator, and radial turbine.",
    ],
    challenge:
      "Combining flammable natural gas at 5.1 MPa.a with high-speed rotating shafts demands zero fugitive gas leakage, zero oil carryover into distribution lines, and full hazardous-area certification.",
    solutionHighlights: [
      "Hermetic magnetic-bearing design eliminates shaft seals and hydrocarbon oil contamination",
      "Certified full-unit explosion-proof conformity (Ex db eb IIB T4 Gb / GB/T 3836)",
      "Inter-stage reheating loop prevents hydrate freezing across 5.1 → 1.8 MPa.a expansion",
      "Parallel tie-in guarantees uninterrupted downstream gas supply during maintenance",
    ],
    results: [
      "400 kW of zero-emission electrical power recovered from pipeline pressure drop",
      "Zero fugitive methane leakage and zero lube-oil station maintenance",
      "Extendable platform architecture for natural gas compressors & LNG cold energy",
    ],
    quote: {
      text: "Running natural gas directly on active magnetic bearings removes both the shaft seal leak path and the oil contamination hazard in one clean skid.",
      attribution: "Boomtec Natural Gas Power Team",
    },
  },
  {
    id: "case-qingtuo-trt",
    slug: "fujian-qingtuo-nickel-blast-furnace-trt",
    client: "Fujian Qingtuo Nickel (Tsingshan)",
    region: "Ningde, Fujian",
    year: "2025",
    sector: "metallurgy",
    sectorLabel: "Metallurgy & Steel",
    title: "Tsingshan Blast Furnace Gas TRT Energy Station",
    summary:
      "1,450 kW two-stage adjustable-stator blast furnace gas TRT main unit recovering metallurgical residual pressure energy inside the Tsingshan steel base.",
    installedCapacity: "1,450 kW",
    heatSource: "Blast furnace gas residual pressure",
    inletParameters: "Two-stage adjustable-stator TRT",
    configuration: "TRT residual-pressure recovery station",
    matchedProductSlug: "special-process-energy-storage-turbines",
    matchedModel: "BT-SP / CO₂ / TRT",
    image: "/images/case-steel-trt.jpg",
    imageAlt:
      "Fujian Qingtuo Nickel blast furnace gas TRT turbo-expander generator inside steel mill turbine hall",
    gallery: [
      {
        src: "/images/case-steel-trt.jpg",
        alt: "Steel mill blast furnace gas TRT turbine generator",
        caption: "Two-stage adjustable-stator blast furnace gas TRT train at Fujian Qingtuo Nickel",
      },
      {
        src: "/images/special-co2-turbine.jpg",
        alt: "Axial-flow residual pressure recovery expander",
        caption: "Heavy-duty stator vane actuators adapting to blast furnace pressure swings",
      },
      {
        src: "/images/hero-plant.jpg",
        alt: "Industrial metallurgical energy station",
        caption: "Boomtec-invested and operated blast furnace gas energy station",
      },
    ],
    keyMetrics: [
      { label: "Installed Output", value: "1,450 kW" },
      { label: "Technology", value: "2-Stage TRT" },
      { label: "Stator Design", value: "Adjustable Vanes" },
      { label: "Industry", value: "Steel & Nickel" },
      { label: "Business Model", value: "Energy Station" },
      { label: "Customer Group", value: "Tsingshan Base" },
    ],
    boundaryTable: [
      { parameter: "Customer & Base", value: "Fujian Qingtuo Nickel (Tsingshan Blast Furnace Gas Station)" },
      { parameter: "Energy Source", value: "Blast furnace gas residual top pressure" },
      { parameter: "Main Unit Design", value: "Two-stage adjustable-stator TRT main unit" },
      { parameter: "Installed Power", value: "1,450 kW" },
      { parameter: "Station Role", value: "Invested & operated by Boomtec" },
    ],
    backgroundParagraphs: [
      "As steel and ferro-nickel producers enter carbon-pricing frameworks, blast furnace top-gas residual pressure recovery (TRT) has become essential for reducing electricity import and cutting process emissions.",
      "Part of Boomtec's 6 self-invested industrial energy stations, the Fujian Qingtuo Nickel installation applies a two-stage adjustable-stator TRT turbine to stabilize furnace top pressure while harvesting 1,450 kW continuously.",
    ],
    challenge:
      "Blast furnace gas contains fluctuating pressure surges and fine dust carryover, requiring rapid stator-vane control and wear-resistant aerodynamic flow paths.",
    solutionHighlights: [
      "Two-stage adjustable-stator blading tracks shifting furnace gas flow with high efficiency",
      "Automated top-pressure regulation replacing throttling septum valves",
      "Hardened metallurgical surface coatings resisting dust erosion over long campaigns",
      "Backed by Boomtec diagnostic telemetry and lifecycle O&M guarantees",
    ],
    results: [
      "1,450 kW of continuous captive power offsetting metallurgical plant electricity",
      "Tight furnace top-pressure stability supporting smooth smelting operations",
      "Direct CO₂ emissions reduction across the Tsingshan blast furnace corridor",
    ],
    quote: {
      text: "Adjustable-stator TRT recovery lets steel plants hold rock-steady furnace top pressure while monetizing gas expansion that used to vanish across a valve.",
      attribution: "Boomtec Metallurgy Energy Team",
    },
  },
  {
    id: "case-naqu-geothermal",
    slug: "naqu-tibet-geothermal-orc-station",
    client: "Tibet Jierejie Energy (Naqu)",
    region: "Naqu, Tibet",
    year: "2025",
    sector: "geothermal-fiber",
    sectorLabel: "Geothermal & Fiber",
    title: "Naqu High-Altitude Geothermal Water ORC Power Project",
    summary:
      "3,550 kW split-type axial-flow ORC generator set extracting clean baseload electricity from 1,500 t/h of 108°C geothermal brine.",
    installedCapacity: "3,550 kW",
    heatSource: "Geothermal water (108°C)",
    inletParameters: "108°C · 1,500 t/h brine flow",
    configuration: "Axial-flow split-type ORC generator set",
    matchedProductSlug: "reaction-axial-flow-orc-turbine",
    matchedModel: "AX-ORC 2000–10000",
    image: "/images/case-geothermal-plant.jpg",
    imageAlt:
      "Naqu Tibet high-altitude geothermal ORC power station with insulated brine piping and mountains",
    gallery: [
      {
        src: "/images/case-geothermal-plant.jpg",
        alt: "High-altitude geothermal ORC power station in Naqu Tibet",
        caption: "3,550 kW geothermal ORC power station operating at high altitude in Naqu",
      },
      {
        src: "/images/special-co2-turbine.jpg",
        alt: "Split-type axial-flow ORC turbine generator",
        caption: "Multi-stage reaction axial-flow ORC expander built for 1,500 t/h brine duty",
      },
      {
        src: "/images/heat-exchanger-module.jpg",
        alt: "Brine heat recovery evaporator train",
        caption: "Low-approach heat exchange maximizing net power from 108°C geothermal water",
      },
    ],
    keyMetrics: [
      { label: "Installed Power", value: "3,550 kW" },
      { label: "Brine Temp", value: "108°C" },
      { label: "Brine Flow", value: "1,500 t/h" },
      { label: "Architecture", value: "Axial Split-Type" },
      { label: "Source Type", value: "Hydrothermal" },
      { label: "Environment", value: "High Altitude" },
    ],
    boundaryTable: [
      { parameter: "Customer", value: "Tibet Jierejie Energy (Naqu City, Tibet)" },
      { parameter: "Heat Source Type", value: "Hydrothermal geothermal water" },
      { parameter: "Geothermal Water Temp", value: "108°C" },
      { parameter: "Rated Brine Flow", value: "1,500 t/h" },
      { parameter: "Product Configuration", value: "Axial-flow split-type ORC generator set" },
      { parameter: "Installed Power", value: "3,550 kW" },
    ],
    backgroundParagraphs: [
      "High-altitude plateau grids benefit tremendously from dispatchable, weather-independent geothermal power. In Naqu, Tibet, abundant hydrothermal water at 108°C flows at 1,500 t/h—ideal for multi-megawatt axial-flow ORC conversion.",
      "Boomtec delivered a 3,550 kW split-type axial-flow ORC power package engineered to operate reliably in thin plateau air, extreme seasonal cold, and continuous remote dispatch.",
    ],
    challenge:
      "Large 1,500 t/h geothermal brine volume and severe high-altitude ambient swings require wide off-design turbine efficiency and robust fouling-resistant heat exchange.",
    solutionHighlights: [
      "Multi-stage reaction axial-flow ORC expander delivering high efficiency at 3,550 kW scale",
      "Split-type powerhouse layout simplifying heavy transport and plateau installation",
      "Seasonal ambient-adaptive controls leveraging cold plateau nights for extra output",
      "Closed-loop geothermal heat extraction returning cooled water safely underground",
    ],
    results: [
      "3,550 kW of clean, dispatchable renewable baseload electricity in Naqu",
      "Largest single ORC power station documented in Boomtec's 2026 corporate brochure",
      "Proven axial-flow split-type durability under extreme plateau climate conditions",
    ],
    quote: {
      text: "Turning 108°C geothermal water into 3.55 MW of steady plateau electricity demonstrates the true scalability of Boomtec's axial-flow ORC technology.",
      attribution: "Boomtec Geothermal Engineering Group",
    },
  },
  {
    id: "case-huaya-fiber-orc",
    slug: "huaya-chemical-fiber-esterification-orc",
    client: "Jiangsu Huaya Chemical Fiber",
    region: "Jiangsu, China",
    year: "2025",
    sector: "geothermal-fiber",
    sectorLabel: "Geothermal & Fiber",
    title: "Huaya Esterification Steam Magnetic-Bearing ORC Station",
    summary:
      "1,300 kW oil-free magnetic-bearing ORC power station recovering corrosive 100°C esterification steam at 52 kWh per ton gross generation.",
    installedCapacity: "1,300 kW",
    heatSource: "Corrosive esterification steam (100°C)",
    inletParameters: "100°C · ~15 t/h · 52 kWh/ton",
    configuration: "Magnetic-bearing ORC power station",
    matchedProductSlug: "magnetic-bearing-orc-turbine",
    matchedModel: "MB-ORC 300–2000",
    image: "/images/heat-exchanger-module.jpg",
    imageAlt:
      "Jiangsu Huaya Chemical Fiber esterification steam magnetic-bearing ORC recovery exchanger",
    gallery: [
      {
        src: "/images/heat-exchanger-module.jpg",
        alt: "Corrosion-resistant esterification steam heat exchanger",
        caption: "Corrosion-resistant evaporator module handling 100°C esterification steam",
      },
      {
        src: "/images/orc-turbine-skid.jpg",
        alt: "1,300 kW magnetic-bearing ORC turbine skid",
        caption: "Hermetic oil-free magnetic-bearing ORC generator delivering 52 kWh/ton",
      },
      {
        src: "/images/case-petrochem-station.jpg",
        alt: "Outdoor chemical fiber waste-heat piping",
        caption: "Outdoor stainless steel piping integration inside polyester fiber plant",
      },
    ],
    keyMetrics: [
      { label: "Installed Power", value: "1,300 kW" },
      { label: "Steam Temp", value: "100°C" },
      { label: "Steam Flow", value: "~15 t/h" },
      { label: "Gross Yield", value: "52 kWh / ton" },
      { label: "Medium Feature", value: "Corrosive" },
      { label: "Bearing System", value: "Oil-Free Mag-Lev" },
    ],
    boundaryTable: [
      { parameter: "Customer", value: "Jiangsu Huaya Chemical Fiber" },
      { parameter: "Heat Source Type", value: "Polyester esterification steam" },
      { parameter: "Heat Source Feature", value: "Corrosive low-temperature vapor" },
      { parameter: "Steam Temperature", value: "100°C" },
      { parameter: "Heat Source Flow", value: "~15 t/h" },
      { parameter: "Gross Generation per Ton", value: "52 kWh / ton" },
      { parameter: "Installed Configuration", value: "1,300 kW magnetic-bearing ORC power station" },
    ],
    backgroundParagraphs: [
      "Polyester and chemical fiber esterification columns continuously emit 100°C steam laden with trace organic acids—making direct expansion in standard carbon-steel steam turbines impractical.",
      "By isolating the corrosive vapor inside corrosion-resistant indirect evaporators driving a hermetically sealed 1,300 kW magnetic-bearing ORC unit, Jiangsu Huaya recovers 52 kWh per ton of steam continuously.",
    ],
    challenge:
      "Corrosive esterification vapor accelerates turbine corrosion and seal failure while continuous polyester spinning requires unwavering column back-pressure.",
    solutionHighlights: [
      "Indirect corrosion-resistant heat exchanger isolates turbine internals from acid vapor",
      "Hermetic, oil-free magnetic-bearing ORC operates leak-free without oil stations",
      "Variable-speed control tracks esterification load automatically with zero pressure spikes",
      "Compact outdoor skid integration requiring minimal structural modification",
    ],
    results: [
      "1,300 kW installed ORC capacity generating 52 kWh per ton of esterification steam",
      "Zero working-fluid leakage and zero corrosion exposure to rotating generator parts",
      "Strong reference replicated across polyester & PET fiber plants (incl. Rongsheng)",
    ],
    quote: {
      text: "Isolating corrosive esterification vapor behind a corrosion-resistant evaporator and a hermetic mag-lev ORC yields 52 kWh/ton with minimal upkeep.",
      attribution: "Boomtec Chemical Fiber Solutions",
    },
  },
];

export const GROUP_REPEAT_CUSTOMERS: GroupCustomerRecord[] = [
  {
    group: "Haoyuan Group",
    recordCount: "7 records",
    years: "2023–2026",
    totalCapacity: "7,561 kW",
    entities: "Anhui Haoyuan",
    scopeSummary:
      "Expanded from steam-electric dual-drive pump retrofits to urea, HMD, and coal-gasification low-flash magnetic-bearing ORCs.",
  },
  {
    group: "Rongsheng Group System",
    recordCount: "7 records",
    years: "2025–2026",
    totalCapacity: "36,650 kW",
    entities: "ZPC · Zhongjin · Yisheng Dalian · Rongxiang · Rongsheng",
    scopeSummary:
      "Covers 24 MW PTA saturated steam, dual-path condensate flash + ORC, white-plume retrofit, DMC turbine, and polyester ORC.",
  },
  {
    group: "Xinlianxin Group",
    recordCount: "3 records",
    years: "2025–2026",
    totalCapacity: "3,200 kW",
    entities: "Henan Xinlianxin · Guangxi Xinlianxin",
    scopeSummary:
      "Urea high-temperature water ORC (1,300 kW), Rectisol CO₂ pressure-difference expander (1,500 kW), and Guiping Phase I ORC.",
  },
  {
    group: "Anhui Jinmei Zhongneng",
    recordCount: "3 records",
    years: "2025",
    totalCapacity: "4,250 kW",
    entities: "Anhui Jinmei Zhongneng",
    scopeSummary:
      "Urea hot-water ORC (550 kW), gasification low-flash steam ORC (1,000 kW), and twin synthesis-steam turbines (2,700 kW).",
  },
  {
    group: "CNOOC Engineering",
    recordCount: "5 specs",
    years: "2026",
    totalCapacity: "5,000 kW",
    entities: "Special Equipment Branch (Offshore)",
    scopeSummary:
      "Full offshore ORC lineup spanning 200 / 300 / 500 kW magnetic-bearing and 1,500 / 2,500 kW axial-flow packages.",
  },
  {
    group: "Lihuayi Weiyuan",
    recordCount: "3 points",
    years: "2026",
    totalCapacity: "3,400 kW",
    entities: "Propylene Oxide Workshop Retrofit",
    scopeSummary:
      "Back-pressure steam turbines across T5100 evaporation tower (1,200 kW), HP-to-MP (1,400 kW), and MP-to-LP (800 kW).",
  },
];

export const PROJECT_SITE_HIGHLIGHTS: ProjectSiteHighlight[] = [
  {
    title: "PTA Saturated Steam Station",
    caption: "2 × 12,000 kW low-pressure saturated steam recovery",
    capacity: "24 MW",
    image: "/images/case-petrochem-station.jpg",
    slug: "dalian-yisheng-pta-saturated-steam",
  },
  {
    title: "Magnetic-Bearing ORC Turbine",
    caption: "Oil-free dual-source urea & condensate unit",
    capacity: "750 kW",
    image: "/images/orc-turbine-skid.jpg",
    slug: "anhui-haoyuan-urea-maglev-orc",
  },
  {
    title: "Blast Furnace Gas TRT Unit",
    caption: "Two-stage adjustable-stator residual pressure train",
    capacity: "1,450 kW",
    image: "/images/case-steel-trt.jpg",
    slug: "fujian-qingtuo-nickel-blast-furnace-trt",
  },
  {
    title: "High-Altitude Geothermal ORC",
    caption: "Split-type axial-flow plant in Naqu, Tibet",
    capacity: "3,550 kW",
    image: "/images/case-geothermal-plant.jpg",
    slug: "naqu-tibet-geothermal-orc-station",
  },
  {
    title: "Esterification Steam ORC System",
    caption: "Corrosion-resistant recovery at 52 kWh/ton",
    capacity: "1,300 kW",
    image: "/images/heat-exchanger-module.jpg",
    slug: "huaya-chemical-fiber-esterification-orc",
  },
  {
    title: "Ex-Proof Natural Gas Expander",
    caption: "Full-unit IIB T4 Gb pipeline pressure recovery",
    capacity: "400 kW",
    image: "/images/natural-gas-expander.jpg",
    slug: "sinopec-southwest-natural-gas-expander",
  },
];

export function getProjectCaseBySlug(slug: string): ProjectCaseItem | undefined {
  return PROJECT_CASES.find((item) => item.slug === slug);
}
