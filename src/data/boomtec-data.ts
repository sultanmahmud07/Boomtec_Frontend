export type MachineCategory = "all" | "orc" | "compressor" | "exchanger";

export interface MachineUnit {
  id: string;
  model: string;
  name: string;
  category: Exclude<MachineCategory, "all">;
  categoryLabel: string;
  tagline: string;
  image: string;
  imageAlt: string;
  capacityRange: string;
  tempRange: string;
  pressureRating: string;
  efficiency: string;
  footprint: string;
  standards: string[];
  description: string;
  highlights: string[];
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

export interface NewsItem {
  id: string;
  date: string;
  day: string;
  month: string;
  tag: string;
  author: string;
  title: string;
  excerpt: string;
  image: string;
}

export interface ChooseFeature {
  id: string;
  title: string;
  titleZh: string;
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

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export const NAV_LINKS = [
  { label: "Equipment", labelZh: "核心设备", href: "/equipment" },
  { label: "Projects", labelZh: "工程案例", href: "/projects" },
  { label: "Platforms", labelZh: "技术平台", href: "/platforms" },
  { label: "About", labelZh: "关于我们", href: "/about" },
  { label: "Contact", labelZh: "联系评估", href: "/contact" },
  { label: "News", labelZh: "动态资讯", href: "/news" },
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
    titleZh: "模块化撬装方案",
    description:
      "Pre-piped, factory-tested turbine and compressor skids engineered to bolt cleanly into active industrial loops.",
    href: "/equipment",
    icon: "cog",
  },
  {
    id: "certified-duty",
    title: "ASME & GB150 Certified",
    titleZh: "权威压力容器认证",
    description:
      "Every vessel and rotor housing ships with complete radiographic NDT, hydro-test dossiers, and Zone 2 compliance.",
    href: "/about",
    icon: "award",
  },
  {
    id: "process-engineers",
    title: "Process Engineering Team",
    titleZh: "资深热动工程团队",
    description:
      "Dedicated thermodynamics and rotating-machinery specialists match each cycle directly to your pressure limits.",
    href: "/platforms",
    icon: "users",
  },
  {
    id: "scada-support",
    title: "24/7 Telemetry Support",
    titleZh: "全天候运维支持",
    description:
      "Real-time Modbus & OPC-UA vibration, bearing, and fouling telemetry keeps recovery output synchronized with DCS.",
    href: "/contact",
    icon: "headset",
  },
];

export const MACHINERY_CATALOG: MachineUnit[] = [
  {
    id: "bt-orc-2400",
    model: "BT-ORC 2400",
    name: "Modular ORC Turbine-Generator Skid",
    category: "orc",
    categoryLabel: "ORC Power Recovery",
    tagline:
      "Converts medium-to-low grade exhaust gas and process jacket heat into grid-ready electrical power.",
    image: "/images/orc-turbine-skid.jpg",
    imageAlt:
      "Boomtec BT-ORC 2400 modular Organic Rankine Cycle turbine generator skid on a plant floor",
    capacityRange: "450 kW – 3.2 MW",
    tempRange: "110°C – 320°C",
    pressureRating: "1.6 – 3.4 MPa",
    efficiency: "Up to 21.4% net",
    footprint: "7.8 × 2.9 × 3.1 m",
    standards: ["GB/T 150", "ASME Sec. VIII", "CE / IEC 60034"],
    description:
      "Pre-assembled, factory-tested Organic Rankine Cycle turbine-generator package designed for continuous 24/7 operation under fluctuating industrial thermal loads.",
    highlights: [
      "Direct-coupled high-speed radial expander with magnetic or oil-free bearings",
      "Automated bypass manifold protects upstream process pressure stability",
      "Integrated PLC + SCADA telemetry with remote vibration and condenser diagnostics",
    ],
  },
  {
    id: "bt-mvr-1800",
    model: "BT-MVR 1800",
    name: "Rotary Screw Steam & Vapor Compressor",
    category: "compressor",
    categoryLabel: "Vapor Compression",
    tagline:
      "Upgrades low-pressure waste flash steam back into usable high-enthalpy process steam headers.",
    image: "/images/steam-compressor-unit.jpg",
    imageAlt:
      "Boomtec BT-MVR 1800 rotary screw mechanical vapor recompression compressor module",
    capacityRange: "3.5 – 28 t/h steam",
    tempRange: "95°C – 245°C",
    pressureRating: "0.12 – 1.8 MPa",
    efficiency: "COP 6.5 – 11.2",
    footprint: "5.4 × 2.4 × 2.5 m",
    standards: ["API 619", "GB/T 25753", "ISO 1217"],
    description:
      "Heavy-duty oil-free twin-screw vapor recompression module engineered to recover flash steam and low-pressure exhaust vapor without thermal boiler firing.",
    highlights: [
      "Precision CNC-ground stainless rotors tolerate wet saturated vapor entry",
      "Desuperheating water-injection control maintains tight header temperature",
      "Variable frequency drive adapts smoothly across 40%–105% plant turndown",
    ],
  },
  {
    id: "bt-phe-4500",
    model: "BT-PHE 4500",
    name: "High-Pressure Hybrid Heat Exchanger Skid",
    category: "exchanger",
    categoryLabel: "Thermal Exchange",
    tagline:
      "Fouling-resistant welded plate and shell-and-tube recovery train for corrosive or particulate flue streams.",
    image: "/images/heat-exchanger-module.jpg",
    imageAlt:
      "Boomtec BT-PHE 4500 stainless steel high-pressure heat exchanger recovery skid",
    capacityRange: "1.8 – 18 MWth",
    tempRange: "85°C – 650°C",
    pressureRating: "Up to 4.2 MPa",
    efficiency: "92% thermal approach",
    footprint: "6.2 × 2.2 × 2.8 m",
    standards: ["TEMA Class R", "ASME Sec. VIII", "NB/T 47004"],
    description:
      "Dual-stage heat recovery train combining gasket-free fully welded plate cores with heavy-wall shell-and-tube preheaters for demanding chemical and metallurgical loops.",
    highlights: [
      "316L / Duplex 2205 wetted metallurgy for sour gas and condensate duty",
      "Hinged inspection doors and CIP flushing ports minimize turnaround downtime",
      "Low pressure-drop flow channels preserve existing blower headroom",
    ],
  },
  {
    id: "bt-exp-950",
    model: "BT-EXP 950",
    name: "Back-Pressure Steam Expander Skid",
    category: "orc",
    categoryLabel: "Pressure Let-Down Recovery",
    tagline:
      "Replaces throttling valves across steam headers to harvest shaft power during pressure reduction.",
    image: "/images/hero-plant.jpg",
    imageAlt:
      "Boomtec BT-EXP 950 industrial steam expander and pressure recovery skid piping",
    capacityRange: "350 kW – 4.5 MW",
    tempRange: "180°C – 460°C",
    pressureRating: "1.0 – 4.0 MPa",
    efficiency: "78% isentropic",
    footprint: "4.9 × 2.3 × 2.4 m",
    standards: ["API 611", "GB/T 2612", "IECEx Zone 2"],
    description:
      "Drop-in parallel skid alongside existing PRV stations that converts wasted header pressure differentials directly into synchronous generator power.",
    highlights: [
      "Parallel PRV failover guarantees zero steam supply interruption",
      "Electro-hydraulic governor tracks downstream header setpoint within ±0.02 MPa",
      "Compact skid-mounted lube oil console reduces civil foundation scope",
    ],
  },
];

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
    image: "/images/orc-turbine-skid.jpg",
  },
  {
    id: "m2",
    name: "Lin Xue",
    role: "Rotating Machinery Lead",
    specialty: "Twin-Screw MVR Rotors",
    initials: "LX",
    image: "/images/steam-compressor-unit.jpg",
  },
  {
    id: "m3",
    name: "Chen Bo",
    role: "Pressure Vessel & Metallurgy",
    specialty: "ASME / GB150 Compliance",
    initials: "CB",
    image: "/images/heat-exchanger-module.jpg",
  },
  {
    id: "m4",
    name: "Sun Yan",
    role: "Controls & DCS Integration",
    specialty: "PLC Bypass & Telemetry",
    initials: "SY",
    image: "/images/hero-plant.jpg",
  },
];

