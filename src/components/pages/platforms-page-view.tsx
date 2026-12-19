import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Box,
  Check,
  ChevronRight,
  Home,
  ShieldCheck,
} from "lucide-react";
import { BexonButton } from "@/components/bexon-button";
import { CtaBannerSection } from "@/components/sections/cta-banner-section";
import { ENGINEERING_PLATFORMS } from "@/data/boomtec-data";

const THREE_PLATFORMS = [
  {
    step: "01",
    label: "ORC Platform",
    title: "Split-Type Axial ORC",
    description:
      "A separate axial-flow ORC configuration for larger heat-source flows, including geothermal water, process heat and hot-water applications.",
    image: "/images/case-geothermal-plant.jpg",
    imageAlt:
      "High-altitude split-type axial-flow geothermal ORC power station",
    ctaLabel: "Explore ORC systems",
    href: "/products/reaction-axial-flow-orc-turbine",
    highlights: [
      "Multi-stage reaction axial-flow (2–10 MW, >90% internal efficiency)",
      "Large-flow geothermal & flash hot-water duty (up to 1,500 t/h)",
      "Split-type layout tuned for seasonal & ambient off-design stability",
    ],
  },
  {
    step: "02",
    label: "Steam Platform",
    title: "Complex Steam Recovery",
    description:
      "Industrial Saturated-Steam Turbines for flash, wet, negative-pressure, ash-bearing and corrosive process-steam conditions.",
    image: "/images/case-petrochem-station.jpg",
    imageAlt:
      "Industrial petrochemical saturated and flash steam turbine recovery station",
    ctaLabel: "Explore steam turbines",
    href: "/products/saturated-back-pressure-steam-turbine",
    highlights: [
      "Sub-atmospheric negative-pressure inlet down to 80 kPa(A)",
      "High-humidity (17%) water-erosion protection & drainage design",
      "Up to 20 MW / 150 t/h with axial-exhaust & dual-drive options",
    ],
  },
  {
    step: "03",
    label: "Gas Platform",
    title: "Process-Gas Expansion",
    description:
      "Pressure-energy recovery assessment for natural gas, process gas and CO₂ where medium properties, preheating and pressure control define the route.",
    image: "/images/natural-gas-expander.jpg",
    imageAlt:
      "Explosion-proof magnetic-bearing natural gas and process-gas turbo-expander skid",
    ctaLabel: "Explore pressure recovery",
    href: "/products/magnetic-bearing-natural-gas-turbine",
    highlights: [
      "Full-unit Ex db eb IIB T4 Gb magnetic-bearing natural gas (33,000 rpm)",
      "Preheating, ΔP control & hydrate prevention across expansion",
      "Covers natural gas, Rectisol CO₂ (90% eff.), H₂, NH₃ & TRT",
    ],
  },
] as const;

const PLATFORM_MATRIX_ROWS = [
  {
    platform: "ORC Platform",
    route: "Split-Type Axial ORC",
    media: "Geothermal brine, hot water, flash liquid, thermal oil",
    priorities: "Working-fluid matching, condensing ambient swing, flow split",
    envelope: "2 – 10 MW · 108°C – 184°C · >90% internal eff.",
    caseTitle: "Naqu Tibet Geothermal (3,550 kW)",
    caseHref: "/case-studies/naqu-tibet-geothermal-orc-station",
  },
  {
    platform: "Steam Platform",
    route: "Complex Steam Recovery",
    media: "Flash, wet, negative-pressure, ash-bearing & corrosive steam",
    priorities: "Exhaust moisture, erosion hardening, vacuum sealing, back pressure",
    envelope: "0.7 – 20 MW · 80 kPa(A) – 9.4 MPa · up to 150 t/h",
    caseTitle: "Qianxi Vacuum-Flash (1,800 kW)",
    caseHref: "/case-studies/qianxi-coal-chemical-negative-pressure-steam",
  },
  {
    platform: "Gas Platform",
    route: "Process-Gas Expansion",
    media: "Pipeline natural gas, Rectisol CO₂, H₂, NH₃, blast furnace gas",
    priorities: "Medium properties, preheating, hydrate control, Ex-proof safety",
    envelope: "360 kW – 10 MW · up to 33,000 rpm · Ex IIB T4 Gb",
    caseTitle: "Sinopec Southwest NG (400 kW)",
    caseHref: "/case-studies/sinopec-southwest-natural-gas-expander",
  },
] as const;

