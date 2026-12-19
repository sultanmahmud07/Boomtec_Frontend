import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Home } from "lucide-react";
import { CaseStudiesCatalog } from "@/components/case-studies-catalog";
import { CtaBannerSection } from "@/components/sections/cta-banner-section";

export function CaseStudiesPageView() {
  return (
    <div className="bg-[#ecf0f0]">
      {/* Dark-Teal Full-Width Subpage Hero Banner */}
      <section
        aria-labelledby="case-studies-banner-heading"
        className="relative flex min-h-[15rem] w-full items-center justify-center overflow-hidden bg-[#0c1e21] px-4 py-12 text-center text-white sm:min-h-[18rem]"
      >
        <Image
          src="/images/case-petrochem-station.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1e8a8a]/50 via-[#0c1e21]/82 to-[#0c1e21]/92"
        />

        <div className="relative z-10 flex max-w-2xl flex-col items-center">
          <h1
            id="case-studies-banner-heading"
            className="text-3xl font-semibold tracking-tight text-white sm:text-5xl"
          >
            Case Studies
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#d8e5e5] sm:text-base">
            Verified industrial case studies across petrochemical, coal
            chemical, natural gas, steel, and geothermal bases.
          </p>

          <nav aria-label="Breadcrumb" className="mt-4">
            <ol className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0c1e21]/65 px-4 py-1.5 text-xs text-white/85 backdrop-blur-md">
              <li>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 text-[#1e8a8a] hover:text-white"
                >
                  <Home className="size-3.5" aria-hidden="true" />
                  <span className="text-white/85">Home</span>
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5 text-white/45" />
              </li>
              <li aria-current="page" className="font-semibold text-white">
                Case Studies
              </li>
            </ol>
          </nav>
        </div>
      </section>

      {/* Simplified Light 3-Column Filterable Case Studies Grid */}
      <CaseStudiesCatalog />

      {/* Standalone Reference-Matched Teal CTA Banner Section */}
      <CtaBannerSection />
    </div>
  );
}
