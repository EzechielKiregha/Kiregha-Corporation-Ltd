import { CmsContentPage, getCmsMetadata } from "@/components/public/cms-page";

export const instant = false;
export async function generateMetadata() {
  return getCmsMetadata("terms");
}

export default function TermsPage() {
  return <CmsContentPage slug="terms" />;
}
