"use client";

import React, { useMemo, useState } from "react";
import { ProductCard } from "@/components/product-card";
import { useSite } from "@/components/site-provider";
import {
  MACHINERY_CATALOG,
  PRODUCT_CATEGORY_TABS,
  type MachineCategory,
} from "@/data/boomtec-data";

export function MachineryCatalog() {
  const { openAssessment } = useSite();
  const [activeTab, setActiveTab] = useState<MachineCategory>("all");

  const filteredUnits = useMemo(
    () =>
      activeTab === "all"
        ? MACHINERY_CATALOG
        : MACHINERY_CATALOG.filter((unit) => unit.category === activeTab),
    [activeTab]
  );

  const getCount = (cat: MachineCategory) =>
    cat === "all"
      ? MACHINERY_CATALOG.length
      : MACHINERY_CATALOG.filter((u) => u.category === cat).length;

  return (
    <section
      id="products"
      aria-labelledby="products-catalog-heading"
      className="bg-[#ecf0f0] py-10 sm:py-14"
    >
      <div className="site-container">
        <h2 id="products-catalog-heading" className="sr-only">
          Browse Boomtec Products
        </h2>

        {/* Balanced Single-Row Category Filter Bar */}
        <div className="rounded-[14px] border border-[#c9d1d1] bg-white p-2 shadow-2xs">
          <div
            role="tablist"
            aria-label="Filter products by category"
            className="flex flex-wrap items-center justify-center gap-1.5 xl:flex-nowrap xl:justify-between"
          >
            {PRODUCT_CATEGORY_TABS.map((tab) => {
              const count = getCount(tab.value);
              const isSelected = activeTab === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.value)}
                  className={`inline-flex min-h-10 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] px-3.5 py-2 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e8a8a] sm:px-4 sm:text-sm xl:flex-1 ${
                    isSelected
                      ? "bg-[#1e8a8a] text-white shadow-xs"
                      : "bg-transparent text-[#364e52] hover:bg-[#ecf0f0] hover:text-[#0c1e21]"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[11px] font-bold transition-colors ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-[#ecf0f0] text-[#0c1e21]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 text-xs text-[#364e52]">
          <p aria-live="polite" className="font-medium">
            Showing{" "}
            <span className="font-mono font-bold text-[#0c1e21]">
              {filteredUnits.length}
            </span>{" "}
            of{" "}
            <span className="font-mono font-bold text-[#0c1e21]">
              {MACHINERY_CATALOG.length}
            </span>{" "}
            product series
          </p>
          {activeTab !== "all" && (
            <button
              type="button"
              onClick={() => setActiveTab("all")}
              className="font-semibold text-[#1e8a8a] hover:underline"
            >
              Show all
            </button>
          )}
        </div>

        {/* 2-Column Reusable Product Cards Grid */}
        <div className="mt-7 grid grid-cols-1 gap-8 md:grid-cols-2">
          {filteredUnits.map((unit) => (
            <ProductCard
              key={unit.id}
              unit={unit}
              onAssess={openAssessment}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
