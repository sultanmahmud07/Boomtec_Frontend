import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  ChevronRight,
  Home,
  ShieldCheck,
  Star,
} from "lucide-react";
import { AboutProgressSection } from "@/components/sections/about-progress-section";
import { BexonButton } from "@/components/bexon-button";
import {
  AssessmentBexonButton,
  AssessmentPlainButton,
} from "@/components/assessment-trigger";
import { AboutChooseGrid } from "@/components/about-choose-grid";
import { AboutCustomerSlider } from "@/components/about-customer-slider";
import { ParallaxFrame } from "@/components/parallax-frame";
import {
  APPLICATION_FIELDS,
  TRUST_PARTNER_BADGES,
} from "@/data/boomtec-data";

export function AboutPageView() {
  return (
    <div className="bg-[#ecf0f0]">
      {/* Dark-Teal Full-Width Banner matching Contact Page */}
      <section
        aria-labelledby="about-banner-heading"
        className="relative flex min-h-[15rem] w-full items-center justify-center overflow-hidden bg-[#0c1e21] px-4 py-12 text-center text-white sm:min-h-[18rem]"
      >
        <Image
          src="/images/hero-plant.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1e8a8a]/45 via-[#0c1e21]/80 to-[#0c1e21]/90"
        />

        <div className="relative z-10 flex flex-col items-center">
          <h1
            id="about-banner-heading"
            className="text-3xl font-semibold tracking-tight text-white sm:text-5xl"
          >
            About Us
          </h1>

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
                About Us
              </li>
            </ol>
          </nav>
        </div>
      </section>

      {/* SECTION 1: CHOOSE THE BEST — 3 Cards + Request a Call (Reference Image 1) */}
      <section aria-labelledby="about-choose-heading" className="py-16 sm:py-20">
        <div className="site-container">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="bexon-eyebrow bg-white/75">
                <Box className="size-3.5 fill-[#1e8a8a]/20 text-[#1e8a8a]" aria-hidden="true" />
                <span>CHOOSE THE BEST</span>
              </span>
              <h2
                id="about-choose-heading"
                className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#0c1e21] sm:text-4xl lg:text-[3rem] lg:leading-[1.12]"
              >
                Empowering Industry
                <br />
                with <span className="text-[#1e8a8a]">Expertise.</span>
              </h2>
            </div>

            <AssessmentBexonButton variant="primary">
              Request a Call
            </AssessmentBexonButton>
          </div>

          <AboutChooseGrid />
        </div>
      </section>

      {/* SECTION 2: GET TO KNOW US — Scroll-Moving Image + Glass Progress Card (Reference Image 2) */}
      <AboutProgressSection progressStyle="glass" />

      {/* SECTION 2.5: APPLICATIONS — Eight Core Application Areas (Brochure P11) */}
      <section
        id="applications"
        aria-labelledby="about-applications-heading"
        className="relative overflow-hidden border-y border-[#c9d1d1]/70 bg-white py-16 sm:py-20"
      >
        {/* Subtle Decorative Diagonal Wedge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-[34rem] -rotate-[26deg] bg-[#d8e5e5]/55 sm:h-96 sm:w-[42rem]"
        />

        <div className="site-container relative z-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="bexon-eyebrow bg-[#ecf0f0]/80">
                <Box
                  className="size-3.5 fill-[#1e8a8a]/20 text-[#1e8a8a]"
                  aria-hidden="true"
                />
                <span>APPLICATIONS</span>
              </span>
              <h2
                id="about-applications-heading"
                className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#0c1e21] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
              >
                Applications Across{" "}
                <span className="text-[#1e8a8a]">Eight Core Sectors.</span>
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#364e52]">
                Eight application areas covering industrial energy saving, new
                energy and power equipment.
              </p>
            </div>

            <BexonButton href="/products" variant="primary" className="w-fit">
              Explore Products
            </BexonButton>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {APPLICATION_FIELDS.map((field) => (
              <article
                key={field.code}
                className="group flex flex-col justify-between rounded-[12px] border border-[#c9d1d1] bg-[#ecf0f0]/40 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1e8a8a] hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-center gap-3 border-b border-[#c9d1d1]/70 pb-4">
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-[#d8e5e5] font-mono text-sm font-bold text-[#1e8a8a] transition-colors group-hover:bg-[#1e8a8a] group-hover:text-white">
                      {field.code}
                    </span>
                    <h3 className="text-base font-semibold leading-snug text-[#0c1e21]">
                      {field.title}
                    </h3>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm leading-snug text-[#364e52]">
                    {field.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#1e8a8a]"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/products/${field.productSlug}`}
                  className="mt-5 inline-flex items-center justify-between gap-2 border-t border-[#c9d1d1]/60 pt-3.5 text-xs font-semibold text-[#0c1e21] transition-colors group-hover:text-[#1e8a8a]"
                >
                  <span>{field.matchedLabel}</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-4 rounded-[12px] border border-[#1e8a8a]/25 bg-[#d8e5e5]/45 px-5 py-4 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-2.5 text-sm text-[#0c1e21] sm:items-center">
              <ShieldCheck
                className="mt-0.5 size-4.5 shrink-0 text-[#1e8a8a] sm:mt-0"
                aria-hidden="true"
              />
              <span>
                All of the above applications have delivery records; selection
                can be customized by medium, parameters and site conditions.
              </span>
            </div>

            <AssessmentPlainButton className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1e8a8a] transition-colors hover:text-[#0c1e21]">
              <span>Request Custom Selection</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </AssessmentPlainButton>
          </div>
        </div>
      </section>

      {/* SECTION 3: Light Standards Marquee with Centered Frosted Circle (Reference Image 3) */}
      <section
        aria-label="Industrial partners and certifications"
        className="relative overflow-hidden bg-[#ecf0f0] py-16 sm:py-24"
      >
        <div className="animate-bexon-marquee items-center gap-5">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-5 pr-5">
              {TRUST_PARTNER_BADGES.map((badge) => (
                <div
                  key={`${dup}-${badge}`}
                  className="flex min-h-[6rem] min-w-[14rem] items-center justify-center rounded-[10px] bg-white px-8 py-5 shadow-2xs sm:min-w-[16rem]"
                >
                  <span className="font-mono text-base font-bold tracking-[0.14em] text-[#67787a] sm:text-lg">
                    {badge}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Centered Frosted Dashed Circle */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-4">
          <div className="pointer-events-auto flex size-48 flex-col items-center justify-center rounded-full border border-dashed border-[#c9d1d1] bg-[#ecf0f0]/80 p-5 text-center shadow-xs backdrop-blur-md sm:size-56">
            <p className="text-sm font-semibold leading-snug text-[#0c1e21] sm:text-base">
              Join Over{" "}
              <span className="inline-block rounded-full bg-[#1e8a8a] px-2.5 py-0.5 font-mono text-xs font-bold text-white">
                42+
              </span>{" "}
              Industrial Plants with{" "}
              <Link
                href="/contact"
                className="underline decoration-[#1e8a8a] underline-offset-4 hover:text-[#1e8a8a]"
              >
                Boomtec
              </Link>{" "}
              Here
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: Hear from Our Customer + Scroll-Moving Photo + 4.9 Notched Card (Reference Image 4) */}
      <section aria-labelledby="about-customer-heading" className="pb-20 pt-4">
        <div className="site-container">
          <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
            {/* Left White Auto-Sliding Testimonial Card */}
            <div className="lg:col-span-6">
              <AboutCustomerSlider />
            </div>

            {/* Right Scroll-Moving Parallax Photo + Notched 4.9 Rating Card */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[25rem] w-full overflow-hidden rounded-[12px] bg-[#0c1e21]">
                <ParallaxFrame className="absolute inset-0">
                  <Image
                    src="/images/steam-compressor-unit.jpg"
                    alt="Boomtec steam compressor and recovery plant installation"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </ParallaxFrame>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0c1e21]/75 via-[#0c1e21]/20 to-[#0c1e21]/55"
                />

                <div className="absolute top-7 left-7 z-10 sm:top-9 sm:left-9">
                  <h2
                    id="about-customer-heading"
                    className="text-3xl font-semibold tracking-tight text-white sm:text-4xl sm:leading-[1.12]"
                  >
                    Hear from Our
                    <br />
                    <span className="text-white/55">Customer.</span>
                  </h2>
                </div>

                {/* Bottom-Right Notched #1e8a8a Rating Box */}
                <div className="absolute right-0 bottom-0 z-10 rounded-tl-[18px] bg-[#ecf0f0] pt-3 pl-3">
                  <div className="min-w-[11.5rem] rounded-[10px] bg-[#1e8a8a] px-6 py-6 text-white sm:min-w-[13rem]">
                    <p className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                      4.9
                    </p>
                    <div
                      className="mt-4 flex items-center gap-1 text-white"
                      aria-label="5 out of 5 stars"
                    >
                      {[0, 1, 2, 3, 4].map((star) => (
                        <Star
                          key={star}
                          className="size-3.5 fill-current"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="mt-1.5 text-xs text-white/90">
                      (80+ Clients Reviews)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
