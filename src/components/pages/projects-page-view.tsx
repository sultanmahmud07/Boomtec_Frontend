"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { ApplicationsComparison } from "@/components/applications-comparison";
import { useSite } from "@/components/site-provider";

export function ProjectsPageView() {
  const { isChinese, openAssessment } = useSite();

  return (
    <>
      <PageHero
        eyebrowEn="CHINA INDUSTRIAL REFERENCES"
        eyebrowZh="中国工业工程案例"
        titleEn="Real plant routes matched to real constraints."
        titleZh="面向真实工业边界的工程应用参考"
        subtitleEn="Review how Boomtec pairs ORC skids, MVR vapor compressors, and high-pressure exchangers with petrochemical, chemical, metallurgy, and paper mill streams."
        subtitleZh="查阅石化、化工、冶金及造纸行业代表性公开运行工况与对应的主机装备匹配路线。"
        breadcrumbEn="Projects"
        breadcrumbZh="工程案例"
        action={
          <button
            type="button"
            onClick={() => openAssessment()}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1e8a8a] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#166e6e]"
          >
            <span>{isChinese ? "比对您的工厂工况" : "Benchmark Your Plant"}</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        }
      />

      <ApplicationsComparison
        isChinese={isChinese}
        onCompareRoute={(refSummary) => openAssessment("", refSummary)}
      />
    </>
  );
}
