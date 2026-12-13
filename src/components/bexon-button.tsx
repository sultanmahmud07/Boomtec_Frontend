import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface BexonButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "dark" | "light";
  shape?: "pill" | "rect";
  type?: "button" | "submit";
  className?: string;
}

export function SlidingText({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-flex h-[1.15em] overflow-hidden leading-[1.15em]">
      <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 inline-block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
      >
        {children}
      </span>
    </span>
  );
}

export function BexonButton({
  children,
  href,
  onClick,
  variant = "primary",
  shape = "pill",
  type = "button",
  className = "",
}: BexonButtonProps) {
  const shapeClasses =
    shape === "rect"
      ? "rounded-[10px] px-6 py-2.5 min-h-[54px]"
      : "rounded-full p-[5px] pl-6 min-h-[52px]";

  const baseClasses = `group inline-flex items-center justify-center gap-3 text-[15px] font-semibold leading-none whitespace-nowrap transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 ${shapeClasses}`;

  const variantClasses = {
    primary:
      "bg-[#1e8a8a] text-white hover:bg-[#166e6e] focus-visible:outline-[#1e8a8a]",
    dark: "bg-[#0c1e21] text-white hover:bg-[#18292c] focus-visible:outline-[#0c1e21]",
    light:
      "bg-white text-[#0c1e21] hover:bg-[#ecf0f0] focus-visible:outline-white",
  }[variant];

  const iconCircleClasses = {
    primary: "bg-[#0c1e21] text-white",
    dark: "bg-white text-[#0c1e21]",
    light: "bg-[#0c1e21] text-white",
  }[variant];

  const content = (
    <>
      <SlidingText>{children}</SlidingText>
      <span
        aria-hidden="true"
        className={`inline-flex size-[40px] shrink-0 items-center justify-center rounded-full transition-transform duration-300 ease-out group-hover:rotate-45 ${iconCircleClasses}`}
      >
        <ArrowUpRight className="size-4.5" />
      </span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={`${baseClasses} ${variantClasses} ${className}`}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${className}`}
    >
      {content}
    </button>
  );
}
