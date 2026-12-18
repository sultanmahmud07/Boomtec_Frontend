import React from "react";
import Image from "next/image";
import { Box, ChevronsRight } from "lucide-react";
import { BexonButton } from "@/components/bexon-button";
import { ParallaxFrame } from "@/components/parallax-frame";

interface AboutProgressSectionProps {
  progressStyle?: "notched" | "glass";
}

export function AboutProgressSection({
  progressStyle = "notched",
}: AboutProgressSectionProps) {
  return (
    <section
      aria-labelledby="about-home-heading"
      className="relative w-full overflow-hidden bg-[#d8e5e5] py-14 sm:py-20"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 360 360"
        fill="none"
        className="pointer-events-none absolute top-0 left-0 size-72 opacity-25"
      >
        {[0, 16, 32, 48, 64, 80, 96].map((offset) => (
          <path
            key={offset}
            d={`M${offset} 0 C ${offset} 150, ${140 + offset * 0.4} 240, 0 ${300 - offset}`}
            stroke="#1e8a8a"
            strokeWidth="1"
          />
        ))}
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 360 360"
        fill="none"
        className="pointer-events-none absolute right-0 bottom-0 size-72 rotate-180 opacity-25"
      >
        {[0, 16, 32, 48, 64, 80, 96].map((offset) => (
          <path
            key={offset}
            d={`M${offset} 0 C ${offset} 150, ${140 + offset * 0.4} 240, 0 ${300 - offset}`}
            stroke="#1e8a8a"
            strokeWidth="1"
          />
        ))}
      </svg>

      <div className="site-container relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3.8] w-full overflow-hidden rounded-[12px] bg-[#0c1e21] shadow-sm">
            <ParallaxFrame className="size-full">
              <Image
                src="/images/orc-turbine-skid.jpg"
                alt="Boomtec modular ORC turbine skid assembly"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </ParallaxFrame>

            {progressStyle === "glass" ? (
              <div className="absolute bottom-4 left-4 z-10 w-[calc(100%-2rem)] max-w-[18.5rem] rounded-[10px] border border-white/15 bg-[#0c1e21]/65 p-5 text-white backdrop-blur-md shadow-lg sm:p-6">
                <h3 className="text-lg font-semibold text-white">
                  Recovery Progress
                </h3>
                <div className="mt-4 space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-xs font-medium text-white/85 sm:text-sm">
                      <span>Thermal Efficiency</span>
                      <span className="font-mono font-bold text-white">92%</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                      <div className="h-full w-[92%] rounded-full bg-[#1e8a8a]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs font-medium text-white/85 sm:text-sm">
                      <span>Fleet Availability</span>
                      <span className="font-mono font-bold text-white">98%</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                      <div className="h-full w-[98%] rounded-full bg-[#1e8a8a]" />
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="absolute bottom-0 left-0 z-10 w-[86%] max-w-[19rem] rounded-tr-[18px] bg-[#d8e5e5] pt-3 pr-3 sm:w-[68%] sm:max-w-[20.5rem]">
                <div className="rounded-[10px] bg-white p-5 shadow-sm sm:p-6">
                  <h3 className="text-lg font-semibold text-[#0c1e21]">
                    Recovery Progress
                  </h3>
                  <div className="mt-4 space-y-4">
                    <div>
                      <div className="flex items-center justify-between text-xs font-medium text-[#364e52] sm:text-sm">
                        <span>Thermal Efficiency</span>
                        <span className="font-mono font-bold text-[#0c1e21]">92%</span>
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#ecf0f0]">
                        <div className="h-full w-[92%] rounded-full bg-[#1e8a8a]" />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-xs font-medium text-[#364e52] sm:text-sm">
                        <span>Fleet Availability</span>
                        <span className="font-mono font-bold text-[#0c1e21]">98%</span>
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#ecf0f0]">
                        <div className="h-full w-[98%] rounded-full bg-[#1e8a8a]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#1e8a8a]">
            <Box className="size-4 fill-[#1e8a8a]/15 text-[#1e8a8a]" aria-hidden="true" />
            <span>GET TO KNOW US</span>
          </div>

          <h2
            id="about-home-heading"
            className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#0c1e21] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
          >
            Driving Innovation and Reliability for Industrial Plants Worldwide.
          </h2>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-[12px] bg-white p-6">
              <h3 className="text-lg font-semibold text-[#0c1e21]">Our Mission</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#364e52]">
                Match every recovery route strictly to host plant heat source, ΔP limits, and continuous uptime.
              </p>
              <ul className="mt-4 space-y-2 text-xs font-medium text-[#364e52]">
                <li className="flex items-center gap-2">
                  <ChevronsRight className="size-4 shrink-0 text-[#1e8a8a]" aria-hidden="true" />
                  <span>Zero Upstream Disruption</span>
                </li>
                <li className="flex items-center gap-2">
                  <ChevronsRight className="size-4 shrink-0 text-[#1e8a8a]" aria-hidden="true" />
                  <span>72-Hr Factory String Tests</span>
                </li>
                <li className="flex items-center gap-2">
                  <ChevronsRight className="size-4 shrink-0 text-[#1e8a8a]" aria-hidden="true" />
                  <span>Continuous Plant Growth</span>
                </li>
              </ul>
            </div>

            <div className="rounded-[12px] bg-white p-6">
              <h3 className="text-lg font-semibold text-[#0c1e21]">Our Vision</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#364e52]">
                Standardize modular ORC, MVR, and hybrid exchanger skids for heavy industry decarbonization.
              </p>
              <ul className="mt-4 space-y-2 text-xs font-medium text-[#364e52]">
                <li className="flex items-center gap-2">
                  <ChevronsRight className="size-4 shrink-0 text-[#1e8a8a]" aria-hidden="true" />
                  <span>ASME &amp; GB150 Metallurgy</span>
                </li>
                <li className="flex items-center gap-2">
                  <ChevronsRight className="size-4 shrink-0 text-[#1e8a8a]" aria-hidden="true" />
                  <span>DCS / SCADA Telemetry</span>
                </li>
                <li className="flex items-center gap-2">
                  <ChevronsRight className="size-4 shrink-0 text-[#1e8a8a]" aria-hidden="true" />
                  <span>Sustainable Plant Yield</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-5">
            <BexonButton
              href="/about"
              variant="primary"
              shape="rect"
              className="w-full"
            >
              Learn More About Us
            </BexonButton>
          </div>
        </div>
      </div>
    </section>
  );
}