export const NEWS_DISPATCHES: NewsItem[] = [
  {
    id: "news-1",
    date: "2026-11-18",
    day: "18",
    month: "NOV",
    tag: "Equipment",
    author: "Boomtec Engineering",
    title: "BT-MVR 1800 Achieves 10,000-Hour Continuous Run in Crystallizer Duty",
    excerpt:
      "Field telemetry from Jiangsu confirms sub-0.4 mm/s rotor vibration across 45%–100% seasonal evaporator turndown.",
    image: "/images/steam-compressor-unit.jpg",
  },
  {
    id: "news-2",
    date: "2026-10-04",
    day: "04",
    month: "OCT",
    tag: "Projects",
    author: "Field Commissioning",
    title: "Parallel PRV Steam Expander Commissioned Without Mill Boiler Shutdown",
    excerpt:
      "Hot-tap tie-ins enabled the Hebei metallurgy site to bring 2.6 MW of pressure-letdown recovery online during active shift production.",
    image: "/images/hero-plant.jpg",
  },
  {
    id: "news-3",
    date: "2026-08-27",
    day: "27",
    month: "AUG",
    tag: "Engineering",
    author: "Thermal Systems Lab",
    title: "Selecting Welded Plate vs Shell-and-Tube Trains Above 2.5 MPa",
    excerpt:
      "Practical design guidelines for balancing thermal approach temperature against particulate cleaning intervals.",
    image: "/images/heat-exchanger-module.jpg",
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
