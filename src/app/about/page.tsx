import type { Metadata } from "next";
import { AboutPageView } from "@/components/pages/about-page-view";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Boomtec Industrial Machinery: ASME/GB150 pressure vessel fabrication, string-test bays, quality systems, and installed fleet track record.",
};

export default function AboutPage() {
  return <AboutPageView />;
}
