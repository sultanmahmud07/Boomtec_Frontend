"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { AssessmentDialog } from "@/components/assessment-dialog";

interface SiteContextValue {
  openAssessment: (machinery?: string, reference?: string) => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [assessmentOpen, setAssessmentOpen] = useState(false);
  const [selectedMachinery, setSelectedMachinery] = useState("");
  const [selectedReference, setSelectedReference] = useState("");

  const openAssessment = useCallback((machinery = "", reference = "") => {
    setSelectedMachinery(machinery);
    setSelectedReference(reference);
    setAssessmentOpen(true);
  }, []);

  return (
    <SiteContext.Provider value={{ openAssessment }}>
      {children}
      <AssessmentDialog
        open={assessmentOpen}
        onClose={() => setAssessmentOpen(false)}
        defaultMachinery={selectedMachinery}
        defaultReference={selectedReference}
      />
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error("useSite must be used inside SiteProvider");
  }
  return ctx;
}
