import React from "react";
import { ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { MachineryCatalog } from "@/components/machinery-catalog";
import { AssessmentBexonButton } from "@/components/assessment-trigger";
import { MACHINERY_CATALOG } from "@/data/boomtec-data";

export function EquipmentPageView() {
  return (
    <>
      <PageHero
        eyebrow="EQUIPMENT CATALOG"
        title="Modular industrial recovery machinery."
        subtitle="Factory-assembled turbine-generator skids, twin-screw vapor compressors, and high-pressure thermal recovery modules built to ASME, TEMA, and GB150 codes."
        breadcrumb="Equipment"
        action={
          <AssessmentBexonButton variant="primary">
            Request Sizing Check
          </AssessmentBexonButton>
        }
      />

      <MachineryCatalog />

      <section
        aria-labelledby="envelope-matrix-heading"
        className="bg-slate-50 py-14 sm:py-16"
      >
        <div className="site-container">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">
              OPERATING ENVELOPE MATRIX
            </p>
            <h2
              id="envelope-matrix-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl"
            >
              Side-by-side thermodynamic &amp; mechanical limits.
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
