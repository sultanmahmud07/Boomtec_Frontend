"use client";

import React, { useEffect, useState } from "react";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/boomtec-data";

export function AboutCustomerSlider() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) =>
        prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
      );
    }, 3000);
    return () => clearInterval(timer);
  }, [isPaused, activeIdx]);

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="relative flex h-full flex-col justify-between rounded-[12px] bg-white p-7 shadow-2xs sm:p-10"
    >
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ transform: `translateX(-${activeIdx * 100}%)` }}
        >
          {TESTIMONIALS.map((item) => (
            <div key={item.id} className="w-full shrink-0">
              <Quote
                className="size-12 fill-[#1e8a8a]/20 text-[#1e8a8a]"
                aria-hidden="true"
              />

              <blockquote className="mt-6 min-h-[8rem] text-base leading-relaxed text-[#364e52] sm:text-lg">
                {item.quote}
              </blockquote>

              <div className="mt-8 flex items-center gap-3.5 border-t border-dashed border-[#c9d1d1] pt-6 pr-24">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-[#d8e5e5] font-mono text-sm font-bold text-[#0c1e21]">
                  {item.initials}
                </span>
                <div>
                  <p className="text-base font-semibold text-[#0c1e21]">
                    {item.name}
                  </p>
                  <p className="text-xs text-[#67787a]">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination Pill Dots matching Reference Image 4 */}
      <div
        role="tablist"
        aria-label="Customer testimonials"
        className="absolute right-7 bottom-10 z-10 flex items-center gap-1.5 sm:right-10 sm:bottom-13"
      >
        {TESTIMONIALS.map((item, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={`View testimonial from ${item.name}`}
              onClick={() => setActiveIdx(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                active
                  ? "w-7 bg-[#1e8a8a]"
                  : "w-1.5 bg-[#c9d1d1] hover:bg-[#1e8a8a]/60"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
