"use client";

import React, { useState } from "react";
import { Award, Headset, Lightbulb } from "lucide-react";

const ABOUT_CARDS = [
  {
    id: "solutions",
    title: "Innovative Solutions",
    description:
      "We stay ahead of plant thermal bottlenecks, engineering modular ORC and MVR skids matched to real process physics.",
    icon: "lightbulb" as const,
  },
  {
    id: "expertise",
    title: "Certified Engineering",
    description:
      "Recognized across industrial sectors, our ASME and GB150 certified hardware delivers verified uptime across continuous duty.",
    icon: "award" as const,
  },
  {
    id: "support",
    title: "Dedicated Support",
    description:
      "Our engineering team stays connected through PLC/SCADA telemetry to safeguard plant stability during every load shift.",
    icon: "headset" as const,
  },
];

export function AboutChooseGrid() {
  const [activeIdx, setActiveIdx] = useState(1);

  const renderIcon = (icon: (typeof ABOUT_CARDS)[number]["icon"]) => {
    switch (icon) {
      case "lightbulb":
        return <Lightbulb className="size-13 stroke-[1.35]" aria-hidden="true" />;
      case "award":
        return <Award className="size-13 stroke-[1.35]" aria-hidden="true" />;
      case "headset":
        return <Headset className="size-13 stroke-[1.35]" aria-hidden="true" />;
    }
  };

  return (
    <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
      {ABOUT_CARDS.map((card, idx) => {
        const active = activeIdx === idx;
        return (
          <article
            key={card.id}
            onMouseEnter={() => setActiveIdx(idx)}
            className={`group rounded-[10px] px-8 py-11 transition-all duration-300 ${
              active
                ? "-translate-y-1 bg-[#1e8a8a] text-white shadow-xl"
                : "bg-white text-[#0c1e21] shadow-2xs hover:-translate-y-1 hover:bg-[#1e8a8a] hover:text-white hover:shadow-xl"
            }`}
          >
            <div
              className={`mb-9 transition-colors duration-300 ${
                active ? "text-white" : "text-[#1e8a8a] group-hover:text-white"
              }`}
            >
              <span className="bexon-hover-bounce inline-flex">
                {renderIcon(card.icon)}
              </span>
            </div>

            <h3
              className={`text-xl font-semibold transition-colors duration-300 ${
                active ? "text-white" : "text-[#0c1e21] group-hover:text-white"
              }`}
            >
              {card.title}
            </h3>

            <p
              className={`mt-3 text-sm leading-relaxed transition-colors duration-300 ${
                active ? "text-white/90" : "text-[#364e52] group-hover:text-white/90"
              }`}
            >
              {card.description}
            </p>
          </article>
        );
      })}
    </div>
  );
}
