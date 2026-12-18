import React from "react";
import Link from "next/link";
import { ChevronRight, Sparkles } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumb: string;
  action?: React.ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
  action,
}: PageHeroProps) {
  return (
    <section className="relative w-full overflow-hidden bg-[#d8e5e5] py-12 sm:py-16 lg:py-20">
      <div className="site-container relative">
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex items-center gap-1.5 font-mono text-xs text-[#364e52]">
            <li>
              <Link href="/" className="hover:text-[#1e8a8a]">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3.5 text-[#67787a]" />
            </li>
            <li aria-current="page" className="font-semibold text-[#1e8a8a]">
              {breadcrumb}
            </li>
          </ol>
        </nav>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="bexon-eyebrow bg-white/75">
              <Sparkles className="size-3.5 text-[#1e8a8a]" aria-hidden="true" />
              <span>{eyebrow}</span>
            </span>
            <h1 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#0c1e21] sm:text-4xl lg:text-5xl lg:leading-[1.08]">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#364e52]">
              {subtitle}
            </p>
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      </div>
    </section>
  );
}
