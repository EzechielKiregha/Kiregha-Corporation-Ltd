import { CmsContentPage, getCmsMetadata } from "@/components/public/cms-page";

export const instant = false;
export async function generateMetadata() {
  return getCmsMetadata("privacy");
}

export default function PrivacyPage() {
  return <CmsContentPage slug="privacy" />;
}
