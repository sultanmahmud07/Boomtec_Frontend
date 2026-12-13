"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Clock } from "lucide-react";
import { BoomtecLogo } from "@/components/boomtec-logo";
import { SlidingText } from "@/components/bexon-button";
import { useSite } from "@/components/site-provider";

function LaurelBadge({
  metric,
  labelLine1,
  labelLine2,
}: {
  metric: string;
  labelLine1: string;
  labelLine2: string;
}) {
  return (
    <div className="relative inline-flex size-24 flex-col items-center justify-center text-center text-white">
      <svg
        viewBox="0 0 100 90"
        aria-hidden="true"
        className="absolute inset-0 size-full text-white/85"
        fill="none"
      >
        {/* Left & Right Laurel Wreath Arcs */}
        <path
          d="M32 76C18 68 11 52 14 35C16 24 23 15 32 10"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="3 6"
        />
        <path
          d="M68 76C82 68 89 52 86 35C84 24 77 15 68 10"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="3 6"
        />
        <path
          d="M26 70C15 61 11 46 15 31"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeDasharray="2 7"
        />
        <path
          d="M74 70C85 61 89 46 85 31"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeDasharray="2 7"
        />
      </svg>
      <span className="relative font-mono text-base font-extrabold leading-none text-white">
        {metric}
      </span>
      <span className="relative mt-1 text-[8px] font-bold tracking-wider text-white/80 uppercase leading-tight">
        {labelLine1}
        <br />
        {labelLine2}
      </span>
    </div>
  );
}

const FOOTER_MARQUEE_ITEMS = [
  { text: "Recovery", image: "/images/hero-plant.jpg", alt: "Heat recovery plant" },
  { text: "Engineering", image: "/images/orc-turbine-skid.jpg", alt: "ORC turbine skid" },
  { text: "Machinery", image: "/images/steam-compressor-unit.jpg", alt: "MVR compressor" },
  { text: "Precision", image: "/images/heat-exchanger-module.jpg", alt: "Heat exchanger" },
] as const;

