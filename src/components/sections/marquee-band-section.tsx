import React from "react";
import { Sparkles } from "lucide-react";

export function MarqueeBandSection() {
  return (
    <div className="px-2 sm:px-4">
      <section
        aria-label="Core engineering capabilities marquee"
        className="mx-auto max-w-[1400px] overflow-hidden rounded-[12px] bg-[#1e8a8a] py-6 sm:py-8"
      >
        <div className="animate-bexon-marquee items-center gap-10">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-10 pr-10">
              <span className="bexon-stroke-text text-5xl font-bold tracking-tight uppercase sm:text-7xl lg:text-8xl">
                Recovery
              </span>
              <Sparkles className="size-10 text-white/80" aria-hidden="true" />
              <span className="bexon-stroke-text text-5xl font-bold tracking-tight uppercase sm:text-7xl lg:text-8xl">
                Precision
              </span>
              <Sparkles className="size-10 text-white/80" aria-hidden="true" />
              <span className="bexon-stroke-text text-5xl font-bold tracking-tight uppercase sm:text-7xl lg:text-8xl">
                Machinery
              </span>
              <Sparkles className="size-10 text-white/80" aria-hidden="true" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