export function PlatformsPageView() {
  return (
    <div className="bg-[#ecf0f0]">
      {/* Dark-Teal Full-Width Subpage Hero Banner */}
      <section
        aria-labelledby="platforms-banner-heading"
        className="relative flex min-h-[15rem] w-full items-center justify-center overflow-hidden bg-[#0c1e21] px-4 py-12 text-center text-white sm:min-h-[18rem]"
      >
        <Image
          src="/images/special-co2-turbine.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1e8a8a]/50 via-[#0c1e21]/82 to-[#0c1e21]/92"
        />

        <div className="relative z-10 flex max-w-3xl flex-col items-center">
          <h1
            id="platforms-banner-heading"
            className="text-3xl font-semibold tracking-tight text-white sm:text-5xl"
          >
            Engineering Platforms
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#d8e5e5] sm:text-base">
            Three engineering platforms for conditions that need more than a
            standard package.
          </p>

          <nav aria-label="Breadcrumb" className="mt-4">
            <ol className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0c1e21]/65 px-4 py-1.5 text-xs text-white/85 backdrop-blur-md">
              <li>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 text-[#1e8a8a] hover:text-white"
                >
                  <Home className="size-3.5" aria-hidden="true" />
                  <span className="text-white/85">Home</span>
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5 text-white/45" />
              </li>
              <li aria-current="page" className="font-semibold text-white">
                Platforms
              </li>
            </ol>
          </nav>
        </div>
      </section>

      {/* Three Engineering Platforms Showcase */}
      <section
        id="routes"
        aria-labelledby="three-platforms-heading"
        className="bg-[#ecf0f0] py-16 sm:py-20"
      >
        <div className="site-container">
          <div className="max-w-3xl">
            <span className="bexon-eyebrow bg-white/80">
              <Box
                className="size-3.5 fill-[#1e8a8a]/20 text-[#1e8a8a]"
                aria-hidden="true"
              />
              <span>TECHNICAL ROUTES</span>
            </span>
            <h2
              id="three-platforms-heading"
              className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#0c1e21] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
            >
              Three engineering platforms for conditions that need{" "}
              <span className="text-[#1e8a8a]">
                more than a standard package.
              </span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#364e52]">
              These platforms describe technical routes and review priorities.
              Equipment scope, output and performance boundary remain
              project-specific.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-3">
            {THREE_PLATFORMS.map((platform) => (
              <article
                key={platform.step}
                className="group flex flex-col overflow-hidden rounded-[14px] border border-[#c9d1d1] bg-white shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-[#1e8a8a] hover:shadow-xl"
              >
                <Link
                  href={platform.href}
                  aria-label={platform.ctaLabel}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c1e21]"
                >
                  <Image
                    src={platform.image}
                    alt={platform.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0c1e21]/75 via-[#0c1e21]/15 to-transparent"
                  />
                  <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                    <span className="rounded-md bg-[#0c1e21]/85 px-2.5 py-1 font-mono text-xs font-bold text-[#7be0e0] backdrop-blur-sm">
                      {platform.step}
                    </span>
                    <span className="rounded-full border border-white/25 bg-white/92 px-3 py-1 text-xs font-semibold text-[#0c1e21] backdrop-blur-sm">
                      {platform.label}
                    </span>
                  </div>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight text-[#0c1e21]">
                      <Link
                        href={platform.href}
                        className="transition-colors hover:text-[#1e8a8a]"
                      >
                        {platform.title}
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#364e52]">
                      {platform.description}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-[#ecf0f0] pt-5">
                      {platform.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#364e52] sm:text-[13px]"
                        >
                          <span className="mt-0.5 inline-flex size-4.5 shrink-0 items-center justify-center rounded-full bg-[#d8e5e5] text-[#1e8a8a]">
                            <Check className="size-3" aria-hidden="true" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-2">
                    <BexonButton
                      href={platform.href}
                      variant="primary"
                      className="w-full"
                    >
                      {platform.ctaLabel}
                    </BexonButton>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Review Priorities & Reference Matrix */}
      <section
        aria-labelledby="platform-matrix-heading"
        className="border-y border-[#c9d1d1]/70 bg-white py-16 sm:py-20"
      >
        <div className="site-container">
          <div className="max-w-2xl">
            <span className="bexon-eyebrow bg-[#ecf0f0]/80">
              <Box
                className="size-3.5 fill-[#1e8a8a]/20 text-[#1e8a8a]"
                aria-hidden="true"
              />
              <span>ROUTE REVIEW PRIORITIES</span>
            </span>
            <h2
              id="platform-matrix-heading"
              className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#0c1e21] sm:text-4xl"
            >
              Side-by-Side Technical{" "}
              <span className="text-[#1e8a8a]">Route Comparison.</span>
            </h2>
          </div>

          <div className="mt-8 overflow-x-auto rounded-[12px] border border-[#c9d1d1] bg-white shadow-2xs">
            <table className="w-full min-w-[54rem] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#0c1e21] font-mono text-xs uppercase tracking-wider text-white">
                  <th
                    scope="col"
                    className="sticky left-0 z-10 bg-[#0c1e21] px-5 py-4 font-semibold"
                  >
                    Platform
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Target Media
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Key Review Priorities
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Typical Envelope
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Reference Case
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ecf0f0]">
                {PLATFORM_MATRIX_ROWS.map((row) => (
                  <tr
                    key={row.platform}
                    className="group transition-colors hover:bg-[#d8e5e5]/25"
                  >
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-white px-5 py-4 transition-colors group-hover:bg-[#f2f7f7]"
                    >
                      <span className="block font-mono text-xs font-bold text-[#1e8a8a]">
                        {row.platform}
                      </span>
                      <span className="mt-0.5 block font-semibold text-[#0c1e21]">
                        {row.route}
                      </span>
                    </th>
                    <td className="px-5 py-4 text-[#364e52]">{row.media}</td>
                    <td className="px-5 py-4 text-[#364e52]">
                      {row.priorities}
                    </td>
                    <td className="px-5 py-4 font-mono text-xs font-semibold text-[#0c1e21]">
                      {row.envelope}
                    </td>
                    <td className="px-5 py-4">
                      <Link
                        href={row.caseHref}
                        className="inline-flex items-center gap-1 font-semibold text-[#1e8a8a] hover:text-[#0c1e21] hover:underline"
                      >
                        <span>{row.caseTitle}</span>
                        <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 flex items-center gap-2.5 text-xs text-[#364e52]">
            <ShieldCheck
              className="size-4 shrink-0 text-[#1e8a8a]"
              aria-hidden="true"
            />
            <span>
              These platforms describe technical routes and review priorities.
              Final equipment scope, output, metallurgy, and performance
              boundary remain strictly project-specific.
            </span>
          </div>
        </div>
      </section>

      {/* Four-Stage Engineering Review Workflow */}
      <section
        aria-labelledby="engineering-workflow-heading"
        className="relative overflow-hidden bg-[#d8e5e5] py-16 sm:py-20"
      >
        <div className="site-container relative z-10">
          <div className="max-w-2xl">
            <span className="bexon-eyebrow bg-white/80">
              <Box
                className="size-3.5 fill-[#1e8a8a]/20 text-[#1e8a8a]"
                aria-hidden="true"
              />
              <span>ENGINEERING WORKFLOW</span>
            </span>
            <h2
              id="engineering-workflow-heading"
              className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#0c1e21] sm:text-4xl"
            >
              From Boundary Audit to{" "}
              <span className="text-[#1e8a8a]">DCS Handoff.</span>
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {ENGINEERING_PLATFORMS.map((stage) => (
              <article
                key={stage.step}
                className="group flex flex-col justify-between rounded-[12px] border border-[#c9d1d1] bg-white p-6 shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1e8a8a] hover:shadow-md sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-[#d8e5e5] px-2.5 py-1 font-mono text-xs font-bold tracking-wider text-[#1e8a8a]">
                      {stage.code}
                    </span>
                    <span className="font-mono text-3xl font-bold text-[#c9d1d1] transition-colors group-hover:text-[#1e8a8a]/40">
                      {stage.step}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-[#0c1e21]">
                    {stage.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#1e8a8a]">
                    {stage.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#364e52]">
                    {stage.summary}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-[#ecf0f0] pt-4">
                  {stage.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-[#0c1e21]"
                    >
                      <Check
                        className="size-4 shrink-0 text-[#1e8a8a]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Standalone Reference-Matched Teal CTA Banner */}
      <CtaBannerSection
        titleLine1="Need a Custom"
        titleLine2="Platform Review?"
        buttonLabel="Start Route Audit"
      />
    </div>
  );
}
