"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Minus, PhoneCall, Plus } from "lucide-react";
import { useSite } from "@/components/site-provider";
import { HOME_FAQS } from "@/data/boomtec-data";

export function FaqSection() {
  const { isChinese, openAssessment } = useSite();
  const [openFaqId, setOpenFaqId] = useState<string>(HOME_FAQS[0].id);

  return (
    <section
      aria-labelledby="faq-heading"
      className="bg-[#ecf0f0] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Machinery Photo with Top-Left Title & Bottom-Right Notched Teal Callout */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-[12px] bg-[#0c1e21]">
              <Image
                src="/images/heat-exchanger-module.jpg"
                alt="Boomtec industrial heat exchanger recovery module"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-[#0c1e21]/70 via-[#0c1e21]/15 to-[#0c1e21]/45"
              />

              <div className="absolute inset-x-7 top-8 z-10 max-w-xs">
                <h2
                  id="faq-heading"
                  className="text-3xl font-semibold tracking-tight text-white sm:text-4xl sm:leading-[1.12]"
                >
                  {isChinese
                    ? "需要工程支持？从这里开始..."
                    : "Need Help? Start Here..."}
                </h2>
              </div>

              {/* Bottom-Right Notched #1e8a8a Callout Box (framed in #ecf0f0) */}
              <div className="absolute right-0 bottom-0 z-10 w-[64%] max-w-[15.5rem] rounded-tl-[18px] bg-[#ecf0f0] pt-3 pl-3">
                <div className="rounded-[10px] bg-[#1e8a8a] p-6 text-white shadow-sm">
                  <p className="text-lg font-semibold leading-snug text-white sm:text-xl">
                    {isChinese ? (
                      <>
                        立即开始
                        <br />
                        免费工程通话?
                      </>
                    ) : (
                      <>
                        Get Started
                        <br />
                        Free Call?
                      </>
                    )}
                  </p>

                  <button
                    type="button"
                    onClick={() => openAssessment()}
                    aria-label="Request free engineering call"
                    className="group mt-5 inline-flex size-11 items-center justify-center rounded-full bg-[#0c1e21] text-white transition-transform duration-300 hover:scale-110"
                  >
                    <PhoneCall
                      className="size-4.5 transition-transform duration-300 group-hover:rotate-12"
                      aria-hidden="true"
                    />
                  </button>

                  <a
                    href="tel:+862150804200"
                    className="mt-3.5 block font-mono text-sm font-semibold text-white underline decoration-white/60 underline-offset-4 transition-colors hover:text-[#d8e5e5]"
                  >
                    +86 (021) 5080-4200
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Smoothly Animated Teal-Active FAQ Accordion */}
          <div className="space-y-4 lg:col-span-7">
            {HOME_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              const panelId = `faq-panel-${faq.id}`;
              const triggerId = `faq-trigger-${faq.id}`;

              return (
                <div
                  key={faq.id}
                  className={`overflow-hidden rounded-[10px] transition-all duration-350 ease-out ${
                    isOpen
                      ? "bg-[#1e8a8a] text-white shadow-md"
                      : "bg-white text-[#0c1e21] shadow-xs hover:shadow-sm"
                  }`}
                >
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                    className="flex min-h-[4.5rem] w-full items-center justify-between gap-4 px-6 py-4 text-left text-base font-semibold transition-colors sm:px-7 sm:text-lg"
                  >
                    <span className={isOpen ? "text-white" : "text-[#0c1e21]"}>
                      {faq.question}
                    </span>

                    <span
                      aria-hidden="true"
                      className={`relative inline-flex size-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "rotate-180 border-white/45 bg-white/10 text-white"
                          : "rotate-0 border-[#1e8a8a] bg-white text-[#1e8a8a]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="size-4" />
                      ) : (
                        <Plus className="size-4" />
                      )}
                    </span>
                  </button>

                  {/* Smooth CSS Grid Row Collapse / Expand Animation */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className={`grid transition-[grid-template-rows,opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="mx-6 border-t border-dashed border-white/25 pt-4 pb-6 text-sm leading-relaxed text-white/90 sm:mx-7 sm:text-[15px]">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
