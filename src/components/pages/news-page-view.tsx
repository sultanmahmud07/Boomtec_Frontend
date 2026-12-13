"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";
import { BlogCard } from "@/components/blog-card";
import { BlogSidebar } from "@/components/blog-sidebar";
import { useSite } from "@/components/site-provider";
import { NEWS_DISPATCHES } from "@/data/boomtec-data";

export function NewsPageView() {
  const { isChinese } = useSite();
  const searchParams = useSearchParams();

  const initialCategory = searchParams.get("category") ?? "All";
  const initialTag = searchParams.get("tag") ?? "";
  const initialQuery = searchParams.get("q") ?? "";

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedTag, setSelectedTag] = useState(initialTag);
  const [searchQuery, setSearchQuery] = useState(initialQuery);

  const filteredPosts = useMemo(() => {
    return NEWS_DISPATCHES.filter((post) => {
      if (selectedCategory !== "All" && post.tag !== selectedCategory) {
        return false;
      }
      if (selectedTag && !post.tags.includes(selectedTag)) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const hit =
          post.title.toLowerCase().includes(q) ||
          post.excerpt.toLowerCase().includes(q) ||
          post.tag.toLowerCase().includes(q) ||
          post.tags.some((t) => t.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return true;
    });
  }, [selectedCategory, selectedTag, searchQuery]);

  const hasActiveFilter =
    selectedCategory !== "All" || selectedTag !== "" || searchQuery.trim() !== "";

  return (
    <div className="space-y-12 pb-16">
      {/* Dark-Teal Rounded Banner (matching Reference Image 2) */}
      <div className="px-2 pt-3 sm:px-4">
        <section
          aria-labelledby="blog-banner-heading"
          className="relative mx-auto flex min-h-[15rem] max-w-[1400px] items-center justify-center overflow-hidden rounded-[12px] bg-[#0c1e21] px-4 py-12 text-center text-white sm:min-h-[18rem]"
        >
          <Image
            src="/images/hero-plant.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#1e8a8a]/45 via-[#0c1e21]/80 to-[#0c1e21]/90"
          />

          <div className="relative z-10 flex flex-col items-center">
            <h1
              id="blog-banner-heading"
              className="text-3xl font-semibold tracking-tight text-white sm:text-5xl"
            >
              {isChinese ? "工程博客与动态" : "Engineering Blog"}
            </h1>

            <nav aria-label="Breadcrumb" className="mt-4">
              <ol className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0c1e21]/65 px-4 py-1.5 text-xs text-white/85 backdrop-blur-md">
                <li>
                  <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 text-[#1e8a8a] hover:text-white"
                  >
                    <Home className="size-3.5" aria-hidden="true" />
                    <span className="text-white/85">{isChinese ? "首页" : "Home"}</span>
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="size-3.5 text-white/45" />
                </li>
                <li aria-current="page" className="font-semibold text-white">
                  {isChinese ? "博客动态" : "Blog"}
                </li>
              </ol>
            </nav>
          </div>
        </section>
      </div>

      {/* Main Content + Sidebar (matching Reference Image 6) */}
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {hasActiveFilter && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#c9d1d1] bg-white px-4 py-3 text-sm">
            <p className="text-[#364e52]">
              Showing <strong className="text-[#0c1e21]">{filteredPosts.length}</strong>{" "}
              {filteredPosts.length === 1 ? "article" : "articles"}
              {selectedCategory !== "All" && ` in ${selectedCategory}`}
              {selectedTag && ` tagged "${selectedTag}"`}
              {searchQuery.trim() && ` matching "${searchQuery.trim()}"`}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSelectedTag("");
                setSearchQuery("");
              }}
              className="text-xs font-semibold text-[#1e8a8a] underline underline-offset-4 hover:text-[#0c1e21]"
            >
              Clear filters
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* 2-Column Blog Cards Grid (Left 8 cols) */}
          <div className="lg:col-span-8">
            {filteredPosts.length === 0 ? (
              <div className="rounded-[12px] border border-[#c9d1d1] bg-white p-10 text-center">
                <p className="text-lg font-semibold text-[#0c1e21]">
                  No matching engineering articles found.
                </p>
                <p className="mt-2 text-sm text-[#364e52]">
                  Try clearing your category or keyword filter to browse all Boomtec dispatches.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All");
                    setSelectedTag("");
                    setSearchQuery("");
                  }}
                  className="mt-5 inline-flex min-h-11 items-center rounded-full bg-[#1e8a8a] px-6 text-sm font-semibold text-white hover:bg-[#166e6e]"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {filteredPosts.map((post) => (
                  <BlogCard
                    key={post.id}
                    post={post}
                    variant="classic"
                    readMoreLabel={isChinese ? "阅读全文" : "Read More"}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Right Sidebar (4 cols) */}
          <div className="lg:col-span-4">
            <BlogSidebar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              onCategorySelect={setSelectedCategory}
              selectedTag={selectedTag}
              onTagSelect={setSelectedTag}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
