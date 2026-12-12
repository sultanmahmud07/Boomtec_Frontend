import type { Metadata } from "next";
import { NewsPageView } from "@/components/pages/news-page-view";

export const metadata: Metadata = {
  title: "News",
  description:
    "Commissioning milestones, continuous-run field telemetry, and technical notes from Boomtec industrial machinery deployments.",
};

export default function NewsPage() {
  return <NewsPageView />;
}
