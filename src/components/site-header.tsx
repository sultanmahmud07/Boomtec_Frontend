"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Globe,
  ArrowUpRight,
  MapPin,
  Mail,
  Phone,
  Sparkles,
} from "lucide-react";
import { BoomtecLogo } from "@/components/boomtec-logo";
import { BexonButton } from "@/components/bexon-button";
import { useSite } from "@/components/site-provider";
import { NAV_LINKS } from "@/data/boomtec-data";

export function SiteHeader() {
  const pathname = usePathname();
  const { isChinese, toggleLanguage, openAssessment } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [drawerExpanded, setDrawerExpanded] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const openBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeDrawer = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) {
      drawerRef.current?.close();
      return;
    }
    scroller.scrollTo({ left: 0, behavior: "auto" });
  }, []);

  const openDrawer = useCallback(async () => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller) return;

    drawer.showModal();

    if (!CSS.supports("scroll-initial-target", "nearest")) {
      scroller.scrollTo({ left: 0, behavior: "instant" });
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
      );
    }

    scroller.scrollTo({ left: scroller.scrollWidth, behavior: "auto" });
  }, []);

  useEffect(() => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!drawer || !scroller || !sheet) return;

    const visibleThreshold = 1 / Math.max(window.innerWidth, 320);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold && drawer.open) {
          drawer.close();
          setDrawerExpanded(false);
        }
        if (entry.intersectionRatio >= 0.98) {
          setDrawerExpanded(true);
        }
      },
      { root: drawer, threshold: [visibleThreshold, 0.98] }
    );

    observer.observe(sheet);

    let scrollListener: (() => void) | null = null;
    if (!CSS.supports("animation-timeline: scroll()")) {
      scrollListener = () => {
        const ratio =
          sheet.offsetWidth > 0
            ? Math.min(1, Math.max(0, scroller.scrollLeft / sheet.offsetWidth))
            : 0;
        drawer.style.setProperty("--drawer-backdrop", String(ratio));
      };
      scroller.addEventListener("scroll", scrollListener, { passive: true });
    }

    const handleCancel = (e: Event) => {
      if (e.cancelable) {
        e.preventDefault();
        closeDrawer();
      }
    };
    drawer.addEventListener("cancel", handleCancel);

    return () => {
      observer.disconnect();
      if (scrollListener) scroller.removeEventListener("scroll", scrollListener);
      drawer.removeEventListener("cancel", handleCancel);
    };
  }, [closeDrawer]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full px-2 pt-2 transition-all duration-300 sm:px-4 sm:pt-3 ${
          scrolled ? "pt-0 sm:pt-0" : ""
        }`}
      >
        <div
          className={`mx-auto max-w-[1400px] transition-all duration-300 ${
            scrolled
              ? "rounded-b-xl border-b border-[#c9d1d1] bg-white/95 shadow-md backdrop-blur-md"
              : "rounded-t-xl border-b border-[#c9d1d1]/70 bg-[#d8e5e5]"
          }`}
        >
          {/* Top Utility Info Bar (Bexon header-top, hidden when scrolled) */}
          {!scrolled && (
            <div className="hidden items-center justify-between border-b border-[#c9d1d1]/70 px-6 py-2.5 text-xs text-[#364e52] lg:flex">
              <div className="flex items-center gap-2 font-medium">
                <Sparkles className="size-3.5 text-[#1e8a8a]" aria-hidden="true" />
                <span>
                  {isChinese
                    ? "专注真实工业工况的热能与流程装备"
                    : "Recognized for Industrial Heat Recovery & Process Machinery"}
                </span>
                <Link
                  href="/projects"
                  className="ml-1 inline-flex items-center gap-1 font-semibold text-[#0c1e21] underline decoration-[#1e8a8a]/50 underline-offset-4 hover:text-[#1e8a8a]"
                >
                  <span>{isChinese ? "查看工程参考" : "China References"}</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="flex items-center gap-5">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5 text-[#1e8a8a]" aria-hidden="true" />
                  <span>Jiangsu / Shanghai Corridor, China</span>
                </span>
                <a
                  href="mailto:engineering@boomtec-machinery.com"
                  className="inline-flex items-center gap-1.5 hover:text-[#0c1e21]"
                >
                  <Mail className="size-3.5 text-[#1e8a8a]" aria-hidden="true" />
                  <span>engineering@boomtec-machinery.com</span>
                </a>
                <span className="inline-flex items-center gap-1.5 font-mono font-medium text-[#0c1e21]">
                  <Phone className="size-3.5 text-[#1e8a8a]" aria-hidden="true" />
                  <span>+86 (021) 5080-4200</span>
                </span>
              </div>
            </div>
          )}

          {/* Main Navbar Row */}
          <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:h-[4.75rem]">
            <Link
              href="/"
              aria-current={pathname === "/" ? "page" : undefined}
              className="shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1e8a8a]"
              aria-label="Boomtec Home"
            >
              <BoomtecLogo />
            </Link>

            {/* Desktop Nav */}
            <nav aria-label="Primary" className="hidden items-center lg:flex">
              <ul className="flex items-center gap-1">
                <li>
                  <Link
                    href="/"
                    aria-current={pathname === "/" ? "page" : undefined}
                    className={`relative inline-flex min-h-10 items-center rounded-md px-3 text-[15px] transition-colors ${
                      pathname === "/"
                        ? "font-bold text-[#1e8a8a] after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:rounded-full after:bg-[#1e8a8a]"
                        : "font-medium text-[#0c1e21] hover:text-[#1e8a8a]"
                    }`}
                  >
                    {isChinese ? "首页" : "Home"}
                  </Link>
                </li>
                {NAV_LINKS.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`relative inline-flex min-h-10 items-center rounded-md px-3 text-[15px] transition-colors ${
                          active
                            ? "font-bold text-[#1e8a8a] after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:rounded-full after:bg-[#1e8a8a]"
                            : "font-medium text-[#0c1e21] hover:text-[#1e8a8a]"
                        }`}
                      >
                        {isChinese ? item.labelZh : item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Desktop Right Actions */}
            <div className="hidden items-center gap-3 lg:flex">
              <button
                type="button"
                onClick={toggleLanguage}
                aria-pressed={isChinese}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#c9d1d1] bg-white/85 px-3.5 text-xs font-semibold text-[#0c1e21] transition-colors hover:border-[#1e8a8a] hover:text-[#1e8a8a]"
              >
                <Globe className="size-3.5 text-[#1e8a8a]" aria-hidden="true" />
                <span>{isChinese ? "English" : "Chinese Site"}</span>
              </button>

              <BexonButton onClick={() => openAssessment()} variant="primary">
                {isChinese ? "申请工程评估" : "Let's Talk"}
              </BexonButton>
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={() => openAssessment()}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#1e8a8a] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#166e6e]"
              >
                <span>{isChinese ? "工程评估" : "Let's Talk"}</span>
              </button>
              <button
                ref={openBtnRef}
                type="button"
                onClick={openDrawer}
                aria-label="Open navigation menu"
                aria-expanded={drawerExpanded}
                aria-controls="boomtec-mobile-drawer"
                className="inline-flex size-11 items-center justify-center rounded-full border border-[#c9d1d1] bg-white text-[#0c1e21] transition-colors hover:border-[#1e8a8a]"
              >
                <Menu className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Swipeable Mobile Navigation Drawer */}
      <dialog
        ref={drawerRef}
        id="boomtec-mobile-drawer"
        aria-label="Mobile navigation"
        onClick={(e) => {
          if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) {
            closeDrawer();
          }
        }}
        className="boomtec-drawer"
      >
        <div ref={scrollerRef} className="boomtec-drawer-scroller">
          <div className="boomtec-drawer-spacer" aria-hidden="true" />
          <nav
            ref={sheetRef}
            aria-label="Mobile navigation links"
            className="boomtec-drawer-sheet flex flex-col justify-between bg-[#0c1e21] p-6 text-white shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#313d3d] pb-4">
                <Link
                  href="/"
                  onClick={() => closeDrawer()}
                  aria-label="Boomtec Home"
                >
                  <BoomtecLogo inverted />
                </Link>
                <button
                  type="button"
                  autoFocus
                  onClick={closeDrawer}
                  aria-label="Close navigation menu"
                  className="inline-flex size-11 items-center justify-center rounded-full border border-[#313d3d] bg-[#18292c] text-white hover:bg-[#1e8a8a]"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </div>

              <ul className="mt-6 space-y-1">
                <li>
                  <Link
                    href="/"
                    aria-current={pathname === "/" ? "page" : undefined}
                    onClick={() => closeDrawer()}
                    className={`flex min-h-12 items-center justify-between rounded-lg px-3 text-base transition-colors ${
                      pathname === "/"
                        ? "border-l-2 border-[#1e8a8a] bg-[#18292c] font-semibold text-white"
                        : "font-medium text-[#a9b8b8] hover:bg-[#18292c] hover:text-white"
                    }`}
                  >
                    <span>{isChinese ? "首页" : "Home"}</span>
                    <ArrowUpRight className="size-4 text-[#1e8a8a]" aria-hidden="true" />
                  </Link>
                </li>
                {NAV_LINKS.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => closeDrawer()}
                        className={`flex min-h-12 items-center justify-between rounded-lg px-3 text-base transition-colors ${
                          active
                            ? "border-l-2 border-[#1e8a8a] bg-[#18292c] font-semibold text-white"
                            : "font-medium text-[#a9b8b8] hover:bg-[#18292c] hover:text-white"
                        }`}
                      >
                        <span>{isChinese ? item.labelZh : item.label}</span>
                        <ArrowUpRight
                          className="size-4 text-[#1e8a8a]"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="space-y-3 border-t border-[#313d3d] pt-5">
              <button
                type="button"
                onClick={() => {
                  toggleLanguage();
                  closeDrawer();
                }}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-[#313d3d] bg-[#18292c] px-4 text-sm font-medium text-white hover:border-[#1e8a8a]"
              >
                <Globe className="size-4 text-[#1e8a8a]" aria-hidden="true" />
                <span>
                  {isChinese ? "Switch to English" : "Chinese Website / 中文界面"}
                </span>
              </button>
              <BexonButton
                onClick={() => {
                  closeDrawer();
                  setTimeout(() => openAssessment(), 180);
                }}
                variant="primary"
                className="w-full justify-between"
              >
                {isChinese ? "申请工程评估" : "Request Assessment"}
              </BexonButton>
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
}
