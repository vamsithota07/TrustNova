import type { Metadata } from "next";
import InnerPageLayout from "@/components/InnerPageLayout";
import IndustriesShowcase from "@/components/industries/IndustriesShowcase";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { createPageMetadata, pageSEO } from "@/lib/seo";
import "@/components/services/services.css";
import "@/components/about/about.css";
import "@/components/industries/industries.css";

export const metadata: Metadata = createPageMetadata(pageSEO.industries);

export default function IndustriesPage() {
  return (
    <InnerPageLayout>
      <BreadcrumbJsonLd pageName="Industries" pagePath="/industries" />
      <IndustriesShowcase />
    </InnerPageLayout>
  );
}
