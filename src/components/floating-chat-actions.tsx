"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Copy, Mail, MessageCircle, Phone, X } from "lucide-react";

const WECHAT_ID = "Boomtec_Energy";

function WhatsAppIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.9 11.9 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.18-3.47-8.42zM12.07 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.88-9.91 9.88zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z" />
    </svg>
  );
}

function WeChatIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M8.69 3C4.44 3 1 5.95 1 9.58c0 2.01 1.07 3.81 2.74 5.02-.14.53-.51 1.84-.58 2.13-.09.35.13.35.27.25.11-.07 1.76-1.19 2.47-1.68.9.25 1.83.39 2.79.39.32 0 .64-.02.95-.05a5.6 5.6 0 0 1-.27-1.71c0-3.36 3.19-6.09 7.13-6.09.31 0 .62.02.92.05C16.65 5.04 13.02 3 8.69 3zm-2.6 5.45a1.05 1.05 0 1 1 0-2.1 1.05 1.05 0 0 1 0 2.1zm5.2 0a1.05 1.05 0 1 1 0-2.1 1.05 1.05 0 0 1 0 2.1zM23 13.93c0-2.99-2.88-5.41-6.43-5.41-3.55 0-6.43 2.42-6.43 5.41s2.88 5.41 6.43 5.41c.79 0 1.56-.12 2.27-.34.59.4 1.94 1.32 2.03 1.38.12.08.3.08.23-.21-.06-.24-.37-1.32-.48-1.75 1.43-.99 2.38-2.62 2.38-4.5zm-8.57-.87a.86.86 0 1 1 0-1.72.86.86 0 0 1 0 1.72zm4.29 0a.86.86 0 1 1 0-1.72.86.86 0 0 1 0 1.72z" />
    </svg>
  );
}

