import type { Metadata } from "next";
import { cookies } from "next/headers";
import PrivateNotice from "@/components/website-form/PrivateNotice";
import WebsiteForm from "@/components/website-form/WebsiteForm";
import { FORM_COOKIE, readFormKey } from "@/lib/website-form-auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "Website design form | TrustNova" },
  description: "A private form for TrustNova clients.",
  robots: { index: false, follow: false, nocache: true },
  referrer: "same-origin",
  alternates: { canonical: null },
  openGraph: { title: "Website design form | TrustNova", description: "A private form for TrustNova clients." },
};

export default function WebsiteFormPage({ searchParams }: { searchParams: { link?: string } }) {
  const link = readFormKey(cookies().get(FORM_COOKIE)?.value);
  return link ? <WebsiteForm linkRef={link.ref} /> : <PrivateNotice expired={searchParams.link === "expired"} />;
}
