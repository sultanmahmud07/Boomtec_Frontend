import type { Metadata } from "next";
import { CaseStudiesPageView } from "@/components/pages/case-studies-page-view";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Explore Boomtec's verified industrial case studies and repeat customer installations across petrochemical, coal chemical, natural gas, metallurgy, geothermal, and chemical fiber facilities.",
};

export default function CaseStudiesPage() {
  return <CaseStudiesPageView />;
}
