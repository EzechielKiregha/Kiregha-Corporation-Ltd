import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Kiregha Corp | Elements of Progress",
    template: "%s | Kiregha Corp",
  },
  description: "Kiregha Corp designs and engineers digital products, intelligent systems and scalable technology solutions.",
  openGraph: {
    type: "website",
    title: "Kiregha Corp",
    description: "Engineering meaningful digital progress.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
