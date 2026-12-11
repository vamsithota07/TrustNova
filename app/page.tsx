import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import HeroFilm from "@/components/preview/HeroFilm";
import PreviewContent from "@/components/preview/PreviewContent";
import Footer from "@/components/Footer";
import { createPageMetadata, pageSEO, websiteSchema } from "@/lib/seo";
import "@/components/preview/preview.css";

export const metadata: Metadata = createPageMetadata(pageSEO.home);

/* The scroll film homepage (approved Dec 2026). The old homepage is saved in D:/Trustnova/site-hero/before-dark/page.home-old.tsx */
export default function Home() {
  return (
    <div className="preview-page">
      <JsonLd data={websiteSchema()} />
      <main>
        <HeroFilm />
        <PreviewContent />
      </main>
      <Footer />
    </div>
  );
}
