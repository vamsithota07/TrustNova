import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ADMIN_COOKIE, verifyAdminSession } from "@/lib/admin-auth";
import { SITE_URL } from "@/lib/seo";
import { LINK_DAYS, createFormKey } from "@/lib/website-form-auth";

export const dynamic = "force-dynamic";

/** Makes one private form link. It sits under /desk because the admin cookie is only sent to that path. */
export async function POST(request: Request) {
  if (!verifyAdminSession(cookies().get(ADMIN_COOKIE)?.value)) return NextResponse.json({ error: "Please sign in again." }, { status: 401 });
  const body = await request.json().catch(() => ({}));
  const days = LINK_DAYS.find((option) => option === Number(body?.days));
  if (!days) return NextResponse.json({ error: "Choose how long the link should work." }, { status: 400 });
  const made = createFormKey(days);
  if (!made) return NextResponse.json({ error: "WEBSITE_FORM_SECRET hasn't been set up yet." }, { status: 503 });
  const base = process.env.NODE_ENV === "production" ? SITE_URL : new URL(request.url).origin;
  return NextResponse.json({ link: `${base}/website-form/${made.key}`, ref: made.ref, expiresAt: made.expiresAt });
}
