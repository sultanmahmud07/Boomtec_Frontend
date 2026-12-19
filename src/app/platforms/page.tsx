import type { Metadata } from "next";
import { PlatformsPageView } from "@/components/pages/platforms-page-view";

export const metadata: Metadata = {
  title: "Engineering Platforms",
  description:
    "Three Boomtec engineering platforms for conditions that need more than a standard package: Split-Type Axial ORC, Complex Steam Recovery, and Process-Gas Expansion.",
};

export default function PlatformsPage() {
  return <PlatformsPageView />;
}
