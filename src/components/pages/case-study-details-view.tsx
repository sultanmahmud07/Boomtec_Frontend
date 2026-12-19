import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Box,
  Check,
  ChevronRight,
  Home,
  Mail,
  MapPin,
  Phone,
  Quote,
  ShieldCheck,
} from "lucide-react";
import { ProductGallery } from "@/components/product-gallery";
import { BexonButton } from "@/components/bexon-button";
import { CtaBannerSection } from "@/components/sections/cta-banner-section";
import {
  PROJECT_CASES,
  getProductBySlug,
  type ProjectCaseItem,
} from "@/data/boomtec-data";

interface CaseStudyDetailsViewProps {
  project: ProjectCaseItem;
}

const SECTION_LINKS = [
  { href: "#overview", label: "Overview" },
  { href: "#parameters", label: "Parameters" },
  { href: "#solution", label: "Solution" },
  { href: "#impact", label: "Impact" },
  { href: "#related", label: "Related Cases" },
] as const;

export function CaseStudyDetailsView({ project }: CaseStudyDetailsViewProps) {
  const currentIdx = PROJECT_CASES.findIndex((p) => p.slug === project.slug);
  const prevCase = currentIdx > 0 ? PROJECT_CASES[currentIdx - 1] : null;
  const nextCase =
    currentIdx >= 0 && currentIdx < PROJECT_CASES.length - 1
      ? PROJECT_CASES[currentIdx + 1]
      : null;

  const matchedProduct = getProductBySlug(project.matchedProductSlug);

  const relatedCases = PROJECT_CASES.filter((c) => c.slug !== project.slug)
    .sort((a, b) => {
      const aSame = a.sector === project.sector ? 0 : 1;
      const bSame = b.sector === project.sector ? 0 : 1;
      return aSame - bSame;
    })
    .slice(0, 3);

  return (
    <div className="bg-[#ecf0f0]">
      {/* Dark-Teal Full-Width Subpage Banner */}
      <section
        aria-labelledby="case-study-banner-heading"
        className="relative flex min-h-[16rem] w-full items-center justify-center overflow-hidden bg-[#0c1e21] px-4 py-12 text-center text-white sm:min-h-[19rem]"
      >
        <Image
          src={project.image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1e8a8a]/45 via-[#0c1e21]/80 to-[#0c1e21]/92"
        />

        <div className="relative z-10 flex max-w-4xl flex-col items-center">
          <span className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/10 px-3 py-1 font-mono text-xs font-semibold tracking-wider text-[#7be0e0] backdrop-blur-sm">
            <span>{project.sectorLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{project.installedCapacity}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
          </span>

          <h1
            id="case-study-banner-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl sm:leading-[1.12]"
          >
            {project.title}
          </h1>

          <nav aria-label="Breadcrumb" className="mt-5 max-w-full">
            <ol className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-[#0c1e21]/65 px-4 py-1.5 text-xs text-white/85 backdrop-blur-md">
              <li className="shrink-0">
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 text-[#1e8a8a] hover:text-white"
                >
                  <Home className="size-3.5" aria-hidden="true" />
                  <span className="text-white/85">Home</span>
                </Link>
              </li>
              <li aria-hidden="true" className="shrink-0">
                <ChevronRight className="size-3.5 text-white/45" />
              </li>
              <li className="shrink-0">
                <Link
                  href="/case-studies"
                  className="text-white/85 hover:text-white"
                >
                  Case Studies
                </Link>
              </li>
              <li aria-hidden="true" className="shrink-0">
                <ChevronRight className="size-3.5 text-white/45" />
              </li>
              <li
                aria-current="page"
                className="max-w-[12rem] truncate font-semibold text-white sm:max-w-[18rem]"
              >
                {project.client}
              </li>
            </ol>
          </nav>
        </div>
      </section>

      {/* Quick Section Jump Navigation Bar */}
      <nav
        aria-label="Case study sections"
        className="border-b border-[#c9d1d1] bg-white/90 py-3.5 backdrop-blur-sm"
      >
        <div className="site-container flex flex-wrap items-center justify-between gap-3">
          <ul className="flex flex-wrap items-center gap-2">
            {SECTION_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-9 items-center rounded-full border border-[#c9d1d1] bg-white px-4 text-xs font-semibold text-[#0c1e21] transition-colors hover:border-[#1e8a8a] hover:bg-[#1e8a8a] hover:text-white sm:text-sm"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <Link
            href="/case-studies"
            className="hidden items-center gap-1.5 text-xs font-semibold text-[#1e8a8a] hover:underline sm:inline-flex"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>Back to Case Studies</span>
          </Link>
        </div>
      </nav>

      {/* Main 12-Column Case Study Grid */}
      <div className="site-container pt-10 sm:pt-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left 8 Columns */}
          <div className="space-y-8 lg:col-span-8">
            <ProductGallery
              key={project.slug}
              model={project.installedCapacity}
              seriesBadge={project.sectorLabel}
              items={project.gallery}
            />

            {/* 6-Metric Key Operating Strip */}
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
              {project.keyMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-[12px] border border-[#c9d1d1] border-t-2 border-t-[#1e8a8a] bg-white p-4 shadow-2xs sm:p-5"
                >
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#67787a]">
                    {metric.label}
                  </dt>
                  <dd className="mt-1.5 font-mono text-sm font-bold text-[#0c1e21] sm:text-[15px]">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Case Study Overview & Site Challenge */}
            <section
              id="overview"
              aria-labelledby="case-overview-heading"
              className="scroll-mt-24 rounded-[12px] border border-[#c9d1d1] bg-white p-6 shadow-2xs sm:p-8"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="bexon-eyebrow bg-[#ecf0f0]/75">
                  <Box
                    className="size-3.5 fill-[#1e8a8a]/20 text-[#1e8a8a]"
                    aria-hidden="true"
                  />
                  <span>CASE STUDY OVERVIEW</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#67787a]">
                  <MapPin
                    className="size-3.5 text-[#1e8a8a]"
                    aria-hidden="true"
                  />
                  <span>
                    {project.client} · {project.region}
                  </span>
                </span>
              </div>

              <h2
                id="case-overview-heading"
                className="mt-4 text-2xl font-semibold tracking-tight text-[#0c1e21] sm:text-3xl"
              >
                Site Context &amp;{" "}
                <span className="text-[#1e8a8a]">Engineering Scope.</span>
              </h2>

              <p className="mt-4 text-base font-medium leading-relaxed text-[#0c1e21]">
                {project.summary}
              </p>

              <div className="mt-4 space-y-4 text-base leading-relaxed text-[#364e52]">
                {project.backgroundParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <div className="mt-6 rounded-[10px] border border-[#1e8a8a]/30 bg-[#d8e5e5]/45 p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#1e8a8a]">
                  Key Process Challenge
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#0c1e21]">
                  {project.challenge}
                </p>
              </div>
            </section>

            {/* Heat Source & Boundary Conditions Table */}
            <section
              id="parameters"
              aria-labelledby="case-parameters-heading"
              className="scroll-mt-24 overflow-hidden rounded-[12px] border border-[#c9d1d1] bg-white shadow-2xs"
            >
              <div className="border-b border-[#c9d1d1] bg-[#d8e5e5]/55 px-6 py-4 sm:px-7">
                <h2
                  id="case-parameters-heading"
                  className="text-lg font-semibold text-[#0c1e21] sm:text-xl"
                >
                  Heat Source &amp; Thermodynamic Boundary Conditions
                </h2>
                <p className="mt-1 text-xs text-[#364e52] sm:text-sm">
                  Verified parameters documented in Boomtec Corporate Brochure
                  Sections III–V
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-[#0c1e21] font-mono text-xs uppercase tracking-wider text-white">
                      <th scope="col" className="w-56 px-6 py-3.5 font-semibold">
                        Parameter
                      </th>
                      <th scope="col" className="px-6 py-3.5 font-semibold">
                        Recorded Value
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ecf0f0]">
                    {project.boundaryTable.map((row) => (
                      <tr
                        key={row.parameter}
                        className="transition-colors hover:bg-[#d8e5e5]/25"
                      >
                        <th
                          scope="row"
                          className="px-6 py-3.5 font-semibold text-[#0c1e21]"
                        >
                          {row.parameter}
                        </th>
                        <td className="px-6 py-3.5 font-mono text-xs text-[#364e52] sm:text-[13px]">
                          {row.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Engineered Solution & Matched Product Spotlight */}
            <section
              id="solution"
              aria-labelledby="case-solution-heading"
              className="scroll-mt-24 rounded-[12px] border border-[#c9d1d1] bg-white p-6 shadow-2xs sm:p-8"
            >
              <span className="bexon-eyebrow bg-[#ecf0f0]/75">
                <ShieldCheck
                  className="size-3.5 text-[#1e8a8a]"
                  aria-hidden="true"
                />
                <span>ENGINEERED SOLUTION</span>
              </span>
              <h2
                id="case-solution-heading"
                className="mt-4 text-2xl font-semibold tracking-tight text-[#0c1e21]"
              >
                {project.configuration}
              </h2>

              <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {project.solutionHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#364e52]"
                  >
                    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-[#d8e5e5] text-[#1e8a8a]">
                      <Check className="size-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {matchedProduct && (
                <div className="mt-7 flex flex-col gap-4 rounded-[12px] border border-[#c9d1d1] bg-[#ecf0f0]/55 p-4 sm:flex-row sm:items-center sm:p-5">
                  <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-[8px] bg-[#0c1e21] sm:w-44">
                    <Image
                      src={matchedProduct.image}
                      alt={matchedProduct.imageAlt}
                      fill
                      sizes="176px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs font-bold text-[#1e8a8a]">
                        MATCHED PRODUCT · {matchedProduct.model}
                      </p>
                      <h3 className="mt-1 text-base font-semibold text-[#0c1e21]">
                        {matchedProduct.name}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#364e52]">
                        {matchedProduct.capacityRange} ·{" "}
                        {matchedProduct.efficiency}
                      </p>
                    </div>
                    <Link
                      href={`/products/${matchedProduct.slug}`}
                      className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[#1e8a8a] hover:text-[#0c1e21]"
                    >
                      <span>View Product Specifications</span>
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )}
            </section>

            {/* Operational Results & Quote */}
            <section
              id="impact"
              aria-labelledby="case-impact-heading"
              className="scroll-mt-24 rounded-[12px] border border-[#1e8a8a]/35 bg-[#d8e5e5]/55 p-6 sm:p-8"
            >
              <span className="bexon-eyebrow bg-white/85">
                <ShieldCheck
                  className="size-3.5 text-[#1e8a8a]"
                  aria-hidden="true"
                />
                <span>VERIFIED OUTCOMES</span>
              </span>
              <h2
                id="case-impact-heading"
                className="mt-4 text-2xl font-semibold tracking-tight text-[#0c1e21]"
              >
                Operational Impact
              </h2>

              <ul className="mt-5 space-y-2.5">
                {project.results.map((res) => (
                  <li
                    key={res}
                    className="flex items-start gap-3 rounded-[10px] border border-[#c9d1d1] bg-white px-4 py-3 text-sm font-medium text-[#0c1e21]"
                  >
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-[#1e8a8a]"
                      aria-hidden="true"
                    />
                    <span>{res}</span>
                  </li>
                ))}
              </ul>

              <figure className="mt-6 rounded-[12px] border border-[#1e8a8a]/40 bg-white p-6">
                <Quote
                  className="size-8 text-[#1e8a8a]"
                  aria-hidden="true"
                />
                <blockquote className="mt-2.5 text-base font-semibold leading-relaxed text-[#0c1e21] sm:text-lg">
                  {project.quote.text}
                </blockquote>
                <figcaption className="mt-4 flex items-center justify-end gap-3 text-xs font-semibold text-[#364e52] sm:text-sm">
                  <span className="h-px w-8 bg-[#1e8a8a]" aria-hidden="true" />
                  <span>{project.quote.attribution}</span>
                </figcaption>
              </figure>
            </section>

            {/* Previous / Next Case Study Navigation */}
            {(prevCase || nextCase) && (
              <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                {prevCase ? (
                  <Link
                    href={`/case-studies/${prevCase.slug}`}
                    className="group flex items-center gap-3 rounded-[12px] border border-[#c9d1d1] bg-white p-4 transition-colors hover:border-[#1e8a8a]"
                  >
                    <ArrowLeft
                      className="size-5 shrink-0 text-[#1e8a8a] transition-transform group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-xs text-[#67787a]">
                        Previous Case Study
                      </p>
                      <p className="truncate text-sm font-semibold text-[#0c1e21] group-hover:text-[#1e8a8a]">
                        {prevCase.client}
                      </p>
                    </div>
                  </Link>
                ) : (
                  <div />
                )}

                {nextCase && (
                  <Link
                    href={`/case-studies/${nextCase.slug}`}
                    className="group flex items-center justify-end gap-3 rounded-[12px] border border-[#c9d1d1] bg-white p-4 text-right transition-colors hover:border-[#1e8a8a]"
                  >
                    <div className="min-w-0">
                      <p className="text-xs text-[#67787a]">Next Case Study</p>
                      <p className="truncate text-sm font-semibold text-[#0c1e21] group-hover:text-[#1e8a8a]">
                        {nextCase.client}
                      </p>
                    </div>
                    <ArrowRight
                      className="size-5 shrink-0 text-[#1e8a8a] transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* Right 4 Columns — Sticky Sidebar */}
          <aside className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-24">
              {/* Clean Light Case Study Snapshot Card */}
              <div className="rounded-[12px] border border-[#c9d1d1] bg-white p-6 shadow-2xs sm:p-7">
                <span className="inline-flex rounded-full bg-[#d8e5e5] px-3 py-1 font-mono text-xs font-bold text-[#1e8a8a]">
                  {project.installedCapacity} · {project.sectorLabel}
                </span>
                <h2 className="mt-4 text-lg font-semibold text-[#0c1e21]">
                  Case Study Snapshot
                </h2>

                <dl className="mt-4 space-y-3 border-y border-[#ecf0f0] py-4 text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-[#67787a]">Client</dt>
                    <dd className="text-right font-semibold text-[#0c1e21]">
                      {project.client}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-[#67787a]">Region</dt>
                    <dd className="text-right font-semibold text-[#0c1e21]">
                      {project.region}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-[#67787a]">Capacity</dt>
                    <dd className="font-mono font-bold text-[#0c1e21]">
                      {project.installedCapacity}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-[#67787a]">Sector</dt>
                    <dd className="font-semibold text-[#0c1e21]">
                      {project.sectorLabel}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-[#67787a]">Matched Unit</dt>
                    <dd>
                      <Link
                        href={`/products/${project.matchedProductSlug}`}
                        className="font-mono text-xs font-bold text-[#1e8a8a] hover:underline"
                      >
                        {project.matchedModel}
                      </Link>
                    </dd>
                  </div>
                </dl>

                <div className="mt-4 space-y-2.5 text-xs text-[#364e52]">
                  <p className="flex items-center gap-2.5">
                    <Phone
                      className="size-4 shrink-0 text-[#1e8a8a]"
                      aria-hidden="true"
                    />
                    <span className="font-mono font-semibold text-[#0c1e21]">
                      400-011-8699
                    </span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Mail
                      className="size-4 shrink-0 text-[#1e8a8a]"
                      aria-hidden="true"
                    />
                    <a
                      href="mailto:business@boomtec.xyz"
                      className="font-semibold text-[#0c1e21] hover:text-[#1e8a8a]"
                    >
                      business@boomtec.xyz
                    </a>
                  </p>
                </div>
              </div>

              {/* All Case Studies List */}
              <div className="rounded-[12px] border border-[#c9d1d1] bg-white p-6 shadow-2xs">
                <h3 className="text-base font-semibold text-[#0c1e21]">
                  All Case Studies
                </h3>
                <ul className="mt-4 space-y-1.5">
                  {PROJECT_CASES.map((item) => {
                    const active = item.slug === project.slug;
                    return (
                      <li key={item.slug}>
                        <Link
                          href={`/case-studies/${item.slug}`}
                          aria-current={active ? "page" : undefined}
                          className={`flex items-center justify-between gap-2 rounded-[8px] px-3 py-2 text-sm transition-colors ${
                            active
                              ? "bg-[#1e8a8a] font-semibold text-white"
                              : "text-[#364e52] hover:bg-[#ecf0f0] hover:text-[#0c1e21]"
                          }`}
                        >
                          <span className="truncate">{item.client}</span>
                          <span
                            className={`shrink-0 font-mono text-[11px] font-bold ${
                              active ? "text-white/90" : "text-[#1e8a8a]"
                            }`}
                          >
                            {item.installedCapacity}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Case Studies Band */}
        <section
          id="related"
          aria-labelledby="related-cases-heading"
          className="scroll-mt-24 mt-16 border-t border-[#c9d1d1] pt-14"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="bexon-eyebrow bg-white/80">
                <Box
                  className="size-3.5 fill-[#1e8a8a]/20 text-[#1e8a8a]"
                  aria-hidden="true"
                />
                <span>RELATED CASE STUDIES</span>
              </span>
              <h2
                id="related-cases-heading"
                className="mt-3 text-2xl font-semibold tracking-tight text-[#0c1e21] sm:text-3xl"
              >
                More Verified{" "}
                <span className="text-[#1e8a8a]">Case Studies.</span>
              </h2>
            </div>

            <BexonButton href="/case-studies" variant="dark">
              View All Case Studies
            </BexonButton>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedCases.map((rel) => (
              <article
                key={rel.slug}
                className="group flex flex-col overflow-hidden rounded-[12px] border border-[#c9d1d1] bg-white shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1e8a8a] hover:shadow-md"
              >
                <Link
                  href={`/case-studies/${rel.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c1e21]"
                >
                  <Image
                    src={rel.image}
                    alt={rel.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-3 right-3 rounded bg-[#1e8a8a]/95 px-2.5 py-1 font-mono text-[11px] font-bold text-white backdrop-blur-sm">
                    {rel.installedCapacity}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-xs font-semibold text-[#1e8a8a]">
                      {rel.sectorLabel} · {rel.client}
                    </p>
                    <h3 className="mt-1.5 text-lg font-semibold leading-snug text-[#0c1e21]">
                      <Link
                        href={`/case-studies/${rel.slug}`}
                        className="hover:text-[#1e8a8a]"
                      >
                        {rel.title}
                      </Link>
                    </h3>
                  </div>

                  <Link
                    href={`/case-studies/${rel.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0c1e21] transition-colors hover:text-[#1e8a8a]"
                  >
                    <span>View Case Study</span>
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      {/* Standalone Reference-Matched Teal CTA Banner Section */}
      <CtaBannerSection
        machinery={project.matchedModel}
        reference={`Similar to ${project.client}: ${project.heatSource}`}
      />
    </div>
  );
}
