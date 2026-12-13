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
  tag: "Equipment" | "Projects" | "Engineering" | "Telemetry";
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
    tag: "Equipment",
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
    tag: "Projects",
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
    tag: "Projects",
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
