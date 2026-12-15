import { CmsContentPage, getCmsMetadata } from "@/components/public/cms-page";

export const instant = false;
export async function generateMetadata() {
  return getCmsMetadata("about");
}

export default function AboutPage() {
  return <CmsContentPage slug="about" />;
}
