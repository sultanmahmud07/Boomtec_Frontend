import React from "react";
import { HeroSection } from "@/components/sections/hero-section";
import { ClientsStripSection } from "@/components/sections/clients-strip-section";
import { ChooseSection } from "@/components/sections/choose-section";
import { AboutProgressSection } from "@/components/sections/about-progress-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { TeamSection } from "@/components/sections/team-section";
import { BlogSection } from "@/components/sections/blog-section";
import { FaqSection } from "@/components/sections/faq-section";
import { ContactFeedbackSection } from "@/components/sections/contact-feedback-section";

export function BoomtecHomepage() {
  return (
    <div>
      <div className="space-y-4 pb-8">
        <HeroSection />
        <ClientsStripSection />
        <ChooseSection />
        <AboutProgressSection />
        <ProjectsSection />
        <TeamSection />
        <ContactFeedbackSection />
        <BlogSection />
        <FaqSection />
      </div>
    </div>
  );
}
