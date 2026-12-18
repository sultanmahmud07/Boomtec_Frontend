"use client";

import React, { useState } from "react";
import { Reply, Send } from "lucide-react";
import type { BlogComment } from "@/data/boomtec-data";

interface BlogCommentsProps {
  initialComments: BlogComment[];
}

export function BlogComments({ initialComments }: BlogCommentsProps) {
  const [comments, setComments] = useState<BlogComment[]>(initialComments);
  const [replyingTo, setReplyingTo] = useState<string | null>(null);

  const [commentAuthor, setCommentAuthor] = useState("");
  const [commentTitle, setCommentTitle] = useState("");
  const [commentBody, setCommentBody] = useState("");
  const [commentSubmitted, setCommentSubmitted] = useState(false);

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
      date: "December 18, 2026",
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
  );
}
