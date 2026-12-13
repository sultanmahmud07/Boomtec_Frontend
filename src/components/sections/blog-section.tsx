"use client";

import React from "react";
import { Box } from "lucide-react";
import { BlogCard } from "@/components/blog-card";
import { useSite } from "@/components/site-provider";
import { NEWS_DISPATCHES } from "@/data/boomtec-data";

export function BlogSection() {
  const { isChinese } = useSite();

  return (
    <div className="px-2 sm:px-4">
      <section
        aria-labelledby="blog-heading"
        className="mx-auto max-w-[1400px] rounded-[12px] bg-[#d8e5e5] px-5 py-16 sm:px-8 sm:py-20 lg:px-14"
      >
        <div className="mx-auto max-w-xl text-center">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#1e8a8a]">
            <Box className="size-4 fill-[#1e8a8a]/15 text-[#1e8a8a]" aria-hidden="true" />
            <span>{isChinese ? "阅读技术简报" : "READ BLOGS"}</span>
          </div>
          <h2
            id="blog-heading"
            className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#0c1e21] sm:text-4xl lg:text-[3rem] lg:leading-[1.15]"
          >
            {isChinese ? "工程策略与现场洞察。" : "Strategies and Insights."}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {NEWS_DISPATCHES.slice(0, 3).map((post) => (
            <BlogCard
              key={post.id}
              post={post}
              variant="overlay"
              readMoreLabel={isChinese ? "阅读全文" : "Read More"}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
