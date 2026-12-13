"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpRight,
  ChevronDown,
  Cpu,
  Factory,
  Flame,
  Gauge,
  Globe,
  Layers,
  Menu,
  Search,
  Settings2,
  ShieldCheck,
  Wind,
  X,
} from "lucide-react";
import { BoomtecLogo } from "@/components/boomtec-logo";
import { BexonButton } from "@/components/bexon-button";
import { useSite } from "@/components/site-provider";
import {
  INDUSTRIAL_REFERENCES,
  MACHINERY_CATALOG,
  NAV_LINKS,
} from "@/data/boomtec-data";

interface DropdownItem {
  title: string;
  titleZh: string;
  href: string;
  icon: React.ReactNode;
}

const DROPDOWNS: Record<string, DropdownItem[]> = {
  "/equipment": [
    {
      title: "BT-ORC 2400 Turbine Skid",
      titleZh: "BT-ORC 2400 有机朗肯循环机组",
      href: "/equipment#equipment",
      icon: <Cpu className="size-4" aria-hidden="true" />,
    },
    {
      title: "BT-MVR 1800 Screw Compressor",
      titleZh: "BT-MVR 1800 螺杆蒸汽压缩机",
      href: "/equipment#equipment",
      icon: <Wind className="size-4" aria-hidden="true" />,
    },
    {
      title: "BT-PHE 4500 Hybrid Exchanger",
      titleZh: "BT-PHE 4500 高压复合换热撬",
      href: "/equipment#equipment",
      icon: <Flame className="size-4" aria-hidden="true" />,
    },
    {
      title: "BT-EXP 950 Steam Expander",
      titleZh: "BT-EXP 950 背压蒸汽膨胀机",
      href: "/equipment#equipment",
      icon: <Gauge className="size-4" aria-hidden="true" />,
    },
  ],
  "/projects": [
    {
      title: "Petrochemical Recovery",
      titleZh: "石化余热回收参考",
      href: "/projects",
      icon: <Factory className="size-4" aria-hidden="true" />,
    },
    {
      title: "Chemical MVR Crystallizer",
      titleZh: "化工 MVR 蒸发结晶",
      href: "/projects",
      icon: <Settings2 className="size-4" aria-hidden="true" />,
    },
    {
      title: "Metallurgy & Paper Plants",
      titleZh: "冶金与造纸余能利用",
      href: "/projects",
      icon: <Layers className="size-4" aria-hidden="true" />,
    },
  ],
  "/platforms": [
    {
      title: "Thermodynamic Audit",
      titleZh: "热力学与压降边界审计",
      href: "/platforms",
      icon: <Gauge className="size-4" aria-hidden="true" />,
    },
    {
      title: "Modular Skid Fabrication",
      titleZh: "模块化撬装制造与联调",
      href: "/platforms",
      icon: <ShieldCheck className="size-4" aria-hidden="true" />,
    },
    {
      title: "SCADA & DCS Telemetry",
      titleZh: "SCADA 与 DCS 遥测接入",
      href: "/platforms",
      icon: <Cpu className="size-4" aria-hidden="true" />,
    },
  ],
};

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { isChinese, toggleLanguage, openAssessment } = useSite();

  const isHome = pathname === "/";

  const [scrollY, setScrollY] = useState(0);
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [drawerExpanded, setDrawerExpanded] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);

  const lastScrollYRef = useRef(0);
  const searchOpenRef = useRef(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const drawerRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);

  useEffect(() => {
    searchOpenRef.current = searchOpen;
  }, [searchOpen]);

  // Smooth scroll-direction visibility (hide slowly on scroll down, show smoothly on scroll up)
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const prevY = lastScrollYRef.current;
        const delta = currentY - prevY;

        setScrollY(currentY);

        if (currentY <= 80 || searchOpenRef.current) {
          setHiddenOnScroll(false);
        } else if (delta > 6 && currentY > 120) {
          setHiddenOnScroll(true);
          setOpenDropdown(null);
        } else if (delta < -6) {
          setHiddenOnScroll(false);
        }

        lastScrollYRef.current = currentY;
        ticking = false;
      });
    };

    lastScrollYRef.current = window.scrollY;
    const initRaf = requestAnimationFrame(() => setScrollY(window.scrollY));
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(initRaf);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  const isGlassTransparent = isHome && scrollY < 48 && !searchOpen;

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

  const searchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const machines = MACHINERY_CATALOG.filter(
      (m) =>
        m.model.toLowerCase().includes(q) ||
        m.name.toLowerCase().includes(q) ||
        m.categoryLabel.toLowerCase().includes(q)
    ).map((m) => ({
      title: `${m.model} — ${m.name}`,
      subtitle: `${m.capacityRange} · ${m.tempRange}`,
      href: "/equipment",
    }));

    const refs = INDUSTRIAL_REFERENCES.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.sector.toLowerCase().includes(q) ||
        r.region.toLowerCase().includes(q)
    ).map((r) => ({
      title: r.title,
      subtitle: `${r.sector} · ${r.region}`,
      href: "/projects",
    }));

    return [...machines, ...refs].slice(0, 5);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchMatches.length > 0) {
      router.push(searchMatches[0].href);
    } else {
      router.push("/equipment");
    }
    setSearchOpen(false);
    setSearchQuery("");
  };

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          hiddenOnScroll
            ? "-translate-y-full opacity-0 pointer-events-none"
            : "translate-y-0 opacity-100"
        } ${
          isGlassTransparent
            ? "border-b border-white/15 bg-[#0c1e21]/30 text-white backdrop-blur-md"
            : "border-b border-[#c9d1d1] bg-white/95 text-[#0c1e21] shadow-sm backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-[4.75rem] max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className="shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1e8a8a]"
            aria-label="Boomtec Home"
          >
            <BoomtecLogo inverted={isGlassTransparent} />
          </Link>

          {/* Desktop Navigation (Present Menu with Bexon-style Dropdowns) */}
          <nav aria-label="Primary" className="hidden items-center lg:flex">
            <ul className="flex items-center gap-0.5 xl:gap-1">
              <li>
                <Link
                  href="/"
                  aria-current={isActive("/") ? "page" : undefined}
                  className={`relative inline-flex min-h-11 items-center px-3 text-[15px] transition-colors ${
                    isGlassTransparent
                      ? isActive("/")
                        ? "font-semibold text-white after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:rounded-full after:bg-[#1e8a8a]"
                        : "font-medium text-white/85 hover:text-white"
                      : isActive("/")
                        ? "font-semibold text-[#1e8a8a] after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:rounded-full after:bg-[#1e8a8a]"
                        : "font-medium text-[#0c1e21] hover:text-[#1e8a8a]"
                  }`}
                >
                  {isChinese ? "首页" : "Home"}
                </Link>
              </li>

              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                const subItems = DROPDOWNS[item.href];
                const dropdownOpen = openDropdown === item.href;

                return (
                  <li
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => subItems && setOpenDropdown(item.href)}
                    onMouseLeave={() => subItems && setOpenDropdown(null)}
                  >
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`relative inline-flex min-h-11 items-center gap-1 px-3 text-[15px] transition-colors ${
                          isGlassTransparent
                            ? active
                              ? "font-semibold text-white after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:rounded-full after:bg-[#1e8a8a]"
                              : "font-medium text-white/85 hover:text-white"
                            : active
                              ? "font-semibold text-[#1e8a8a] after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:rounded-full after:bg-[#1e8a8a]"
                              : "font-medium text-[#0c1e21] hover:text-[#1e8a8a]"
                        }`}
                      >
                        <span>{isChinese ? item.labelZh : item.label}</span>
                        {subItems && (
                          <ChevronDown
                            className={`size-3.5 transition-transform duration-200 ${
                              dropdownOpen ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        )}
                      </Link>
                    </div>

                    {/* Bexon Style White Card Dropdown (Reference Image 2) */}
                    {subItems && dropdownOpen && (
                      <div className="absolute top-full left-0 z-50 pt-2">
                        <ul className="w-[18.5rem] divide-y divide-[#ecf0f0] overflow-hidden rounded-xl border border-[#c9d1d1]/70 bg-white p-1.5 shadow-2xl">
                          {subItems.map((sub) => (
                            <li key={sub.title}>
                              <Link
                                href={sub.href}
                                onClick={() => setOpenDropdown(null)}
                                className="group flex items-center justify-between gap-3 rounded-lg px-3.5 py-3 text-sm font-medium text-[#0c1e21] transition-colors hover:bg-[#ecf0f0]/60 hover:text-[#1e8a8a]"
                              >
                                <span className="flex items-center gap-3">
                                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#d8e5e5] to-[#ecf0f0] text-[#1e8a8a] transition-colors group-hover:bg-[#1e8a8a] group-hover:from-[#1e8a8a] group-hover:to-[#1e8a8a] group-hover:text-white">
                                    {sub.icon}
                                  </span>
                                  <span>{isChinese ? sub.titleZh : sub.title}</span>
                                </span>
                                <ArrowUpRight
                                  className="size-4 text-[#1e8a8a] opacity-0 transition-opacity group-hover:opacity-100"
                                  aria-hidden="true"
                                />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Desktop Right Controls (Reference Image 1 & 7) */}
          <div className="hidden items-center gap-3 lg:flex">
            {/* Circular Search Toggle */}
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-expanded={searchOpen}
              aria-label={searchOpen ? "Close search" : "Open search"}
              className={`inline-flex size-10 items-center justify-center rounded-full transition-colors ${
                isGlassTransparent
                  ? "bg-white text-[#0c1e21] hover:bg-[#d8e5e5]"
                  : "bg-[#ecf0f0] text-[#0c1e21] hover:bg-[#d8e5e5]"
              }`}
            >
              {searchOpen ? (
                <X className="size-4.5" aria-hidden="true" />
              ) : (
                <Search className="size-4.5" aria-hidden="true" />
              )}
            </button>

            <BexonButton onClick={() => openAssessment()} variant="primary">
              {isChinese ? "申请评估" : "Let's Talk"}
            </BexonButton>

            {/* 3-line Offcanvas Trigger */}
            <button
              type="button"
              onClick={openDrawer}
              aria-label="Open engineering info drawer"
              aria-expanded={drawerExpanded}
              aria-controls="boomtec-mobile-drawer"
              className={`inline-flex size-10 items-center justify-center rounded-lg transition-colors ${
                isGlassTransparent
                  ? "text-white hover:bg-white/10"
                  : "text-[#0c1e21] hover:bg-[#ecf0f0]"
              }`}
            >
              <Menu className="size-6 stroke-[1.75]" aria-hidden="true" />
            </button>
          </div>

          {/* Mobile Menu Trigger (Teal Rounded Square Button, Reference Image 5) */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label={searchOpen ? "Close search" : "Open search"}
              className={`inline-flex size-10 items-center justify-center rounded-lg transition-colors ${
                isGlassTransparent
                  ? "bg-white/15 text-white backdrop-blur"
                  : "bg-[#ecf0f0] text-[#0c1e21]"
              }`}
            >
              {searchOpen ? (
                <X className="size-4.5" aria-hidden="true" />
              ) : (
                <Search className="size-4.5" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={openDrawer}
              aria-label="Open navigation menu"
              aria-expanded={drawerExpanded}
              aria-controls="boomtec-mobile-drawer"
              className="inline-flex size-11 items-center justify-center rounded-lg bg-[#1e8a8a] text-white transition-colors hover:bg-[#166e6e]"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Frosted Search Overlay Bar (Reference Image 3) */}
        <div
          className={`overflow-hidden transition-all duration-300 ease-out ${
            searchOpen
              ? "max-h-80 border-t border-white/15 bg-[#0c1e21]/82 opacity-100 backdrop-blur-xl"
              : "max-h-0 opacity-0 pointer-events-none"
          }`}
        >
          <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center overflow-hidden rounded-lg bg-white shadow-2xl"
            >
              <label htmlFor="header-search-input" className="sr-only">
                Search machinery and references
              </label>
              <input
                ref={searchInputRef}
                id="header-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isChinese
                    ? "输入设备型号或工况关键词并回车..."
                    : "Type Words and Hit Enter"
                }
                className="min-h-14 flex-1 bg-transparent px-5 text-[max(1rem,1em)] text-[#0c1e21] placeholder:text-[#67787a] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Search"
                className="inline-flex min-h-14 items-center justify-center border-l border-[#ecf0f0] px-5 text-[#1e8a8a] hover:bg-[#ecf0f0]"
              >
                <Search className="size-5" aria-hidden="true" />
              </button>
            </form>

            {searchMatches.length > 0 && (
              <ul className="mt-3 divide-y divide-white/10 rounded-lg border border-white/15 bg-[#0c1e21]/90 text-white">
                {searchMatches.map((match) => (
                  <li key={match.title}>
                    <Link
                      href={match.href}
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery("");
                      }}
                      className="flex items-center justify-between px-4 py-2.5 text-sm hover:bg-[#1e8a8a]/25"
                    >
                      <div>
                        <p className="font-semibold text-white">{match.title}</p>
                        <p className="font-mono text-xs text-[#a9b8b8]">
                          {match.subtitle}
                        </p>
                      </div>
                      <ArrowUpRight className="size-4 text-[#1e8a8a]" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </header>

      {/* Top Spacer ONLY for non-root pages so fixed header never overlaps subpage headings */}
      {!isHome && <div className="h-[4.75rem]" aria-hidden="true" />}

      {/* Offcanvas / Mobile Drawer (Reference Images 4 & 6) */}
      <dialog
        ref={drawerRef}
        id="boomtec-mobile-drawer"
        aria-label="Site menu and engineering contact drawer"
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
            aria-label="Drawer navigation and contact"
            className="boomtec-drawer-sheet relative flex flex-col justify-between bg-[#0c1e21] bg-[radial-gradient(circle_at_top_right,rgba(30,138,138,0.28),transparent_55%)] p-6 text-white shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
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
                  aria-label="Close drawer"
                  className="inline-flex size-10 items-center justify-center rounded-lg text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="size-6 stroke-[1.5]" aria-hidden="true" />
                </button>
              </div>

              {/* Desktop Tagline + Search Now! (Reference Image 4) */}
              <div className="mt-6 hidden lg:block">
                <p className="text-sm leading-relaxed text-[#a9b8b8]">
                  Developing engineered thermal recovery routes and heavy industrial machinery matched to real plant pressure and operating limits.
                </p>

                <div className="mt-6">
                  <p className="text-base font-semibold text-white">Search Now!</p>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      closeDrawer();
                      router.push("/equipment");
                    }}
                    className="mt-3 flex overflow-hidden rounded-lg bg-white"
                  >
                    <input
                      type="search"
                      placeholder="Search machinery..."
                      aria-label="Search machinery"
                      className="min-h-12 flex-1 px-4 text-sm text-[#0c1e21] placeholder:text-[#67787a] focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Submit search"
                      className="inline-flex min-h-12 w-12 items-center justify-center border-l border-[#ecf0f0] text-[#0c1e21] hover:bg-[#ecf0f0]"
                    >
                      <Search className="size-4.5" aria-hidden="true" />
                    </button>
                  </form>
                </div>
              </div>

              {/* Mobile Accordion Nav (Reference Image 6) */}
              <ul className="mt-4 divide-y divide-white/10 lg:hidden">
                <li>
                  <Link
                    href="/"
                    onClick={() => closeDrawer()}
                    className="flex min-h-12 items-center justify-between text-base font-medium text-white hover:text-[#1e8a8a]"
                  >
                    <span>{isChinese ? "首页" : "Home"}</span>
                  </Link>
                </li>
                {NAV_LINKS.map((item) => {
                  const subItems = DROPDOWNS[item.href];
                  const expanded = mobileAccordion === item.href;
                  return (
                    <li key={item.href}>
                      <div className="flex min-h-12 items-center justify-between">
                        <Link
                          href={item.href}
                          onClick={() => closeDrawer()}
                          className="flex-1 py-3 text-base font-medium text-white hover:text-[#1e8a8a]"
                        >
                          {isChinese ? item.labelZh : item.label}
                        </Link>
                        {subItems && (
                          <button
                            type="button"
                            aria-expanded={expanded}
                            aria-label={`Toggle ${item.label} submenu`}
                            onClick={() =>
                              setMobileAccordion(expanded ? null : item.href)
                            }
                            className="inline-flex size-10 items-center justify-center text-white/80 hover:text-white"
                          >
                            <ChevronDown
                              className={`size-4 transition-transform ${
                                expanded ? "rotate-180" : ""
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        )}
                      </div>
                      {subItems && expanded && (
                        <ul className="mb-3 space-y-1 pl-3">
                          {subItems.map((sub) => (
                            <li key={sub.title}>
                              <Link
                                href={sub.href}
                                onClick={() => closeDrawer()}
                                className="block rounded py-2 text-sm text-[#a9b8b8] hover:text-white"
                              >
                                {isChinese ? sub.titleZh : sub.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>

              {/* Contact Info (Shared in Reference Images 4 & 6) */}
              <div className="mt-8 space-y-4">
                <h2 className="text-lg font-semibold text-white">Contact Info</h2>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-xs text-[#a9b8b8]">Phone</p>
                    <p className="mt-0.5 font-mono font-medium text-white">
                      +86 (021) 5080-4200
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#a9b8b8]">Email</p>
                    <a
                      href="mailto:engineering@boomtec-machinery.com"
                      className="mt-0.5 block font-medium text-white hover:text-[#1e8a8a]"
                    >
                      engineering@boomtec-machinery.com
                    </a>
                  </div>
                  <div>
                    <p className="text-xs text-[#a9b8b8]">Location</p>
                    <p className="mt-0.5 font-medium text-white">
                      Jiangsu / Shanghai Corridor, China
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Language + Social / CTA */}
            <div className="mt-8 space-y-4 border-t border-white/10 pt-5">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    toggleLanguage();
                    closeDrawer();
                  }}
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/20 px-4 text-xs font-semibold text-white hover:border-[#1e8a8a]"
                >
                  <Globe className="size-3.5 text-[#1e8a8a]" aria-hidden="true" />
                  <span>{isChinese ? "English Site" : "Chinese Website"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    closeDrawer();
                    setTimeout(() => openAssessment(), 180);
                  }}
                  className="inline-flex min-h-10 items-center rounded-full bg-[#1e8a8a] px-4 text-xs font-semibold text-white hover:bg-[#166e6e]"
                >
                  {isChinese ? "申请评估" : "Let's Talk"}
                </button>
              </div>
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
}
