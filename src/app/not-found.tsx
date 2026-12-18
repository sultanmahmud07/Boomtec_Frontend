import type { Metadata } from "next";
import { BexonButton } from "@/components/bexon-button";

export const metadata: Metadata = {
  title: "404 — Page Not Found",
  description:
    "The page you requested no longer exists or has been moved to a different address.",
};

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="flex min-h-[72dvh] items-center justify-center bg-[#ecf0f0] py-20 sm:py-28"
    >
      <div className="site-container flex flex-col items-center text-center">
        {/* Custom Teal 404 Cloud & Birds Illustration matching reference */}
        <svg
          viewBox="0 0 560 225"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="404 illustration"
          className="h-auto w-full max-w-[33rem]"
        >
          {/* Flying Birds */}
          <path
            d="M346 38C354 24 366 20 380 22C368 27 360 32 356 40C352 33 347 34 346 38Z"
            fill="#1e8a8a"
          />
          <path
            d="M402 44C412 28 426 24 442 27C429 33 420 39 415 47C411 39 405 40 402 44Z"
            fill="#1e8a8a"
          />
          <path
            d="M388 76C396 63 408 59 422 61C411 66 403 71 399 78C395 72 390 73 388 76Z"
            fill="#1e8a8a"
          />

          {/* Bold 404 Numerals */}
          <text
            x="280"
            y="168"
            textAnchor="middle"
            fill="#1e8a8a"
            fontSize="168"
            fontWeight="900"
            letterSpacing="-6"
            style={{ fontFamily: "var(--font-mona-sans), system-ui, sans-serif" }}
          >
            404
          </text>

          {/* Layered Background Clouds Masking Base of 404 */}
          <path
            d="M40 198C45 178 65 170 84 178C92 158 118 152 135 166C148 150 176 150 190 166C208 148 240 152 252 172C266 158 292 162 302 178C318 156 354 156 370 176C388 164 416 168 428 184C444 172 470 174 484 188C496 180 516 182 522 198H40Z"
            fill="#ecf0f0"
          />
          {/* Teal Cloud Outline Strokes */}
          <path
            d="M36 200C43 181 62 173 80 182C90 160 118 154 136 169C150 152 178 152 192 169C212 150 244 154 256 175C271 160 297 164 307 181C324 158 360 158 377 179C395 166 423 170 435 187C451 174 476 177 490 191C503 183 520 186 526 200"
            stroke="#1e8a8a"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M72 204C82 191 102 190 114 200M218 202C228 189 248 189 258 200M366 203C376 190 398 190 408 202"
            stroke="#1e8a8a"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>

        <h1
          id="not-found-heading"
          className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#0c1e21] sm:text-5xl"
        >
          Oooop! Page not found
        </h1>

        <p className="mt-4 max-w-md text-sm leading-relaxed text-[#364e52] sm:text-base">
          You are here because you entered the address of a page that no longer exists or has been moved to a different address
        </p>

        <div className="mt-8">
          <BexonButton href="/" variant="primary">
            Go to Home Page
          </BexonButton>
        </div>
      </div>
    </section>
  );
}
