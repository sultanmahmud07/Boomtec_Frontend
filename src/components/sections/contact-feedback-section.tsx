"use client";

import React, { useId, useState } from "react";
import {
  Box,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Quote,
} from "lucide-react";
import { BexonButton } from "@/components/bexon-button";
import { useSite } from "@/components/site-provider";
import { MACHINERY_CATALOG, TESTIMONIALS } from "@/data/boomtec-data";

export function ContactFeedbackSection() {
  const { isChinese } = useSite();
  const uid = useId();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [option, setOption] = useState("");
  const [message, setMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [feedbackIdx, setFeedbackIdx] = useState(0);
  const currentFeedback = TESTIMONIALS[feedbackIdx];

  const handlePrev = () => {
    setFeedbackIdx((prev) =>
      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setFeedbackIdx((prev) =>
      prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
    );
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim() || !message.trim()) {
      setErrorMsg(
        isChinese
          ? "请填写所有带 * 的必填字段。"
          : "Please complete all required fields marked with *."
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg(
        isChinese
          ? "请输入有效的邮箱地址。"
          : "Please enter a valid email address."
      );
      return;
    }
    setErrorMsg("");
    setSubmitted(true);
  };

  const nameId = `${uid}-name`;
  const emailId = `${uid}-email`;
  const phoneId = `${uid}-phone`;
  const optionId = `${uid}-option`;
  const msgId = `${uid}-msg`;

  return (
    <section
      id="contact-feedback"
      aria-labelledby="get-in-touch-heading"
      className="relative overflow-hidden border-b border-white/10 bg-[#0c1e21] py-16 text-white sm:py-20 lg:py-24"
    >
      {/* Ambient Radial Teal Glows matching reference background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 size-[32rem] rounded-full bg-[#1e8a8a]/22 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 size-[28rem] rounded-full bg-[#1e8a8a]/15 blur-[120px]"
      />

      {/* Subtle Curved Contour Line Accents (top-left & bottom-right) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        fill="none"
        className="pointer-events-none absolute top-0 left-0 size-80 opacity-20"
      >
        {[0, 18, 36, 54, 72, 90, 108, 126].map((offset) => (
          <path
            key={offset}
            d={`M${offset} 0 C ${offset} 180, ${180 + offset * 0.4} 280, 0 ${340 - offset}`}
            stroke="#1e8a8a"
            strokeWidth="1"
          />
        ))}
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        fill="none"
        className="pointer-events-none absolute right-0 bottom-0 size-80 rotate-180 opacity-20"
      >
        {[0, 18, 36, 54, 72, 90, 108, 126].map((offset) => (
          <path
            key={offset}
            d={`M${offset} 0 C ${offset} 180, ${180 + offset * 0.4} 280, 0 ${340 - offset}`}
            stroke="#1e8a8a"
            strokeWidth="1"
          />
        ))}
      </svg>

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: GET IN TOUCH / Drop us a Line Here. */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded border border-dashed border-[#1e8a8a]/55 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#1e8a8a]">
              <Box className="size-3.5 fill-[#1e8a8a]/20" aria-hidden="true" />
              <span>{isChinese ? "联系我们" : "GET IN TOUCH"}</span>
            </div>

            <h2
              id="get-in-touch-heading"
              className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.95rem] lg:leading-[1.12]"
            >
              {isChinese ? "在此提交您的工况留言。" : "Drop us a Line Here."}
            </h2>

            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-8 rounded-[12px] border border-[#1e8a8a]/50 bg-white/[0.06] p-6 backdrop-blur-sm"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 size-6 shrink-0 text-[#1e8a8a]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {isChinese ? "消息已发送" : "Message Sent Successfully"}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#a9b8b8]">
                      {isChinese
                        ? `感谢 ${fullName}，Boomtec 工程团队将在 2 个工作日内联系 ${email}。`
                        : `Thank you, ${fullName}. Boomtec engineering will review your inquiry and follow up via ${email}.`}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setMessage("");
                      }}
                      className="mt-4 inline-flex min-h-10 items-center rounded-full border border-white/20 px-4 text-xs font-semibold text-white hover:border-[#1e8a8a] hover:bg-[#1e8a8a]"
                    >
                      {isChinese ? "发送另一条消息" : "Send another message"}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                {errorMsg && (
                  <p
                    role="alert"
                    className="rounded-lg border border-rose-500/40 bg-rose-950/50 px-4 py-2.5 text-xs font-medium text-rose-200"
                  >
                    {errorMsg}
                  </p>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor={nameId}
                      className="text-xs font-medium text-[#a9b8b8]"
                    >
                      {isChinese ? "联系人姓名 *" : "Full Name *"}
                    </label>
                    <input
                      id={nameId}
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="min-h-12 w-full rounded-[8px] border border-white/10 bg-white/[0.06] px-4 text-[max(1rem,1em)] text-white placeholder:text-[#a9b8b8]/50 focus:border-[#1e8a8a] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor={emailId}
                      className="text-xs font-medium text-[#a9b8b8]"
                    >
                      {isChinese ? "工作邮箱 *" : "Email Address *"}
                    </label>
                    <input
                      id={emailId}
                      name="email"
                      type="email"
                      inputMode="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="min-h-12 w-full rounded-[8px] border border-white/10 bg-white/[0.06] px-4 text-[max(1rem,1em)] text-white placeholder:text-[#a9b8b8]/50 focus:border-[#1e8a8a] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor={phoneId}
                      className="text-xs font-medium text-[#a9b8b8]"
                    >
                      {isChinese ? "联系电话 *" : "Phone number *"}
                    </label>
                    <input
                      id={phoneId}
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      required
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="min-h-12 w-full rounded-[8px] border border-white/10 bg-white/[0.06] px-4 text-[max(1rem,1em)] text-white placeholder:text-[#a9b8b8]/50 focus:border-[#1e8a8a] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor={optionId}
                      className="text-xs font-medium text-[#a9b8b8]"
                    >
                      {isChinese ? "选择设备路线" : "Choose an option"}
                    </label>
                    <div className="relative">
                      <select
                        id={optionId}
                        name="option"
                        value={option}
                        onChange={(e) => setOption(e.target.value)}
                        className="min-h-12 w-full appearance-none rounded-[8px] border border-white/10 bg-white/[0.06] px-4 pr-10 text-[max(1rem,1em)] text-white focus:border-[#1e8a8a] focus:outline-none"
                      >
                        <option value="" className="bg-[#0c1e21] text-[#a9b8b8]">
                          {isChinese ? "请选择机型" : "Choose an option"}
                        </option>
                        {MACHINERY_CATALOG.map((unit) => (
                          <option
                            key={unit.id}
                            value={unit.model}
                            className="bg-[#0c1e21] text-white"
                          >
                            {unit.model} — {unit.categoryLabel}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-[#a9b8b8]"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor={msgId}
                    className="text-xs font-medium text-[#a9b8b8]"
                  >
                    {isChinese ? "工况描述 *" : "Message here... *"}
                  </label>
                  <textarea
                    id={msgId}
                    name="message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-[8px] border border-white/10 bg-white/[0.06] p-4 text-[max(1rem,1em)] text-white placeholder:text-[#a9b8b8]/50 focus:border-[#1e8a8a] focus:outline-none"
                  />
                </div>

                <div className="pt-1">
                  <BexonButton type="submit" variant="primary">
                    {isChinese ? "发送消息" : "Send Message"}
                  </BexonButton>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Client Feedback (4.8/out of 200) Card */}
          <div className="lg:col-span-6">
            <div className="flex flex-col justify-between rounded-[12px] border border-white/10 bg-white/[0.06] p-7 backdrop-blur-sm sm:p-10">
              <div>
                <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-[1.75rem]">
                  Client Feedback (4.8/
                  <span className="text-[#a9b8b8]">out of 200</span>)
                </h3>

                <Quote
                  className="mt-7 size-12 fill-[#1e8a8a]/25 text-[#1e8a8a]"
                  aria-hidden="true"
                />

                <blockquote className="mt-6 min-h-[8.5rem] text-base leading-relaxed text-white/90 sm:text-lg">
                  {currentFeedback.quote}
                </blockquote>
              </div>

              <div className="mt-8 flex items-center justify-between gap-4 border-t border-dashed border-white/15 pt-6">
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#1e8a8a] font-mono text-sm font-bold text-white">
                    {currentFeedback.initials}
                  </span>
                  <div>
                    <p className="text-base font-semibold text-white">
                      {currentFeedback.name}
                    </p>
                    <p className="text-xs text-[#a9b8b8]">
                      {currentFeedback.role}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous client feedback"
                    className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#1e8a8a] hover:bg-[#1e8a8a]"
                  >
                    <ChevronLeft className="size-4.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next client feedback"
                    className="inline-flex size-11 items-center justify-center rounded-full bg-[#1e8a8a] text-white transition-colors hover:bg-[#166e6e]"
                  >
                    <ChevronRight className="size-4.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
