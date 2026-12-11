import type { Metadata } from "next";
import InnerPageLayout from "@/components/InnerPageLayout";
import AboutShowcase from "@/components/about/AboutShowcase";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { createPageMetadata, pageSEO } from "@/lib/seo";
import "@/components/services/services.css";
import "@/components/about/about.css";

export const metadata: Metadata = createPageMetadata(pageSEO.about);

export default function AboutPage() {
  return (
    <InnerPageLayout>
      <BreadcrumbJsonLd pageName="About" pagePath="/about" />
      <AboutShowcase />
    </InnerPageLayout>
  );
}
