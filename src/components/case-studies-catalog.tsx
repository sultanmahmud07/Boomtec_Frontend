"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Search, X } from "lucide-react";
import {
  PROJECT_CASES,
  PROJECT_CASE_TABS,
  type CaseSector,
} from "@/data/boomtec-data";

export function CaseStudiesCatalog() {
  const [activeTab, setActiveTab] = useState<CaseSector>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCases = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECT_CASES.filter((item) => {
      if (activeTab !== "all" && item.sector !== activeTab) {
        return false;
      }
      if (!q) return true;
      return (
        item.client.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.region.toLowerCase().includes(q) ||
        item.sectorLabel.toLowerCase().includes(q) ||
        item.heatSource.toLowerCase().includes(q) ||
        item.configuration.toLowerCase().includes(q) ||
        item.matchedModel.toLowerCase().includes(q) ||
        item.installedCapacity.toLowerCase().includes(q)
      );
    });
  }, [activeTab, searchQuery]);

  const getCount = (sector: CaseSector) =>
    sector === "all"
      ? PROJECT_CASES.length
      : PROJECT_CASES.filter((c) => c.sector === sector).length;

  const hasFilters = activeTab !== "all" || searchQuery.trim().length > 0;

  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-catalog-heading"
      className="bg-[#ecf0f0] py-12 text-[#0c1e21] sm:py-16"
    >
      <div className="site-container">
        <h2 id="case-studies-catalog-heading" className="sr-only">
          Browse Case Studies
        </h2>

        {/* Light Unified Filter & Search Toolbar */}
        <div className="rounded-[12px] border border-[#c9d1d1] bg-white p-3 shadow-2xs sm:p-3.5">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div
              role="tablist"
              aria-label="Filter case studies by industry sector"
              className="flex flex-wrap items-center gap-1.5"
            >
              {PROJECT_CASE_TABS.map((tab) => {
                const count = getCount(tab.value);
                const isSelected = activeTab === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(tab.value)}
                    className={`inline-flex min-h-10 items-center gap-2 rounded-[9px] px-3.5 py-2 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e8a8a] sm:text-sm ${
                      isSelected
                        ? "bg-[#1e8a8a] text-white shadow-xs"
                        : "bg-[#ecf0f0]/70 text-[#364e52] hover:bg-[#d8e5e5]/70 hover:text-[#0c1e21]"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[11px] font-bold transition-colors ${
                        isSelected
                          ? "bg-white/20 text-white"
                          : "bg-white text-[#0c1e21]"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="w-full shrink-0 xl:w-72">
              <label htmlFor="case-study-catalog-search" className="sr-only">
                Search case studies by client, heat source, region, or model
              </label>
              <div className="relative flex items-center">
                <Search
                  className="pointer-events-none absolute left-3.5 size-4 text-[#67787a]"
                  aria-hidden="true"
                />
                <input
                  id="case-study-catalog-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search client, source, region..."
                  className="min-h-10 w-full rounded-[9px] border border-[#c9d1d1] bg-[#ecf0f0]/55 pr-9 pl-10 text-sm text-[#0c1e21] transition-colors placeholder:text-[#67787a] focus:border-[#1e8a8a] focus:bg-white focus:outline-2 focus:outline-[#1e8a8a]/20"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-2 inline-flex size-7 items-center justify-center rounded-full text-[#67787a] transition-colors hover:bg-[#ecf0f0] hover:text-[#0c1e21]"
                  >
                    <X className="size-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#364e52]">
          <p aria-live="polite" className="font-medium">
            Showing{" "}
            <span className="font-mono font-bold text-[#0c1e21]">
              {filteredCases.length}
            </span>{" "}
            of{" "}
            <span className="font-mono font-bold text-[#0c1e21]">
              {PROJECT_CASES.length}
            </span>{" "}
            case studies
            {searchQuery.trim() ? ` matching “${searchQuery.trim()}”` : ""}
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setActiveTab("all");
                setSearchQuery("");
              }}
              className="font-semibold text-[#1e8a8a] hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Empty State */}
        {filteredCases.length === 0 ? (
          <div className="mt-8 flex flex-col items-center justify-center rounded-[12px] border border-dashed border-[#c9d1d1] bg-white px-6 py-16 text-center">
            <span className="inline-flex size-14 items-center justify-center rounded-full bg-[#d8e5e5] text-[#1e8a8a]">
              <Search className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-xl font-semibold text-[#0c1e21]">
              No matching case studies found
            </h3>
            <p className="mt-2 max-w-md text-sm text-[#67787a]">
              Try searching for a client name, heat source like steam, urea,
              CO₂, geothermal, or reset filters to view all 10 case studies.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveTab("all");
                setSearchQuery("");
              }}
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-[#1e8a8a] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#166e6e]"
            >
              Show All Case Studies
            </button>
          </div>
        ) : (
          /* Simplified 3-Column Light Case Study Cards Grid */
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCases.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-[12px] border border-[#c9d1d1] bg-white shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-[#1e8a8a] hover:shadow-lg"
              >
                <Link
                  href={`/case-studies/${item.slug}`}
                  aria-label={`View case study for ${item.title}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c1e21]"
                >
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0c1e21]/55 via-transparent to-transparent"
                  />
                  <span className="absolute top-4 left-4 rounded-full border border-white/40 bg-white/92 px-3 py-1 font-mono text-xs font-semibold text-[#0c1e21] backdrop-blur-sm">
                    {item.sectorLabel} · {item.region}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="text-xl font-semibold text-[#0c1e21]">
                      <Link
                        href={`/case-studies/${item.slug}`}
                        className="transition-colors hover:text-[#1e8a8a]"
                      >
                        {item.title}
                      </Link>
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#364e52]">
                      {item.heatSource}
                    </p>
                    <p className="mt-2 font-mono text-xs font-semibold text-[#1e8a8a]">
                      {item.configuration}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#ecf0f0] pt-4">
                    <span className="font-mono text-xs font-bold text-[#0c1e21]">
                      {item.installedCapacity}
                    </span>
                    <Link
                      href={`/case-studies/${item.slug}`}
                      aria-label={`View case study for ${item.title}`}
                      className="inline-flex size-10 items-center justify-center rounded-full border border-[#c9d1d1] bg-[#ecf0f0]/60 text-[#0c1e21] transition-all duration-300 group-hover:rotate-45 group-hover:border-[#1e8a8a] group-hover:bg-[#1e8a8a] group-hover:text-white"
                    >
                      <ArrowUpRight className="size-4.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
