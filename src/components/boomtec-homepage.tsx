"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  Cog,
  Headset,
  Phone,
  Play,
  Plus,
  Minus,
  Quote,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { useSite } from "@/components/site-provider";
import { BexonButton } from "@/components/bexon-button";
import {
  CHOOSE_FEATURES,
  ENGINEERING_TEAM,
  HOME_FAQS,
  INDUSTRIAL_REFERENCES,
  MACHINERY_CATALOG,
  NEWS_DISPATCHES,
  TESTIMONIALS,
  TRUST_PARTNER_BADGES,
} from "@/data/boomtec-data";

export function BoomtecHomepage() {
  const { isChinese, openAssessment } = useSite();
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string>(HOME_FAQS[0].id);

  const activeTestimonial = TESTIMONIALS[activeTestimonialIdx];

  const handlePrevTestimonial = () => {
    setActiveTestimonialIdx((prev) =>
      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const handleNextTestimonial = () => {
    setActiveTestimonialIdx((prev) =>
      prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
    );
  };

  const chooseIcon = (kind: (typeof CHOOSE_FEATURES)[number]["icon"]) => {
    switch (kind) {
      case "cog":
        return <Cog className="size-14 stroke-[1.5]" aria-hidden="true" />;
      case "award":
        return <Award className="size-14 stroke-[1.5]" aria-hidden="true" />;
      case "users":
        return <Users className="size-14 stroke-[1.5]" aria-hidden="true" />;
      case "headset":
        return <Headset className="size-14 stroke-[1.5]" aria-hidden="true" />;
    }
  };

  return (
    <div className="space-y-4 pb-8">
      {/* SECTION 1: HERO BANNER (.tj-banner-section-2 — boxed #d8e5e5, rounded-b-[12px]) */}
      <div className="px-2 sm:px-4">
        <section
          aria-labelledby="hero-heading"
          className="relative mx-auto max-w-[1400px] overflow-hidden rounded-b-[12px] bg-[#d8e5e5] px-5 pt-8 pb-12 sm:px-8 sm:pt-12 sm:pb-14 lg:px-14 lg:pt-16 lg:pb-16"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
            {/* Left Column: Content */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#1e8a8a]">
                <Sparkles className="size-4" aria-hidden="true" />
                <span>
                  {isChinese ? "认识 BOOMTEC 装备" : "GET TO KNOW US"}
                </span>
              </div>

              <h1
                id="hero-heading"
                className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-[#0c1e21] sm:text-5xl lg:text-[4rem] lg:leading-[1.08]"
              >
                {isChinese ? (
                  <>
                    专为真实工业工况研发的{" "}
                    <span className="text-[#1e8a8a]">工程路线。</span>
                  </>
                ) : (
                  <>
                    Engineering Routes Built on{" "}
                    <span className="inline-flex align-middle">
                      <Link
                        href="/equipment"
                        aria-label="Explore machinery lineup"
                        className="group relative inline-flex h-11 w-20 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-[#0c1e21] shadow-sm sm:h-12 sm:w-24"
                      >
                        <Image
                          src="/images/orc-turbine-skid.jpg"
                          alt=""
                          fill
                          sizes="96px"
                          className="object-cover opacity-75 transition-transform duration-300 group-hover:scale-110"
                        />
                        <span className="relative z-10 inline-flex size-7 items-center justify-center rounded-full bg-white text-[#1e8a8a]">
                          <Play className="size-3.5 fill-current" aria-hidden="true" />
                        </span>
                      </Link>
                    </span>{" "}
                    Trust &amp; Recovery.
                  </>
                )}
              </h1>

              <p className="mt-5 max-w-md text-base leading-relaxed text-[#364e52]">
                {isChinese
                  ? "精选中国工业应用公开参考案例，展示 Boomtec 如何将回收路线与热源、压力、工艺约束及运行目标精准匹配。"
                  : "Selected public references from Chinese industrial applications show how Boomtec matches the recovery route to heat source, pressure, process constraints and operating target."}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <BexonButton onClick={() => openAssessment()} variant="primary">
                  {isChinese ? "申请工程评估" : "Learn More"}
                </BexonButton>

                <a
                  href="tel:+862150804200"
                  className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#0c1e21] transition-colors hover:text-[#1e8a8a]"
                >
                  <span className="inline-flex size-10 items-center justify-center rounded-full border border-[#c9d1d1] bg-white text-[#1e8a8a]">
                    <Phone className="size-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono">+86 (021) 5080-4200</span>
                </a>
              </div>
            </div>

            {/* Right Column: White Quarter-Circle Backdrop + Hero Plant Image + Vertical Watermark */}
            <div className="relative lg:col-span-7">
              <div className="relative ml-auto flex items-end justify-end">
                {/* Signature Bexon White Quarter-Circle Curve */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 z-0 hidden h-[68%] w-[52%] rounded-tl-full rounded-bl-lg bg-white sm:block"
                />

                {/* Vertical Scrolling Brand Strip */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 left-6 z-10 hidden h-[85%] w-12 overflow-hidden sm:flex"
                >
                  <div className="animate-bexon-marquee-vertical gap-6 text-2xl font-extrabold tracking-widest text-[#1e8a8a]/20 uppercase [writing-mode:vertical-rl]">
                    <span>Boomtec</span>
                    <span>Boomtec</span>
                    <span>Boomtec</span>
                    <span>Boomtec</span>
                    <span>Boomtec</span>
                    <span>Boomtec</span>
                  </div>
                </div>

                {/* Main Machinery Photo */}
                <div className="relative z-10 aspect-[16/11] w-full overflow-hidden rounded-[12px] border-4 border-white bg-[#0c1e21] shadow-xl sm:w-[88%]">
                  <Image
                    src="/images/hero-plant.jpg"
                    alt="Boomtec industrial heat recovery piping network and machinery skid"
                    fill
                    priority
                    fetchPriority="high"
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0c1e21]/70 via-transparent to-transparent"
                  />

                  {/* Bottom Left Floating Identity Card */}
                  <div className="absolute bottom-4 left-4 rounded-xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur-xs">
                    <p className="text-sm font-bold text-[#0c1e21]">
                      BT-ORC &amp; MVR Skids
                    </p>
                    <p className="mt-0.5 font-mono text-xs font-medium text-[#1e8a8a]">
                      85°C – 650°C · 0.4 – 4.2 MPa
                    </p>
                  </div>

                  {/* Scroll Down Pill */}
                  <a
                    href="#choose"
                    aria-label="Scroll down to explore features"
                    className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-[#0c1e21]/90 px-4 py-2 text-xs font-semibold text-white backdrop-blur transition-colors hover:bg-[#1e8a8a]"
                  >
                    <span>Scroll Down</span>
                    <ArrowDown className="size-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* SECTION 2: TEAL CLIENT / STANDARDS STRIP (.tj-client-section-2 — #1e8a8a) */}
      <div className="px-2 sm:px-4">
        <section
          aria-label="Engineering Standards and Certifications"
          className="mx-auto max-w-[1400px] overflow-hidden rounded-[12px] bg-[#1e8a8a] px-6 py-7 text-white"
        >
          <div className="flex flex-wrap items-center justify-around gap-x-8 gap-y-4">
            {TRUST_PARTNER_BADGES.map((badge) => (
              <div
                key={badge}
                className="flex items-center gap-2 font-mono text-sm font-bold tracking-[0.14em] text-white/90 sm:text-base"
              >
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full bg-white/70"
                />
                <span>{badge}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* SECTION 3: CHOOSE THE BEST (.tj-choose-section — #ecf0f0 canvas, 4 white cards) */}
      <section
        id="choose"
        aria-labelledby="choose-heading"
        className="py-14 sm:py-20"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <span className="bexon-eyebrow">
                <Sparkles className="size-3.5 text-[#1e8a8a]" aria-hidden="true" />
                <span>{isChinese ? "核心优势" : "CHOOSE THE BEST"}</span>
              </span>
              <h2
                id="choose-heading"
                className="mt-4 text-3xl font-medium tracking-[-0.03em] text-[#0c1e21] sm:text-4xl lg:text-[3rem] lg:leading-[1.15]"
              >
                {isChinese ? (
                  <>
                    以工程专业赋能工业{" "}
                    <span className="text-[#1e8a8a]">余热回收。</span>
                  </>
                ) : (
                  <>
                    Empowering Plants with Recovery{" "}
                    <span className="text-[#1e8a8a]">Expertise.</span>
                  </>
                )}
              </h2>
            </div>

            <div className="max-w-md space-y-5">
              <p className="text-sm leading-relaxed text-[#364e52] sm:text-base">
                {isChinese
                  ? "Boomtec 将工艺热力学核算与高可靠性旋转机械制造结合，确保撬装机组在真实负荷波动下平稳运行。"
                  : "Our modular skids combine thermodynamic precision with rugged rotating hardware built to sustain output across shifting plant loads."}
              </p>
              <BexonButton onClick={() => openAssessment()} variant="primary">
                {isChinese ? "申请评估" : "Request a Call"}
              </BexonButton>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CHOOSE_FEATURES.map((feat) => (
              <article
                key={feat.id}
                className="group flex flex-col justify-between rounded-[10px] bg-white px-7 py-10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#1e8a8a] hover:text-white hover:shadow-lg"
              >
                <div>
                  <div className="mb-9 text-[#1e8a8a] transition-colors duration-300 group-hover:text-white">
                    {chooseIcon(feat.icon)}
                  </div>
                  <h3 className="text-xl font-semibold text-[#0c1e21] transition-colors duration-300 group-hover:text-white">
                    {isChinese ? feat.titleZh : feat.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#364e52] transition-colors duration-300 group-hover:text-white/90">
                    {feat.description}
                  </p>
                </div>

                <div className="mt-7">
                  <Link
                    href={feat.href}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0c1e21] transition-colors duration-300 group-hover:text-white"
                  >
                    <span>{isChinese ? "了解更多" : "Read More"}</span>
                    <span className="inline-flex size-7 items-center justify-center rounded-full bg-[#ecf0f0] text-[#0c1e21] transition-colors group-hover:bg-[#0c1e21] group-hover:text-white">
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: ABOUT / PROGRESS & MISSION-VISION (.tj-about-section-2 — boxed #d8e5e5) */}
      <div className="px-2 sm:px-4">
        <section
          aria-labelledby="about-home-heading"
          className="mx-auto max-w-[1400px] rounded-[12px] bg-[#d8e5e5] px-5 py-14 sm:px-8 sm:py-20 lg:px-14"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Image + Overlaid Progress Box */}
            <div className="relative lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-[#0c1e21] shadow-lg">
                <Image
                  src="/images/orc-turbine-skid.jpg"
                  alt="Boomtec modular ORC turbine skid assembly"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              {/* Floating White Progress Box (exact Bexon .progress-box) */}
              <div className="relative z-10 mx-4 -mt-16 rounded-[10px] bg-white p-6 shadow-xl sm:mx-8 sm:-mt-20 sm:p-7">
                <h3 className="text-lg font-semibold text-[#0c1e21]">
                  {isChinese ? "机组运行实测指标" : "Plant Recovery Progress"}
                </h3>
                <div className="mt-5 space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-sm font-medium text-[#0c1e21]">
                      <span>Thermal Approach Efficiency</span>
                      <span className="font-mono font-bold text-[#1e8a8a]">92%</span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#ecf0f0]">
                      <div className="h-full w-[92%] rounded-full bg-[#1e8a8a]" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-sm font-medium text-[#0c1e21]">
                      <span>Fleet Annual Availability</span>
                      <span className="font-mono font-bold text-[#1e8a8a]">98%</span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#ecf0f0]">
                      <div className="h-full w-[98%] rounded-full bg-[#1e8a8a]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content + Mission / Vision White Cards */}
            <div className="lg:col-span-6">
              <span className="bexon-eyebrow bg-white/70">
                <Sparkles className="size-3.5 text-[#1e8a8a]" aria-hidden="true" />
                <span>{isChinese ? "关于 BOOMTEC" : "GET TO KNOW US"}</span>
              </span>

              <h2
                id="about-home-heading"
                className="mt-4 text-3xl font-medium tracking-[-0.03em] text-[#0c1e21] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.15]"
              >
                {isChinese
                  ? "推动全球工业装置实现可持续、高可靠能源回收。"
                  : "Driving Efficiency and Reliability for Industrial Plants Worldwide."}
              </h2>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-[12px] bg-white p-6">
                  <h3 className="text-lg font-semibold text-[#0c1e21]">
                    {isChinese ? "工程使命" : "Our Mission"}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#364e52]">
                    Match every recovery route strictly to host plant heat source, ΔP limits, and operating uptime.
                  </p>
                  <ul className="mt-4 space-y-2 text-xs font-medium text-[#0c1e21]">
                    <li className="flex items-center gap-2">
                      <Check className="size-4 text-[#1e8a8a]" aria-hidden="true" />
                      <span>Zero Upstream Disruption</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="size-4 text-[#1e8a8a]" aria-hidden="true" />
                      <span>72-Hr Factory String Tests</span>
                    </li>
                  </ul>
                </div>

                <div className="rounded-[12px] bg-white p-6">
                  <h3 className="text-lg font-semibold text-[#0c1e21]">
                    {isChinese ? "技术愿景" : "Our Vision"}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#364e52]">
                    Standardize modular ORC, MVR, and hybrid exchanger skids for heavy industry decarbonization.
                  </p>
                  <ul className="mt-4 space-y-2 text-xs font-medium text-[#0c1e21]">
                    <li className="flex items-center gap-2">
                      <Check className="size-4 text-[#1e8a8a]" aria-hidden="true" />
                      <span>ASME &amp; GB150 Metallurgy</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="size-4 text-[#1e8a8a]" aria-hidden="true" />
                      <span>DCS / SCADA Ready Telemetry</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-7">
                <BexonButton href="/about" variant="primary">
                  {isChinese ? "了解更多" : "Learn More About Us"}
                </BexonButton>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* SECTION 5: OUR SOLUTIONS / MACHINERY LINEUP (.service-3 — stacked white hover-teal rows) */}
      <section
        aria-labelledby="solutions-heading"
        className="py-14 sm:py-20"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="bexon-eyebrow">
              <Sparkles className="size-3.5 text-[#1e8a8a]" aria-hidden="true" />
              <span>{isChinese ? "核心主机产品" : "OUR SOLUTIONS"}</span>
            </span>
            <h2
              id="solutions-heading"
              className="mt-4 text-3xl font-medium tracking-[-0.03em] text-[#0c1e21] sm:text-4xl lg:text-[3rem] lg:leading-[1.15]"
            >
              {isChinese ? (
                <>
                  为工业现场量身定制的{" "}
                  <span className="text-[#1e8a8a]">主机装备。</span>
                </>
              ) : (
                <>
                  Tailored Machinery Solutions for{" "}
                  <span className="text-[#1e8a8a]">Industrial Plants.</span>
                </>
              )}
            </h2>
          </div>

          <div className="mt-12 space-y-5">
            {MACHINERY_CATALOG.map((unit, idx) => (
              <article
                key={unit.id}
                className="group relative overflow-hidden rounded-[12px] bg-white px-6 py-7 transition-all duration-300 hover:bg-[#1e8a8a] sm:px-9 sm:py-9"
              >
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex items-start gap-5 lg:max-w-md">
                    <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-xl border border-[#c9d1d1] bg-[#ecf0f0] font-mono text-base font-bold text-[#1e8a8a] transition-colors group-hover:border-white/25 group-hover:bg-white/15 group-hover:text-white">
                      0{idx + 1}
                    </span>
                    <div>
                      <p className="font-mono text-xs font-semibold tracking-wider text-[#1e8a8a] transition-colors group-hover:text-white/85">
                        {unit.model} · {unit.categoryLabel}
                      </p>
                      <h3 className="mt-1 text-xl font-semibold text-[#0c1e21] transition-colors group-hover:text-white sm:text-2xl">
                        {unit.name}
                      </h3>
                    </div>
                  </div>

                  <p className="max-w-md text-sm leading-relaxed text-[#364e52] transition-colors group-hover:text-white/90">
                    {unit.tagline}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
                    <span className="rounded-full border border-[#c9d1d1] bg-[#ecf0f0] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#0c1e21] transition-colors group-hover:border-white/30 group-hover:bg-white/15 group-hover:text-white">
                      {unit.capacityRange}
                    </span>
                    <button
                      type="button"
                      onClick={() => openAssessment(unit.model)}
                      aria-label={`Assess ${unit.model}`}
                      className="inline-flex size-12 items-center justify-center rounded-full border border-[#c9d1d1] bg-white text-[#0c1e21] transition-all group-hover:rotate-45 group-hover:border-white group-hover:bg-[#0c1e21] group-hover:text-white"
                    >
                      <ArrowUpRight className="size-5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <BexonButton href="/equipment" variant="primary">
              {isChinese ? "查看全部设备参数" : "More Machinery"}
            </BexonButton>
          </div>
        </div>
      </section>

      {/* SECTION 6: PROUD PROJECTS / SELECTED APPLICATIONS (.tj-project-section-3 — boxed DARK #0c1e21) */}
      <div className="px-2 sm:px-4">
        <section
          aria-labelledby="projects-home-heading"
          className="mx-auto max-w-[1400px] overflow-hidden rounded-[12px] bg-[#0c1e21] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-14"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="bexon-eyebrow-dark">
                <Sparkles className="size-3.5 text-[#1e8a8a]" aria-hidden="true" />
                <span>
                  {isChinese ? "典型工程参考" : "SELECTED APPLICATIONS"}
                </span>
              </span>
              <h2
                id="projects-home-heading"
                className="mt-4 text-3xl font-medium tracking-[-0.03em] text-white sm:text-4xl lg:text-[3rem] lg:leading-[1.12]"
              >
                {isChinese ? (
                  <>
                    将您的厂区工况与{" "}
                    <span className="text-[#1e8a8a]">中国工业参考对比。</span>
                  </>
                ) : (
                  <>
                    Compare Plant Conditions with{" "}
                    <span className="text-[#1e8a8a]">China References.</span>
                  </>
                )}
              </h2>
            </div>

            <div className="flex flex-col items-start gap-4 lg:items-end">
              <p className="max-w-md text-sm leading-relaxed text-[#a9b8b8] lg:text-right">
                Drawn from Boomtec&apos;s public materials — illustrating how recovery routes match heat source, pressure, and process limits.
              </p>
              <BexonButton href="/projects" variant="primary">
                {isChinese ? "查看全部案例" : "Explore Projects"}
              </BexonButton>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIAL_REFERENCES.slice(0, 3).map((ref) => (
              <article
                key={ref.id}
                className="group flex flex-col overflow-hidden rounded-[12px] border border-[#313d3d] bg-[#18292c] transition-all duration-300 hover:-translate-y-1 hover:border-[#1e8a8a]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={ref.image}
                    alt={ref.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#18292c] via-transparent to-transparent"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-[#0c1e21]/85 px-3 py-1 font-mono text-xs font-semibold text-[#1e8a8a] backdrop-blur">
                    {ref.sector} · {ref.region}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {ref.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#a9b8b8]">
                      {ref.heatSource}
                    </p>
                    <p className="mt-2 font-mono text-xs text-[#1e8a8a]">
                      {ref.machineryRoute}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#313d3d] pt-4">
                    <span className="font-mono text-xs font-semibold text-white">
                      {ref.thermalRecovery}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        openAssessment(
                          "",
                          `Similar to ${ref.region} (${ref.sector}): ${ref.heatSource}`
                        )
                      }
                      aria-label={`Compare route for ${ref.title}`}
                      className="inline-flex size-10 items-center justify-center rounded-full border border-[#313d3d] bg-[#0c1e21] text-white transition-all group-hover:rotate-45 group-hover:border-[#1e8a8a] group-hover:bg-[#1e8a8a]"
                    >
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      {/* SECTION 7: CLIENT TESTIMONIALS (.tj-testimonial-section-3 — boxed #d8e5e5 with floating pill header) */}
      <div className="px-2 pt-6 sm:px-4">
        <section
          aria-labelledby="testimonial-heading"
          className="relative mx-auto max-w-[1400px] rounded-[12px] bg-[#d8e5e5] px-5 pt-12 pb-16 sm:px-8 lg:px-14"
        >
          {/* Floating Dashed Pill Title (exact Bexon .testimonial-wrapper-2 .sec-title) */}
          <div className="-mt-16 mb-10 flex justify-center">
            <h2
              id="testimonial-heading"
              className="rounded-full border border-dashed border-[#c9d1d1] bg-[#ecf0f0] px-7 py-2 text-center text-lg font-semibold text-[#0c1e21] sm:text-xl"
            >
              Our Clients Love <span className="text-[#1e8a8a]">Feedback</span>
            </h2>
          </div>

          <div className="mx-auto max-w-4xl">
            {/* Avatar / Engineer Selector Row */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              {TESTIMONIALS.map((item, idx) => {
                const active = idx === activeTestimonialIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTestimonialIdx(idx)}
                    aria-pressed={active}
                    className={`flex items-center gap-3 rounded-full border px-4 py-2 text-left transition-all ${
                      active
                        ? "border-[#1e8a8a] bg-[#0c1e21] text-white shadow-md"
                        : "border-[#c9d1d1] bg-white text-[#0c1e21] hover:border-[#1e8a8a]"
                    }`}
                  >
                    <span
                      className={`inline-flex size-9 items-center justify-center rounded-full font-mono text-xs font-bold ${
                        active
                          ? "bg-[#1e8a8a] text-white"
                          : "bg-[#d8e5e5] text-[#0c1e21]"
                      }`}
                    >
                      {item.initials}
                    </span>
                    <span className="hidden sm:block">
                      <span className="block text-xs font-bold leading-tight">
                        {item.name}
                      </span>
                      <span
                        className={`block text-[11px] ${
                          active ? "text-[#a9b8b8]" : "text-[#67787a]"
                        }`}
                      >
                        {item.role}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Quote Card */}
            <div className="mt-8 rounded-[12px] bg-white p-7 shadow-sm sm:p-10">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-1 text-[#1e8a8a]" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star
                      key={star}
                      className="size-4 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <Quote className="size-8 text-[#d8e5e5]" aria-hidden="true" />
              </div>

              <blockquote className="mt-5 text-lg leading-relaxed font-medium text-[#0c1e21] sm:text-xl">
                &ldquo;{activeTestimonial.quote}&rdquo;
              </blockquote>

              <div className="mt-7 flex items-center justify-between gap-4 border-t border-[#ecf0f0] pt-5">
                <div>
                  <p className="text-base font-bold text-[#0c1e21]">
                    {activeTestimonial.name}
                  </p>
                  <p className="text-xs text-[#67787a]">
                    {activeTestimonial.role} · {activeTestimonial.plant}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrevTestimonial}
                    aria-label="Previous testimonial"
                    className="inline-flex size-10 items-center justify-center rounded-full border border-[#c9d1d1] text-[#0c1e21] transition-colors hover:border-[#1e8a8a] hover:bg-[#1e8a8a] hover:text-white"
                  >
                    <ArrowLeft className="size-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextTestimonial}
                    aria-label="Next testimonial"
                    className="inline-flex size-10 items-center justify-center rounded-full border border-[#c9d1d1] text-[#0c1e21] transition-colors hover:border-[#1e8a8a] hover:bg-[#1e8a8a] hover:text-white"
                  >
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* SECTION 8: OUTLINED TEAL MARQUEE BAND (.tj-marquee-section — #1e8a8a) */}
      <div className="px-2 sm:px-4">
        <section
          aria-label="Core engineering capabilities marquee"
          className="mx-auto max-w-[1400px] overflow-hidden rounded-[12px] bg-[#1e8a8a] py-6 sm:py-8"
        >
          <div className="animate-bexon-marquee items-center gap-10">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-10 pr-10">
                <span className="bexon-stroke-text text-5xl font-bold tracking-tight uppercase sm:text-7xl lg:text-8xl">
                  Recovery
                </span>
                <Sparkles className="size-10 text-white/80" aria-hidden="true" />
                <span className="bexon-stroke-text text-5xl font-bold tracking-tight uppercase sm:text-7xl lg:text-8xl">
                  Precision
                </span>
                <Sparkles className="size-10 text-white/80" aria-hidden="true" />
                <span className="bexon-stroke-text text-5xl font-bold tracking-tight uppercase sm:text-7xl lg:text-8xl">
                  Machinery
                </span>
                <Sparkles className="size-10 text-white/80" aria-hidden="true" />
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* SECTION 9: MEET OUR TEAM (.tj-team-section-2 — #ecf0f0 canvas, 4 cards) */}
      <section aria-labelledby="team-heading" className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="bexon-eyebrow">
                <Sparkles className="size-3.5 text-[#1e8a8a]" aria-hidden="true" />
                <span>{isChinese ? "核心工程团队" : "MEET OUR TEAM"}</span>
              </span>
              <h2
                id="team-heading"
                className="mt-4 text-3xl font-medium tracking-[-0.03em] text-[#0c1e21] sm:text-4xl lg:text-[3rem] lg:leading-[1.15]"
              >
                {isChinese ? (
                  <>
                    Boomtec 背后的{" "}
                    <span className="text-[#1e8a8a]">工程专家。</span>
                  </>
                ) : (
                  <>
                    Engineering Minds Behind{" "}
                    <span className="text-[#1e8a8a]">Boomtec.</span>
                  </>
                )}
              </h2>
            </div>

            <BexonButton href="/about" variant="primary">
              {isChinese ? "了解更多团队" : "More Engineers"}
            </BexonButton>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ENGINEERING_TEAM.map((member) => (
              <article
                key={member.id}
                className="group overflow-hidden rounded-[12px] bg-white p-3 transition-shadow hover:shadow-lg"
              >
                <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-[10px] bg-[#0c1e21]">
                  <Image
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0c1e21]/90 via-[#0c1e21]/20 to-transparent"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#1e8a8a] px-3 py-1 font-mono text-[11px] font-semibold text-white">
                    {member.specialty}
                  </span>
                  <div className="absolute inset-x-4 bottom-4 flex items-center justify-between">
                    <span className="inline-flex size-10 items-center justify-center rounded-full bg-white font-mono text-xs font-bold text-[#0c1e21]">
                      {member.initials}
                    </span>
                    <Link
                      href="/contact"
                      aria-label={`Contact ${member.name}`}
                      className="inline-flex size-9 items-center justify-center rounded-full bg-[#0c1e21]/85 text-white transition-colors group-hover:bg-[#1e8a8a]"
                    >
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="px-2 pt-4 pb-2">
                  <h3 className="text-lg font-semibold text-[#0c1e21]">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-[#67787a]">{member.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: READ BLOGS / DISPATCHES (.tj-blog-section-3 — boxed #d8e5e5) */}
      <div className="px-2 sm:px-4">
        <section
          aria-labelledby="blog-heading"
          className="mx-auto max-w-[1400px] rounded-[12px] bg-[#d8e5e5] px-5 py-16 sm:px-8 sm:py-20 lg:px-14"
        >
          <div className="mx-auto max-w-xl text-center">
            <span className="bexon-eyebrow bg-white/75">
              <Sparkles className="size-3.5 text-[#1e8a8a]" aria-hidden="true" />
              <span>{isChinese ? "阅读技术简报" : "READ DISPATCHES"}</span>
            </span>
            <h2
              id="blog-heading"
              className="mt-4 text-3xl font-medium tracking-[-0.03em] text-[#0c1e21] sm:text-4xl lg:text-[3rem] lg:leading-[1.15]"
            >
              {isChinese ? (
                <>
                  工程策略与 <span className="text-[#1e8a8a]">现场洞察。</span>
                </>
              ) : (
                <>
                  Strategies and{" "}
                  <span className="text-[#1e8a8a]">Field Insights.</span>
                </>
              )}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {NEWS_DISPATCHES.map((post) => (
              <article
                key={post.id}
                className="group flex flex-col overflow-hidden rounded-[12px] bg-white transition-shadow hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c1e21]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#0c1e21]/25"
                  />
                  {/* Bexon Date Badge */}
                  <div className="absolute top-4 left-4 rounded-lg bg-[#1e8a8a] px-3 py-1.5 text-center text-white shadow">
                    <span className="block font-mono text-lg font-extrabold leading-none">
                      {post.day}
                    </span>
                    <span className="mt-0.5 block font-mono text-[10px] font-semibold tracking-wider">
                      {post.month}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-3 text-xs text-[#67787a]">
                      <span className="rounded bg-[#ecf0f0] px-2.5 py-0.5 font-semibold text-[#1e8a8a]">
                        {post.tag}
                      </span>
                      <span>By {post.author}</span>
                    </div>
                    <h3 className="mt-3 text-xl font-semibold leading-snug text-[#0c1e21] transition-colors group-hover:text-[#1e8a8a]">
                      {post.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#364e52]">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 pt-3">
                    <Link
                      href="/news"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0c1e21] hover:text-[#1e8a8a]"
                    >
                      <span>{isChinese ? "阅读全文" : "Read More"}</span>
                      <span className="inline-flex size-7 items-center justify-center rounded-full bg-[#ecf0f0] text-[#0c1e21]">
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      {/* SECTION 11: FAQ SECTION (.tj-faq-section — #ecf0f0 canvas, image + accordion) */}
      <section aria-labelledby="faq-heading" className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Left Image with Need Help Overlay */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-[12px] bg-[#0c1e21] shadow-md">
                <Image
                  src="/images/heat-exchanger-module.jpg"
                  alt="Boomtec industrial heat exchanger recovery module"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0c1e21]/90 via-[#0c1e21]/30 to-[#0c1e21]/30"
                />

                <div className="absolute inset-x-6 top-7">
                  <h2
                    id="faq-heading"
                    className="text-3xl font-semibold text-white sm:text-4xl"
                  >
                    {isChinese ? "需要工程支持？从这里开始" : "Need Help? Start Here..."}
                  </h2>
                </div>

                <div className="absolute inset-x-6 bottom-6 rounded-[10px] bg-white/95 p-5 backdrop-blur">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1e8a8a]">
                    {isChinese ? "工程专线咨询" : "Free Engineering Check?"}
                  </p>
                  <p className="mt-1 font-mono text-lg font-bold text-[#0c1e21]">
                    +86 (021) 5080-4200
                  </p>
                  <div className="mt-4">
                    <BexonButton onClick={() => openAssessment()} variant="primary">
                      {isChinese ? "立即咨询" : "Get Started"}
                    </BexonButton>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Accordion Questions */}
            <div className="space-y-4 lg:col-span-7">
              {HOME_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={`rounded-[10px] border transition-colors ${
                      isOpen
                        ? "border-[#1e8a8a] bg-white shadow-xs"
                        : "border-[#c9d1d1] bg-white"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                      className="flex min-h-[4.25rem] w-full items-center justify-between gap-4 px-6 py-4 text-left text-base font-semibold text-[#0c1e21] sm:text-lg"
                    >
                      <span>{faq.question}</span>
                      <span
                        aria-hidden="true"
                        className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                          isOpen
                            ? "bg-[#1e8a8a] text-white"
                            : "bg-[#ecf0f0] text-[#0c1e21]"
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="size-4" />
                        ) : (
                          <Plus className="size-4" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#ecf0f0] px-6 pt-3 pb-5 text-sm leading-relaxed text-[#364e52] sm:text-base">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
