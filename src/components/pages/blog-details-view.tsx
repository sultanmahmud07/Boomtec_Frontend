import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  ChevronRight,
  Home,
  MessageSquare,
  Quote,
} from "lucide-react";
import { BlogSidebar } from "@/components/blog-sidebar";
import { BlogComments } from "@/components/blog-comments";
import { NEWS_DISPATCHES, type NewsItem } from "@/data/boomtec-data";

interface BlogDetailsViewProps {
  post: NewsItem;
}

export function BlogDetailsView({ post }: BlogDetailsViewProps) {
  const currentIdx = NEWS_DISPATCHES.findIndex((p) => p.slug === post.slug);
  const prevPost = currentIdx > 0 ? NEWS_DISPATCHES[currentIdx - 1] : null;
  const nextPost =
    currentIdx >= 0 && currentIdx < NEWS_DISPATCHES.length - 1
      ? NEWS_DISPATCHES[currentIdx + 1]
      : null;

  const totalCommentsCount = post.comments.reduce(
    (sum, c) => sum + 1 + (c.replies?.length ?? 0),
    0
  );
  const formattedCount =
    totalCommentsCount < 10 ? `0${totalCommentsCount}` : String(totalCommentsCount);

  return (
    <div className="space-y-12 pb-16">
      <section
        aria-labelledby="blog-details-banner-heading"
        className="relative flex min-h-[15rem] w-full items-center justify-center overflow-hidden bg-[#0c1e21] px-4 py-12 text-center text-white sm:min-h-[18rem]"
      >
        <Image
          src={post.image}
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

        <div className="relative z-10 flex max-w-2xl flex-col items-center">
          <h1
            id="blog-details-banner-heading"
            className="text-3xl font-semibold tracking-tight text-white sm:text-5xl"
          >
            Blog Details
          </h1>

          <nav aria-label="Breadcrumb" className="mt-4 max-w-full">
            <ol className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-[#0c1e21]/65 px-4 py-1.5 text-xs text-white/85 backdrop-blur-md">
              <li className="shrink-0">
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 text-[#1e8a8a] hover:text-white"
                >
                  <Home className="size-3.5" aria-hidden="true" />
                  <span className="text-white/85">Home</span>
                </Link>
              </li>
              <li aria-hidden="true" className="shrink-0">
                <ChevronRight className="size-3.5 text-white/45" />
              </li>
              <li className="shrink-0">
                <Link href="/news" className="text-white/85 hover:text-white">
                  Blogs
                </Link>
              </li>
              <li aria-hidden="true" className="shrink-0">
                <ChevronRight className="size-3.5 text-white/45" />
              </li>
              <li
                aria-current="page"
                className="truncate font-semibold text-white max-w-[12rem] sm:max-w-[18rem]"
              >
                {post.title}
              </li>
            </ol>
          </nav>
        </div>
      </section>

      <div className="site-container">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <article className="space-y-8 lg:col-span-8">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[12px] bg-[#0c1e21] shadow-sm">
              <Image
                src={post.image}
                alt={post.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
            </div>

            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[#0c1e21] sm:text-4xl sm:leading-[1.15]">
              {post.title}
            </h2>

            <div className="grid grid-cols-1 divide-y divide-[#c9d1d1] rounded-[10px] border border-[#c9d1d1] bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="flex items-center gap-3.5 p-4 sm:p-5">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-[#d8e5e5] font-mono text-sm font-bold text-[#0c1e21]">
                  {post.authorInitials}
                </span>
                <div>
                  <p className="text-xs text-[#67787a]">Authored by</p>
                  <p className="text-sm font-semibold text-[#0c1e21]">{post.author}</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 p-4 sm:p-5">
                <span
                  aria-hidden="true"
                  className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-[#1e8a8a] text-white"
                >
                  <Calendar className="size-5" />
                </span>
                <div>
                  <p className="text-xs text-[#67787a]">Date Released</p>
                  <p className="text-sm font-semibold text-[#0c1e21]">
                    {post.fullDate}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 p-4 sm:p-5">
                <span
                  aria-hidden="true"
                  className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-[#1e8a8a] text-white"
                >
                  <MessageSquare className="size-5" />
                </span>
                <div>
                  <p className="text-xs text-[#67787a]">Comments</p>
                  <p className="text-sm font-semibold text-[#0c1e21]">
                    {formattedCount} Comments
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-[#364e52]">
              {post.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <figure className="rounded-[12px] border border-[#1e8a8a] bg-[#d8e5e5]/70 p-6 sm:p-8">
              <Quote className="size-9 text-[#1e8a8a]" aria-hidden="true" />
              <blockquote className="mt-3 text-lg font-semibold leading-relaxed text-[#0c1e21] sm:text-xl">
                {post.quote.text}
              </blockquote>
              <figcaption className="mt-5 flex items-center justify-end gap-3 text-sm font-medium text-[#364e52]">
                <span className="h-px w-8 bg-[#1e8a8a]" aria-hidden="true" />
                <span>{post.quote.author}</span>
              </figcaption>
            </figure>

            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-[#0c1e21] sm:text-3xl">
                {post.keyLessonsHeading}
              </h3>
              <p className="text-base leading-relaxed text-[#364e52]">
                {post.keyLessonsText}
              </p>

              <div className="grid grid-cols-1 gap-5 pt-2 sm:grid-cols-2">
                {post.secondaryImages.map((imgSrc, idx) => (
                  <div
                    key={`${imgSrc}-${idx}`}
                    className="relative aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-[#0c1e21]"
                  >
                    <Image
                      src={imgSrc}
                      alt={`${post.title} engineering detail ${idx + 1}`}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[12px] border border-[#c9d1d1] bg-white p-6">
              <h3 className="text-lg font-semibold text-[#0c1e21]">
                Technical Takeaways
              </h3>
              <ul className="mt-4 space-y-2.5">
                {post.takeaways.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-[#364e52]"
                  >
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-[#1e8a8a]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-4 border-y border-[#c9d1d1] py-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold text-[#0c1e21]">Tags:</span>
                {post.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/news?tag=${encodeURIComponent(tag)}`}
                    className="rounded-md border border-[#c9d1d1] bg-white px-3 py-1 text-xs font-medium text-[#364e52] transition-colors hover:border-[#1e8a8a] hover:bg-[#1e8a8a] hover:text-white"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>

            {(prevPost || nextPost) && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {prevPost ? (
                  <Link
                    href={`/news/${prevPost.slug}`}
                    className="group flex items-center gap-3 rounded-[10px] border border-[#c9d1d1] bg-white p-4 transition-colors hover:border-[#1e8a8a]"
                  >
                    <ArrowLeft
                      className="size-5 shrink-0 text-[#1e8a8a] transition-transform group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-xs text-[#67787a]">Previous Post</p>
                      <p className="truncate text-sm font-semibold text-[#0c1e21] group-hover:text-[#1e8a8a]">
                        {prevPost.title}
                      </p>
                    </div>
                  </Link>
                ) : (
                  <div />
                )}

                {nextPost && (
                  <Link
                    href={`/news/${nextPost.slug}`}
                    className="group flex items-center justify-end gap-3 rounded-[10px] border border-[#c9d1d1] bg-white p-4 text-right transition-colors hover:border-[#1e8a8a]"
                  >
                    <div className="min-w-0">
                      <p className="text-xs text-[#67787a]">Next Post</p>
                      <p className="truncate text-sm font-semibold text-[#0c1e21] group-hover:text-[#1e8a8a]">
                        {nextPost.title}
                      </p>
                    </div>
                    <ArrowRight
                      className="size-5 shrink-0 text-[#1e8a8a] transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                )}
              </div>
            )}

            <BlogComments initialComments={post.comments} />
          </article>

          <div className="lg:col-span-4">
            <BlogSidebar currentSlug={post.slug} />
          </div>
        </div>
      </div>
    </div>
  );
}
