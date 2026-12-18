import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Box,
  ChevronRight,
  ExternalLink,
  Home,
  Mail,
  MapPin,
  MessagesSquare,
  PhoneCall,
} from "lucide-react";
import { ContactLocationForm } from "@/components/contact-location-form";
import { AssessmentPlainButton } from "@/components/assessment-trigger";

export function ContactPageView() {
  return (
    <div className="bg-[#ecf0f0] pb-20">
      {/* Dark-Teal Full-Width Banner (Reference Image 1) */}
      <section
        aria-labelledby="contact-banner-heading"
        className="relative flex min-h-[15rem] w-full items-center justify-center overflow-hidden bg-[#0c1e21] px-4 py-12 text-center text-white sm:min-h-[18rem]"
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
            id="contact-banner-heading"
            className="text-3xl font-semibold tracking-tight text-white sm:text-5xl"
          >
            Contact Us
          </h1>

          <nav aria-label="Breadcrumb" className="mt-4">
            <ol className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0c1e21]/65 px-4 py-1.5 text-xs text-white/85 backdrop-blur-md">
              <li>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 text-[#1e8a8a] hover:text-white"
                >
                  <Home className="size-3.5" aria-hidden="true" />
                  <span className="text-white/85">Home</span>
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5 text-white/45" />
              </li>
              <li aria-current="page" className="font-semibold text-white">
                Contact Us
              </li>
            </ol>
          </nav>
        </div>
      </section>

      {/* CONTACT INFO / Reach Out to Us (Reference Image 2) */}
      <section aria-labelledby="contact-info-heading" className="py-16 sm:py-20">
        <div className="site-container">
          <div className="mx-auto max-w-xl text-center">
            <span className="bexon-eyebrow bg-white/75">
              <Box className="size-3.5 fill-[#1e8a8a]/20 text-[#1e8a8a]" aria-hidden="true" />
              <span>CONTACT INFO</span>
            </span>
            <h2
              id="contact-info-heading"
              className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#0c1e21] sm:text-4xl lg:text-[3rem]"
            >
              <span className="text-[#1e8a8a]">Reach</span> Out to Us
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* Card 1: Our Location */}
            <article className="group flex flex-col items-center rounded-[12px] bg-white px-6 py-10 text-center shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="inline-flex size-20 items-center justify-center rounded-full bg-[#d8e5e5] text-[#1e8a8a] transition-colors duration-300 group-hover:bg-[#1e8a8a] group-hover:text-white">
                <MapPin className="size-8" aria-hidden="true" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-[#0c1e21]">
                Our Location
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#364e52]">
                Jiangsu / Shanghai Corridor,
                <br />
                Industrial Hub, China
              </p>
            </article>

            {/* Card 2: Email us (Highlighted Teal Icon Circle like Reference Image 2) */}
            <article className="group flex flex-col items-center rounded-[12px] bg-white px-6 py-10 text-center shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="inline-flex size-20 items-center justify-center rounded-full bg-[#1e8a8a] text-white transition-colors duration-300">
                <Mail className="size-8" aria-hidden="true" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-[#0c1e21]">
                Email us
              </h3>
              <div className="mt-2.5 space-y-1 text-sm text-[#364e52]">
                <a
                  href="mailto:engineering@boomtec-machinery.com"
                  className="block hover:text-[#1e8a8a]"
                >
                  engineering@boomtec-machinery.com
                </a>
                <a
                  href="mailto:sales@boomtec-machinery.com"
                  className="block hover:text-[#1e8a8a]"
                >
                  sales@boomtec-machinery.com
                </a>
              </div>
            </article>

            {/* Card 3: Call us */}
            <article className="group flex flex-col items-center rounded-[12px] bg-white px-6 py-10 text-center shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="inline-flex size-20 items-center justify-center rounded-full bg-[#d8e5e5] text-[#1e8a8a] transition-colors duration-300 group-hover:bg-[#1e8a8a] group-hover:text-white">
                <PhoneCall className="size-8" aria-hidden="true" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-[#0c1e21]">
                Call us
              </h3>
              <div className="mt-2.5 space-y-1 font-mono text-sm text-[#364e52]">
                <a href="tel:+862150804200" className="block hover:text-[#1e8a8a]">
                  +86 (021) 5080-4200
                </a>
                <a href="tel:+862150804210" className="block hover:text-[#1e8a8a]">
                  +86 (021) 5080-4210
                </a>
              </div>
            </article>

            {/* Card 4: Live chat / Route Help */}
            <article className="group flex flex-col items-center rounded-[12px] bg-white px-6 py-10 text-center shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="inline-flex size-20 items-center justify-center rounded-full bg-[#d8e5e5] text-[#1e8a8a] transition-colors duration-300 group-hover:bg-[#1e8a8a] group-hover:text-white">
                <MessagesSquare className="size-8" aria-hidden="true" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-[#0c1e21]">
                Live chat
              </h3>
              <div className="mt-2.5 space-y-1 text-sm text-[#364e52]">
                <p>desk@boomtec-machinery.com</p>
                <AssessmentPlainButton className="font-semibold text-[#1e8a8a] hover:underline">
                  Need help?
                </AssessmentPlainButton>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Form + Map Split Section (Reference Image 3) */}
      <section aria-labelledby="contact-form-heading">
        <div className="site-container">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left White Form Card */}
            <div className="rounded-[12px] bg-white p-7 shadow-2xs sm:p-10 lg:col-span-6">
              <h2
                id="contact-form-heading"
                className="mb-8 text-2xl font-semibold tracking-tight text-[#0c1e21] sm:text-3xl sm:leading-[1.2]"
              >
                Feel Free to Get in Touch or Visit our Location.
              </h2>

              <ContactLocationForm />
            </div>

            {/* Right Interactive Map Container */}
            <div className="relative min-h-[26rem] overflow-hidden rounded-[12px] border border-[#c9d1d1]/70 bg-[#d8e5e5] shadow-2xs lg:col-span-6">
              <a
                href="https://maps.google.com/?q=Shanghai,China"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-[#1e8a8a] shadow-md transition-colors hover:bg-[#0c1e21] hover:text-white"
              >
                <span>Open in Maps</span>
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>

              <iframe
                title="Boomtec Engineering Hub Location Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=121.30%2C31.10%2C121.65%2C31.35&layer=mapnik"
                loading="lazy"
                className="size-full min-h-[26rem] border-0"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
