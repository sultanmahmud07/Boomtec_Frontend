import React from "react";
import { Box } from "lucide-react";
import { BlogCard } from "@/components/blog-card";
import { NEWS_DISPATCHES } from "@/data/boomtec-data";

export function BlogSection() {
  return (
    <section
      aria-labelledby="blog-heading"
      className="w-full bg-[#d8e5e5] py-16 sm:py-20"
    >
      <div className="site-container">
        <div className="mx-auto max-w-xl text-center">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#1e8a8a]">
            <Box className="size-4 fill-[#1e8a8a]/15 text-[#1e8a8a]" aria-hidden="true" />
            <span>READ BLOGS</span>
          </div>
          <h2
            id="blog-heading"
            className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#0c1e21] sm:text-4xl lg:text-[3rem] lg:leading-[1.15]"
          >
            Strategies and Insights.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {NEWS_DISPATCHES.slice(0, 3).map((post) => (
            <BlogCard
              key={post.id}
              post={post}
              variant="overlay"
              readMoreLabel="Read More"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
