import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { BexonButton } from "@/components/bexon-button";
import { PROJECT_CASES } from "@/data/boomtec-data";

export function ProjectsSection() {
  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-home-heading"
      className="w-full overflow-hidden bg-[#0c1e21] py-16 text-white sm:py-20"
    >
      <div className="site-container">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="bexon-eyebrow-dark">
              <Sparkles className="size-3.5 text-[#1e8a8a]" aria-hidden="true" />
              <span>CASE STUDIES</span>
            </span>
            <h2
              id="case-studies-home-heading"
              className="mt-4 text-3xl font-medium tracking-[-0.03em] text-white sm:text-4xl lg:text-[3rem] lg:leading-[1.12]"
            >
              Compare Plant Conditions with{" "}
              <span className="text-[#1e8a8a]">Verified Case Studies.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <p className="max-w-md text-sm leading-relaxed text-[#a9b8b8] lg:text-right">
              Drawn from Boomtec&apos;s corporate brochure — showcasing real
              industrial installations across petrochemical, coal chemical,
              steel, and geothermal bases.
            </p>
            <BexonButton href="/case-studies" variant="primary">
              Explore Case Studies
            </BexonButton>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECT_CASES.slice(0, 3).map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-[12px] border border-[#313d3d] bg-[#18292c] transition-all duration-300 hover:-translate-y-1 hover:border-[#1e8a8a]"
            >
              <Link
                href={`/case-studies/${item.slug}`}
                className="relative aspect-[16/10] w-full overflow-hidden"
              >
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#18292c] via-transparent to-transparent"
                />
                <span className="absolute top-4 left-4 rounded-full bg-[#0c1e21]/85 px-3 py-1 font-mono text-xs font-semibold text-[#7be0e0] backdrop-blur">
                  {item.sectorLabel} · {item.region}
                </span>
              </Link>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    <Link
                      href={`/case-studies/${item.slug}`}
                      className="transition-colors hover:text-[#7be0e0]"
                    >
                      {item.title}
                    </Link>
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#a9b8b8]">
                    {item.heatSource}
                  </p>
                  <p className="mt-2 font-mono text-xs text-[#7be0e0]">
                    {item.configuration}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#313d3d] pt-4">
                  <span className="font-mono text-xs font-semibold text-white">
                    {item.installedCapacity}
                  </span>
                  <Link
                    href={`/case-studies/${item.slug}`}
                    aria-label={`View case study for ${item.title}`}
                    className="inline-flex size-10 items-center justify-center rounded-full border border-[#313d3d] bg-[#0c1e21] text-white transition-all duration-300 group-hover:rotate-45 group-hover:border-[#1e8a8a] group-hover:bg-[#1e8a8a]"
                  >
                    <ArrowUpRight className="size-4.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
