import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import PricingPage from "@/components/PricingPage";
import { SITE_FAQ } from "@/data/services";
import { abs, breadcrumbSchema, CONTENT_UPDATED, faqSchema, ORG_ID, pageMeta, shareImg, SITE_URL } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Pricing: AI Creative Retainers and Projects",
  description:
    "SLIIQQUE retainers, one-off projects and custom mixes: compare what is included and get a quote written to your brief within one working day.",
  path: "/pricing",
  keywords: ["AI creative retainer Nigeria", "AI commercial quote", "AI UGC retainer", "digital human", "creative studio Lagos"],
  image: { url: shareImg("studio-campaign-systems-moodboard.jpg"), alt: "SLIIQQUE Studio: campaign systems moodboard used to scope monthly retainers" },
});

const BREADCRUMB = [{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }];

/** The money questions already answered sitewide, shown here so the page and its FAQ schema carry the same text. */
const PRICING_FAQ = SITE_FAQ.filter(({ q }) => /how much do|revisions|payment|how long does|who owns|logos/i.test(q));


export default function PricingRoute() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${SITE_URL}/pricing#webpage`,
            url: abs("/pricing"),
            name: "Pricing: AI creative retainers and projects",
            isPartOf: { "@id": `${SITE_URL}/#website` },
            about: { "@id": ORG_ID },
            inLanguage: "en-NG",
          },
          faqSchema(PRICING_FAQ),
          breadcrumbSchema(BREADCRUMB),
        ]}
      />

      <PricingPage />

      <FaqList
        faqs={PRICING_FAQ}
        title="money questions"
        intro="What a quote includes, how payment works and who owns the finished work."
        id="questions"
        updated={CONTENT_UPDATED}
      />
    </>
  );
}
