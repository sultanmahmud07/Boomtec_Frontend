import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Box, ChevronRight, Home, Star } from "lucide-react";
import { AboutProgressSection } from "@/components/sections/about-progress-section";
import { AssessmentBexonButton } from "@/components/assessment-trigger";
import { AboutChooseGrid } from "@/components/about-choose-grid";
import { AboutCustomerSlider } from "@/components/about-customer-slider";
import { ParallaxFrame } from "@/components/parallax-frame";
import { TRUST_PARTNER_BADGES } from "@/data/boomtec-data";
import { TeamSection } from "../sections/team-section";
import { FaqSection } from "../sections/faq-section";

export function AboutPageView() {
  return (
    <div className="bg-[#ecf0f0]">
      {/* Dark-Teal Full-Width Banner matching Contact Page */}
      <section
        aria-labelledby="about-banner-heading"
        className="relative flex min-h-[15rem] w-full items-center justify-center overflow-hidden bg-[#0c1e21] px-4 py-12 text-center text-white sm:min-h-[18rem]"
      >
        <Image
          src="/images/about-5.webp"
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
                    src="/images/testimonial-img.webp"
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

      <TeamSection />
      <FaqSection />
    </div>
  );
}
