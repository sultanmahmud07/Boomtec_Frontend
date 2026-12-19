import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyDetailsView } from "@/components/pages/case-study-details-view";
import { PROJECT_CASES, getProjectCaseBySlug } from "@/data/boomtec-data";

interface CaseStudyDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECT_CASES.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: CaseStudyDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectCaseBySlug(slug);
  if (!project) {
    return { title: "Case Study Not Found" };
  }
  return {
    title: `${project.title} (${project.installedCapacity})`,
    description: project.summary,
  };
}

export default async function CaseStudyDetailPage({
  params,
}: CaseStudyDetailPageProps) {
  const { slug } = await params;
  const project = getProjectCaseBySlug(slug);
  if (!project) {
    notFound();
  }
  return <CaseStudyDetailsView project={project} />;
}
