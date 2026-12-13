import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogDetailsView } from "@/components/pages/blog-details-view";
import { NEWS_DISPATCHES } from "@/data/boomtec-data";

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return NEWS_DISPATCHES.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = NEWS_DISPATCHES.find((p) => p.slug === slug);
  if (!post) {
    return { title: "Article Not Found" };
  }
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = NEWS_DISPATCHES.find((p) => p.slug === slug);
  if (!post) {
    notFound();
  }
  return <BlogDetailsView post={post} />;
}
