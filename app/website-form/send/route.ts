import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getGoogleSheetsUrl } from "@/lib/google-sheets";
import { fullPhone } from "@/lib/places";
import { PHONE_COUNTRY, cleanAnswers, summary } from "@/lib/website-form";
import { FORM_COOKIE, readFormKey } from "@/lib/website-form-auth";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

const MAX_BYTES = 60_000;
/** Stops Google Sheets treating an answer as a formula (see app/api/contact/route.ts). */
const asText = (value: string) => (/^[=+\-@\t\r]/.test(value) ? `'${value}` : value);
const fail = (error: string, status: number, more = {}) => NextResponse.json({ success: false, error, ...more }, { status });

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  try {
    if (origin && new URL(origin).host !== host) return fail("This request isn't allowed.", 403);
  } catch {
    return fail("This request isn't allowed.", 403);
  }

  const link = readFormKey(cookies().get(FORM_COOKIE)?.value);
  if (!link) return fail("Your private link has expired or isn't open in this browser. Open the link we sent you again. Your answers are still saved on this device.", 401);

  const sheetUrl = getGoogleSheetsUrl();
  if (!sheetUrl) return fail("We can't receive answers right now. Please contact us.", 503);

  const text = await request.text();
  if (Buffer.byteLength(text) > MAX_BYTES) return fail("Your answers are too long. Please shorten them and try again.", 413);
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return fail("We couldn't read your answers. Please try again.", 400);
  }

  const { answers, problems } = cleanAnswers((body as { answers?: unknown } | null)?.answers);
  if (Object.keys(problems).length) return fail("Please check the highlighted answers.", 400, { problems });

  const one = (name: string) => asText(String(answers[name] ?? ""));
  try {
    // It goes to the same sheet as the contact form: "service" says what it is and "message" holds every answer.
    const saved = await fetch(sheetUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "contact",
        name: asText(`${answers["Your name"]} (${answers["Business name"]})`),
        email: asText(String(answers.Email).toLowerCase()),
        phone: asText(fullPhone(answers[PHONE_COUNTRY], answers["Phone or WhatsApp"])),
        service: "Website design form",
        budget: one("Budget"),
        message: summary(answers, link.ref),
        source: "Website form",
      }),
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(25_000),
    });

    // Apps Script can answer "200 OK" with an error page, so only a clear yes from the sheet counts as saved.
    const reply = (await saved.json().catch(() => null)) as Record<string, unknown> | null;
    const confirmed = saved.ok && (reply?.success === true || reply?.ok === true || reply?.result === "success" || reply?.status === "success");
    if (!confirmed) {
      console.error("Website form was not confirmed by the sheet", { ref: link.ref, status: saved.status });
      return fail("We couldn't confirm that your answers were saved. They're still on this device, so please try again or contact us.", 502);
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Website form could not reach the sheet", { ref: link.ref, reason: error instanceof Error ? error.name : "unknown" });
    return fail("We couldn't confirm that your answers were saved. They're still on this device, so please try again or contact us.", 502);
  }
}
