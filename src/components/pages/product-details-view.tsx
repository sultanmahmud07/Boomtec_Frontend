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
  Factory,
  Home,
  Mail,
  Phone,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { ProductGallery } from "@/components/product-gallery";
import { BexonButton } from "@/components/bexon-button";
import { AssessmentBexonButton } from "@/components/assessment-trigger";
import {
  MACHINERY_CATALOG,
  type MachineUnit,
  type ProductParameterTable,
} from "@/data/boomtec-data";

interface ProductDetailsViewProps {
  product: MachineUnit;
}

const SECTION_LINKS = [
  { href: "#overview", label: "Overview" },
  { href: "#specs", label: "Specifications" },
  { href: "#parameters", label: "Selection Table" },
  { href: "#applications", label: "Applications" },
  { href: "#cases", label: "Reference Cases" },
] as const;

function ParameterTableCard({ table }: { table: ProductParameterTable }) {
  const hasUnits = table.rows.some((r) => Boolean(r.unit));

  return (
    <div className="overflow-hidden rounded-[12px] border border-[#c9d1d1] bg-white shadow-2xs">
      <div className="border-b border-[#c9d1d1] bg-[#d8e5e5]/55 px-6 py-4 sm:px-7">
        <h3 className="text-lg font-semibold text-[#0c1e21] sm:text-xl">
          {table.title}
        </h3>
        {table.subtitle && (
          <p className="mt-1 text-xs text-[#364e52] sm:text-sm">
            {table.subtitle}
          </p>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[42rem] border-collapse text-left text-sm">
          <thead>
            <tr className="bg-[#0c1e21] font-mono text-xs uppercase tracking-wider text-white">
              <th
                scope="col"
                className="sticky left-0 z-10 bg-[#0c1e21] px-5 py-3.5 font-semibold"
              >
                Parameter
              </th>
              {hasUnits && (
                <th
                  scope="col"
                  className="px-4 py-3.5 font-semibold text-[#7be0e0]"
                >
                  Unit
                </th>
              )}
              {table.columns.map((col) => (
                <th key={col} scope="col" className="px-4 py-3.5 font-semibold">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ecf0f0]">
            {table.rows.map((row) => (
              <tr
                key={row.parameter}
                className="group transition-colors hover:bg-[#d8e5e5]/25"
              >
                <th
                  scope="row"
                  className="sticky left-0 z-10 bg-white px-5 py-3.5 font-semibold text-[#0c1e21] transition-colors group-hover:bg-[#f2f7f7]"
                >
                  {row.parameter}
                </th>
                {hasUnits && (
                  <td className="px-4 py-3.5 font-mono text-xs text-[#67787a]">
                    {row.unit ?? "—"}
                  </td>
                )}
                {row.values.map((val, idx) => (
                  <td
                    key={`${row.parameter}-${idx}`}
                    className="px-4 py-3.5 font-mono text-xs text-[#364e52] sm:text-[13px]"
                  >
                    {val}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ProductDetailsView({ product }: ProductDetailsViewProps) {
  const currentIdx = MACHINERY_CATALOG.findIndex((p) => p.slug === product.slug);
  const prevProduct = currentIdx > 0 ? MACHINERY_CATALOG[currentIdx - 1] : null;
  const nextProduct =
    currentIdx >= 0 && currentIdx < MACHINERY_CATALOG.length - 1
      ? MACHINERY_CATALOG[currentIdx + 1]
      : null;

  const relatedProducts = MACHINERY_CATALOG.filter(
    (item) => item.slug !== product.slug
  )
    .sort((a, b) => {
      const aSame = a.category === product.category ? 0 : 1;
      const bSame = b.category === product.category ? 0 : 1;
      return aSame - bSame;
    })
    .slice(0, 3);

  return (
    <div className="bg-[#ecf0f0] pb-20">
      {/* Dark-Teal Full-Width Subpage Banner */}
      <section
        aria-labelledby="product-banner-heading"
        className="relative flex min-h-[16rem] w-full items-center justify-center overflow-hidden bg-[#0c1e21] px-4 py-12 text-center text-white sm:min-h-[19rem]"
      >
        <Image
          src={product.image}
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
          <span className="inline-flex items-center rounded-md border border-white/15 bg-white/10 px-3 py-1 font-mono text-xs font-semibold tracking-wider text-[#7be0e0] backdrop-blur-sm">
            {product.model} · {product.categoryLabel}
          </span>

          <h1
            id="product-banner-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl sm:leading-[1.12]"
          >
            {product.name}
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
                  href="/products"
                  className="text-white/85 hover:text-white"
                >
                  Products
                </Link>
              </li>
              <li aria-hidden="true" className="shrink-0">
                <ChevronRight className="size-3.5 text-white/45" />
              </li>
              <li
                aria-current="page"
                className="max-w-[12rem] truncate font-semibold text-white sm:max-w-[18rem]"
              >
                {product.model}
              </li>
            </ol>
          </nav>
        </div>
      </section>

      {/* Quick Section Jump Navigation Bar */}
      <nav
        aria-label="Product sections"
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
            href="/products"
            className="hidden items-center gap-1.5 text-xs font-semibold text-[#1e8a8a] hover:underline sm:inline-flex"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>Back to All Products</span>
          </Link>
        </div>
      </nav>

      {/* Main 12-Column Engineering Grid */}
      <div className="site-container pt-10 sm:pt-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left 8 Columns */}
          <div className="space-y-8 lg:col-span-8">
            <ProductGallery
              key={product.slug}
              model={product.model}
              seriesBadge={product.seriesBadge}
              items={product.gallery}
            />

            {/* 6-Metric Key Specification Strip */}
            <section id="specs" className="scroll-mt-24">
              <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
                {product.keySpecs.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-[12px] border border-[#c9d1d1] border-t-2 border-t-[#1e8a8a] bg-white p-4 shadow-2xs sm:p-5"
                  >
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#67787a]">
                      {spec.label}
                    </dt>
                    <dd className="mt-1.5 font-mono text-sm font-bold text-[#0c1e21] sm:text-[15px]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* System Overview & Engineering Highlights */}
            <section
              id="overview"
              aria-labelledby="overview-heading"
              className="scroll-mt-24 rounded-[12px] border border-[#c9d1d1] bg-white p-6 shadow-2xs sm:p-8"
            >
              <span className="bexon-eyebrow bg-[#ecf0f0]/75">
                <Box
                  className="size-3.5 fill-[#1e8a8a]/20 text-[#1e8a8a]"
                  aria-hidden="true"
                />
                <span>SYSTEM OVERVIEW</span>
              </span>
              <h2
                id="overview-heading"
                className="mt-4 text-2xl font-semibold tracking-tight text-[#0c1e21] sm:text-3xl"
              >
                Engineered for Continuous{" "}
                <span className="text-[#1e8a8a]">Industrial Duty.</span>
              </h2>

              <p className="mt-4 text-base font-medium leading-relaxed text-[#0c1e21]">
                {product.description}
              </p>

              <div className="mt-4 space-y-4 text-base leading-relaxed text-[#364e52]">
                {product.overviewParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <div className="mt-7 border-t border-[#ecf0f0] pt-6">
                <h3 className="text-base font-semibold text-[#0c1e21]">
                  Key Engineering Advantages
                </h3>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {product.highlights.map((item) => (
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
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[#ecf0f0] pt-5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0c1e21]">
                  <ShieldCheck
                    className="size-4 text-[#1e8a8a]"
                    aria-hidden="true"
                  />
                  <span>Standards &amp; Marks:</span>
                </span>
                {product.standards.map((std) => (
                  <span
                    key={std}
                    className="rounded-md border border-[#c9d1d1] bg-[#d8e5e5]/45 px-2.5 py-1 font-mono text-xs font-medium text-[#364e52]"
                  >
                    {std}
                  </span>
                ))}
              </div>
            </section>

            {/* Primary & Optional Secondary Parameter Tables */}
            <section id="parameters" className="scroll-mt-24 space-y-6">
              <ParameterTableCard table={product.parameterTable} />
              {product.secondaryParameterTable && (
                <ParameterTableCard table={product.secondaryParameterTable} />
              )}
            </section>

            {/* Target Industrial Applications */}
            <section
              id="applications"
              aria-labelledby="applications-heading"
              className="scroll-mt-24 rounded-[12px] border border-[#c9d1d1] bg-white p-6 shadow-2xs sm:p-8"
            >
              <span className="bexon-eyebrow bg-[#ecf0f0]/75">
                <Factory
                  className="size-3.5 text-[#1e8a8a]"
                  aria-hidden="true"
                />
                <span>INDUSTRIAL APPLICATIONS</span>
              </span>
              <h2
                id="applications-heading"
                className="mt-4 text-2xl font-semibold tracking-tight text-[#0c1e21]"
              >
                Where {product.model} Delivers Value
              </h2>

              <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {product.applications.map((app) => (
                  <li
                    key={app}
                    className="flex items-start gap-3 rounded-[10px] border border-[#ecf0f0] bg-[#ecf0f0]/55 px-4 py-3.5 text-sm font-medium text-[#0c1e21]"
                  >
                    <Zap
                      className="mt-0.5 size-4 shrink-0 text-[#1e8a8a]"
                      aria-hidden="true"
                    />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Documented Project Cases */}
            <section
              id="cases"
              aria-labelledby="cases-heading"
              className="scroll-mt-24 rounded-[12px] border border-[#1e8a8a]/35 bg-[#d8e5e5]/55 p-6 sm:p-8"
            >
              <span className="bexon-eyebrow bg-white/85">
                <ShieldCheck
                  className="size-3.5 text-[#1e8a8a]"
                  aria-hidden="true"
                />
                <span>DOCUMENTED TRACK RECORD</span>
              </span>
              <h2
                id="cases-heading"
                className="mt-4 text-2xl font-semibold tracking-tight text-[#0c1e21]"
              >
                Selected Reference Installations
              </h2>
              <p className="mt-2 text-sm text-[#364e52]">
                Verified project data extracted from the Boomtec Corporate
                Brochure.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {product.projectCases.map((pc) => (
                  <article
                    key={`${pc.client}-${pc.project}`}
                    className="flex flex-col justify-between rounded-[12px] border border-[#c9d1d1] bg-white p-5 shadow-2xs"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#1e8a8a]">
                          {pc.client}
                        </p>
                        <span className="shrink-0 rounded-full bg-[#1e8a8a] px-2.5 py-0.5 font-mono text-xs font-bold text-white">
                          {pc.capacity}
                        </span>
                      </div>
                      <h3 className="mt-2 text-base font-semibold leading-snug text-[#0c1e21]">
                        {pc.project}
                      </h3>
                      <dl className="mt-3 space-y-1.5 border-t border-[#ecf0f0] pt-3 text-xs text-[#364e52]">
                        <div>
                          <dt className="inline font-semibold text-[#0c1e21]">
                            Source:{" "}
                          </dt>
                          <dd className="inline">{pc.heatSource}</dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold text-[#0c1e21]">
                            Parameters:{" "}
                          </dt>
                          <dd className="inline font-mono">{pc.parameters}</dd>
                        </div>
                      </dl>
                    </div>
                    <p className="mt-3 rounded-[8px] bg-[#ecf0f0]/75 px-3 py-2 text-xs leading-relaxed text-[#364e52]">
                      {pc.highlight}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            {/* Previous / Next Product Navigation */}
            {(prevProduct || nextProduct) && (
              <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                {prevProduct ? (
                  <Link
                    href={`/products/${prevProduct.slug}`}
                    className="group flex items-center gap-3 rounded-[12px] border border-[#c9d1d1] bg-white p-4 transition-colors hover:border-[#1e8a8a]"
                  >
                    <ArrowLeft
                      className="size-5 shrink-0 text-[#1e8a8a] transition-transform group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-xs text-[#67787a]">Previous Product</p>
                      <p className="truncate text-sm font-semibold text-[#0c1e21] group-hover:text-[#1e8a8a]">
                        {prevProduct.name}
                      </p>
                    </div>
                  </Link>
                ) : (
                  <div />
                )}

                {nextProduct && (
                  <Link
                    href={`/products/${nextProduct.slug}`}
                    className="group flex items-center justify-end gap-3 rounded-[12px] border border-[#c9d1d1] bg-white p-4 text-right transition-colors hover:border-[#1e8a8a]"
                  >
                    <div className="min-w-0">
                      <p className="text-xs text-[#67787a]">Next Product</p>
                      <p className="truncate text-sm font-semibold text-[#0c1e21] group-hover:text-[#1e8a8a]">
                        {nextProduct.name}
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

          {/* Right 4 Columns — Sticky Engineering Sidebar */}
          <aside className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-24">
              {/* Dark Technical Sizing & Inquiry Card */}
              <div className="relative overflow-hidden rounded-[12px] bg-[#0c1e21] p-6 text-white shadow-sm sm:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-[#1e8a8a]/30 blur-[60px]"
                />
                <div className="relative z-10">
                  <span className="inline-flex rounded bg-white/10 px-2.5 py-1 font-mono text-xs font-semibold text-[#7be0e0]">
                    {product.model}
                  </span>
                  <h2 className="mt-4 text-xl font-semibold text-white">
                    Request Engineering Sizing &amp; Proposal
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#a9b8b8]">
                    Send your medium, inlet/outlet pressure, temperature, and
                    mass flow rate for a preliminary cycle balance and quotation.
                  </p>

                  <dl className="mt-5 space-y-2.5 border-y border-white/10 py-4 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#a9b8b8]">Capacity</dt>
                      <dd className="font-mono font-semibold text-white">
                        {product.capacityRange}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#a9b8b8]">Performance</dt>
                      <dd className="font-mono font-semibold text-[#7be0e0]">
                        {product.efficiency}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#a9b8b8]">Arrangement</dt>
                      <dd className="font-mono font-semibold text-white">
                        {product.footprint}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-5 flex flex-col gap-3">
                    <AssessmentBexonButton
                      variant="primary"
                      machinery={product.model}
                      className="w-full"
                    >
                      Request Sizing &amp; Quote
                    </AssessmentBexonButton>
                    <BexonButton
                      href="/contact"
                      variant="light"
                      className="w-full"
                    >
                      Contact Engineering
                    </BexonButton>
                  </div>

                  <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-xs text-[#a9b8b8]">
                    <p className="flex items-center gap-2.5">
                      <Phone
                        className="size-4 shrink-0 text-[#1e8a8a]"
                        aria-hidden="true"
                      />
                      <span className="font-mono font-medium text-white">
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
                        className="font-medium text-white hover:text-[#7be0e0]"
                      >
                        business@boomtec.xyz
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Complete Delivery Scope Card */}
              <div className="rounded-[12px] border border-[#c9d1d1] bg-white p-6 shadow-2xs">
                <h3 className="text-base font-semibold text-[#0c1e21]">
                  Complete Delivery Scope
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {product.deliveryScope.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#364e52]"
                    >
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-[#1e8a8a]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* All Product Series Navigation */}
              <div className="rounded-[12px] border border-[#c9d1d1] bg-white p-6 shadow-2xs">
                <h3 className="text-base font-semibold text-[#0c1e21]">
                  All Product Series
                </h3>
                <ul className="mt-4 space-y-1.5">
                  {MACHINERY_CATALOG.map((item) => {
                    const active = item.slug === product.slug;
                    return (
                      <li key={item.slug}>
                        <Link
                          href={`/products/${item.slug}`}
                          aria-current={active ? "page" : undefined}
                          className={`flex items-center justify-between gap-2 rounded-[8px] px-3 py-2.5 text-sm transition-colors ${
                            active
                              ? "bg-[#1e8a8a] font-semibold text-white"
                              : "text-[#364e52] hover:bg-[#ecf0f0] hover:text-[#0c1e21]"
                          }`}
                        >
                          <span className="truncate">{item.name}</span>
                          <ChevronRight
                            className={`size-4 shrink-0 ${
                              active ? "text-white" : "text-[#67787a]"
                            }`}
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Products Band */}
        <section
          aria-labelledby="related-products-heading"
          className="mt-16 border-t border-[#c9d1d1] pt-14"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="bexon-eyebrow bg-white/80">
                <Box
                  className="size-3.5 fill-[#1e8a8a]/20 text-[#1e8a8a]"
                  aria-hidden="true"
                />
                <span>RELATED PRODUCTS</span>
              </span>
              <h2
                id="related-products-heading"
                className="mt-3 text-2xl font-semibold tracking-tight text-[#0c1e21] sm:text-3xl"
              >
                Explore More Boomtec{" "}
                <span className="text-[#1e8a8a]">Power Systems.</span>
              </h2>
            </div>

            <BexonButton href="/products" variant="dark">
              View All Products
            </BexonButton>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedProducts.map((rel) => (
              <article
                key={rel.slug}
                className="group flex flex-col overflow-hidden rounded-[12px] border border-[#c9d1d1] bg-white shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1e8a8a] hover:shadow-md"
              >
                <Link
                  href={`/products/${rel.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c1e21]"
                >
                  <Image
                    src={rel.image}
                    alt={rel.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-3 left-3 rounded bg-[#0c1e21]/85 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#7be0e0] backdrop-blur-sm">
                    {rel.model}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-xs font-semibold text-[#1e8a8a]">
                      {rel.categoryLabel} · {rel.capacityRange}
                    </p>
                    <h3 className="mt-1.5 text-lg font-semibold leading-snug text-[#0c1e21]">
                      <Link
                        href={`/products/${rel.slug}`}
                        className="hover:text-[#1e8a8a]"
                      >
                        {rel.name}
                      </Link>
                    </h3>
                  </div>

                  <Link
                    href={`/products/${rel.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0c1e21] transition-colors hover:text-[#1e8a8a]"
                  >
                    <span>Explore Product</span>
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
