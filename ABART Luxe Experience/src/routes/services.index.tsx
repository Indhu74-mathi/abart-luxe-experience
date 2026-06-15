import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell, PageHeader } from "@/components/site/PageHeader";
import { CTAStrip } from "./about";
import sCorp from "@/assets/service-corporate.jpg";
import sSocial from "@/assets/service-social.jpg";
import sBrand from "@/assets/service-brand.jpg";
import sCreative from "@/assets/service-creative.jpg";
import sRetreat from "@/assets/service-retreat.jpg";
import { SITE_URL, breadcrumbJsonLd } from "@/lib/seo";

const services = [
  { n: "01", title: "Corporate Events", to: "/services/corporate-events", img: sCorp, blurb: "Conferences, dealer meets, annual summits, product launches — executed to global standards." },
  { n: "02", title: "Social Celebrations", to: "/services/social-celebrations", img: sSocial, blurb: "Weddings, anniversaries, milestones — curated as private theatre." },
  { n: "03", title: "Brand Promotions", to: "/services/brand-promotions", img: sBrand, blurb: "Activations, exhibitions, trade shows, roadshows — turning brands into experiences." },
  { n: "04", title: "Creative Experiences", to: "/services/creative-experiences", img: sCreative, blurb: "Theme parties, festivals, celebrity & entertainment programming." },
  { n: "05", title: "Corporate Retreats", to: "/services/corporate-retreats", img: sRetreat, blurb: "Private backwater property for executive teams to reconnect and reimagine." },
] as const;

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Services — ABART Enterprises India" },
      { name: "description", content: "Five signature services from India's premier event management company: Corporate Events, Social Celebrations, Brand Promotions, Creative Experiences, and Corporate Retreats." },
      { property: "og:title", content: "Signature Services — ABART Enterprises" },
      { property: "og:description", content: "Five pillars. One uncompromising standard." },
      { property: "og:url", content: `${SITE_URL}/services` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/services` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
        ),
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Five Pillars"
        title={<>Bespoke, end-to-end, <em className="text-brand-orange not-italic">uncompromising.</em></>}
        subtitle="From corporate strategy to social celebration to private retreat — every ABART service is owned end-to-end by the same crews, to the same standard, anywhere in India."
      />

      <section className="bg-brand-white py-20">
        <div className="max-w-[1600px] mx-auto">
          {services.map((s, i) => (
            <Link
              key={s.title}
              to={s.to}
              className="group block border-t border-brand-black/10 last:border-b"
            >
              <div className={`grid lg:grid-cols-12 gap-10 px-6 lg:px-10 py-16 items-center ${i % 2 ? "lg:[direction:rtl]" : ""}`}>
                <div className="lg:col-span-5 [direction:ltr]">
                  <div className="gallery-luxury aspect-[4/3] overflow-hidden bg-brand-black">
                    <img src={s.img} alt={s.title} loading="lazy" className="gallery-luxury-img w-full h-full object-cover" />
                    <div className="gallery-luxury-shimmer" />
                    <div className="gallery-luxury-overlay gallery-luxury-overlay--base" />
                    <div className="gallery-luxury-overlay gallery-luxury-overlay--hover" />
                    <div className="gallery-luxury-frame" />
                  </div>
                </div>
                <div className="lg:col-span-6 lg:col-start-7 [direction:ltr]">
                  <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em] font-medium">{s.n}</span>
                  <h3 className="font-serif text-4xl md:text-6xl text-brand-black mt-4 mb-6 leading-[1.02] group-hover:text-brand-orange transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-lg text-neutral-500 max-w-[52ch] leading-relaxed">{s.blurb}</p>
                  <span className="inline-block mt-8 text-[11px] uppercase tracking-[0.3em] text-brand-black border-b border-brand-orange pb-1">
                    Explore →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CTAStrip />
    </SiteShell>
  );
}