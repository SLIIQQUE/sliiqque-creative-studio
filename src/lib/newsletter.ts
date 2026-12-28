import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";
import type { Resend } from "resend";
import { newsletterConfirmEmail, newsletterSignupEmail } from "@/lib/email";
import { SITE_URL } from "@/lib/seo";

/**
 * Journal newsletter with confirmed opt-in: the form only emails a link, and the address joins the
 * Resend segment after its owner presses the button on /journal/confirm. Nothing is stored before that.
 */

/** The "SLIIQQUE Journal" segment in Resend. An identifier, not a secret. */
export const JOURNAL_SEGMENT_ID = "f19816ec-8a15-48b6-9d29-90ec6bfe0347";
const HOUR = 60 * 60 * 1000;
const LINK_LIFETIME = 7 * 24 * HOUR;
const FROM_FALLBACK = "SLIIQQUE Studio site <onboarding@resend.dev>";

const hash = (s: string) => createHash("sha256").update(s).digest();
/** Derived from the API key, so there is no extra secret to configure. Rotating the key voids unused links. */
const linkKey = (secret: string) => hash(`journal-confirm:${secret}`);

export type Signup = { email: string; source: string };

/** Encrypted, not just signed, because the link's URL can reach page analytics and must not reveal the address. */
export function createConfirmToken(signup: Signup, secret: string, now = Date.now()): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", linkKey(secret), iv);
  const body = Buffer.concat([cipher.update(JSON.stringify({ ...signup, exp: now + LINK_LIFETIME }), "utf8"), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), body]).toString("base64url");
}

export function readConfirmToken(token: string, secret: string, now = Date.now()): Signup | null {
  try {
    const raw = Buffer.from(token, "base64url");
    if (raw.length < 29) return null;
    const decipher = createDecipheriv("aes-256-gcm", linkKey(secret), raw.subarray(0, 12), { authTagLength: 16 });
    decipher.setAuthTag(raw.subarray(12, 28));
    const { email, source, exp } = JSON.parse(Buffer.concat([decipher.update(raw.subarray(28)), decipher.final()]).toString("utf8"));
    return typeof email === "string" && typeof exp === "number" && exp > now ? { email, source: String(source ?? "") } : null;
  } catch {
    return null;
  }
}

/** Emails the confirmation link. Throws if Resend rejects it. */
export async function requestConfirmation(resend: Resend, signup: Signup, secret: string): Promise<void> {
  const email = signup.email.toLowerCase();
  const link = `${SITE_URL}/journal/confirm?token=${createConfirmToken({ ...signup, email }, secret)}`;
  // One email per address per hour, so the form cannot be used to flood someone's inbox.
  const idempotencyKey = `journal-confirm/${hash(email).toString("hex")}/${Math.floor(Date.now() / HOUR)}`;
  const { error } = await resend.emails.send(
    { from: process.env.RESEND_FROM || FROM_FALLBACK, to: email, ...newsletterConfirmEmail(link) },
    { idempotencyKey },
  );
  const alreadySent = error?.name === "invalid_idempotent_request" || error?.name === "concurrent_idempotent_requests";
  if (error && !alreadySent) throw new Error(`${error.name}: ${error.message}`);
}

/**
 * Adds a confirmed address to the segment and tells the studio. Resend's create also updates an existing
 * contact, so this covers repeat sign-ups and people who had unsubscribed. If saving fails, the notice asks
 * for the address to be added by hand. Returns false only when neither worked.
 */
export async function confirmSignup(resend: Resend, { email, source }: Signup, studioEmail: string): Promise<boolean> {
  const saved = await resend.contacts.create({ email, unsubscribed: false, segments: [{ id: JOURNAL_SEGMENT_ID }] });
  if (saved.error) console.error("Journal contact was not saved:", saved.error.name, saved.error.message);
  const notice = await resend.emails.send({
    from: process.env.RESEND_FROM || FROM_FALLBACK,
    to: studioEmail,
    replyTo: email,
    ...newsletterSignupEmail(email, source, !saved.error),
  });
  if (notice.error) console.error("Journal sign-up notice was not sent:", notice.error.name, notice.error.message);
  return !saved.error || !notice.error;
}
