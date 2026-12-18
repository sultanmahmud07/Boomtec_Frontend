"use client";

import React, { useState } from "react";
import { ArrowUpRight, Factory, Flame, Gauge, ShieldAlert, Target } from "lucide-react";
import { useSite } from "@/components/site-provider";
import {
  INDUSTRIAL_REFERENCES,
  type IndustrialReference,
} from "@/data/boomtec-data";

const SECTORS: Array<"All" | IndustrialReference["sector"]> = [
  "All",
  "Petrochemical",
  "Chemical",
  "Metallurgy",
  "Paper & Pulp",
];

export function ApplicationsComparison() {
  const { openAssessment } = useSite();
  const [sector, setSector] = useState<"All" | IndustrialReference["sector"]>("All");

  const visibleReferences =
    sector === "All"
      ? INDUSTRIAL_REFERENCES
      : INDUSTRIAL_REFERENCES.filter((ref) => ref.sector === sector);

  return (
    <section
      id="projects"
      aria-labelledby="selected-applications-heading"
      className="bg-engineering-grid border-b border-slate-200 py-16 sm:py-20 lg:py-24"
    >
      <div className="site-container">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
            SELECTED APPLICATIONS
          </p>
          <h2
            id="selected-applications-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
          >
            Compare your plant conditions with relevant China industrial references.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            These projects are drawn from Boomtec&apos;s currently public materials. They illustrate application routes, not a promise of identical results for another site.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter references by industry sector"
          className="mt-8 flex flex-wrap gap-2"
        >
          {SECTORS.map((item) => {
            const active = sector === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => setSector(item)}
                className={`min-h-10 rounded-full border px-4 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? "border-[#1e8a8a] bg-[#1e8a8a] text-white shadow-xs"
                    : "border-[#c9d1d1] bg-white text-[#364e52] hover:border-[#1e8a8a] hover:text-[#0c1e21]"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {visibleReferences.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-[12px] border border-[#c9d1d1] border-t-[3px] border-t-[#1e8a8a] bg-white p-6 shadow-xs transition-shadow hover:shadow-md sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-teal-700">
                    <Factory className="size-3.5" aria-hidden="true" />
                    <span>{item.sector}</span>
                  </span>
                  <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-medium text-slate-700">
                    {item.region}
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-bold tracking-tight text-slate-950">
                  {item.title}
                </h3>

                <dl className="mt-5 space-y-3 border-t border-slate-100 pt-4 text-sm">
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-[9.5rem_1fr]">
                    <dt className="flex items-center gap-1.5 font-medium text-slate-500">
                      <Flame className="size-3.5 shrink-0 text-amber-600" aria-hidden="true" />
                      <span>Heat source</span>
                    </dt>
                    <dd className="font-medium text-slate-900">{item.heatSource}</dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-[9.5rem_1fr]">
                    <dt className="flex items-center gap-1.5 font-medium text-slate-500">
                      <Gauge className="size-3.5 shrink-0 text-teal-700" aria-hidden="true" />
                      <span>Pressure</span>
                    </dt>
                    <dd className="font-mono text-[13px] font-medium text-slate-900">
                      {item.pressureCondition}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-[9.5rem_1fr]">
                    <dt className="flex items-center gap-1.5 font-medium text-slate-500">
                      <ShieldAlert className="size-3.5 shrink-0 text-slate-500" aria-hidden="true" />
                      <span>Constraints</span>
                    </dt>
                    <dd className="text-slate-700">{item.processConstraint}</dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-[9.5rem_1fr]">
                    <dt className="flex items-center gap-1.5 font-medium text-slate-500">
                      <Target className="size-3.5 shrink-0 text-teal-700" aria-hidden="true" />
                      <span>Operating target</span>
                    </dt>
                    <dd className="text-slate-700">{item.operatingTarget}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Matched Machinery Route
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-slate-950">
                    {item.machineryRoute}
                  </p>
                  <p className="mt-1 font-mono text-xs text-teal-800">
                    {item.thermalRecovery} · {item.availability}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    openAssessment(
                      "",
                      `Similar to ${item.region} (${item.sector}): ${item.heatSource}`
                    )
                  }
                  className="inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-teal-700/30 bg-white px-3.5 text-xs font-semibold text-teal-800 transition-colors hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-teal-700"
                >
                  <span>Compare Route</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
