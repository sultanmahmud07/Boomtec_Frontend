"use client";

import React from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { MachineryCatalog } from "@/components/machinery-catalog";
import { useSite } from "@/components/site-provider";
import { MACHINERY_CATALOG } from "@/data/boomtec-data";

export function EquipmentPageView() {
  const { isChinese, openAssessment } = useSite();

  return (
    <>
      <PageHero
        eyebrowEn="EQUIPMENT CATALOG"
        eyebrowZh="主机装备目录"
        titleEn="Modular industrial recovery machinery."
        titleZh="模块化工业余热与蒸汽回收主机"
        subtitleEn="Factory-assembled turbine-generator skids, twin-screw vapor compressors, and high-pressure thermal recovery modules built to ASME, TEMA, and GB150 codes."
        subtitleZh="按热源品位、压力边界与连续生产可靠性需求打造的成套撬装主机，出厂前完成 72 小时联调测试。"
        breadcrumbEn="Equipment"
        breadcrumbZh="核心设备"
        action={
          <button
            type="button"
            onClick={() => openAssessment()}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1e8a8a] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#166e6e]"
          >
            <span>{isChinese ? "申请选型评估" : "Request Sizing Check"}</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        }
      />

      <MachineryCatalog
        isChinese={isChinese}
        onSelectForAssessment={(modelName) => openAssessment(modelName)}
      />

      {/* Operating Envelope Comparison Table */}
      <section
        aria-labelledby="envelope-matrix-heading"
        className="bg-slate-50 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">
              {isChinese ? "工况边界对比" : "OPERATING ENVELOPE MATRIX"}
            </p>
            <h2
              id="envelope-matrix-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl"
            >
              {isChinese
                ? "各系列核心主机关键参数一览"
                : "Side-by-side thermodynamic & mechanical limits."}
            </h2>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-100/80 font-mono text-xs uppercase tracking-wider text-slate-600">
                  <th scope="col" className="px-5 py-3.5 font-semibold">
                    Model
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">
                    Category
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">
                    Capacity
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">
                    Temp Range
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">
                    Pressure
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">
                    Standards
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {MACHINERY_CATALOG.map((unit) => (
                  <tr key={unit.id} className="hover:bg-slate-50/70">
                    <th
                      scope="row"
                      className="px-5 py-4 font-mono font-bold text-teal-800"
                    >
                      {unit.model}
                    </th>
                    <td className="px-5 py-4 font-medium text-slate-900">
                      {unit.categoryLabel}
                    </td>
                    <td className="px-5 py-4 font-mono text-slate-700">
                      {unit.capacityRange}
                    </td>
                    <td className="px-5 py-4 font-mono text-slate-700">
                      {unit.tempRange}
                    </td>
                    <td className="px-5 py-4 font-mono text-slate-700">
                      {unit.pressureRating}
                    </td>
                    <td className="px-5 py-4 font-mono text-xs text-slate-600">
                      {unit.standards.join(" · ")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex items-center gap-2.5 text-xs text-slate-600">
            <ShieldCheck className="size-4 shrink-0 text-teal-700" aria-hidden="true" />
            <span>
              Custom wetted alloys (316L, Duplex 2205, Inconel 625) and IECEx Zone 2 electrical packages available per site spec.
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
