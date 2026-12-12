"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Check,
  FileSpreadsheet,
  Gauge,
  Thermometer,
  Zap,
  Maximize2,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  MACHINERY_CATALOG,
  type MachineCategory,
  type MachineUnit,
} from "@/data/boomtec-data";

interface MachineryCatalogProps {
  isChinese: boolean;
  onSelectForAssessment: (modelName: string) => void;
}

const CATEGORY_TABS: { value: MachineCategory; en: string; zh: string }[] = [
  { value: "all", en: "All Machinery", zh: "全部设备" },
  { value: "orc", en: "ORC & Expanders", zh: "ORC 发电与膨胀机" },
  { value: "compressor", en: "Vapor Compressors", zh: "蒸汽压缩机 (MVR)" },
  { value: "exchanger", en: "Heat Exchangers", zh: "高效换热机组" },
];

export function MachineryCatalog({
  isChinese,
  onSelectForAssessment,
}: MachineryCatalogProps) {
  const [activeTab, setActiveTab] = useState<MachineCategory>("all");
  const [selectedSpecUnit, setSelectedSpecUnit] = useState<MachineUnit | null>(
    null
  );
  const specDialogRef = useRef<HTMLDialogElement>(null);
  const specTitleId = useId();
  const pressedOutsideRef = useRef(false);

  const filteredUnits =
    activeTab === "all"
      ? MACHINERY_CATALOG
      : MACHINERY_CATALOG.filter((u) => u.category === activeTab);

  useEffect(() => {
    const dialog = specDialogRef.current;
    if (!dialog) return;

    if (selectedSpecUnit && !dialog.open) {
      dialog.showModal();
    } else if (!selectedSpecUnit && dialog.open) {
      dialog.close();
    }
  }, [selectedSpecUnit]);

  useEffect(() => {
    const dialog = specDialogRef.current;
    if (!dialog) return;
    const onClose = () => setSelectedSpecUnit(null);
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  const isOutsideDialog = (e: React.PointerEvent<HTMLDialogElement>) => {
    const dialog = specDialogRef.current;
    if (!dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  return (
    <section
      id="equipment"
      aria-labelledby="equipment-heading"
      className="relative border-b border-slate-200 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">
              {isChinese ? "核心工业装备" : "EQUIPMENT LINEUP"}
            </p>
            <h2
              id="equipment-heading"
              className="mt-2.5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
            >
              {isChinese
                ? "面向严苛工业工况设计的模块化撬装主机"
                : "Modular recovery machinery built for continuous plant duty."}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {isChinese
                ? "每台机组均按热源温度、允许压降及防爆等级预制撬装并完成出厂联调测试。"
                : "Pre-engineered, factory-tested skids matched to source enthalpy, pressure boundary, and turnaround constraints."}
            </p>
          </div>

          <Tabs
            value={activeTab}
            onValueChange={(val) => setActiveTab(val as MachineCategory)}
            className="w-full lg:w-auto"
          >
            <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1 rounded-xl bg-slate-100 p-1.5 lg:w-auto">
              {CATEGORY_TABS.map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="min-h-10 flex-1 rounded-lg px-3.5 py-2 text-xs font-semibold text-slate-600 transition-all data-active:bg-white data-active:text-slate-950 data-active:shadow-xs sm:flex-none sm:text-sm"
                >
                  {isChinese ? tab.zh : tab.en}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Machinery Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {filteredUnits.map((unit) => (
            <article
              key={unit.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-600/40 hover:shadow-lg"
            >
              {/* Product visual */}
              <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                <Image
                  src={unit.image}
                  alt={unit.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent"
                />
                <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-md bg-slate-950/85 px-2.5 py-1 font-mono text-xs font-semibold tracking-wider text-teal-300 backdrop-blur">
                    {unit.model}
                  </span>
                  <Badge
                    variant="secondary"
                    className="border border-white/15 bg-white/90 text-xs font-semibold text-slate-900 backdrop-blur"
                  >
                    {unit.categoryLabel}
                  </Badge>
                </div>
                <div className="absolute inset-x-4 bottom-3.5 flex flex-wrap items-center gap-2 text-xs text-slate-200">
                  {unit.standards.map((std) => (
                    <span
                      key={std}
                      className="rounded border border-white/20 bg-slate-950/60 px-2 py-0.5 font-mono text-[11px] backdrop-blur-xs"
                    >
                      {std}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Content */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-slate-950">
                    {unit.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {unit.tagline}
                  </p>

                  {/* Key Thermodynamic Spec Matrix */}
                  <dl className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5">
                    <div className="space-y-0.5">
                      <dt className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-slate-500">
                        <Zap className="size-3.5 text-teal-700" aria-hidden="true" />
                        <span>{isChinese ? "装机/处理规模" : "Capacity"}</span>
                      </dt>
                      <dd className="font-mono text-sm font-semibold text-slate-900">
                        {unit.capacityRange}
                      </dd>
                    </div>
                    <div className="space-y-0.5">
                      <dt className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-slate-500">
                        <Thermometer className="size-3.5 text-amber-600" aria-hidden="true" />
                        <span>{isChinese ? "热源温度带" : "Thermal Band"}</span>
                      </dt>
                      <dd className="font-mono text-sm font-semibold text-slate-900">
                        {unit.tempRange}
                      </dd>
                    </div>
                    <div className="space-y-0.5">
                      <dt className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-slate-500">
                        <Gauge className="size-3.5 text-teal-700" aria-hidden="true" />
                        <span>{isChinese ? "设计压力" : "Design Pressure"}</span>
                      </dt>
                      <dd className="font-mono text-sm font-semibold text-slate-900">
                        {unit.pressureRating}
                      </dd>
                    </div>
                    <div className="space-y-0.5">
                      <dt className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-slate-500">
                        <Maximize2 className="size-3.5 text-slate-600" aria-hidden="true" />
                        <span>{isChinese ? "撬装尺寸" : "Skid Footprint"}</span>
                      </dt>
                      <dd className="font-mono text-sm font-semibold text-slate-900">
                        {unit.footprint}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Actions */}
                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() => setSelectedSpecUnit(unit)}
                    className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-teal-700"
                  >
                    <FileSpreadsheet className="size-4 text-teal-700" aria-hidden="true" />
                    <span>{isChinese ? "查看技术参数" : "Technical Datasheet"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectForAssessment(unit.model)}
                    className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#1e8a8a] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#166e6e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e8a8a]"
                  >
                    <span>{isChinese ? "匹配该机型" : "Assess Fit"}</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Native <dialog> Technical Datasheet Modal */}
      <dialog
        ref={specDialogRef}
        aria-labelledby={specTitleId}
        closedby="any"
        onPointerDown={(e) => {
          pressedOutsideRef.current = isOutsideDialog(e);
        }}
        onPointerUp={(e) => {
          if (pressedOutsideRef.current && isOutsideDialog(e)) {
            specDialogRef.current?.close();
          }
          pressedOutsideRef.current = false;
        }}
        className="boomtec-modal m-auto w-[min(44rem,calc(100dvw-1.5rem))] max-h-[90dvh] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl"
      >
        {selectedSpecUnit && (
          <div>
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded bg-teal-50 px-2 py-0.5 font-mono text-xs font-bold text-teal-800">
                    {selectedSpecUnit.model}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    {selectedSpecUnit.categoryLabel}
                  </span>
                </div>
                <h1 id={specTitleId} className="mt-1 text-xl font-bold text-slate-950">
                  {selectedSpecUnit.name}
                </h1>
              </div>
              <button
                type="button"
                autoFocus
                onClick={() => specDialogRef.current?.close()}
                aria-label="Close technical datasheet"
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-teal-700"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-6 p-6">
              <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-slate-900">
                <Image
                  src={selectedSpecUnit.image}
                  alt={selectedSpecUnit.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 700px"
                  className="object-cover"
                />
              </div>

              <p className="text-sm leading-relaxed text-slate-700">
                {selectedSpecUnit.description}
              </p>

              <dl className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-3">
                <div>
                  <dt className="text-xs text-slate-500">Capacity</dt>
                  <dd className="mt-0.5 font-mono text-sm font-semibold text-slate-950">
                    {selectedSpecUnit.capacityRange}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Inlet Temp</dt>
                  <dd className="mt-0.5 font-mono text-sm font-semibold text-slate-950">
                    {selectedSpecUnit.tempRange}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Design Pressure</dt>
                  <dd className="mt-0.5 font-mono text-sm font-semibold text-slate-950">
                    {selectedSpecUnit.pressureRating}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Cycle Efficiency</dt>
                  <dd className="mt-0.5 font-mono text-sm font-semibold text-teal-800">
                    {selectedSpecUnit.efficiency}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Skid Footprint</dt>
                  <dd className="mt-0.5 font-mono text-sm font-semibold text-slate-950">
                    {selectedSpecUnit.footprint}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Codes</dt>
                  <dd className="mt-0.5 font-mono text-xs font-semibold text-slate-800">
                    {selectedSpecUnit.standards.join(" · ")}
                  </dd>
                </div>
              </dl>

              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800">
                  {isChinese ? "机械与控制亮点" : "Engineering Highlights"}
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {selectedSpecUnit.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-teal-700"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3 border-t border-slate-200 pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => specDialogRef.current?.close()}
                  className="min-h-11 rounded-lg border border-slate-300 px-5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {isChinese ? "关闭" : "Close"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const model = selectedSpecUnit.model;
                    specDialogRef.current?.close();
                    onSelectForAssessment(model);
                  }}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#1e8a8a] px-5 text-sm font-semibold text-white hover:bg-[#166e6e]"
                >
                  <span>
                    {isChinese
                      ? `针对 ${selectedSpecUnit.model} 提交工况评估`
                      : `Request Assessment for ${selectedSpecUnit.model}`}
                  </span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
