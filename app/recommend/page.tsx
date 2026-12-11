import type { Metadata } from "next";
import InnerPageLayout from "@/components/InnerPageLayout";
import RecommendShowcase from "@/components/recommend/RecommendShowcase";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { createPageMetadata, pageSEO } from "@/lib/seo";
import "@/components/services/services.css";
import "@/components/recommend/recommend.css";

export const metadata: Metadata = createPageMetadata(pageSEO.recommend);

export default function RecommendPage() {
  return (
    <InnerPageLayout>
      <BreadcrumbJsonLd pageName="Find My Package" pagePath="/recommend" />
      <RecommendShowcase />
    </InnerPageLayout>
  );
}
