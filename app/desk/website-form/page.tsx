import { cookies } from "next/headers";
import DeskAccess from "@/components/desk/DeskAccess";
import FormLinks from "@/components/desk/FormLinks";
import { ADMIN_COOKIE, verifyAdminSession } from "@/lib/admin-auth";
import { formLinksReady } from "@/lib/website-form-auth";

export const dynamic = "force-dynamic";
export const metadata = { title: "Form links | TrustNova", robots: { index: false, follow: false } };

export default function FormLinksPage() {
  return verifyAdminSession(cookies().get(ADMIN_COOKIE)?.value) ? <FormLinks ready={formLinksReady()} /> : <DeskAccess />;
}
