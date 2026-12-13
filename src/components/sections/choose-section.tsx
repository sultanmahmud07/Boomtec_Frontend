"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  Box,
  Headset,
  Lightbulb,
  Users,
} from "lucide-react";
import { SlidingText } from "@/components/bexon-button";
import { useSite } from "@/components/site-provider";
import { CHOOSE_FEATURES } from "@/data/boomtec-data";

export function ChooseSection() {
  const { isChinese } = useSite();
  const [activeIdx, setActiveIdx] = useState(1);

  const renderIcon = (kind: (typeof CHOOSE_FEATURES)[number]["icon"]) => {
    switch (kind) {
      case "cog":
        return <Lightbulb className="size-13 stroke-[1.35]" aria-hidden="true" />;
      case "award":
        return <Award className="size-13 stroke-[1.35]" aria-hidden="true" />;
      case "users":
        return <Users className="size-13 stroke-[1.35]" aria-hidden="true" />;
      case "headset":
        return <Headset className="size-13 stroke-[1.35]" aria-hidden="true" />;
    }
  };

  return (
    <section
      id="choose"
      aria-labelledby="choose-heading"
      className="bg-[#ecf0f0] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header matching Reference Image 1 */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#1e8a8a]">
            <Box className="size-4 fill-[#1e8a8a]/15 text-[#1e8a8a]" aria-hidden="true" />
            <span>{isChinese ? "选择 BOOMTEC" : "CHOOSE THE BEST"}</span>
          </div>
          <h2
            id="choose-heading"
            className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#0c1e21] sm:text-4xl lg:text-[3.1rem] lg:leading-[1.12]"
          >
            {isChinese
              ? "以专业工程能力赋能工业装置升级。"
              : "Empowering Plants with Expertise."}
          </h2>
        </div>

        {/* 4 Equal Cards matching Reference Image 1 */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CHOOSE_FEATURES.map((feat, idx) => {
            const isHighlighted = activeIdx === idx;
            return (
              <article
                key={feat.id}
                onMouseEnter={() => setActiveIdx(idx)}
                className={`group flex flex-col justify-between rounded-[10px] px-7 py-10 transition-all duration-300 ${
                  isHighlighted
                    ? "-translate-y-1 bg-[#1e8a8a] text-white shadow-xl"
                    : "bg-white text-[#0c1e21] shadow-xs hover:-translate-y-1 hover:bg-[#1e8a8a] hover:text-white hover:shadow-xl"
                }`}
              >
                <div>
                  <div
                    className={`mb-8 transition-colors duration-300 ${
                      isHighlighted
                        ? "text-white"
                        : "text-[#1e8a8a] group-hover:text-white"
                    }`}
                  >
                    {renderIcon(feat.icon)}
                  </div>

                  <h3
                    className={`text-xl font-semibold transition-colors duration-300 ${
                      isHighlighted
                        ? "text-white"
                        : "text-[#0c1e21] group-hover:text-white"
                    }`}
                  >
                    {isChinese ? feat.titleZh : feat.title}
                  </h3>

                  <p
                    className={`mt-3 text-sm leading-relaxed transition-colors duration-300 ${
                      isHighlighted
                        ? "text-white/90"
                        : "text-[#364e52] group-hover:text-white/90"
                    }`}
                  >
                    {feat.description}
                  </p>
                </div>

                <div className="mt-8">
                  <Link
                    href={feat.href}
                    className={`inline-flex items-center gap-2.5 text-sm font-semibold transition-colors duration-300 ${
                      isHighlighted
                        ? "text-white"
                        : "text-[#0c1e21] group-hover:text-white"
                    }`}
                  >
                    <SlidingText>
                      {isChinese ? "了解更多" : "Read More"}
                    </SlidingText>
                    <span
                      aria-hidden="true"
                      className="inline-flex size-7 items-center justify-center rounded-full bg-[#0c1e21] text-white transition-transform duration-300 ease-out group-hover:rotate-45"
                    >
                      <ArrowUpRight className="size-3.5" />
                    </span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
