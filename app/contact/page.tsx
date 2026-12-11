import type { Metadata } from "next";
import InnerPageLayout from "@/components/InnerPageLayout";
import ContactShowcase from "@/components/contact/ContactShowcase";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { createPageMetadata, pageSEO } from "@/lib/seo";
import "@/components/services/services.css";
import "@/components/contact/contact.css";

export const metadata: Metadata = createPageMetadata(pageSEO.contact);

export default function ContactPage() {
  return (
    <InnerPageLayout>
      <BreadcrumbJsonLd pageName="Contact" pagePath="/contact" />
      <ContactShowcase />
    </InnerPageLayout>
  );
}
