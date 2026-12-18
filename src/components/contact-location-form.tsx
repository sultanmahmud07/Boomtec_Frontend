"use client";

import React, { useId, useState } from "react";
import { CheckCircle2, ChevronDown } from "lucide-react";
import { BexonButton } from "@/components/bexon-button";

const SERVICE_OPTIONS = [
  "BT-ORC 2400 Turbine Skid",
  "BT-MVR 1800 Steam Compressor",
  "BT-PHE 4500 Heat Exchanger",
  "BT-EXP 950 Steam Expander",
  "Thermal Route Assessment",
  "SCADA & DCS Integration",
] as const;

export function ContactLocationForm() {
  const uid = useId();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedOption, setSelectedOption] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim() || !message.trim()) {
      setErrorMsg("Please fill out all required fields marked with *.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    setErrorMsg("");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-[12px] border border-[#1e8a8a]/35 bg-[#d8e5e5]/45 p-7"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 size-6 shrink-0 text-[#1e8a8a]"
            aria-hidden="true"
          />
          <div>
            <h3 className="text-lg font-semibold text-[#0c1e21]">
              Inquiry Submitted Successfully
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#364e52]">
              Thank you, {fullName}. Our engineering team has received your
              message{selectedOption ? ` regarding ${selectedOption}` : ""} and
              will reply to {email} within two business days.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setMessage("");
              }}
              className="mt-4 inline-flex min-h-10 items-center rounded-full border border-[#1e8a8a] px-4 text-xs font-semibold text-[#1e8a8a] transition-colors hover:bg-[#1e8a8a] hover:text-white"
            >
              Send another inquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {errorMsg && (
        <p
          role="alert"
          className="rounded-lg border border-rose-300 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700"
        >
          {errorMsg}
        </p>
      )}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className="sr-only">
            Full Name*
          </label>
          <input
            id={`${uid}-name`}
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="Full Name*"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="min-h-12 w-full border-0 border-b border-[#c9d1d1] bg-transparent px-0 py-2.5 text-[max(1rem,1em)] text-[#0c1e21] placeholder:text-[#67787a] focus:border-[#1e8a8a] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor={`${uid}-email`} className="sr-only">
            Email Address*
          </label>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            inputMode="email"
            required
            autoComplete="email"
            placeholder="Email Address*"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="min-h-12 w-full border-0 border-b border-[#c9d1d1] bg-transparent px-0 py-2.5 text-[max(1rem,1em)] text-[#0c1e21] placeholder:text-[#67787a] focus:border-[#1e8a8a] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-phone`} className="sr-only">
            Phone number*
          </label>
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            placeholder="Phone number*"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="min-h-12 w-full border-0 border-b border-[#c9d1d1] bg-transparent px-0 py-2.5 text-[max(1rem,1em)] text-[#0c1e21] placeholder:text-[#67787a] focus:border-[#1e8a8a] focus:outline-none"
          />
        </div>

        {/* Custom Dropdown matching Reference Image 3 */}
        <div className="relative">
          <button
            type="button"
            aria-haspopup="listbox"
            aria-expanded={dropdownOpen}
            onClick={() => setDropdownOpen((o) => !o)}
            className="flex min-h-12 w-full items-center justify-between border-0 border-b border-[#c9d1d1] bg-transparent px-0 py-2.5 text-left text-[max(1rem,1em)] focus:border-[#1e8a8a] focus:outline-none"
          >
            <span className={selectedOption ? "text-[#0c1e21]" : "text-[#364e52]"}>
              {selectedOption || "Choose an option"}
            </span>
            <ChevronDown
              className={`size-4 text-[#0c1e21] transition-transform duration-200 ${
                dropdownOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>

          {dropdownOpen && (
            <ul
              role="listbox"
              aria-label="Choose an option"
              className="absolute top-full left-0 z-20 mt-1.5 w-full overflow-hidden rounded-[10px] border border-[#c9d1d1] bg-white py-1 shadow-xl"
            >
              <li>
                <button
                  type="button"
                  role="option"
                  aria-selected={selectedOption === ""}
                  onClick={() => {
                    setSelectedOption("");
                    setDropdownOpen(false);
                  }}
                  className={`w-full px-4 py-2.5 text-left text-sm transition-colors ${
                    selectedOption === ""
                      ? "bg-[#d8e5e5]/70 font-semibold text-[#0c1e21]"
                      : "text-[#364e52] hover:bg-[#ecf0f0]"
                  }`}
                >
                  Choose an option
                </button>
              </li>
              {SERVICE_OPTIONS.map((opt) => {
                const active = selectedOption === opt;
                return (
                  <li key={opt}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => {
                        setSelectedOption(opt);
                        setDropdownOpen(false);
                      }}
                      className={`w-full px-4 py-2.5 text-left text-sm transition-colors ${
                        active
                          ? "bg-[#d8e5e5]/70 font-semibold text-[#0c1e21]"
                          : "text-[#364e52] hover:bg-[#ecf0f0]"
                      }`}
                    >
                      {opt}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      <div>
        <label htmlFor={`${uid}-msg`} className="sr-only">
          Type message*
        </label>
        <textarea
          id={`${uid}-msg`}
          name="message"
          rows={4}
          required
          placeholder="Type message*"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full resize-y border-0 border-b border-[#c9d1d1] bg-transparent px-0 py-3 text-[max(1rem,1em)] text-[#0c1e21] placeholder:text-[#67787a] focus:border-[#1e8a8a] focus:outline-none"
        />
      </div>

      <div className="pt-2">
        <BexonButton type="submit" variant="primary">
          Submit Now
        </BexonButton>
      </div>
    </form>
  );
}
