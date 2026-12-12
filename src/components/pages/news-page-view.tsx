"use client";

import React, { useState } from "react";
import { Newspaper, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { useSite } from "@/components/site-provider";
import { NEWS_DISPATCHES } from "@/data/boomtec-data";

const TAGS = ["All", "Equipment Release", "Field Reference", "Engineering Note"] as const;

export function NewsPageView() {
  const { isChinese, openAssessment } = useSite();
  const [selectedTag, setSelectedTag] = useState<(typeof TAGS)[number]>("All");

  const visibleItems =
    selectedTag === "All"
      ? NEWS_DISPATCHES
      : NEWS_DISPATCHES.filter((item) => item.tag === selectedTag);

  return (
    <>
      <PageHero
        eyebrowEn="NEWS & FIELD DISPATCHES"
        eyebrowZh="动态与技术简报"
        titleEn="Commissioning milestones & engineering notes."
        titleZh="设备交付里程碑与工业现场技术简报"
        subtitleEn="Field performance observations, hot-tap commissioning updates, and practical heat-recovery machinery selection guides."
        subtitleZh="追踪 Boomtec 在国内工业现场的持续运转数据、不停机并联改造进展与热交换选型笔记。"
        breadcrumbEn="News"
        breadcrumbZh="动态资讯"
        action={
          <button
            type="button"
            onClick={() => openAssessment()}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1e8a8a] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#166e6e]"
          >
            <span>{isChinese ? "申请工程评估" : "Request Assessment"}</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        }
      />

      <section className="bg-slate-50 py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            role="group"
            aria-label="Filter dispatches by category"
            className="flex flex-wrap gap-2"
          >
            {TAGS.map((tag) => {
              const active = selectedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedTag(tag)}
                  className={`min-h-10 rounded-full border px-4 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? "border-teal-700 bg-teal-700 text-white"
                      : "border-slate-300 bg-white text-slate-700 hover:border-teal-600/50 hover:text-slate-950"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {visibleItems.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 border-t-[3px] border-t-teal-600 bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-teal-700">
                      <Newspaper className="size-3.5" aria-hidden="true" />
                      <span>{item.tag}</span>
                    </span>
                    <time
                      dateTime={item.date}
                      className="font-mono text-slate-500"
                    >
                      {item.date}
                    </time>
                  </div>
                  <h2 className="mt-3 text-xl font-bold leading-snug text-slate-950">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {item.excerpt}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => openAssessment("", `Regarding dispatch: ${item.title}`)}
                    className="inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold text-teal-800 hover:text-teal-950"
                  >
                    <span>
                      {isChinese ? "咨询相关工程细节" : "Inquire about this deployment"}
                    </span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
