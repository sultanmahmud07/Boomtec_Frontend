"use client";

import React, { useState } from "react";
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
  Reply,
  Send,
} from "lucide-react";
import { BlogSidebar } from "@/components/blog-sidebar";
import { useSite } from "@/components/site-provider";
import {
  NEWS_DISPATCHES,
  type BlogComment,
  type NewsItem,
} from "@/data/boomtec-data";

interface BlogDetailsViewProps {
  post: NewsItem;
}

export function BlogDetailsView({ post }: BlogDetailsViewProps) {
  const { isChinese } = useSite();
  const [comments, setComments] = useState<BlogComment[]>(post.comments);
  const [replyingTo, setReplyingTo] = useState<string | null>(null);

  const [commentAuthor, setCommentAuthor] = useState("");
  const [commentTitle, setCommentTitle] = useState("");
  const [commentBody, setCommentBody] = useState("");
  const [commentSubmitted, setCommentSubmitted] = useState(false);

  const currentIdx = NEWS_DISPATCHES.findIndex((p) => p.slug === post.slug);
  const prevPost = currentIdx > 0 ? NEWS_DISPATCHES[currentIdx - 1] : null;
  const nextPost =
    currentIdx >= 0 && currentIdx < NEWS_DISPATCHES.length - 1
      ? NEWS_DISPATCHES[currentIdx + 1]
      : null;

  const totalCommentsCount = comments.reduce(
    (sum, c) => sum + 1 + (c.replies?.length ?? 0),
    0
  );
  const formattedCount =
    totalCommentsCount < 10 ? `0${totalCommentsCount}` : String(totalCommentsCount);

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentAuthor.trim() || !commentBody.trim()) return;

    const initials = commentAuthor
      .trim()
      .split(/\s+/)
      .map((w) => w[0]?.toUpperCase() ?? "")
      .join("")
      .slice(0, 2);

    const newEntry: BlogComment = {
      id: `user-${Date.now()}`,
      author: commentAuthor.trim(),
      initials: initials || "EN",
      title: commentTitle.trim() || "Engineering Note",
      date: "December 14, 2026",
      body: commentBody.trim(),
    };

    if (replyingTo) {
      setComments((prev) =>
        prev.map((c) =>
          c.id === replyingTo
            ? { ...c, replies: [...(c.replies ?? []), newEntry] }
            : c
        )
      );
      setReplyingTo(null);
    } else {
      setComments((prev) => [...prev, newEntry]);
    }

    setCommentAuthor("");
    setCommentTitle("");
    setCommentBody("");
    setCommentSubmitted(true);
  };

  return (
    <div className="space-y-12 pb-16">
      {/* Dark-Teal Rounded Banner (Reference Image 2) */}
      <div className="px-2 pt-3 sm:px-4">
        <section
          aria-labelledby="blog-details-banner-heading"
          className="relative mx-auto flex min-h-[15rem] max-w-[1400px] items-center justify-center overflow-hidden rounded-[12px] bg-[#0c1e21] px-4 py-12 text-center text-white sm:min-h-[18rem]"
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
              {isChinese ? "文章详情" : "Blog Details"}
            </h1>

            <nav aria-label="Breadcrumb" className="mt-4 max-w-full">
              <ol className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-[#0c1e21]/65 px-4 py-1.5 text-xs text-white/85 backdrop-blur-md">
                <li className="shrink-0">
                  <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 text-[#1e8a8a] hover:text-white"
                  >
                    <Home className="size-3.5" aria-hidden="true" />
                    <span className="text-white/85">{isChinese ? "首页" : "Home"}</span>
                  </Link>
                </li>
                <li aria-hidden="true" className="shrink-0">
                  <ChevronRight className="size-3.5 text-white/45" />
                </li>
                <li className="shrink-0">
                  <Link href="/news" className="text-white/85 hover:text-white">
                    {isChinese ? "博客动态" : "Blogs"}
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
      </div>

      {/* Article + Sidebar Container (Reference Images 3, 4, 5) */}
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Main Article Column (Left 8 cols) */}
          <article className="space-y-8 lg:col-span-8">
            {/* Hero Feature Image */}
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

            {/* Article Title */}
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[#0c1e21] sm:text-4xl sm:leading-[1.15]">
              {post.title}
            </h2>

            {/* 3-Column Meta Bar (Authored by / Date Released / Comments — Reference Image 3) */}
            <div className="grid grid-cols-1 divide-y divide-[#c9d1d1] rounded-[10px] border border-[#c9d1d1] bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="flex items-center gap-3.5 p-4 sm:p-5">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-[#d8e5e5] font-mono text-sm font-bold text-[#0c1e21]">
                  {post.authorInitials}
                </span>
                <div>
                  <p className="text-xs text-[#67787a]">Authored by</p>
                  <p className="text-sm font-semibold text-[#0c1e21]">
                    {post.author}
                  </p>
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

            {/* Body Paragraphs */}
            <div className="space-y-4 text-base leading-relaxed text-[#364e52]">
              {post.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            {/* Mint-Teal Bordered Quote Card (Reference Image 4) */}
            <figure className="rounded-[12px] border border-[#1e8a8a] bg-[#d8e5e5]/70 p-6 sm:p-8">
              <Quote
                className="size-9 text-[#1e8a8a]"
                aria-hidden="true"
              />
              <blockquote className="mt-3 text-lg font-semibold leading-relaxed text-[#0c1e21] sm:text-xl">
                {post.quote.text}
              </blockquote>
              <figcaption className="mt-5 flex items-center justify-end gap-3 text-sm font-medium text-[#364e52]">
                <span className="h-px w-8 bg-[#1e8a8a]" aria-hidden="true" />
                <span>{post.quote.author}</span>
              </figcaption>
            </figure>

            {/* Key Lessons + 2-Column Side-by-Side Images (Reference Image 4) */}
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

            {/* Key Takeaways List */}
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

            {/* Tags & Prev/Next Row */}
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

            {/* Top Comments Section (Reference Image 5) */}
            <section aria-labelledby="comments-heading" className="space-y-6 pt-4">
              <h3
                id="comments-heading"
                className="text-2xl font-semibold text-[#0c1e21] sm:text-3xl"
              >
                Top Comments ({formattedCount})
              </h3>

              {comments.length === 0 ? (
                <p className="rounded-[12px] border border-[#c9d1d1] bg-white p-6 text-sm text-[#364e52]">
                  No engineering comments yet. Share a question or operational note below.
                </p>
              ) : (
                <div className="space-y-4">
                  {comments.map((comment) => (
                    <div key={comment.id} className="space-y-4">
                      {/* Parent Comment Card */}
                      <div className="rounded-[12px] border border-[#c9d1d1]/70 bg-white p-6">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-center gap-3.5">
                            <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-[#d8e5e5] font-mono text-sm font-bold text-[#0c1e21]">
                              {comment.initials}
                            </span>
                            <div>
                              <h4 className="text-base font-semibold text-[#0c1e21]">
                                {comment.title}
                              </h4>
                              <p className="mt-0.5 text-xs text-[#67787a]">
                                {comment.author} · {comment.date}
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setReplyingTo(comment.id);
                              document
                                .getElementById("comment-form-section")
                                ?.scrollIntoView({ behavior: "smooth" });
                            }}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#364e52] hover:text-[#1e8a8a]"
                          >
                            <Reply className="size-3.5" aria-hidden="true" />
                            <span>Reply</span>
                          </button>
                        </div>

                        <p className="mt-4 text-sm leading-relaxed text-[#364e52] sm:pl-15">
                          &ldquo;{comment.body}&rdquo;
                        </p>
                      </div>

                      {/* Nested Replies (indented on sm+ matching Reference Image 5) */}
                      {comment.replies?.map((reply) => (
                        <div
                          key={reply.id}
                          className="rounded-[12px] border border-[#c9d1d1]/70 bg-white p-6 sm:ml-12"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex items-center gap-3.5">
                              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-[#1e8a8a] font-mono text-xs font-bold text-white">
                                {reply.initials}
                              </span>
                              <div>
                                <h4 className="text-base font-semibold text-[#0c1e21]">
                                  {reply.title}
                                </h4>
                                <p className="mt-0.5 text-xs text-[#67787a]">
                                  {reply.author} · {reply.date}
                                </p>
                              </div>
                            </div>
                          </div>
                          <p className="mt-4 text-sm leading-relaxed text-[#364e52] sm:pl-14">
                            &ldquo;{reply.body}&rdquo;
                          </p>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              )}

              {/* Leave a Comment Form */}
              <div
                id="comment-form-section"
                className="rounded-[12px] border border-[#c9d1d1] bg-white p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-xl font-semibold text-[#0c1e21]">
                    {replyingTo ? "Post a Reply" : "Leave a Comment"}
                  </h4>
                  {replyingTo && (
                    <button
                      type="button"
                      onClick={() => setReplyingTo(null)}
                      className="text-xs font-semibold text-[#1e8a8a] hover:underline"
                    >
                      Cancel reply
                    </button>
                  )}
                </div>

                {commentSubmitted && (
                  <p
                    role="status"
                    className="mt-4 rounded-lg border border-[#1e8a8a]/40 bg-[#d8e5e5]/50 px-4 py-2.5 text-sm font-medium text-[#0c1e21]"
                  >
                    Your engineering note has been added to the discussion above.
                  </p>
                )}

                <form onSubmit={handleAddComment} className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="comment-author"
                        className="text-xs font-semibold uppercase tracking-wider text-[#364e52]"
                      >
                        Your Name *
                      </label>
                      <input
                        id="comment-author"
                        type="text"
                        required
                        value={commentAuthor}
                        onChange={(e) => setCommentAuthor(e.target.value)}
                        placeholder="e.g. Eng. David Liu"
                        className="min-h-12 rounded-lg border border-[#c9d1d1] bg-[#ecf0f0]/40 px-4 text-[max(1rem,1em)] text-[#0c1e21] focus:border-[#1e8a8a] focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="comment-title"
                        className="text-xs font-semibold uppercase tracking-wider text-[#364e52]"
                      >
                        Comment Headline
                      </label>
                      <input
                        id="comment-title"
                        type="text"
                        value={commentTitle}
                        onChange={(e) => setCommentTitle(e.target.value)}
                        placeholder="e.g. Question on ΔP limit"
                        className="min-h-12 rounded-lg border border-[#c9d1d1] bg-[#ecf0f0]/40 px-4 text-[max(1rem,1em)] text-[#0c1e21] focus:border-[#1e8a8a] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="comment-body"
                      className="text-xs font-semibold uppercase tracking-wider text-[#364e52]"
                    >
                      Comment *
                    </label>
                    <textarea
                      id="comment-body"
                      rows={4}
                      required
                      value={commentBody}
                      onChange={(e) => setCommentBody(e.target.value)}
                      placeholder="Share your technical question or field experience..."
                      className="rounded-lg border border-[#c9d1d1] bg-[#ecf0f0]/40 p-4 text-[max(1rem,1em)] text-[#0c1e21] focus:border-[#1e8a8a] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#1e8a8a] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#166e6e]"
                  >
                    <span>Post Comment</span>
                    <Send className="size-4" aria-hidden="true" />
                  </button>
                </form>
              </div>
            </section>
          </article>

          {/* Right Sidebar (4 cols) */}
          <div className="lg:col-span-4">
            <BlogSidebar currentSlug={post.slug} />
          </div>
        </div>
      </div>
    </div>
  );
}
