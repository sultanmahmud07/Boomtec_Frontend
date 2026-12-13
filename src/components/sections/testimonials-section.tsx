"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/boomtec-data";

export function TestimonialsSection() {
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);
  const activeTestimonial = TESTIMONIALS[activeTestimonialIdx];

  const handlePrevTestimonial = () => {
    setActiveTestimonialIdx((prev) =>
      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const handleNextTestimonial = () => {
    setActiveTestimonialIdx((prev) =>
      prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="px-2 pt-6 sm:px-4">
      <section
        aria-labelledby="testimonial-heading"
        className="relative mx-auto max-w-[1400px] rounded-[12px] bg-[#d8e5e5] px-5 pt-12 pb-16 sm:px-8 lg:px-14"
      >
        <div className="-mt-16 mb-10 flex justify-center">
          <h2
            id="testimonial-heading"
            className="rounded-full border border-dashed border-[#c9d1d1] bg-[#ecf0f0] px-7 py-2 text-center text-lg font-semibold text-[#0c1e21] sm:text-xl"
          >
            Our Clients Love <span className="text-[#1e8a8a]">Feedback</span>
          </h2>
        </div>

        <div className="mx-auto max-w-4xl">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {TESTIMONIALS.map((item, idx) => {
              const active = idx === activeTestimonialIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTestimonialIdx(idx)}
                  aria-pressed={active}
                  className={`flex items-center gap-3 rounded-full border px-4 py-2 text-left transition-all ${
                    active
                      ? "border-[#1e8a8a] bg-[#0c1e21] text-white shadow-md"
                      : "border-[#c9d1d1] bg-white text-[#0c1e21] hover:border-[#1e8a8a]"
                  }`}
                >
                  <span
                    className={`inline-flex size-9 items-center justify-center rounded-full font-mono text-xs font-bold ${
                      active
                        ? "bg-[#1e8a8a] text-white"
                        : "bg-[#d8e5e5] text-[#0c1e21]"
                    }`}
                  >
                    {item.initials}
                  </span>
                  <span className="hidden sm:block">
                    <span className="block text-xs font-bold leading-tight">
                      {item.name}
                    </span>
                    <span
                      className={`block text-[11px] ${
                        active ? "text-[#a9b8b8]" : "text-[#67787a]"
                      }`}
                    >
                      {item.role}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 rounded-[12px] bg-white p-7 shadow-sm sm:p-10">
            <div className="flex items-center justify-between gap-4">
              <div
                className="flex items-center gap-1 text-[#1e8a8a]"
                aria-label="5 out of 5 stars"
              >
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star key={star} className="size-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <Quote className="size-8 text-[#d8e5e5]" aria-hidden="true" />
            </div>

            <blockquote className="mt-5 text-lg leading-relaxed font-medium text-[#0c1e21] sm:text-xl">
              &ldquo;{activeTestimonial.quote}&rdquo;
            </blockquote>

            <div className="mt-7 flex items-center justify-between gap-4 border-t border-[#ecf0f0] pt-5">
              <div>
                <p className="text-base font-bold text-[#0c1e21]">
                  {activeTestimonial.name}
                </p>
                <p className="text-xs text-[#67787a]">
                  {activeTestimonial.role} · {activeTestimonial.plant}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevTestimonial}
                  aria-label="Previous testimonial"
                  className="inline-flex size-10 items-center justify-center rounded-full border border-[#c9d1d1] text-[#0c1e21] transition-colors hover:border-[#1e8a8a] hover:bg-[#1e8a8a] hover:text-white"
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNextTestimonial}
                  aria-label="Next testimonial"
                  className="inline-flex size-10 items-center justify-center rounded-full border border-[#c9d1d1] text-[#0c1e21] transition-colors hover:border-[#1e8a8a] hover:bg-[#1e8a8a] hover:text-white"
                >
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
