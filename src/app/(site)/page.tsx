import Home from "@/components/Home";
import JsonLd from "@/components/JsonLd";
import { HOME_FAQ, SERVICE_PAGES } from "@/data/services";
import { getHeroFrames } from "@/lib/hero";
import { shareFor } from "@/lib/works";
import { HERO, SERVICES } from "@/lib/data";
import { BRAND_DESC, CONTENT_UPDATED, FOUNDER_ID, ORG_ID, SITE_LAUNCHED, SITE_URL, faqSchema, pageMeta, shareImg } from "@/lib/seo";

export async function generateMetadata() {
  const [first] = await getHeroFrames();
  return pageMeta({
    title: "AI Commercial & UGC Studio in Lagos, Nigeria | SLIIQQUE",
    description: "SLIIQQUE is a Lagos creative studio producing AI commercials, UGC, digital humans and AI product photography. Get a quote within one working day.",
    path: "/",
    absoluteTitle: true,
    keywords: ["AI creative studio Lagos", "AI commercial production Nigeria", "AI UGC ads Nigeria", "AI product photography Lagos", "digital humans for advertising"],
    image: { url: first ? shareFor(first.src) : shareImg(HERO.ticker[0]), alt: "SLIIQQUE Studio: AI-produced photorealistic digital human, extreme close-up" },
  });
}


export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${SITE_URL}/#webpage`,
            url: SITE_URL,
            name: "AI Commercials, AI UGC and AI Photography Studio in Lagos, Nigeria",
            isPartOf: { "@id": `${SITE_URL}/#website` },
            description: BRAND_DESC,
            about: { "@id": ORG_ID },
            author: { "@id": FOUNDER_ID },
            publisher: { "@id": ORG_ID },
            datePublished: SITE_LAUNCHED,
            dateModified: CONTENT_UPDATED,
            inLanguage: "en-NG",
            // Voice assistants read the heading and the plain-language answer under the hero.
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".answer__text"] },
          },
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "SLIIQQUE Studio services",
            numberOfItems: SERVICES.length,
            itemListOrder: "https://schema.org/ItemListOrderAscending",
            itemListElement: SERVICES.map(([name, desc], i) => {
              const page = SERVICE_PAGES.find((s) => s.name === name);
              return { "@type": "ListItem", position: i + 1, name, description: desc, ...(page ? { url: `${SITE_URL}/services/${page.slug}` } : {}) };
            }),
          },
          faqSchema(HOME_FAQ),
        ]}
      />
      <Home />
    </>
  );
}
