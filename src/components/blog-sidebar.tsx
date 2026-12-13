"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { NEWS_DISPATCHES, type NewsItem } from "@/data/boomtec-data";

interface BlogSidebarProps {
  currentSlug?: string;
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
  selectedCategory?: string;
  onCategorySelect?: (category: string) => void;
  selectedTag?: string;
  onTagSelect?: (tag: string) => void;
}

export function BlogSidebar({
  currentSlug,
  searchQuery,
  onSearchChange,
  selectedCategory = "All",
  onCategorySelect,
  selectedTag = "",
  onTagSelect,
}: BlogSidebarProps) {
  const router = useRouter();
  const [localSearch, setLocalSearch] = useState(searchQuery ?? "");

  const effectiveSearch = searchQuery !== undefined ? searchQuery : localSearch;

  const relatedPosts = useMemo(() => {
    return NEWS_DISPATCHES.filter((p) => p.slug !== currentSlug).slice(0, 3);
  }, [currentSlug]);

  const categoryCounts = useMemo(() => {
    const map = new Map<NewsItem["tag"], number>();
    for (const post of NEWS_DISPATCHES) {
      map.set(post.tag, (map.get(post.tag) ?? 0) + 1);
    }
    return Array.from(map.entries());
  }, []);

  const allTags = useMemo(() => {
    const set = new Set<string>();
    for (const post of NEWS_DISPATCHES) {
      for (const t of post.tags) set.add(t);
    }
    return Array.from(set).slice(0, 8);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchChange) {
      onSearchChange(effectiveSearch);
    } else {
      const q = effectiveSearch.trim();
      router.push(q ? `/news?q=${encodeURIComponent(q)}` : "/news");
    }
  };

  return (
    <aside aria-label="Blog sidebar" className="space-y-6">
      {/* Search Box */}
      <div className="rounded-[12px] bg-[#d8e5e5]/85 p-6">
        <h2 className="text-lg font-semibold text-[#0c1e21]">Search here</h2>
        <form
          onSubmit={handleSearchSubmit}
          className="mt-4 flex overflow-hidden rounded-lg border border-[#c9d1d1] bg-white"
        >
          <label htmlFor="blog-sidebar-search" className="sr-only">
            Search articles
          </label>
          <input
            id="blog-sidebar-search"
            type="search"
            value={effectiveSearch}
            onChange={(e) => {
              const val = e.target.value;
              setLocalSearch(val);
              onSearchChange?.(val);
            }}
            placeholder="Search here"
            className="min-h-12 flex-1 bg-transparent px-4 text-sm text-[#0c1e21] placeholder:text-[#67787a] focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Search articles"
            className="inline-flex min-h-12 w-12 items-center justify-center border-l border-[#ecf0f0] text-[#0c1e21] transition-colors hover:bg-[#1e8a8a] hover:text-white"
          >
            <Search className="size-4.5" aria-hidden="true" />
          </button>
        </form>
      </div>

      {/* Related Posts */}
      <div className="rounded-[12px] bg-[#d8e5e5]/85 p-6">
        <h2 className="text-lg font-semibold text-[#0c1e21]">Related post</h2>
        <ul className="mt-4 space-y-4">
          {relatedPosts.map((post) => (
            <li key={post.id}>
              <Link
                href={`/news/${post.slug}`}
                className="group flex items-start gap-3.5"
              >
                <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-[#0c1e21]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="64px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-[#0c1e21] transition-colors group-hover:text-[#1e8a8a]">
                    {post.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#67787a]">
                    {post.day} {post.month} {post.date.slice(0, 4)}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Categories */}
      <div className="rounded-[12px] bg-[#d8e5e5]/85 p-6">
        <h2 className="text-lg font-semibold text-[#0c1e21]">Categories</h2>
        <ul className="mt-4 space-y-2.5">
          {categoryCounts.map(([cat, count]) => {
            const active = selectedCategory === cat;
            const formatted = count < 10 ? `0${count}` : String(count);

            if (onCategorySelect) {
              return (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => onCategorySelect(active ? "All" : cat)}
                    className={`flex min-h-12 w-full items-center justify-between rounded-lg px-4 text-sm font-semibold transition-colors ${
                      active
                        ? "bg-[#1e8a8a] text-white"
                        : "bg-white text-[#0c1e21] hover:bg-[#1e8a8a] hover:text-white"
                    }`}
                  >
                    <span>{cat}</span>
                    <span className="font-mono text-xs">({formatted})</span>
                  </button>
                </li>
              );
            }

            return (
              <li key={cat}>
                <Link
                  href={`/news?category=${encodeURIComponent(cat)}`}
                  className="flex min-h-12 w-full items-center justify-between rounded-lg bg-white px-4 text-sm font-semibold text-[#0c1e21] transition-colors hover:bg-[#1e8a8a] hover:text-white"
                >
                  <span>{cat}</span>
                  <span className="font-mono text-xs">({formatted})</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Tags */}
      <div className="rounded-[12px] bg-[#d8e5e5]/85 p-6">
        <h2 className="text-lg font-semibold text-[#0c1e21]">Tags</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {allTags.map((tag) => {
            const active = selectedTag === tag;
            if (onTagSelect) {
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => onTagSelect(active ? "" : tag)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-[#1e8a8a] text-white"
                      : "bg-white text-[#364e52] hover:bg-[#1e8a8a] hover:text-white"
                  }`}
                >
                  {tag}
                </button>
              );
            }

            return (
              <Link
                key={tag}
                href={`/news?tag=${encodeURIComponent(tag)}`}
                className="rounded-md bg-white px-3 py-1.5 text-xs font-medium text-[#364e52] transition-colors hover:bg-[#1e8a8a] hover:text-white"
              >
                {tag}
              </Link>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
