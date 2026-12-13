"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowDown, ChevronLeft, ChevronRight } from "lucide-react";
import { BexonButton } from "@/components/bexon-button";
import { useSite } from "@/components/site-provider";

const HERO_SLIDES = [
  {
    id: "slide-1",
    line1En: "Engineering Routes",
    line2En: "for Real Industry.",
    line1Zh: "专为真实工业工况",
    line2Zh: "打造的回收路线。",
    descEn:
      "Selected public references from Chinese industrial applications matching recovery routes to heat source, pressure, and process constraints.",
    descZh:
      "精选中国工业应用公开参考案例，将余热回收技术路线与热源、压力及工艺约束精准匹配。",
    image: "/images/hero-plant.jpg",
    alt: "Boomtec industrial heat recovery piping network and turbine skid",
  },
  {
    id: "slide-2",
    line1En: "Modular Recovery",
    line2En: "Built for Duty.",
    line1Zh: "模块化撬装主机",
    line2Zh: "连续高可靠运行。",
    descEn:
      "Pre-assembled ORC turbine-generator skids engineered for continuous 24/7 operation under fluctuating industrial thermal loads.",
    descZh:
      "出厂前完成72小时联调的模块化 ORC 发电撬块，从容应对工业现场连续热负荷波动。",
    image: "/images/orc-turbine-skid.jpg",
    alt: "Boomtec BT-ORC 2400 modular ORC turbine generator skid",
  },
  {
    id: "slide-3",
    line1En: "Precision Thermal",
    line2En: "Power & Steam.",
    line1Zh: "精密蒸汽再压缩",
    line2Zh: "赋能工业节能。",
    descEn:
      "Rotary screw vapor compressors and hybrid heat exchangers that turn low-grade flash steam back into plant process headers.",
    descZh:
      "双螺杆蒸汽压缩机与高效复合换热机组，将低品位乏汽重新升压并入工厂工艺管网。",
    image: "/images/steam-compressor-unit.jpg",
    alt: "Boomtec BT-MVR 1800 rotary screw steam compressor unit",
  },
] as const;

export function HeroSection() {
  const { isChinese, openAssessment } = useSite();
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);

  const activeSlide = HERO_SLIDES[heroSlideIdx];

  const handlePrevHero = () => {
    setHeroSlideIdx((prev) =>
      prev === 0 ? HERO_SLIDES.length - 1 : prev - 1
    );
  };

  const handleNextHero = () => {
    setHeroSlideIdx((prev) =>
      prev === HERO_SLIDES.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#0c1e21] pt-28 pb-10 text-white sm:min-h-[680px] sm:pb-14 lg:min-h-[780px] lg:pb-16"
    >
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          aria-hidden={idx !== heroSlideIdx}
          className={`absolute inset-0 transition-opacity duration-700 ease-out ${
            idx === heroSlideIdx ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <Image
            src={slide.image}
            alt={slide.alt}
            fill
            priority={idx === 0}
            fetchPriority={idx === 0 ? "high" : "auto"}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      ))}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0c1e21]/95 via-[#0c1e21]/78 to-[#0c1e21]/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0c1e21]/60 via-transparent to-[#0c1e21]/75"
      />

      <button
        type="button"
        onClick={handlePrevHero}
        aria-label="Previous hero slide"
        className="absolute top-1/2 left-5 z-20 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white backdrop-blur-sm transition-all hover:border-[#1e8a8a] hover:bg-[#1e8a8a] md:inline-flex"
      >
        <ChevronLeft className="size-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={handleNextHero}
        aria-label="Next hero slide"
        className="absolute top-1/2 right-5 z-20 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white backdrop-blur-sm transition-all hover:border-[#1e8a8a] hover:bg-[#1e8a8a] md:inline-flex"
      >
        <ChevronRight className="size-5" aria-hidden="true" />
      </button>

      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-12">
        <div className="max-w-2xl">
          <h1
            id="hero-heading"
            className="text-4xl font-semibold tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.65rem] lg:leading-[1.04]"
          >
            <span className="block">
              {isChinese ? activeSlide.line1Zh : activeSlide.line1En}
            </span>
            <span className="block text-white/55">
              {isChinese ? activeSlide.line2Zh : activeSlide.line2En}
            </span>
          </h1>

          <p className="mt-5 max-w-md text-sm leading-relaxed text-[#a9b8b8] sm:text-base">
            {isChinese ? activeSlide.descZh : activeSlide.descEn}
          </p>

          <div className="mt-8">
            <BexonButton onClick={() => openAssessment()} variant="primary">
              {isChinese ? "立即开始评估" : "Get Started"}
            </BexonButton>
          </div>
        </div>

        <div className="mt-14 flex items-end justify-between gap-6 sm:mt-20">
          <div
            role="group"
            aria-label="Hero machinery slide selector"
            className="flex items-center gap-3"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const active = idx === heroSlideIdx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setHeroSlideIdx(idx)}
                  aria-label={`Show slide ${idx + 1}: ${slide.line1En}`}
                  aria-pressed={active}
                  className={`relative size-16 overflow-hidden rounded-lg border-2 transition-all duration-300 sm:size-20 ${
                    active
                      ? "scale-105 border-white shadow-xl"
                      : "border-white/25 opacity-70 hover:border-white/60 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={slide.image}
                    alt=""
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </button>
              );
            })}
          </div>

          <a
            href="#choose"
            aria-label="Explore more sections below"
            className="group relative hidden size-28 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md transition-colors hover:border-[#1e8a8a] hover:bg-[#1e8a8a]/85 sm:inline-flex sm:size-32"
          >
            <svg
              viewBox="0 0 120 120"
              aria-hidden="true"
              className="animate-bexon-spin-slow size-full p-2"
            >
              <defs>
                <path
                  id="explore-circle-path"
                  d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                />
              </defs>
              <text
                fill="#ffffff"
                fontSize="10.5"
                fontWeight="600"
                letterSpacing="2.2"
              >
                <textPath href="#explore-circle-path" startOffset="0%">
                  Explore More ✳ Explore More ✳
                </textPath>
              </text>
            </svg>
            <span
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center transition-transform duration-300 group-hover:translate-y-1"
            >
              <ArrowDown className="size-7 stroke-[1.5] text-white" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
