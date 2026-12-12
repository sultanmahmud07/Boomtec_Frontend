import type { Metadata } from "next";
import { PlatformsPageView } from "@/components/pages/platforms-page-view";

export const metadata: Metadata = {
  title: "Platforms",
  description:
    "Boomtec four-stage engineering platform: thermodynamic boundary profiling, cycle selection, modular skid fabrication, and SCADA diagnostics.",
};

export default function PlatformsPage() {
  return <PlatformsPageView />;
}
