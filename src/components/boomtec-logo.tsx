import React from "react";

interface BoomtecLogoProps {
  inverted?: boolean;
  className?: string;
}

export function BoomtecLogo({ inverted = false, className = "" }: BoomtecLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M20 5L32.99 12.5V27.5L20 35L7.01 27.5V12.5L20 5Z"
          stroke={inverted ? "#a9b8b8" : "#364e52"}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M20 5L26 16.5L32.99 12.5"
          stroke="#1e8a8a"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M32.99 27.5L20 23.5L20 35"
          stroke="#1e8a8a"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.01 12.5L14 23.5L7.01 27.5"
          stroke={inverted ? "#ffffff" : "#0c1e21"}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="5.5" r="2.6" fill="#1e8a8a" />
        <circle cx="32.5" cy="12.8" r="2.6" fill="#1e8a8a" />
        <circle cx="32.5" cy="27.2" r="2.6" fill="#1e8a8a" />
        <circle cx="20" cy="34.5" r="2.6" fill={inverted ? "#ffffff" : "#0c1e21"} />
        <circle cx="7.5" cy="27.2" r="2.6" fill="#1e8a8a" />
        <circle cx="7.5" cy="12.8" r="2.6" fill={inverted ? "#ffffff" : "#0c1e21"} />
        <circle
          cx="20"
          cy="20"
          r="5"
          fill={inverted ? "#0c1e21" : "#ffffff"}
          stroke={inverted ? "#ffffff" : "#0c1e21"}
          strokeWidth="2.2"
        />
        <circle cx="20" cy="20" r="2.2" fill="#1e8a8a" />
      </svg>
      <span
        className={`text-[1.45rem] font-extrabold tracking-tight leading-none ${
          inverted ? "text-white" : "text-[#0c1e21]"
        }`}
      >
        boom<span className="text-[#1e8a8a]">tec</span>
      </span>
    </span>
  );
}
