import type { Metadata } from "next";
import { ProjectsPageView } from "@/components/pages/projects-page-view";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Compare your plant heat source, pressure, and process constraints against Boomtec public China industrial application references.",
};

export default function ProjectsPage() {
  return <ProjectsPageView />;
}
