"use client";

import React, { useEffect, useRef } from "react";

interface ParallaxFrameProps {
  children: React.ReactNode;
  className?: string;
}

export function ParallaxFrame({ children, className = "" }: ParallaxFrameProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const layer = layerRef.current;
    if (!wrap || !layer) return;

    const nativeSupported =
      typeof CSS !== "undefined" &&
      CSS.supports("(animation-timeline: view()) and (animation-range: entry)");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (nativeSupported || reducedMotion) return;

    let rafId = 0;

    const updatePosition = () => {
      rafId = 0;
      const rect = wrap.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const progress = Math.min(
        1,
        Math.max(0, (viewportH - rect.top) / (viewportH + rect.height))
      );
      // Maps 0..1 viewport travel to -8%..+8% vertical shift for semi-fixed slow motion
      const shiftPct = (progress - 0.5) * 16;
      layer.style.transform = `translate3d(0, ${shiftPct.toFixed(2)}%, 0) scale(1.18)`;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updatePosition);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          onScroll();
          window.addEventListener("scroll", onScroll, { passive: true });
        } else {
          window.removeEventListener("scroll", onScroll);
        }
      },
      { threshold: 0 }
    );

    observer.observe(wrap);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={wrapRef} className={`about-parallax-wrap overflow-clip ${className}`}>
      <div ref={layerRef} className="about-parallax-layer relative size-full">
        {children}
      </div>
    </div>
  );
}
