"use client";

import React, { useEffect, useState } from "react";

export function ScrollProgress() {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const doc = document.documentElement;
        const scrollable = doc.scrollHeight - window.innerHeight;
        const pct =
          scrollable > 0
            ? Math.min(100, Math.max(0, Math.round((window.scrollY / scrollable) * 100)))
            : 0;
        setPercent(pct);
        ticking = false;
      });
    };

    const raf = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
    };
  }, []);

  if (percent < 5) return null;

  const radius = 21;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label={`Scroll to top (${percent}% read)`}
      className="fixed right-5 bottom-5 z-30 inline-flex size-12 items-center justify-center rounded-full bg-white text-[#0c1e21] shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-[#1e8a8a]"
    >
      <svg className="size-12 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="#ecf0f0"
          strokeWidth="2.5"
        />
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="#1e8a8a"
          strokeWidth="2.5"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute font-mono text-[11px] font-bold text-[#0c1e21]">
        {percent}%
      </span>
    </button>
  );
}
