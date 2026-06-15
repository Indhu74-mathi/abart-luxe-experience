import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHeader } from "@/components/site/PageHeader";
import { CTAStrip } from "./about";
import retreat from "@/assets/retreat-hero.jpg";
import sRetreat from "@/assets/service-retreat.jpg";
import p6 from "@/assets/portfolio-6.jpg";
import { SITE_URL, breadcrumbJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/retreats")({
  head: () => ({
    meta: [
      { title: "The ABART Retreat — Private Corporate Sanctuary" },
      { name: "description", content: "A private backwater property reserved for executive teams." },
      { property: "og:title", content: "The ABART Retreat" },
      { property: "og:description", content: "Private backwater property for executive offsites." },
      { property: "og:url", content: `${SITE_URL}/retreats` },
      { property: "og:image", content: `${SITE_URL}${retreat}` },
      { name: "twitter:image", content: `${SITE_URL}${retreat}` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/retreats` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Retreats", path: "/retreats" },
          ]),
        ),
      },
    ],
  }),
  component: RetreatsPage,
});

function RetreatsPage() {
  return (
    <SiteShell>
      <section className="relative h-[90vh] min-h-[640px] bg-brand-black text-brand-white overflow-hidden">
        <img src={retreat} alt="ABART backwater retreat" className="absolute inset-0 w-full h-full object-cover opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black/40 to-brand-black" />
        <div className="relative h-full flex flex-col justify-end pb-24 px-6 lg:px-10">
          <div className="max-w-[1600px] mx-auto w-full">
            <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em]">The Sanctuary</span>
            <h1 className="font-serif text-[clamp(56px,11vw,160px)] leading-[0.9] mt-6 max-w-[14ch]">
              Where strategy<br/>meets <em className="not-italic text-brand-orange">serenity.</em>
            </h1>
          </div>
        </div>
      </section>
      <section className="py-32 px-6 lg:px-10 bg-brand-white">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <img src={sRetreat} alt="" loading="lazy" className="w-full aspect-[4/5] object-cover" />
          <div>
            <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em]">The Property</span>
            <h2 className="font-serif text-5xl md:text-6xl mt-6 leading-[1.02] text-balance">A backwater estate, reserved for one team at a time.</h2>
            <p className="text-lg text-neutral-500 mt-8 leading-relaxed font-light">
              Private villas, infinity edges, mangrove channels. Operated end-to-end by ABART hospitality and facilitation crews.
            </p>
          </div>
        </div>
      </section>
      <section className="py-32 px-6 lg:px-10 bg-brand-gray">
        <div className="max-w-[1400px] mx-auto grid md:grid-cols-3 gap-8">
          {[
            ["Stay","Private villas with butler service and full hospitality."],
            ["Programme","Team-building, leadership labs, adventure & wellness."],
            ["Logistics","Door-to-door — flights, transfers, dining, facilitation."],
          ].map(([t,d]) => (
            <div key={t} className="border border-brand-black/10 rounded-xl p-8 bg-brand-white">
              <h4 className="font-serif text-2xl">{t}</h4>
              <p className="text-neutral-500 mt-3 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
        <div className="max-w-[1400px] mx-auto mt-16">
          <img src={p6} alt="" loading="lazy" className="w-full aspect-[21/9] object-cover" />
        </div>
      </section>
      <CTAStrip />
    </SiteShell>
  );
}