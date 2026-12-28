import { Resend } from "resend";
import { SITE } from "@/lib/data";
import { confirmSignup, readConfirmToken } from "@/lib/newsletter";

export const runtime = "nodejs";

/** POST only: mail scanners open links in emails, and must not be able to confirm for someone. */
export async function POST(request: Request) {
  const go = (status: "done" | "expired" | "error") =>
    new Response(null, { status: 303, headers: { Location: `/journal/confirm?status=${status}` } });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return go("error");
  try {
    const signup = readConfirmToken(String((await request.formData()).get("token") ?? ""), apiKey);
    if (!signup) return go("expired");
    return go((await confirmSignup(new Resend(apiKey), signup, SITE.email)) ? "done" : "error");
  } catch (err) {
    console.error("Journal confirmation failed:", err);
    return go("error");
  }
}
