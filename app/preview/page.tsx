import type { Metadata } from "next";
import HeroFilm from "@/components/preview/HeroFilm";
import PreviewContent from "@/components/preview/PreviewContent";
import Footer from "@/components/Footer";
import "@/components/preview/preview.css";

export const metadata: Metadata = {
  title: "Preview | TrustNova",
  description: "Hidden preview of the TrustNova scroll film homepage.",
  robots: { index: false, follow: false },
};

export default function PreviewPage() {
  return (
    <div className="preview-page">
      <main>
        <HeroFilm />
        <PreviewContent />
      </main>
      {/* the live site's footer, as the owner asked (11 Dec 2026) */}
      <div className="pv-dark-footer">
        <Footer />
      </div>
    </div>
  );
}
