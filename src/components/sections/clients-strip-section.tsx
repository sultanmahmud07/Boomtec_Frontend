"use client";

import React from "react";
import { TRUST_PARTNER_BADGES } from "@/data/boomtec-data";

export function ClientsStripSection() {
  return (
    <div className="px-2 sm:px-4">
      <section
        aria-label="Engineering Standards and Certifications"
        className="mx-auto max-w-[1400px] overflow-hidden rounded-[12px] bg-[#1e8a8a] py-6 text-white sm:py-7"
      >
        <div className="animate-bexon-marquee items-center gap-4 sm:gap-5">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-4 pr-4 sm:gap-5 sm:pr-5">
              {TRUST_PARTNER_BADGES.map((badge) => (
                <div
                  key={`${dup}-${badge}`}
                  className="flex min-h-[5.25rem] min-w-[13.5rem] items-center justify-center rounded-[10px] border border-white/15 bg-white/[0.03] px-7 py-4 transition-colors hover:border-white/35 hover:bg-white/[0.08] sm:min-w-[15rem]"
                >
                  <span className="font-mono text-base font-bold tracking-[0.14em] text-white/95 sm:text-lg">
                    {badge}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
