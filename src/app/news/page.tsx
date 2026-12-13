import type { Metadata } from "next";
import { Suspense } from "react";
import { NewsPageView } from "@/components/pages/news-page-view";

export const metadata: Metadata = {
  title: "Blog & Dispatches",
  description:
    "Commissioning milestones, continuous-run field telemetry, and technical engineering notes from Boomtec industrial machinery deployments.",
};

export default function NewsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1320px] px-4 py-16 text-sm text-[#364e52]">
          Loading dispatches...
        </div>
      }
    >
      <NewsPageView />
    </Suspense>
  );
}