export function SiteFooter() {
  const { isChinese, toggleLanguage, openAssessment } = useSite();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
    setEmail("");
  };

  return (
    <footer className="relative overflow-hidden bg-[#0c1e21] text-[#a9b8b8]">
      {/* Ambient Radial Teal Glows matching reference background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 size-[32rem] rounded-full bg-[#1e8a8a]/22 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-0 size-[28rem] rounded-full bg-[#1e8a8a]/15 blur-[120px]"
      />

      {/* Subtle Curved Contour Line Accents (top-left & bottom-right) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        fill="none"
        className="pointer-events-none absolute top-0 left-0 size-80 opacity-20"
      >
        {[0, 18, 36, 54, 72, 90, 108, 126].map((offset) => (
          <path
            key={offset}
            d={`M${offset} 0 C ${offset} 180, ${180 + offset * 0.4} 280, 0 ${340 - offset}`}
            stroke="#1e8a8a"
            strokeWidth="1"
          />
        ))}
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        fill="none"
        className="pointer-events-none absolute right-0 bottom-0 size-80 rotate-180 opacity-20"
      >
        {[0, 18, 36, 54, 72, 90, 108, 126].map((offset) => (
          <path
            key={offset}
            d={`M${offset} 0 C ${offset} 180, ${180 + offset * 0.4} 280, 0 ${340 - offset}`}
            stroke="#1e8a8a"
            strokeWidth="1"
          />
        ))}
      </svg>

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8">
        {/* Top Translucent Rounded Bar (Logo left + Pill Email Input / Send Message right) */}
        <div className="flex flex-col gap-5 rounded-[12px] border border-white/10 bg-white/[0.06] px-6 py-5 backdrop-blur-sm sm:px-8 sm:py-6 lg:flex-row lg:items-center lg:justify-between">
          <Link
            href="/"
            aria-label="Boomtec Home"
            className="inline-flex shrink-0"
          >
            <BoomtecLogo inverted />
          </Link>

          {sent ? (
            <div
              role="status"
              className="flex flex-wrap items-center justify-between gap-3 rounded-full border border-[#1e8a8a]/50 bg-[#0c1e21]/70 px-5 py-2.5 text-sm text-white lg:min-w-[29rem]"
            >
              <span>
                {isChinese
                  ? "已收到您的邮箱，工程团队将尽快联系。"
                  : "Email received — our engineering team will follow up shortly."}
              </span>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="text-xs font-semibold text-[#1e8a8a] hover:underline"
              >
                {isChinese ? "重新发送" : "Send another"}
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSendMessage}
              className="flex w-full flex-col gap-2 rounded-2xl bg-white/[0.07] p-1.5 sm:flex-row sm:items-center sm:rounded-full lg:max-w-[31rem]"
            >
              <label htmlFor="footer-top-email" className="sr-only">
                Enter email
              </label>
              <input
                id="footer-top-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={isChinese ? "输入工作邮箱" : "Enter email"}
                className="min-h-11 flex-1 bg-transparent px-4 text-[max(1rem,1em)] text-white placeholder:text-[#a9b8b8]/75 focus:outline-none sm:pl-5"
              />
              <button
                type="submit"
                className="group inline-flex min-h-11 shrink-0 items-center justify-center gap-2.5 rounded-full bg-[#1e8a8a] p-[4px] pl-5 text-sm font-semibold text-white transition-colors hover:bg-[#166e6e]"
              >
                <SlidingText>
                  {isChinese ? "发送邮件" : "Send Message"}
                </SlidingText>
                <span
                  aria-hidden="true"
                  className="inline-flex size-9 items-center justify-center rounded-full bg-[#0c1e21] text-white transition-transform duration-300 group-hover:rotate-45"
                >
                  <ArrowUpRight className="size-4" />
                </span>
              </button>
            </form>
          )}
        </div>

        {/* Main 4-Column Footer Grid */}
        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:py-16">
          {/* Column 1: Brand Summary & Laurel Wreath Badges */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label="Boomtec Home"
              className="inline-flex"
            >
              <BoomtecLogo inverted />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#a9b8b8]">
              {isChinese
                ? "开发匹配真实热源、压力边界与连续生产目标的工业余热回收主机装备。"
                : "Developing engineered thermal recovery routes and heavy industrial machinery matched to real plant conditions."}
            </p>

            <div className="mt-6 flex items-center gap-4">
              <LaurelBadge
                metric="42+"
                labelLine1="ACTIVE"
                labelLine2="PLANT SKIDS"
              />
              <LaurelBadge
                metric="98%"
                labelLine1="FLEET"
                labelLine2="UPTIME"
              />
            </div>
          </div>

          {/* Column 2: Equipment / Services */}
          <div className="lg:col-span-3">
            <h2 className="text-base font-semibold text-white">
              {isChinese ? "核心主机" : "Equipment"}
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link href="/equipment" className="transition-colors hover:text-white">
                  BT-ORC 2400 Turbine Skid
                </Link>
              </li>
              <li>
                <Link href="/equipment" className="transition-colors hover:text-white">
                  BT-MVR 1800 Compressor
                </Link>
              </li>
              <li>
                <Link href="/equipment" className="transition-colors hover:text-white">
                  BT-PHE 4500 Exchanger
                </Link>
              </li>
              <li>
                <Link href="/equipment" className="transition-colors hover:text-white">
                  BT-EXP 950 Expander
                </Link>
              </li>
              <li>
                <Link href="/platforms" className="transition-colors hover:text-white">
                  Thermal Route Audit
                </Link>
              </li>
              <li>
                <Link href="/platforms" className="transition-colors hover:text-white">
                  SCADA &amp; DCS Integration
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div className="lg:col-span-2">
            <h2 className="text-base font-semibold text-white">
              {isChinese ? "快速导航" : "Resources"}
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link href="/contact" className="transition-colors hover:text-white">
                  {isChinese ? "联系评估" : "Contact us"}
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-white">
                  {isChinese ? "关于我们" : "About Boomtec"}
                </Link>
              </li>
              <li>
                <Link href="/projects" className="transition-colors hover:text-white">
                  {isChinese ? "工程参考" : "China Projects"}
                </Link>
              </li>
              <li>
                <Link
                  href="/platforms"
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <span>{isChinese ? "技术平台" : "Platforms"}</span>
                  <span className="rounded bg-[#1e8a8a] px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
                    New
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/news" className="transition-colors hover:text-white">
                  {isChinese ? "博客动态" : "News & Blog"}
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openAssessment()}
                  className="text-left transition-colors hover:text-white"
                >
                  {isChinese ? "申请评估" : "Request Assessment"}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Our Office */}
          <div className="lg:col-span-3">
            <h2 className="text-base font-semibold text-white">
              {isChinese ? "办公与制造基地" : "Our Office"}
            </h2>
            <div className="mt-5 space-y-4 text-sm">
              <p className="leading-relaxed text-[#a9b8b8]">
                Equipment Fabrication &amp; String-Test Center, Jiangsu / Shanghai Corridor, China.
              </p>

              <div className="space-y-1">
                <p className="font-semibold text-white">
                  P: +86 (021) 5080-4200
                </p>
                <p>
                  <a
                    href="mailto:engineering@boomtec-machinery.com"
                    className="font-semibold text-white transition-colors hover:text-[#1e8a8a]"
                  >
                    M: engineering@boomtec-machinery.com
                  </a>
                </p>
              </div>

              <p className="inline-flex items-center gap-2 text-xs text-[#a9b8b8]">
                <Clock className="size-4 text-[#1e8a8a]" aria-hidden="true" />
                <span>Mon–Fri 08:30–18:00 CST</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Signature Outlined Hollow Typography + Machinery Thumbnail Marquee Strip */}
      <div className="relative z-10 overflow-hidden border-y border-dashed border-white/15 py-5 sm:py-7">
        <div className="animate-bexon-marquee items-center gap-8 sm:gap-12">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8 sm:gap-12 sm:pr-12">
              {FOOTER_MARQUEE_ITEMS.map((item) => (
                <React.Fragment key={`${dup}-${item.text}`}>
                  <div className="relative h-20 w-36 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#18292c] sm:h-24 sm:w-44">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="176px"
                      className="object-cover opacity-85"
                    />
                  </div>
                  <span
                    className="select-none text-5xl font-semibold tracking-tight sm:text-7xl lg:text-[5.25rem]"
                    style={{
                      WebkitTextFillColor: "transparent",
                      WebkitTextStroke: "1px rgba(255,255,255,0.22)",
                    }}
                  >
                    {item.text}
                  </span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Copyright & Social Row */}
      <div className="relative z-10 mx-auto max-w-[1320px] px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 text-xs text-[#a9b8b8] sm:flex-row">
          <p>
            © 2026{" "}
            <Link href="/" className="font-semibold text-white hover:text-[#1e8a8a]">
              Boomtec
            </Link>{" "}
            All right reserved
          </p>

          {/* Centered Circular Social Links */}
          <div className="flex items-center gap-2.5">
            {[
              { label: "LinkedIn", path: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" },
              { label: "X", path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
              { label: "YouTube", path: "M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33zM9.75 15.02V8.48l5.75 3.27-5.75 3.27z" },
            ].map((social) => (
              <Link
                key={social.label}
                href="/contact"
                aria-label={social.label}
                className="inline-flex size-8 items-center justify-center rounded-full bg-white/10 text-[#a9b8b8] transition-colors hover:bg-[#1e8a8a] hover:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-3.5"
                  aria-hidden="true"
                >
                  <path d={social.path} />
                </svg>
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={toggleLanguage}
              className="font-medium text-white transition-colors hover:text-[#1e8a8a]"
            >
              {isChinese ? "English Site" : "Chinese Website"}
            </button>
            <span aria-hidden="true" className="text-white/20">
              |
            </span>
            <Link href="/about" className="transition-colors hover:text-white">
              Standards &amp; QA
            </Link>
            <span aria-hidden="true" className="text-white/20">
              |
            </span>
            <Link href="/contact" className="transition-colors hover:text-white">
              Terms &amp; Assessment
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
