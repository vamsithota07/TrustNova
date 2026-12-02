import { createHmac, randomBytes, timingSafeEqual } from "crypto";

/**
 * Private links for the website design form (/website-form).
 *
 * A key looks like  k3f9x2abcd-tabc12-<32 hex>  : a random reference, an expiry time and a signature. It holds no client
 * details. Opening /website-form/<key> checks it, stores it in a cookie and moves on to the clean address /website-form,
 * so the key never reaches Google Analytics. A key can't be guessed or edited without WEBSITE_FORM_SECRET.
 * Changing that secret switches off every link at once.
 *
 * It has its own secret on purpose: these keys are sent to clients, so they must never be signed with an admin code.
 */
export const FORM_COOKIE = "trustnova_website_form";
export const LINK_DAYS = [7, 14, 30, 60] as const;

const KEY = /^([a-z0-9]{10})-([a-z0-9]{6,8})-([a-f0-9]{32})$/;
const now = () => Math.floor(Date.now() / 1000);

function secret() {
  const value = process.env.WEBSITE_FORM_SECRET || "";
  return value.length >= 32 && !value.startsWith("replace-with") ? value : "";
}

export const formLinksReady = () => Boolean(secret());

function sign(ref: string, expires: string) {
  return createHmac("sha256", secret()).update(`website-form:v1:${ref}:${expires}`).digest("hex").slice(0, 32);
}

export function createFormKey(days: number) {
  if (!secret()) return null;
  const ref = Array.from(randomBytes(10), (byte) => "abcdefghjkmnpqrstuvwxyz234567890"[byte % 32]).join("");
  const expiresAt = now() + days * 86400;
  const expires = expiresAt.toString(36);
  return { key: `${ref}-${expires}-${sign(ref, expires)}`, ref, expiresAt };
}

/** The link's reference and the seconds it has left, or null when it is wrong, changed or out of date. */
export function readFormKey(value?: string) {
  const match = value && secret() ? KEY.exec(value) : null;
  if (!match) return null;
  const [, ref, expires, given] = match;
  if (!timingSafeEqual(Buffer.from(given), Buffer.from(sign(ref, expires)))) return null;
  const secondsLeft = parseInt(expires, 36) - now();
  return secondsLeft > 0 ? { ref, secondsLeft } : null;
}
