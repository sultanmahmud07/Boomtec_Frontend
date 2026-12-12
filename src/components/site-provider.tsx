"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { AssessmentDialog } from "@/components/assessment-dialog";

interface SiteContextValue {
  isChinese: boolean;
  toggleLanguage: () => void;
  openAssessment: (machinery?: string, reference?: string) => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [isChinese, setIsChinese] = useState(false);
  const [assessmentOpen, setAssessmentOpen] = useState(false);
  const [selectedMachinery, setSelectedMachinery] = useState("");
  const [selectedReference, setSelectedReference] = useState("");

  const toggleLanguage = useCallback(() => {
    setIsChinese((prev) => !prev);
  }, []);

  const openAssessment = useCallback((machinery = "", reference = "") => {
    setSelectedMachinery(machinery);
    setSelectedReference(reference);
    setAssessmentOpen(true);
  }, []);

  return (
    <SiteContext.Provider
      value={{ isChinese, toggleLanguage, openAssessment }}
    >
      {children}
      <AssessmentDialog
        open={assessmentOpen}
        onClose={() => setAssessmentOpen(false)}
        defaultMachinery={selectedMachinery}
        defaultReference={selectedReference}
        isChinese={isChinese}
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
