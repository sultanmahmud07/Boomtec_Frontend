"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock, Send, ShieldCheck } from "lucide-react";
import { BoomtecLogo } from "@/components/boomtec-logo";
import { BexonButton } from "@/components/bexon-button";
import { useSite } from "@/components/site-provider";
import { NAV_LINKS } from "@/data/boomtec-data";

export function SiteFooter() {
  const { isChinese, toggleLanguage, openAssessment } = useSite();
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && agreed) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <div className="px-2 pb-2 sm:px-4 sm:pb-4">
      {/* Overlapping Teal CTA Banner (exact Bexon Home-03 .tj-cta-section) */}
      <section
        aria-label="Engineering Route Call to Action"
        className="relative z-10 mx-auto -mb-24 max-w-[1320px] sm:-mb-28 lg:-mb-32"
      >
        <div className="grid grid-cols-1 overflow-hidden rounded-[12px] bg-[#1e8a8a] text-white shadow-xl lg:grid-cols-12">
          <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-6 lg:p-14">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              {isChinese
                ? "立即匹配您的工厂余热回收路线。"
                : "Let's Build Your Plant Recovery Route."}
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
              {isChinese
                ? "提交热源参数与压力边界，获取 Boomtec 模块化主机匹配方案。"
                : "Match Boomtec ORC turbines, MVR compressors, and hybrid heat exchangers to real site conditions."}
            </p>
            <div className="mt-7">
              <BexonButton onClick={() => openAssessment()} variant="dark">
                {isChinese ? "立即开始评估" : "Get Started Now"}
              </BexonButton>
            </div>
          </div>

          <div className="relative min-h-[220px] sm:min-h-[260px] lg:col-span-6 lg:min-h-[320px]">
            <Image
              src="/images/hero-plant.jpg"
              alt="Boomtec industrial heat recovery piping and vertical turbine skid"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#1e8a8a]/50 via-transparent to-transparent lg:from-[#1e8a8a]/80"
            />
          </div>
        </div>
      </section>

      {/* Dark Teal-Black Footer 3 (exact Bexon Home-03 .footer-3) */}
      <footer className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[12px] bg-[#0c1e21] pt-36 text-[#a9b8b8] sm:pt-40 lg:pt-48">
        <div
          aria-hidden="true"
          className="bg-engineering-grid-dark pointer-events-none absolute inset-0 opacity-35"
        />

        <div className="relative mx-auto max-w-7xl px-6 pb-12 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand + Badges */}
            <div className="lg:col-span-4">
              <Link href="/" aria-label="Boomtec Home" className="inline-flex">
                <BoomtecLogo inverted />
              </Link>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#a9b8b8]">
                {isChinese
                  ? "专注于工业余热发电、蒸汽再压缩及高可靠性特种换热撬装系统。"
                  : "Developing industrial heat recovery routes and modular process machinery engineered for real plant conditions."}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#313d3d] bg-[#18292c] px-3 py-2 font-mono text-xs font-semibold text-white">
                  <ShieldCheck className="size-4 text-[#1e8a8a]" aria-hidden="true" />
                  <span>ASME Sec. VIII</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#313d3d] bg-[#18292c] px-3 py-2 font-mono text-xs font-semibold text-white">
                  <ShieldCheck className="size-4 text-[#1e8a8a]" aria-hidden="true" />
                  <span>GB/T 150 · ISO 9001</span>
                </span>
              </div>
            </div>

            {/* Machinery & Services */}
            <div className="lg:col-span-3">
              <h3 className="text-base font-bold text-white">
                {isChinese ? "核心主机" : "Machinery"}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/equipment" className="transition-colors hover:text-[#1e8a8a]">
                    BT-ORC 2400 Turbine Skid
                  </Link>
                </li>
                <li>
                  <Link href="/equipment" className="transition-colors hover:text-[#1e8a8a]">
                    BT-MVR 1800 Screw Compressor
                  </Link>
                </li>
                <li>
                  <Link href="/equipment" className="transition-colors hover:text-[#1e8a8a]">
                    BT-PHE 4500 Heat Exchanger
                  </Link>
                </li>
                <li>
                  <Link href="/equipment" className="transition-colors hover:text-[#1e8a8a]">
                    BT-EXP 950 Steam Expander
                  </Link>
                </li>
                <li>
                  <Link href="/platforms" className="transition-colors hover:text-[#1e8a8a]">
                    Route Matching Platforms
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div className="lg:col-span-2">
              <h3 className="text-base font-bold text-white">
                {isChinese ? "网站导航" : "Resources"}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-2 transition-colors hover:text-[#1e8a8a]"
                    >
                      <span>{isChinese ? item.labelZh : item.label}</span>
                      {item.href === "/news" && (
                        <span className="rounded bg-[#1e8a8a] px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
                          New
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Office */}
            <div className="lg:col-span-3">
              <h3 className="text-base font-bold text-white">
                {isChinese ? "工程中心" : "Our Office"}
              </h3>
              <div className="mt-4 space-y-3 text-sm">
                <p className="text-[#a9b8b8]">
                  Equipment Fabrication &amp; String-Test Hub · Jiangsu / Shanghai Corridor, China.
                </p>
                <div className="space-y-1">
                  <p>
                    <span className="text-white">P:</span>{" "}
                    <span className="font-mono">+86 (021) 5080-4200</span>
                  </p>
                  <p>
                    <span className="text-white">M:</span>{" "}
                    <a
                      href="mailto:engineering@boomtec-machinery.com"
                      className="hover:text-[#1e8a8a]"
                    >
                      engineering@boomtec-machinery.com
                    </a>
                  </p>
                </div>
                <p className="inline-flex items-center gap-2 text-xs text-[#a9b8b8]">
                  <Clock className="size-3.5 text-[#1e8a8a]" aria-hidden="true" />
                  <span>Mon–Fri 08:30–18:00 CST</span>
                </p>
              </div>
            </div>
          </div>

          {/* Bexon Newsletter Strip */}
          <div className="mt-12 grid grid-cols-1 items-center gap-6 rounded-xl border border-[#313d3d] bg-[#18292c] p-6 lg:grid-cols-12 lg:p-8">
            <div className="lg:col-span-5">
              <h3 className="text-xl font-bold text-white sm:text-2xl">
                {isChinese
                  ? "订阅工程技术简报"
                  : "Subscribe to Engineering Dispatches."}
              </h3>
              <p className="mt-1 text-xs text-[#a9b8b8]">
                Monthly commissioning notes, thermal envelopes, and China reference releases.
              </p>
            </div>
            <div className="lg:col-span-7">
              {subscribed ? (
                <p
                  role="status"
                  className="rounded-lg border border-[#1e8a8a]/50 bg-[#0c1e21] px-4 py-3 text-sm font-medium text-white"
                >
                  Subscribed — Boomtec technical notes will be sent to your inbox.
                </p>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-2.5">
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <label htmlFor="footer-newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="footer-newsletter-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={isChinese ? "输入工作邮箱" : "Enter work email"}
                      className="min-h-12 flex-1 rounded-full border border-[#313d3d] bg-[#0c1e21] px-5 text-sm text-white placeholder:text-[#67787a] focus-visible:border-[#1e8a8a] focus-visible:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe"
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#1e8a8a] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#166e6e]"
                    >
                      <span>{isChinese ? "订阅" : "Subscribe"}</span>
                      <Send className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                  <label className="inline-flex items-center gap-2 text-xs text-[#a9b8b8]">
                    <input
                      type="checkbox"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      required
                      className="size-4 accent-[#1e8a8a]"
                    />
                    <span>
                      {isChinese
                        ? "同意接收 Boomtec 工程技术通讯"
                        : "Agree to receive Boomtec engineering notes & reference updates."}
                    </span>
                  </label>
                </form>
              )}
            </div>
          </div>

          {/* Copyright Bottom Bar */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#313d3d] pt-6 text-xs text-[#a9b8b8] sm:flex-row sm:items-center">
            <p>© 2026 Boomtec Industrial Machinery. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={toggleLanguage}
                className="font-medium text-white hover:text-[#1e8a8a]"
              >
                {isChinese ? "English Site" : "Chinese Website"}
              </button>
              <span aria-hidden="true" className="text-[#313d3d]">
                |
              </span>
              <Link href="/contact" className="hover:text-[#1e8a8a]">
                Engineering Assessment
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
