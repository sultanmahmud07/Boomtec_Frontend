"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { AtSign } from "lucide-react";
import { useSite } from "@/components/site-provider";
import { ENGINEERING_TEAM } from "@/data/boomtec-data";

const SOCIAL_ICONS = [
  {
    label: "Facebook",
    path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
  },
  {
    label: "Instagram",
    path: "M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z",
  },
  {
    label: "X",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
  {
    label: "LinkedIn",
    path: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  },
] as const;

export function TeamSection() {
  const { isChinese } = useSite();

  return (
    <section
      aria-labelledby="team-heading"
      className="bg-[#ecf0f0] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header matching Reference Image */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-[4px] bg-white px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#1e8a8a] shadow-2xs">
            {isChinese ? "核心工程团队" : "MEET OUR TEAM"}
          </span>

          <h2
            id="team-heading"
            className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#0c1e21] sm:text-4xl lg:text-[3.1rem] lg:leading-[1.12]"
          >
            {isChinese ? (
              <>
                Boomtec 背后的{" "}
                <span className="text-[#8ba0a3]">工程团队。</span>
              </>
            ) : (
              <>
                People Behind{" "}
                <span className="text-[#8ba0a3]">Boomtec.</span>
              </>
            )}
          </h2>
        </div>

        {/* 4-Column Portrait Cards */}
        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {ENGINEERING_TEAM.map((member) => (
            <article key={member.id} className="group">
              {/* Portrait Wrapper with Tilted Teal Accent Backdrop on Hover */}
              <div className="relative aspect-[4/4.65] w-full">
                {/* Rotated Teal Card Behind */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-[10px] bg-[#1e8a8a] opacity-0 transition-all duration-300 ease-out group-hover:rotate-[3deg] group-hover:opacity-100"
                />

                {/* Portrait Container */}
                <div className="relative z-10 size-full overflow-hidden rounded-[10px] bg-[#9db0b2]">
                  <Image
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Dark Teal Hover Scrim + Centered Social Icons */}
                  <div className="absolute inset-0 flex items-center justify-center gap-2.5 bg-[#0c1e21]/72 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                    {SOCIAL_ICONS.map((social) => (
                      <Link
                        key={social.label}
                        href="/contact"
                        aria-label={`${member.name} on ${social.label}`}
                        className="inline-flex size-9 translate-y-2 items-center justify-center rounded-full bg-white/30 text-[#0c1e21] backdrop-blur-xs transition-all duration-300 hover:bg-[#1e8a8a] hover:text-white group-hover:translate-y-0"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="size-4"
                          aria-hidden="true"
                        >
                          <path d={social.path} />
                        </svg>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Name + Role + @ Link */}
              <div className="mt-4 flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-[#0c1e21] transition-colors duration-200 group-hover:text-[#1e8a8a]">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#67787a]">{member.role}</p>
                </div>

                <Link
                  href="/contact"
                  aria-label={`Contact ${member.name}`}
                  className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-[#364e52] transition-colors hover:bg-white hover:text-[#1e8a8a]"
                >
                  <AtSign className="size-4.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
