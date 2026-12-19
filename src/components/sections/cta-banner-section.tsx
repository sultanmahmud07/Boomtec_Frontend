import React from "react";
import Image from "next/image";
import { AssessmentBexonButton } from "@/components/assessment-trigger";

interface CtaBannerSectionProps {
  titleLine1?: string;
  titleLine2?: string;
  buttonLabel?: string;
  machinery?: string;
  reference?: string;
  image?: string;
  imageAlt?: string;
}

export function CtaBannerSection({
  titleLine1 = "Let’s Build Future",
  titleLine2 = "Together.",
  buttonLabel = "Get Started Now",
  machinery = "",
  reference = "",
  image = "/images/testimonial-img.webp",
  imageAlt = "Boomtec engineers discussing plant recovery conditions",
}: CtaBannerSectionProps) {
  return (
    <section aria-labelledby="cta-banner-heading" className="bg-[#ecf0f0] py-12 sm:py-16">
      <div className="site-container">
        <div className="relative grid min-h-[18rem] grid-cols-1 items-center overflow-hidden rounded-[16px] bg-[#1e8a8a] sm:min-h-[21rem] lg:min-h-[22rem] lg:grid-cols-12">
          {/* Left Typography & Dark Pill CTA */}
          <div className="relative z-20 px-7 py-5 sm:px-12 sm:py-14 lg:col-span-6 lg:pr-8 lg:pl-16">
            <h2
              id="cta-banner-heading"
              className="text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
            >
              {titleLine1}
              <br />
              {titleLine2}
            </h2>

            <div className="mt-7">
              <AssessmentBexonButton
                variant="dark"
                machinery={machinery}
                reference={reference}
              >
                {buttonLabel}
              </AssessmentBexonButton>
            </div>
          </div>

          {/* Right Photo with Signature Organic Double-Lobe Teal Wave Overlay */}
          <div className="relative h-64 w-full overflow-hidden sm:h-72 lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[56%]">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 56vw"
              className="object-cover object-center"
            />

            {/* Seamless Left / Top Teal Fade */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1e8a8a] via-[#1e8a8a]/35 to-transparent lg:hidden"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#1e8a8a] via-[#1e8a8a]/45 via-[28%] to-transparent lg:block"
            />

            {/* Organic Double-Lobe Wave Cutout Mask Overlay */}
            <svg
              aria-hidden="true"
              viewBox="0 0 640 360"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 size-full"
            >
              <path
                fillRule="evenodd"
                fill="rgba(30, 138, 138, 0.72)"
                d="M0 0 H640 V360 H0 Z M175 26 C260 22, 310 155, 392 146 C458 139, 466 34, 535 50 C606 66, 616 205, 578 274 C544 335, 456 320, 412 246 C374 182, 356 218, 318 276 C272 346, 152 332, 118 242 C88 164, 102 30, 175 26 Z"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