export function FloatingChatActions() {
  const [open, setOpen] = useState(false);
  const [wechatOpen, setWechatOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setWechatOpen(false);
        setOpen(false);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setWechatOpen(false);
        setOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  const handleCopyWeChat = async () => {
    try {
      await navigator.clipboard.writeText(WECHAT_ID);
    } catch {
      // Clipboard API may be restricted; still show confirmation state visually
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleMain = () => {
    setOpen((prev) => {
      if (prev) setWechatOpen(false);
      return !prev;
    });
  };

  const getItemTransition = (openDelayMs: number, closeDelayMs: number) => ({
    transitionDelay: `${open ? openDelayMs : closeDelayMs}ms`,
  });

  const itemBase =
    "flex items-center gap-2.5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";
  const itemState = open
    ? "translate-y-0 scale-100 opacity-100 pointer-events-auto"
    : "translate-y-4 scale-90 opacity-0 pointer-events-none";

  return (
    <div
      ref={containerRef}
      className="fixed right-5 bottom-[5rem] z-30 flex flex-col items-end"
    >
      {/* Expandable Speed-Dial Stack */}
      <div
        id="floating-chat-menu"
        aria-hidden={!open}
        className="mb-3 flex flex-col items-end gap-2.5"
      >
        {/* Email (top — last in on open, first out on close) */}
        <div style={getItemTransition(225, 0)} className={`${itemBase} ${itemState}`}>
          <span className="rounded-full bg-[#0c1e21]/92 px-3 py-1 text-xs font-semibold text-white shadow-md backdrop-blur-sm whitespace-nowrap">
            Email Us
          </span>
          <a
            href="mailto:business@boomtec.xyz"
            aria-label="Email Boomtec at business@boomtec.xyz"
            tabIndex={open ? 0 : -1}
            className="inline-flex size-11 items-center justify-center rounded-full bg-[#0c1e21] text-white shadow-lg transition-transform duration-200 hover:scale-110 hover:bg-[#18292c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e8a8a]"
          >
            <Mail className="size-4.5" aria-hidden="true" />
          </a>
        </div>

        {/* Phone */}
        <div style={getItemTransition(150, 75)} className={`${itemBase} ${itemState}`}>
          <span className="rounded-full bg-[#0c1e21]/92 px-3 py-1 text-xs font-semibold text-white shadow-md backdrop-blur-sm whitespace-nowrap">
            Call 400-011-8699
          </span>
          <a
            href="tel:400-011-8699"
            aria-label="Call Boomtec at 400-011-8699"
            tabIndex={open ? 0 : -1}
            className="inline-flex size-11 items-center justify-center rounded-full bg-[#1e8a8a] text-white shadow-lg transition-transform duration-200 hover:scale-110 hover:bg-[#166e6e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e8a8a]"
          >
            <Phone className="size-4.5" aria-hidden="true" />
          </a>
        </div>

        {/* WeChat with Interactive Copy-ID Popover */}
        <div
          style={getItemTransition(75, 150)}
          className={`relative ${itemBase} ${itemState}`}
        >
          {open && wechatOpen && (
            <div
              role="dialog"
              aria-label="WeChat contact details"
              className="absolute right-14 bottom-0 w-56 rounded-[12px] border border-[#c9d1d1] bg-white p-4 text-left text-[#0c1e21] shadow-2xl"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-bold text-[#07C160]">WeChat</p>
                  <p className="mt-0.5 text-[11px] text-[#67787a]">
                    Zhejiang Boomtec New Energy
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setWechatOpen(false)}
                  aria-label="Close WeChat card"
                  className="inline-flex size-6 items-center justify-center rounded-full text-[#67787a] hover:bg-[#ecf0f0] hover:text-[#0c1e21]"
                >
                  <X className="size-3.5" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-3 rounded-[8px] border border-[#c9d1d1] bg-[#ecf0f0]/70 px-3 py-2 font-mono text-xs font-bold text-[#0c1e21]">
                {WECHAT_ID}
              </p>
              <button
                type="button"
                onClick={handleCopyWeChat}
                className="mt-2.5 inline-flex min-h-9 w-full items-center justify-center gap-1.5 rounded-full bg-[#07C160] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#06ad56]"
              >
                {copied ? (
                  <>
                    <Check className="size-3.5" aria-hidden="true" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5" aria-hidden="true" />
                    <span>Copy WeChat ID</span>
                  </>
                )}
              </button>
            </div>
          )}

          <span className="rounded-full bg-[#0c1e21]/92 px-3 py-1 text-xs font-semibold text-white shadow-md backdrop-blur-sm whitespace-nowrap">
            WeChat
          </span>
          <button
            type="button"
            onClick={() => setWechatOpen((prev) => !prev)}
            aria-label="Open WeChat contact details"
            aria-expanded={wechatOpen}
            tabIndex={open ? 0 : -1}
            className="inline-flex size-11 items-center justify-center rounded-full bg-[#07C160] text-white shadow-lg transition-transform duration-200 hover:scale-110 hover:bg-[#06ad56] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07C160]"
          >
            <WeChatIcon className="size-5" />
          </button>
        </div>

        {/* WhatsApp (bottom — first in on open, last out on close) */}
        <div style={getItemTransition(0, 225)} className={`${itemBase} ${itemState}`}>
          <span className="rounded-full bg-[#0c1e21]/92 px-3 py-1 text-xs font-semibold text-white shadow-md backdrop-blur-sm whitespace-nowrap">
            WhatsApp
          </span>
          <a
            href="https://wa.me/864000118699?text=Hello%20Boomtec%2C%20I%20would%20like%20to%20inquire%20about%20your%20power%20equipment."
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Boomtec on WhatsApp"
            tabIndex={open ? 0 : -1}
            className="inline-flex size-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-200 hover:scale-110 hover:bg-[#1fb857] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
          >
            <WhatsAppIcon className="size-5" />
          </a>
        </div>
      </div>

      {/* Main Floating Chat Trigger Button */}
      <div className="relative">
        {!open && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-[#1e8a8a] opacity-30 animate-ping motion-reduce:hidden"
          />
        )}
        <button
          type="button"
          onClick={toggleMain}
          aria-expanded={open}
          aria-controls="floating-chat-menu"
          aria-label={open ? "Close quick chat menu" : "Open quick chat menu"}
          className="relative inline-flex size-13 items-center justify-center rounded-full bg-[#1e8a8a] text-white shadow-xl transition-all duration-300 hover:scale-105 hover:bg-[#166e6e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e8a8a]"
        >
          <MessageCircle
            aria-hidden="true"
            className={`size-6 transition-all duration-300 ${
              open ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
            }`}
          />
          <X
            aria-hidden="true"
            className={`absolute size-6 transition-all duration-300 ${
              open ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
            }`}
          />
        </button>
      </div>
    </div>
  );
}
