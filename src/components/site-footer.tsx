import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock } from "lucide-react";
import { BoomtecLogo } from "@/components/boomtec-logo";
import { FooterNewsletter } from "@/components/footer-newsletter";
import { AssessmentPlainButton } from "@/components/assessment-trigger";

function LaurelBadge({
  metric,
  labelLine1,
  labelLine2,
}: {
  metric: string;
  labelLine1: string;
  labelLine2: string;
}) {
  return (
    <div className="relative inline-flex size-24 flex-col items-center justify-center text-center text-white">
      <svg
        viewBox="0 0 100 90"
        aria-hidden="true"
        className="absolute inset-0 size-full text-white/85"
        fill="none"
      >
        <path
          d="M32 76C18 68 11 52 14 35C16 24 23 15 32 10"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="3 6"
        />
        <path
          d="M68 76C82 68 89 52 86 35C84 24 77 15 68 10"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="3 6"
        />
        <path
          d="M26 70C15 61 11 46 15 31"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeDasharray="2 7"
        />
        <path
          d="M74 70C85 61 89 46 85 31"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeDasharray="2 7"
        />
      </svg>
      <span className="relative font-mono text-base font-extrabold leading-none text-white">
        {metric}
      </span>
      <span className="relative mt-1 text-[8px] font-bold tracking-wider text-white/80 uppercase leading-tight">
        {labelLine1}
        <br />
        {labelLine2}
      </span>
    </div>
  );
}

