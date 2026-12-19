import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Activity,
  ArrowUpRight,
  Box,
  ChevronRight,
  Cpu,
  Home,
  Layers,
  ShieldCheck,
  Sliders,
  Wrench,
  Zap,
} from "lucide-react";
import { MachineryCatalog } from "@/components/machinery-catalog";
import { BexonButton } from "@/components/bexon-button";
import { AssessmentBexonButton } from "@/components/assessment-trigger";
import {
  APPLICATION_FIELDS,
  BROCHURE_CREDENTIALS,
  DELIVERY_SYSTEMS,
  MACHINERY_CATALOG,
} from "@/data/boomtec-data";

const DELIVERY_ICONS = [Cpu, Zap, Layers, Sliders, Wrench, Activity];

export function ProductsPageView() {
  return (
    <div className="bg-[#ecf0f0]">
      {/* Dark-Teal Full-Width Hero Banner with Frosted Transparent Credentials Bar */}
      <section
        aria-labelledby="products-banner-heading"
        className="relative flex min-h-[19rem] w-full flex-col items-center justify-center overflow-hidden bg-[#0c1e21] px-4 py-14 text-center text-white sm:py-16"
      >
        <Image
          src="/images/hero-plant.jpg"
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

        <div className="site-container relative z-10 flex flex-col items-center">
          <div className="flex max-w-3xl flex-col items-center">
            <h1
              id="products-banner-heading"
              className="text-3xl font-semibold tracking-tight text-white sm:text-5xl"
            >
              Our Products
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#d8e5e5] sm:text-base">
              Complete industrial power systems from magnetic-bearing ORC and
              saturated steam turbines to natural gas expanders, mag-lev chillers,
              and gas turbines.
            </p>

            <nav aria-label="Breadcrumb" className="mt-5">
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
                  Products
                </li>
              </ol>
            </nav>
          </div>

          {/* Transparent Frosted-Glass Credentials Bar */}
          <div
            aria-label="Boomtec manufacturing credentials"
            className="mt-10 grid w-full grid-cols-1 divide-y divide-white/10 overflow-hidden rounded-[14px] border border-white/15 bg-white/[0.08] text-left shadow-xl backdrop-blur-xl sm:mt-12 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0"
          >
            {BROCHURE_CREDENTIALS.map((item) => (
              <div
                key={item.label}
                className="px-6 py-6 transition-colors hover:bg-white/[0.06] sm:px-7"
              >
                <p className="font-mono text-3xl font-bold tracking-tight text-[#7be0e0]">
                  {item.value}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-white">
                  {item.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#d8e5e5]/85">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Search & Filterable Product Catalog */}
      <MachineryCatalog />

      {/* 8 Industrial Application Fields (Brochure P11) */}
      <section
        aria-labelledby="application-fields-heading"
        className="border-y border-[#c9d1d1]/70 bg-white py-16 sm:py-20"
      >
        <div className="site-container">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="bexon-eyebrow bg-[#ecf0f0]/80">
                <Box
                  className="size-3.5 fill-[#1e8a8a]/20 text-[#1e8a8a]"
                  aria-hidden="true"
                />
                <span>APPLICATION FIELDS</span>
              </span>
              <h2
                id="application-fields-heading"
                className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#0c1e21] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
              >
                Engineered Across{" "}
                <span className="text-[#1e8a8a]">Eight Industrial Sectors.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#364e52]">
              Every sector carries verified delivery records. Select any field
              below to jump directly to its matched product family.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {APPLICATION_FIELDS.map((field) => (
              <article
                key={field.code}
                className="group flex flex-col justify-between rounded-[12px] border border-[#c9d1d1] bg-[#ecf0f0]/45 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1e8a8a] hover:bg-white hover:shadow-md"
              >
                <div>
                  <span className="inline-flex size-9 items-center justify-center rounded-[8px] bg-[#d8e5e5] font-mono text-xs font-bold text-[#1e8a8a] transition-colors group-hover:bg-[#1e8a8a] group-hover:text-white">
                    {field.code}
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-[#0c1e21]">
                    {field.title}
                  </h3>
                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#364e52]">
                    {field.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#1e8a8a]"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/products/${field.productSlug}`}
                  className="mt-5 inline-flex items-center justify-between gap-2 border-t border-[#c9d1d1]/70 pt-3.5 text-xs font-semibold text-[#0c1e21] transition-colors group-hover:text-[#1e8a8a]"
                >
                  <span>{field.matchedLabel}</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6-System Complete Delivery (Brochure P04) */}
      <section
        aria-labelledby="delivery-systems-heading"
        className="relative overflow-hidden bg-[#d8e5e5] py-16 sm:py-20"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 400 400"
          fill="none"
          className="pointer-events-none absolute -top-8 -right-8 size-72 opacity-20"
        >
          {[0, 20, 40, 60, 80, 100].map((offset) => (
            <path
              key={offset}
              d={`M${offset} 0 C ${offset} 180, ${180 + offset * 0.4} 280, 0 ${340 - offset}`}
              stroke="#1e8a8a"
              strokeWidth="1"
            />
          ))}
        </svg>

        <div className="site-container relative z-10">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="bexon-eyebrow bg-white/80">
                <Box
                  className="size-3.5 fill-[#1e8a8a]/20 text-[#1e8a8a]"
                  aria-hidden="true"
                />
                <span>COMPLETE DELIVERY</span>
              </span>
              <h2
                id="delivery-systems-heading"
                className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#0c1e21] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
              >
                Six Unified Systems from{" "}
                <span className="text-[#1e8a8a]">Main Unit to O&amp;M.</span>
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#364e52]">
                Unified interfaces and turnkey delivery reduce owner interface
                coordination costs from core rotating products through grid
                connection, commissioning, and lifecycle operation.
              </p>
            </div>

            <div className="inline-flex shrink-0 items-center gap-3 rounded-[12px] border border-[#1e8a8a]/25 bg-white/85 px-5 py-3.5 backdrop-blur-sm">
              <span className="font-mono text-2xl font-bold text-[#1e8a8a]">
                ≥300 MW
              </span>
              <span className="text-xs font-medium leading-tight text-[#364e52]">
                Cumulative
                <br />
                Delivered Capacity
              </span>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DELIVERY_SYSTEMS.map((sys, idx) => {
              const Icon = DELIVERY_ICONS[idx] ?? Box;
              return (
                <div
                  key={sys.step}
                  className="group rounded-[12px] border border-[#c9d1d1]/80 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1e8a8a] hover:shadow-md sm:p-7"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex size-12 items-center justify-center rounded-[10px] bg-[#d8e5e5] text-[#1e8a8a] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#1e8a8a] group-hover:text-white">
                      <Icon className="size-5.5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-bold tracking-widest text-[#67787a]">
                      {sys.step}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-[#0c1e21]">
                    {sys.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#364e52]">
                    {sys.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Master Operating Envelope Matrix with Sticky First Column */}
      <section
        aria-labelledby="envelope-matrix-heading"
        className="bg-[#ecf0f0] py-16 sm:py-20"
      >
        <div className="site-container">
          <div className="max-w-2xl">
            <span className="bexon-eyebrow bg-white/80">
              <Box
                className="size-3.5 fill-[#1e8a8a]/20 text-[#1e8a8a]"
                aria-hidden="true"
              />
              <span>OPERATING ENVELOPE MATRIX</span>
            </span>
            <h2
              id="envelope-matrix-heading"
              className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#0c1e21] sm:text-4xl"
            >
              Side-by-Side Technical{" "}
              <span className="text-[#1e8a8a]">Comparison.</span>
            </h2>
          </div>

          <div className="mt-8 overflow-x-auto rounded-[12px] border border-[#c9d1d1] bg-white shadow-2xs">
            <table className="w-full min-w-[56rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#c9d1d1] bg-[#0c1e21] font-mono text-xs uppercase tracking-wider text-white">
                  <th
                    scope="col"
                    className="sticky left-0 z-10 bg-[#0c1e21] px-5 py-4 font-semibold"
                  >
                    Model Series
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Family
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Capacity
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Thermal / Duty
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Pressure / Grid
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Performance
                  </th>
                  <th scope="col" className="px-5 py-4 text-right font-semibold">
                    Specs
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ecf0f0]">
                {MACHINERY_CATALOG.map((unit) => (
                  <tr
                    key={unit.id}
                    className="group transition-colors hover:bg-[#d8e5e5]/30"
                  >
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-white px-5 py-4 font-mono text-xs font-bold text-[#1e8a8a] transition-colors group-hover:bg-[#eff4f4] sm:text-sm"
                    >
                      <Link
                        href={`/products/${unit.slug}`}
                        className="hover:underline"
                      >
                        {unit.model}
                      </Link>
                    </th>
                    <td className="px-5 py-4">
                      <span className="inline-flex rounded-full bg-[#ecf0f0] px-2.5 py-0.5 text-xs font-semibold text-[#0c1e21]">
                        {unit.categoryLabel}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-mono text-xs font-semibold text-[#0c1e21] sm:text-sm">
                      {unit.capacityRange}
                    </td>
                    <td className="px-5 py-4 font-mono text-xs text-[#364e52] sm:text-sm">
                      {unit.tempRange}
                    </td>
                    <td className="px-5 py-4 font-mono text-xs text-[#364e52] sm:text-sm">
                      {unit.pressureRating}
                    </td>
                    <td className="px-5 py-4 font-mono text-xs font-semibold text-[#1e8a8a]">
                      {unit.efficiency}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Link
                        href={`/products/${unit.slug}`}
                        className="inline-flex items-center gap-1 font-semibold text-[#0c1e21] hover:text-[#1e8a8a]"
                      >
                        <span>Details</span>
                        <ArrowUpRight className="size-4" aria-hidden="true" />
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
              All products are backed by Boomtec&apos;s Xi&apos;an R&amp;D &amp;
              production base (ERP, PLM, PMS, SRM, OA &amp; MES digital
              traceability) with custom media-matched metallurgy and full
              explosion-proof options.
            </span>
          </div>
        </div>
      </section>

      {/* Dark Engineering Consultation CTA Banner */}
      <section className="pb-20 pt-2">
        <div className="site-container">
          <div className="relative overflow-hidden rounded-[16px] bg-[#0c1e21] px-6 py-12 text-white sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -bottom-24 size-80 rounded-full bg-[#1e8a8a]/25 blur-[90px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -left-24 size-64 rounded-full bg-[#1e8a8a]/15 blur-[80px]"
            />

            <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-[#7be0e0]">
                  CUSTOM ROUTE SELECTION
                </span>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Need Sizing Based on Your Heat Source &amp; Pressure Data?
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#a9b8b8]">
                  Share your medium, inlet/outlet pressure, temperature, and
                  flow rate. Boomtec process engineers will match a verified
                  turbine, compressor, or CHP configuration using our in-house
                  selection software.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
                <AssessmentBexonButton variant="primary">
                  Request Sizing Check
                </AssessmentBexonButton>
                <BexonButton href="/contact" variant="light">
                  Contact Us
                </BexonButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
