import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Award } from "lucide-react";
import { BexonButton } from "@/components/bexon-button";
import type { MachineUnit } from "@/data/boomtec-data";

interface ProductCardProps {
  unit: MachineUnit;
  onAssess: (model: string) => void;
}

export function ProductCard({ unit, onAssess }: ProductCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-[14px] border border-[#c9d1d1] bg-white shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-[#1e8a8a]/70 hover:shadow-xl">
      <Link
        href={`/products/${unit.slug}`}
        aria-label={`Explore ${unit.name}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c1e21]"
      >
        <Image
          src={unit.image}
          alt={unit.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0c1e21]/85 via-[#0c1e21]/20 to-transparent"
        />

        <div className="absolute inset-x-4 top-4 flex flex-wrap items-center justify-between gap-2 sm:inset-x-5 sm:top-5">
          <span className="inline-flex items-center rounded-md bg-[#0c1e21]/85 px-2.5 py-1 font-mono text-xs font-semibold tracking-wider text-[#7be0e0] backdrop-blur-sm">
            {unit.model}
          </span>
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/92 px-3 py-1 text-xs font-semibold text-[#0c1e21] backdrop-blur-sm">
            {unit.categoryLabel}
          </span>
        </div>

        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 sm:inset-x-5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1e8a8a]/95 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
            <Award className="size-3.5" aria-hidden="true" />
            <span>{unit.seriesBadge}</span>
          </span>
          <span
            aria-hidden="true"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-[#0c1e21]/65 text-white backdrop-blur-sm transition-all duration-300 group-hover:rotate-45 group-hover:border-[#1e8a8a] group-hover:bg-[#1e8a8a]"
          >
            <ArrowUpRight className="size-4.5" />
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <h3 className="text-xl font-semibold tracking-tight text-[#0c1e21] sm:text-[1.45rem] sm:leading-snug">
            <Link
              href={`/products/${unit.slug}`}
              className="transition-colors hover:text-[#1e8a8a]"
            >
              {unit.name}
            </Link>
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#364e52]">
            {unit.tagline}
          </p>

          {/* 3-Column Divided Key Spec Strip */}
          <dl className="mt-5 grid grid-cols-1 divide-y divide-[#c9d1d1]/70 overflow-hidden rounded-[10px] border border-[#c9d1d1]/80 bg-[#ecf0f0]/60 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="px-3.5 py-3">
              <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#67787a]">
                Capacity
              </dt>
              <dd className="mt-0.5 font-mono text-xs font-bold text-[#0c1e21] sm:text-[13px]">
                {unit.capacityRange}
              </dd>
            </div>
            <div className="px-3.5 py-3">
              <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#67787a]">
                Thermal / Duty
              </dt>
              <dd className="mt-0.5 font-mono text-xs font-bold text-[#0c1e21] sm:text-[13px]">
                {unit.tempRange}
              </dd>
            </div>
            <div className="px-3.5 py-3">
              <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#67787a]">
                Performance
              </dt>
              <dd className="mt-0.5 font-mono text-xs font-bold text-[#1e8a8a] sm:text-[13px]">
                {unit.efficiency}
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-6 flex flex-col gap-3  sm:flex-row sm:items-center sm:justify-between">
          <BexonButton
            href={`/products/${unit.slug}`}
            variant="primary"
            className="w-full sm:w-auto"
          >
            Explore Product
          </BexonButton>

          <button
            type="button"
            onClick={() => onAssess(unit.model)}
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[#c9d1d1] bg-white px-5 text-sm font-semibold text-[#0c1e21] transition-colors hover:border-[#1e8a8a] hover:bg-[#d8e5e5]/40 hover:text-[#1e8a8a] sm:w-auto"
          >
            <span>Quick Sizing</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
