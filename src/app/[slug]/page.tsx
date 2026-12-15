import { notFound } from "next/navigation";
import { CmsContentPage, getCmsMetadata } from "@/components/public/cms-page";

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === "home") return { title: "Not found", robots: { index: false, follow: false } };
  return getCmsMetadata(slug);
}

export default async function CustomCmsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === "home") notFound();
  return <CmsContentPage slug={slug} />;
}
