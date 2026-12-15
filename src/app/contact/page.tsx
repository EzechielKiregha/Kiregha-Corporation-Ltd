import { getCmsMetadata, PageHero } from "@/components/public/cms-page";
import { ContactForm } from "@/components/contact/contact-form";

export const instant = false;
export async function generateMetadata() {
  return getCmsMetadata("contact");
}

export default function ContactPage() {
  return (
    <main>
      <PageHero slug="contact" kicker="Project enquiry" />
      <section className="section"><ContactForm /></section>
    </main>
  );
}
