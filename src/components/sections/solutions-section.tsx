"use client";

import React from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { BexonButton } from "@/components/bexon-button";
import { useSite } from "@/components/site-provider";
import { MACHINERY_CATALOG } from "@/data/boomtec-data";

export function SolutionsSection() {
  const { isChinese, openAssessment } = useSite();

  return (
    <section aria-labelledby="solutions-heading" className="py-14 sm:py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="bexon-eyebrow">
            <Sparkles className="size-3.5 text-[#1e8a8a]" aria-hidden="true" />
            <span>{isChinese ? "核心主机产品" : "OUR SOLUTIONS"}</span>
          </span>
          <h2
            id="solutions-heading"
            className="mt-4 text-3xl font-medium tracking-[-0.03em] text-[#0c1e21] sm:text-4xl lg:text-[3rem] lg:leading-[1.15]"
          >
            {isChinese ? (
              <>
                为工业现场量身定制的{" "}
                <span className="text-[#1e8a8a]">主机装备。</span>
              </>
            ) : (
              <>
                Tailored Machinery Solutions for{" "}
                <span className="text-[#1e8a8a]">Industrial Plants.</span>
              </>
            )}
          </h2>
        </div>

        <div className="mt-12 space-y-5">
          {MACHINERY_CATALOG.map((unit, idx) => (
            <article
              key={unit.id}
              className="group relative overflow-hidden rounded-[12px] bg-white px-6 py-7 transition-all duration-300 hover:bg-[#1e8a8a] sm:px-9 sm:py-9"
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-start gap-5 lg:max-w-md">
                  <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-xl border border-[#c9d1d1] bg-[#ecf0f0] font-mono text-base font-bold text-[#1e8a8a] transition-colors group-hover:border-white/25 group-hover:bg-white/15 group-hover:text-white">
                    0{idx + 1}
                  </span>
                  <div>
                    <p className="font-mono text-xs font-semibold tracking-wider text-[#1e8a8a] transition-colors group-hover:text-white/85">
                      {unit.model} · {unit.categoryLabel}
                    </p>
                    <h3 className="mt-1 text-xl font-semibold text-[#0c1e21] transition-colors group-hover:text-white sm:text-2xl">
                      {unit.name}
                    </h3>
                  </div>
                </div>

                <p className="max-w-md text-sm leading-relaxed text-[#364e52] transition-colors group-hover:text-white/90">
                  {unit.tagline}
                </p>

                <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
                  <span className="rounded-full border border-[#c9d1d1] bg-[#ecf0f0] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#0c1e21] transition-colors group-hover:border-white/30 group-hover:bg-white/15 group-hover:text-white">
                    {unit.capacityRange}
                  </span>
                  <button
                    type="button"
                    onClick={() => openAssessment(unit.model)}
                    aria-label={`Assess ${unit.model}`}
                    className="inline-flex size-12 items-center justify-center rounded-full border border-[#c9d1d1] bg-white text-[#0c1e21] transition-all duration-300 group-hover:rotate-45 group-hover:border-white group-hover:bg-[#0c1e21] group-hover:text-white"
                  >
                    <ArrowUpRight className="size-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <BexonButton href="/equipment" variant="primary">
            {isChinese ? "查看全部设备参数" : "More Machinery"}
          </BexonButton>
        </div>
      </div>
    </section>
  );
}
