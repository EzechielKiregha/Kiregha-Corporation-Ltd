import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { PointerGlow } from "@/components/motion/pointer-glow";
import { ScrollProgress } from "@/components/motion/scroll-progress";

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
        <ScrollProgress />
        <PointerGlow />
        <Suspense fallback={<header className="site-header" />}>
          <SiteHeader />
        </Suspense>
        {children}
        <Suspense fallback={<footer className="site-footer" />}>
          <SiteFooter />
        </Suspense>
      </body>
    </html>
  );
}
