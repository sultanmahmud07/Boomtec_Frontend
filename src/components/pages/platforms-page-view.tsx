import React from "react";
import { CheckCircle2, Cpu, Gauge, Layers } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { AssessmentBexonButton } from "@/components/assessment-trigger";
import { ENGINEERING_PLATFORMS } from "@/data/boomtec-data";

const CYCLE_DECISION_ROWS = [
  {
    route: "BT-ORC Turbine Skid",
    source: "110°C–320°C liquid, thermal oil, or clean exhaust",
    output: "Grid / plant electrical power (450 kW – 3.2 MW)",
    bestWhen:
      "Plant has surplus thermal energy and values kWh offset over low-pressure steam.",
  },
  {
    route: "BT-MVR Screw Compressor",
    source: "95°C–245°C wet flash steam or low-pressure vapor",
    output: "Upgraded 0.3–1.8 MPa process steam header",
    bestWhen:
      "Site imports live boiler steam while venting flash vapor to cooling towers.",
  },
  {
    route: "BT-EXP Back-Pressure Expander",
    source: "1.0–4.0 MPa high-pressure steam header let-down",
    output: "350 kW – 4.5 MW shaft power + regulated header",
    bestWhen:
      "Existing PRV valves throttle high-pressure steam across a constant ΔP.",
  },
  {
    route: "BT-PHE Hybrid Exchanger",
    source: "85°C–650°C corrosive, sour, or particulate streams",
    output: "1.8–18 MWth direct thermal transfer",
    bestWhen:
      "Fouling tolerance, low ΔP, or zero cross-contamination barrier is critical.",
  },
];

export function PlatformsPageView() {
  return (
    <>
      <PageHero
        eyebrow="ENGINEERING PLATFORMS"
        title="Systematic route matching from pinch audit to DCS handoff."
        subtitle="Boomtec standardizes thermodynamic screening, skid mechanical integration, and condition-monitoring telemetry so equipment integrates cleanly without disrupting host production."
        breadcrumb="Platforms"
        action={
          <AssessmentBexonButton variant="primary">
            Start Route Audit
          </AssessmentBexonButton>
        }
      />

      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="site-container">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {ENGINEERING_PLATFORMS.map((stage) => (
              <article
                key={stage.step}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 border-t-[3px] border-t-teal-600 bg-slate-50/60 p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold tracking-wider text-teal-700">
                      {stage.code}
                    </span>
                    <span className="font-mono text-3xl font-extrabold text-slate-300">
                      {stage.step}
                    </span>
                  </div>
                  <h2 className="mt-3 text-xl font-bold text-slate-950">
                    {stage.title}
                  </h2>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#1e8a8a]">
                    {stage.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {stage.summary}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-slate-200 pt-4">
                  {stage.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-slate-800"
                    >
                      <CheckCircle2
                        className="size-4 shrink-0 text-teal-700"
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

      <section className="bg-engineering-grid py-16 sm:py-20">
        <div className="site-container">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">
              ROUTE SELECTION LOGIC
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              How we match cycle architecture to your plant physics.
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {CYCLE_DECISION_ROWS.map((row) => (
              <div
                key={row.route}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div className="flex items-center gap-2 text-teal-800">
                  <Layers className="size-4 shrink-0" aria-hidden="true" />
                  <h3 className="text-lg font-bold text-slate-950">{row.route}</h3>
                </div>
                <dl className="mt-4 space-y-2.5 text-sm">
                  <div className="flex items-start gap-2">
                    <Gauge className="mt-0.5 size-4 shrink-0 text-amber-600" aria-hidden="true" />
                    <div>
                      <dt className="inline font-semibold text-slate-700">
                        Input Stream:{" "}
                      </dt>
                      <dd className="inline text-slate-600">{row.source}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Cpu className="mt-0.5 size-4 shrink-0 text-teal-700" aria-hidden="true" />
                    <div>
                      <dt className="inline font-semibold text-slate-700">Output: </dt>
                      <dd className="inline text-slate-600">{row.output}</dd>
                    </div>
                  </div>
                  <p className="border-t border-slate-100 pt-2.5 text-xs leading-relaxed text-slate-600">
                    <strong className="text-slate-800">Ideal fit:</strong> {row.bestWhen}
                  </p>
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
