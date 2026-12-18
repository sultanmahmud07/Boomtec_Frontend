import React from "react";
import { PageHero } from "@/components/page-hero";
import { ApplicationsComparison } from "@/components/applications-comparison";
import { AssessmentBexonButton } from "@/components/assessment-trigger";

export function ProjectsPageView() {
  return (
    <>
      <PageHero
        eyebrow="CHINA INDUSTRIAL REFERENCES"
        title="Real plant routes matched to real constraints."
        subtitle="Review how Boomtec pairs ORC skids, MVR vapor compressors, and high-pressure exchangers with petrochemical, chemical, metallurgy, and paper mill streams."
        breadcrumb="Projects"
        action={
          <AssessmentBexonButton variant="primary">
            Benchmark Your Plant
          </AssessmentBexonButton>
        }
      />

      <ApplicationsComparison />
    </>
  );
}
