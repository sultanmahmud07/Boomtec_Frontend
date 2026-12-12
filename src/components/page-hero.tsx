"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight, Sparkles } from "lucide-react";
import { useSite } from "@/components/site-provider";

interface PageHeroProps {
  eyebrowEn: string;
  eyebrowZh: string;
  titleEn: string;
  titleZh: string;
  subtitleEn: string;
  subtitleZh: string;
  breadcrumbEn: string;
  breadcrumbZh: string;
  action?: React.ReactNode;
}

export function PageHero({
  eyebrowEn,
  eyebrowZh,
  titleEn,
  titleZh,
  subtitleEn,
  subtitleZh,
  breadcrumbEn,
  breadcrumbZh,
  action,
}: PageHeroProps) {
  const { isChinese } = useSite();

  return (
    <div className="px-2 sm:px-4">
      <section className="relative mx-auto max-w-[1400px] overflow-hidden rounded-b-[12px] bg-[#d8e5e5] px-5 py-12 sm:px-8 sm:py-16 lg:px-14 lg:py-20">
        <div className="relative">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex items-center gap-1.5 font-mono text-xs text-[#364e52]">
              <li>
                <Link href="/" className="hover:text-[#1e8a8a]">
                  {isChinese ? "首页" : "Home"}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5 text-[#67787a]" />
              </li>
              <li aria-current="page" className="font-semibold text-[#1e8a8a]">
                {isChinese ? breadcrumbZh : breadcrumbEn}
              </li>
            </ol>
          </nav>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <span className="bexon-eyebrow bg-white/75">
                <Sparkles className="size-3.5 text-[#1e8a8a]" aria-hidden="true" />
                <span>{isChinese ? eyebrowZh : eyebrowEn}</span>
              </span>
              <h1 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#0c1e21] sm:text-4xl lg:text-5xl lg:leading-[1.08]">
                {isChinese ? titleZh : titleEn}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#364e52]">
                {isChinese ? subtitleZh : subtitleEn}
              </p>
            </div>
            {action && <div className="shrink-0">{action}</div>}
          </div>
        </div>
      </section>
    </div>
  );
}
