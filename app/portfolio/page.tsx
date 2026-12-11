import type { Metadata } from "next";
import InnerPageLayout from "@/components/InnerPageLayout";
import PortfolioShowcase from "@/components/portfolio/PortfolioShowcase";
import PortfolioGuide from "@/components/portfolio/PortfolioGuide";
import JsonLd from "@/components/JsonLd";
import { portfolioCollectionSchema, portfolioMetadata } from "@/lib/seo";
import "@/components/services/services.css";
import "@/components/portfolio/portfolio.css";

export const metadata: Metadata = portfolioMetadata;

export default function PortfolioRoute() {
  return (
    <InnerPageLayout>
      <JsonLd data={portfolioCollectionSchema()} />
      <PortfolioShowcase />
      <PortfolioGuide />
    </InnerPageLayout>
  );
}