const FOOTER_MARQUEE_ITEMS = [
  { text: "Recovery", image: "/images/hero-plant.jpg", alt: "Heat recovery plant" },
  { text: "Engineering", image: "/images/orc-turbine-skid.jpg", alt: "ORC turbine skid" },
  { text: "Machinery", image: "/images/steam-compressor-unit.jpg", alt: "MVR compressor" },
  { text: "Precision", image: "/images/heat-exchanger-module.jpg", alt: "Heat exchanger" },
] as const;

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#0c1e21] text-[#a9b8b8]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 size-[32rem] rounded-full bg-[#1e8a8a]/22 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-0 size-[28rem] rounded-full bg-[#1e8a8a]/15 blur-[120px]"
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        fill="none"
        className="pointer-events-none absolute top-0 left-0 size-80 opacity-20"
      >
        {[0, 18, 36, 54, 72, 90, 108, 126].map((offset) => (
          <path
            key={offset}
            d={`M${offset} 0 C ${offset} 180, ${180 + offset * 0.4} 280, 0 ${340 - offset}`}
            stroke="#1e8a8a"
            strokeWidth="1"
          />
        ))}
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        fill="none"
        className="pointer-events-none absolute right-0 bottom-0 size-80 rotate-180 opacity-20"
      >
        {[0, 18, 36, 54, 72, 90, 108, 126].map((offset) => (
          <path
            key={offset}
            d={`M${offset} 0 C ${offset} 180, ${180 + offset * 0.4} 280, 0 ${340 - offset}`}
            stroke="#1e8a8a"
            strokeWidth="1"
          />
        ))}
      </svg>

      <div className="site-container relative z-10 pt-12 sm:pt-16">
        <div className="flex flex-col gap-5 rounded-[12px] border border-white/10 bg-white/[0.06] px-6 py-5 backdrop-blur-sm sm:px-8 sm:py-6 lg:flex-row lg:items-center lg:justify-between">
          <Link href="/" aria-label="Boomtec Home" className="inline-flex shrink-0">
            <BoomtecLogo inverted />
          </Link>
          <FooterNewsletter />
        </div>

        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Boomtec Home" className="inline-flex">
              <BoomtecLogo inverted />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#a9b8b8]">
              Developing engineered thermal recovery routes and heavy industrial machinery matched to real plant conditions.
            </p>

            <div className="mt-6 flex items-center gap-4">
              <LaurelBadge metric="42+" labelLine1="ACTIVE" labelLine2="PLANT SKIDS" />
              <LaurelBadge metric="98%" labelLine1="FLEET" labelLine2="UPTIME" />
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-base font-semibold text-white">Products</h2>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link
                  href="/products/magnetic-bearing-orc-turbine"
                  className="transition-colors hover:text-white"
                >
                  Magnetic-Bearing ORC
                </Link>
              </li>
              <li>
                <Link
                  href="/products/reaction-axial-flow-orc-turbine"
                  className="transition-colors hover:text-white"
                >
                  Axial-Flow ORC Turbine
                </Link>
              </li>
              <li>
                <Link
                  href="/products/saturated-back-pressure-steam-turbine"
                  className="transition-colors hover:text-white"
                >
                  Saturated Steam Turbines
                </Link>
              </li>
              <li>
                <Link
                  href="/products/magnetic-bearing-natural-gas-turbine"
                  className="transition-colors hover:text-white"
                >
                  Natural Gas Turbines
                </Link>
              </li>
              <li>
                <Link
                  href="/products/maglev-centrifugal-air-compressor"
                  className="transition-colors hover:text-white"
                >
                  Mag-Lev Compressors &amp; Chillers
                </Link>
              </li>
              <li>
                <Link
                  href="/products/gas-turbine-chp-series"
                  className="transition-colors hover:text-white"
                >
                  Gas Turbine CHP Series
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-base font-semibold text-white">Resources</h2>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link href="/contact" className="transition-colors hover:text-white">
                  Contact us
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-white">
                  About Boomtec
                </Link>
              </li>
              <li>
                <Link href="/case-studies" className="transition-colors hover:text-white">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link
                  href="/platforms"
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <span>Platforms</span>
                  <span className="rounded bg-[#1e8a8a] px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
                    New
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/news" className="transition-colors hover:text-white">
                  News &amp; Blog
                </Link>
              </li>
              <li>
                <AssessmentPlainButton className="text-left transition-colors hover:text-white">
                  Request Assessment
                </AssessmentPlainButton>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-base font-semibold text-white">Our Office</h2>
            <div className="mt-5 space-y-4 text-sm">
              <p className="leading-relaxed text-[#a9b8b8]">
                Equipment Fabrication &amp; String-Test Center, Jiangsu / Shanghai Corridor, China.
              </p>

              <div className="space-y-1">
                <p className="font-semibold text-white">P: +86 (021) 5080-4200</p>
                <p>
                  <a
                    href="mailto:engineering@boomtec-machinery.com"
                    className="font-semibold text-white transition-colors hover:text-[#1e8a8a]"
                  >
                    M: engineering@boomtec-machinery.com
                  </a>
                </p>
              </div>

              <p className="inline-flex items-center gap-2 text-xs text-[#a9b8b8]">
                <Clock className="size-4 text-[#1e8a8a]" aria-hidden="true" />
                <span>Mon–Fri 08:30–18:00 CST</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 overflow-hidden border-y border-dashed border-white/15 py-5 sm:py-7">
        <div className="animate-bexon-marquee items-center gap-8 sm:gap-12">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8 sm:gap-12 sm:pr-12">
              {FOOTER_MARQUEE_ITEMS.map((item) => (
                <React.Fragment key={`${dup}-${item.text}`}>
                  <div className="relative h-20 w-36 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#18292c] sm:h-24 sm:w-44">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="176px"
                      className="object-cover opacity-85"
                    />
                  </div>
                  <span
                    className="select-none text-5xl font-semibold tracking-tight sm:text-7xl lg:text-[5.25rem]"
                    style={{
                      WebkitTextFillColor: "transparent",
                      WebkitTextStroke: "1px rgba(255,255,255,0.22)",
                    }}
                  >
                    {item.text}
                  </span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="site-container relative z-10 py-6">
        <div className="flex flex-col items-center justify-between gap-4 text-xs text-[#a9b8b8] sm:flex-row">
          <p>
            © 2026{" "}
            <Link href="/" className="font-semibold text-white hover:text-[#1e8a8a]">
              Boomtec
            </Link>{" "}
            All right reserved
          </p>

          <div className="flex items-center gap-2.5">
            {[
              {
                label: "LinkedIn",
                path: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
              },
              {
                label: "X",
                path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
              },
              {
                label: "YouTube",
                path: "M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33zM9.75 15.02V8.48l5.75 3.27-5.75 3.27z",
              },
            ].map((social) => (
              <Link
                key={social.label}
                href="/contact"
                aria-label={social.label}
                className="inline-flex size-8 items-center justify-center rounded-full bg-white/10 text-[#a9b8b8] transition-colors hover:bg-[#1e8a8a] hover:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-3.5"
                  aria-hidden="true"
                >
                  <path d={social.path} />
                </svg>
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link href="/about" className="transition-colors hover:text-white">
              Standards &amp; QA
            </Link>
            <span aria-hidden="true" className="text-white/20">
              |
            </span>
            <Link href="/contact" className="transition-colors hover:text-white">
              Terms &amp; Assessment
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
