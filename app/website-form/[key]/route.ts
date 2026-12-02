import { NextResponse } from "next/server";
import { FORM_COOKIE, readFormKey } from "@/lib/website-form-auth";

export const dynamic = "force-dynamic";

/** A client opens their private link: check it, remember it in a cookie, then move on to the clean address. */
export async function GET(_request: Request, { params }: { params: { key: string } }) {
  const link = readFormKey(params.key);
  const response = new NextResponse(null, {
    status: 303,
    headers: { Location: link ? "/website-form" : "/website-form?link=expired" },
  });
  if (link) {
    response.cookies.set({
      name: FORM_COOKIE,
      value: params.key,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/website-form",
      maxAge: link.secondsLeft,
    });
  }
  return response;
}
