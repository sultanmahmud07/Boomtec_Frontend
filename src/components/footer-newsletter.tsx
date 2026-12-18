"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SlidingText } from "@/components/bexon-button";

export function FooterNewsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
    setEmail("");
  };

  if (sent) {
    return (
      <div
        role="status"
        className="flex flex-wrap items-center justify-between gap-3 rounded-full border border-[#1e8a8a]/50 bg-[#0c1e21]/70 px-5 py-2.5 text-sm text-white lg:min-w-[29rem]"
      >
        <span>Email received — our engineering team will follow up shortly.</span>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="text-xs font-semibold text-[#1e8a8a] hover:underline"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSendMessage}
      className="flex w-full flex-col gap-2 rounded-2xl bg-white/[0.07] p-1.5 sm:flex-row sm:items-center sm:rounded-full lg:max-w-[31rem]"
    >
      <label htmlFor="footer-top-email" className="sr-only">
        Enter email
      </label>
      <input
        id="footer-top-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter email"
        className="min-h-11 flex-1 bg-transparent px-4 text-[max(1rem,1em)] text-white placeholder:text-[#a9b8b8]/75 focus:outline-none sm:pl-5"
      />
      <button
        type="submit"
        className="group inline-flex min-h-11 shrink-0 items-center justify-center gap-2.5 rounded-full bg-[#1e8a8a] p-[4px] pl-5 text-sm font-semibold text-white transition-colors hover:bg-[#166e6e]"
      >
        <SlidingText>Send Message</SlidingText>
        <span
          aria-hidden="true"
          className="inline-flex size-9 items-center justify-center rounded-full bg-[#0c1e21] text-white transition-transform duration-300 group-hover:rotate-45"
        >
          <ArrowUpRight className="size-4" />
        </span>
      </button>
    </form>
  );
}
