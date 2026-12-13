"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { BexonButton } from "@/components/bexon-button";
import { useSite } from "@/components/site-provider";
import { INDUSTRIAL_REFERENCES } from "@/data/boomtec-data";

export function ProjectsSection() {
  const { isChinese, openAssessment } = useSite();

  return (
    <div className="px-2 sm:px-4">
      <section
        aria-labelledby="projects-home-heading"
        className="mx-auto max-w-[1400px] overflow-hidden rounded-[12px] bg-[#0c1e21] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-14"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="bexon-eyebrow-dark">
              <Sparkles className="size-3.5 text-[#1e8a8a]" aria-hidden="true" />
              <span>
                {isChinese ? "典型工程参考" : "SELECTED APPLICATIONS"}
              </span>
            </span>
            <h2
              id="projects-home-heading"
              className="mt-4 text-3xl font-medium tracking-[-0.03em] text-white sm:text-4xl lg:text-[3rem] lg:leading-[1.12]"
            >
              {isChinese ? (
                <>
                  将您的厂区工况与{" "}
                  <span className="text-[#1e8a8a]">中国工业参考对比。</span>
                </>
              ) : (
                <>
                  Compare Plant Conditions with{" "}
                  <span className="text-[#1e8a8a]">China References.</span>
                </>
              )}
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <p className="max-w-md text-sm leading-relaxed text-[#a9b8b8] lg:text-right">
              Drawn from Boomtec&apos;s public materials — illustrating how recovery routes match heat source, pressure, and process limits.
            </p>
            <BexonButton href="/projects" variant="primary">
              {isChinese ? "查看全部案例" : "Explore Projects"}
            </BexonButton>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIAL_REFERENCES.slice(0, 3).map((ref) => (
            <article
              key={ref.id}
              className="group flex flex-col overflow-hidden rounded-[12px] border border-[#313d3d] bg-[#18292c] transition-all duration-300 hover:-translate-y-1 hover:border-[#1e8a8a]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={ref.image}
                  alt={ref.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#18292c] via-transparent to-transparent"
                />
                <span className="absolute top-4 left-4 rounded-full bg-[#0c1e21]/85 px-3 py-1 font-mono text-xs font-semibold text-[#1e8a8a] backdrop-blur">
                  {ref.sector} · {ref.region}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {ref.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#a9b8b8]">
                    {ref.heatSource}
                  </p>
                  <p className="mt-2 font-mono text-xs text-[#1e8a8a]">
                    {ref.machineryRoute}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#313d3d] pt-4">
                  <span className="font-mono text-xs font-semibold text-white">
                    {ref.thermalRecovery}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      openAssessment(
                        "",
                        `Similar to ${ref.region} (${ref.sector}): ${ref.heatSource}`
                      )
                    }
                    aria-label={`Compare route for ${ref.title}`}
                    className="inline-flex size-10 items-center justify-center rounded-full border border-[#313d3d] bg-[#0c1e21] text-white transition-all duration-300 group-hover:rotate-45 group-hover:border-[#1e8a8a] group-hover:bg-[#1e8a8a]"
                  >
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
