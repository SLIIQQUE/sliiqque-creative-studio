import { Btn, PageHero } from "@/components/ui";
import { SITE } from "@/lib/data";
import { readConfirmToken } from "@/lib/newsletter";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Confirm your sign-up",
  description: "Confirm your sign-up to the SLIIQQUE journal.",
  path: "/journal/confirm",
  noindex: true,
});

const RESULT = {
  done: { h1: "You're on the list.", text: "Thanks for confirming. Every journal email has an unsubscribe link, so you can leave at any time." },
  expired: { h1: "This link has expired.", text: "Confirmation links last seven days. Sign up again in the footer and a new one will be sent to you." },
  error: { h1: "That didn't go through.", text: `Please open the link in your email and try again, or write to ${SITE.email}.` },
};

export default async function ConfirmPage({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const { token, status } = await searchParams;
  const pending = typeof token === "string" && !!readConfirmToken(token, process.env.RESEND_API_KEY ?? "");

  if (pending) {
    return (
      <PageHero
        h1="One last step."
        sub={
          <form action="/api/newsletter/confirm" method="post">
            <input type="hidden" name="token" value={token} />
            <p>Press the button to join the SLIIQQUE journal.</p>
            <button className="btn" type="submit" style={{ marginTop: 14 }}>Confirm sign-up</button>
          </form>
        }
      />
    );
  }
  const result = !token && (status === "done" || status === "error") ? RESULT[status] : RESULT.expired;
  return <PageHero h1={result.h1} sub={<><p>{result.text}</p><Btn href="/blogs">Read the journal</Btn></>} />;
}
