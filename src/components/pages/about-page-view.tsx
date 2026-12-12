"use client";

import React from "react";
import Image from "next/image";
import { Award, Cpu, Factory, ShieldCheck, Wrench, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { useSite } from "@/components/site-provider";

export function AboutPageView() {
  const { isChinese, openAssessment } = useSite();

  return (
    <>
      <PageHero
        eyebrowEn="ABOUT BOOMTEC"
        eyebrowZh="关于 BOOMTEC"
        titleEn="Heavy process machinery engineered for continuous industrial duty."
        titleZh="立足中国工业现场的重型热能与流程装备制造商"
        subtitleEn="From precision CNC screw rotors to fully instrumented ASME/GB150 recovery skids, Boomtec builds equipment designed for multi-year continuous plant uptime."
        subtitleZh="从精密双螺杆转子加工到全仪表化 ASME/GB150 撬装测试，Boomtec 致力于打造高可靠连续运转工业装备。"
        breadcrumbEn="About"
        breadcrumbZh="关于我们"
        action={
          <button
            type="button"
            onClick={() => openAssessment()}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1e8a8a] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#166e6e]"
          >
            <span>{isChinese ? "联系工程团队" : "Speak with Engineering"}</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        }
      />

      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              {isChinese
                ? "出厂前完成热态/机械联调，缩短现场安装停机窗口"
                : "Witnessed shop testing that compresses plant turnaround windows."}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {isChinese
                ? "工业现场改造最大的成本在于主装置停产窗口。Boomtec 将压力容器、旋转机械、旁路安全阀组及 PLC 控制柜集成于单一钢结构撬块，出厂前完成水压、气密与连续运转验证。"
                : "Process tie-ins carry strict turnaround windows. Boomtec integrates pressure vessels, rotating expanders or compressors, bypass safety manifolds, and pre-programmed PLC cabinets onto structural skids—completing NDT, hydro-testing, and 72-hour string runs before dispatch."}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <ShieldCheck className="size-5 text-teal-700" aria-hidden="true" />
                <h3 className="mt-2.5 text-sm font-bold text-slate-950">
                  ASME Sec. VIII &amp; GB/T 150
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Full radiographic NDT, weld-map traceability, and third-party inspection dossiers.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <Wrench className="size-5 text-amber-600" aria-hidden="true" />
                <h3 className="mt-2.5 text-sm font-bold text-slate-950">
                  Precision Rotor Machining
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  5-axis CNC rotor grinding and dynamic balancing to ISO 1940 G1.6 tolerances.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <Cpu className="size-5 text-teal-700" aria-hidden="true" />
                <h3 className="mt-2.5 text-sm font-bold text-slate-950">
                  SCADA &amp; DCS Integration
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Redundant pressure/vibration interlocks with Modbus TCP and OPC-UA host plant telemetry.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <Award className="size-5 text-amber-600" aria-hidden="true" />
                <h3 className="mt-2.5 text-sm font-bold text-slate-950">
                  Evidence-Based Proposals
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Public China plant references illustrate boundary matching—never extrapolated as blanket guarantees.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-lg">
              <Image
                src="/images/steam-compressor-unit.jpg"
                alt="Boomtec MVR steam compressor assembly inside precision manufacturing bay"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="grid grid-cols-3 gap-4 rounded-2xl border border-slate-200 bg-slate-950 p-5 text-center text-white">
              <div>
                <p className="font-mono text-2xl font-extrabold text-teal-400">42+</p>
                <p className="mt-1 text-xs text-slate-400">Active Skids</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-extrabold text-white">98.2%</p>
                <p className="mt-1 text-xs text-slate-400">Fleet Uptime</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-extrabold text-amber-400">
                  <Factory className="mx-auto size-6" aria-hidden="true" />
                </p>
                <p className="mt-1 text-xs text-slate-400">Jiangsu Hub</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
