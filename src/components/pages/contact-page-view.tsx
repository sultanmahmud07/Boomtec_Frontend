"use client";

import React from "react";
import { CheckCircle2, Layers, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { AssessmentForm } from "@/components/assessment-dialog";
import { useSite } from "@/components/site-provider";

const PREP_CHECKLIST = [
  "Source fluid or gas composition & particulate/fouling notes",
  "Nominal and minimum/maximum mass flow rates (t/h or kg/s)",
  "Available inlet temperature & allowable pressure drop (ΔP)",
  "Hazardous area classification (Safe Area vs IECEx Zone 1/2)",
  "Desired recovery target (electrical kW or process steam pressure)",
];

export function ContactPageView() {
  const { isChinese } = useSite();

  return (
    <>
      <PageHero
        eyebrowEn="ENGINEERING INQUIRY"
        eyebrowZh="工程评估与联系"
        titleEn="Request an engineering route & machinery assessment."
        titleZh="提交您的工厂工况边界，获取定制机械路由评估"
        subtitleEn="Send your stream conditions, allowable pressure drop, and target recovery output. Boomtec process and rotating-machinery engineers respond within two business days."
        subtitleZh="提供热源流量、温度区间、允许压降与回收目标，Boomtec 热力与旋转机械工程师将在两个工作日内回复。"
        breadcrumbEn="Contact"
        breadcrumbZh="联系评估"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-lg font-bold text-slate-950">
                {isChinese ? "制造与工程中心" : "Fabrication & Engineering Hub"}
              </h2>
              <div className="mt-5 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-teal-700" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-slate-900">
                      Boomtec Industrial Machinery Hub
                    </p>
                    <p className="mt-0.5 text-slate-600">
                      Equipment Fabrication &amp; String-Test Center · Jiangsu / Shanghai Corridor, China
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="size-5 shrink-0 text-teal-700" aria-hidden="true" />
                  <a
                    href="mailto:engineering@boomtec-machinery.com"
                    className="font-medium text-slate-800 underline decoration-slate-300 underline-offset-4 hover:text-teal-800"
                  >
                    engineering@boomtec-machinery.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="size-5 shrink-0 text-teal-700" aria-hidden="true" />
                  <span className="font-mono font-medium text-slate-800">
                    +86 (021) 5080-4200
                  </span>
                </div>
                <div className="flex items-center gap-3 border-t border-slate-200 pt-4 text-xs text-slate-600">
                  <Layers className="size-4 shrink-0 text-amber-600" aria-hidden="true" />
                  <span>Codes: ASME Sec. VIII · TEMA R · API 619 · GB/T 150</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 border-t-[3px] border-t-teal-600 bg-white p-6">
              <h2 className="text-base font-bold text-slate-950">
                {isChinese ? "建议提前准备的工况参数" : "Helpful Parameters to Include"}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {PREP_CHECKLIST.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-teal-700"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 shadow-xs sm:p-8">
              <AssessmentForm idPrefix="contact-page-assess" isChinese={isChinese} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
