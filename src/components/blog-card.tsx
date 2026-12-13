import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SlidingText } from "@/components/bexon-button";
import type { NewsItem } from "@/data/boomtec-data";

interface BlogCardProps {
  post: NewsItem;
  variant?: "overlay" | "classic";
  readMoreLabel?: string;
}

export function BlogCard({
  post,
  variant = "classic",
  readMoreLabel = "Read More",
}: BlogCardProps) {
  const href = `/news/${post.slug}`;

  if (variant === "overlay") {
    return (
      <article className="group relative flex aspect-[4/4.4] min-h-[22rem] w-full flex-col justify-between overflow-hidden rounded-[12px] bg-[#0c1e21] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Atmospheric gradient scrim matching Reference Image 1 */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0c1e21] via-[#0c1e21]/50 to-[#0c1e21]/20 transition-opacity duration-300 group-hover:via-[#0c1e21]/65"
        />

        {/* Top-left Frosted Glass Date Badge */}
        <div className="relative z-10 p-5">
          <div className="inline-flex min-w-[3.75rem] flex-col items-center rounded-lg border border-white/20 bg-white/20 px-3 py-2 text-center text-white backdrop-blur-md">
            <span className="font-mono text-2xl font-bold leading-none">
              {post.day}
            </span>
            <span className="mt-1 font-mono text-[11px] font-semibold tracking-widest uppercase">
              {post.month}
            </span>
          </div>
        </div>

        {/* Bottom Overlay Content + Hover Reveal Read More */}
        <div className="relative z-10 p-6">
          <div className="flex flex-wrap items-center gap-2.5 text-xs text-white/90">
            <span className="rounded border border-white/25 bg-white/15 px-2.5 py-0.5 font-medium backdrop-blur-xs">
              {post.tag}
            </span>
            <span className="text-white/80">By {post.author}</span>
          </div>

          <h3 className="mt-3 text-xl font-semibold leading-snug text-white">
            <Link href={href} className="after:absolute after:inset-0">
              {post.title}
            </Link>
          </h3>

          <div className="mt-4 flex items-center gap-2.5 text-sm font-semibold text-white transition-all duration-300 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-focus-within:translate-y-0 sm:group-focus-within:opacity-100">
            <SlidingText>{readMoreLabel}</SlidingText>
            <span
              aria-hidden="true"
              className="inline-flex size-7 items-center justify-center rounded-full bg-[#1e8a8a] text-white transition-transform duration-300 group-hover:rotate-45"
            >
              <ArrowUpRight className="size-4" />
            </span>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-[12px] border border-[#c9d1d1]/60 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
      <Link
        href={href}
        aria-label={post.title}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-[#0c1e21]"
      >
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(max-width: 768px) 100vw, 40vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#0c1e21]/20"
        />
        <div className="absolute top-4 left-4 inline-flex min-w-[3.5rem] flex-col items-center rounded-lg border border-white/25 bg-[#0c1e21]/45 px-3 py-2 text-center text-white backdrop-blur-md">
          <span className="font-mono text-xl font-bold leading-none">
            {post.day}
          </span>
          <span className="mt-1 font-mono text-[10px] font-semibold tracking-widest uppercase">
            {post.month}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#67787a]">
            <span className="rounded border border-[#c9d1d1] bg-white px-2.5 py-0.5 font-medium text-[#0c1e21]">
              {post.tag}
            </span>
            <span>By {post.author}</span>
          </div>

          <h2 className="mt-3 text-xl font-semibold leading-snug text-[#0c1e21] transition-colors group-hover:text-[#1e8a8a]">
            <Link href={href} className="hover:underline decoration-[#1e8a8a] underline-offset-4">
              {post.title}
            </Link>
          </h2>
        </div>

        <div className="mt-6 pt-2">
          <Link
            href={href}
            className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#0c1e21] transition-colors group-hover:text-[#1e8a8a]"
          >
            <SlidingText>{readMoreLabel}</SlidingText>
            <span
              aria-hidden="true"
              className="inline-flex size-7 items-center justify-center rounded-full bg-[#0c1e21] text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#1e8a8a]"
            >
              <ArrowUpRight className="size-3.5" />
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}
