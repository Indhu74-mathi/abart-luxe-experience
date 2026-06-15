import { createFileRoute } from "@tanstack/react-router";
import { SeoServicePage, faqJsonLd } from "@/components/site/SeoServicePage";
import { getService } from "@/data/seo-services";

const s = getService("entertainment-management");

export const Route = createFileRoute("/services/entertainment-management")({
  head: () => ({
    meta: [
      { title: s.metaTitle },
      { name: "description", content: s.metaDescription },
      { name: "keywords", content: s.keywords.join(", ") },
      { property: "og:title", content: s.metaTitle },
      { property: "og:description", content: s.metaDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://abart-beyond-expectations.lovable.app/services/entertainment-management" },
      { property: "og:image", content: s.heroImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: s.metaTitle },
      { name: "twitter:description", content: s.metaDescription },
      { name: "twitter:image", content: s.heroImage },
    ],
    links: [{ rel: "canonical", href: "https://abart-beyond-expectations.lovable.app/services/entertainment-management" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(faqJsonLd(s)),
      },
    ],
  }),
  component: () => <SeoServicePage s={s} />,
});
