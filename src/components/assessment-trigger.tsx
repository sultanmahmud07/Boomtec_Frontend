"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { BexonButton } from "@/components/bexon-button";
import { useSite } from "@/components/site-provider";

export function AssessmentBexonButton({
  children,
  machinery = "",
  reference = "",
  variant = "primary",
  shape = "pill",
  className = "",
}: {
  children: React.ReactNode;
  machinery?: string;
  reference?: string;
  variant?: "primary" | "dark" | "light";
  shape?: "pill" | "rect";
  className?: string;
}) {
  const { openAssessment } = useSite();

  return (
    <BexonButton
      onClick={() => openAssessment(machinery, reference)}
      variant={variant}
      shape={shape}
      className={className}
    >
      {children}
    </BexonButton>
  );
}

export function AssessmentArrowButton({
  ariaLabel,
  machinery = "",
  reference = "",
  className = "",
}: {
  ariaLabel: string;
  machinery?: string;
  reference?: string;
  className?: string;
}) {
  const { openAssessment } = useSite();

  return (
    <button
      type="button"
      onClick={() => openAssessment(machinery, reference)}
      aria-label={ariaLabel}
      className={className}
    >
      <ArrowUpRight className="size-4.5" aria-hidden="true" />
    </button>
  );
}

export function AssessmentPlainButton({
  children,
  machinery = "",
  reference = "",
  className = "",
}: {
  children: React.ReactNode;
  machinery?: string;
  reference?: string;
  className?: string;
}) {
  const { openAssessment } = useSite();

  return (
    <button
      type="button"
      onClick={() => openAssessment(machinery, reference)}
      className={className}
    >
      {children}
    </button>
  );
}
