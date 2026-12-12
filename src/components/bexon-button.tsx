import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface BexonButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "dark" | "light";
  type?: "button" | "submit";
  className?: string;
}

export function BexonButton({
  children,
  href,
  onClick,
  variant = "primary",
  type = "button",
  className = "",
}: BexonButtonProps) {
  const baseClasses =
    "group inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full p-[5px] pl-6 text-[15px] font-semibold leading-none whitespace-nowrap transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2";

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
      <span>{children}</span>
      <span
        aria-hidden="true"
        className={`inline-flex size-[42px] shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${iconCircleClasses}`}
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
