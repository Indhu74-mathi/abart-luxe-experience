import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell, PageHeader } from "@/components/site/PageHeader";
import legacy from "@/assets/legacy.jpg";
import hero from "@/assets/hero.jpg";
import { SITE_URL, breadcrumbJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Legacy — 25 Years of ABART Enterprises India" },
      { name: "description", content: "From 2001 to 2026 — the story of ABART Enterprises, India's premier luxury event management company." },
      { property: "og:title", content: "Legacy — ABART Enterprises India" },
      { property: "og:description", content: "A quarter-century of defining experiential excellence in India." },
      { property: "og:url", content: `${SITE_URL}/about` },
      { property: "og:image", content: `${SITE_URL}${legacy}` },
      { name: "twitter:image", content: `${SITE_URL}${legacy}` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/about` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ),
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Our Legacy"
        title={<>A quarter century of <em className="text-brand-orange not-italic">defining moments.</em></>}
        subtitle="Founded on 18 July 2001, ABART Enterprises has spent over two decades engineering extraordinary experiences across India — for the country's most discerning brands and families."
      />

      {/* Vision / Mission */}
      <section className="py-32 px-6 lg:px-10 bg-brand-white">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-16">
          {[
            ["Vision", "To be India's most trusted luxury experiential partner — setting the standard global brands measure themselves against."],
            ["Mission", "Engineer experiences worthy of memory. Every guest. Every brief. Every time."],
          ].map(([h, p]) => (
            <div key={h} className="border border-brand-black/10 rounded-xl p-10 bg-brand-white">
              <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em] font-medium">{h}</span>
              <p className="font-serif text-3xl md:text-4xl text-brand-black mt-6 leading-snug text-balance">{p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial image break */}
      <section className="px-6 lg:px-10 py-20 bg-brand-gray">
        <img src={hero} alt="ABART event" loading="lazy" className="w-full max-w-[1600px] mx-auto aspect-[21/9] object-cover" />
      </section>

      {/* Timeline */}
      <section className="py-32 px-6 lg:px-10 bg-brand-gray">
        <div className="max-w-[1100px] mx-auto">
          <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em] font-medium">The Journey</span>
          <h2 className="font-serif text-5xl md:text-7xl mt-6 mb-16 leading-[1.02]">25 years, in moments.</h2>
          <div className="space-y-12">
            {[
              ["2001", "Founded", "ABART Enterprises opens its first office. The first dealer meet runs to standing ovation."],
              ["2006", "First 100", "Hundred events delivered across six states. The ABART operating model takes shape."],
              ["2010", "Major Expansion", "Permanent crews in Mumbai, Bengaluru and Delhi. Brand activation division launches."],
              ["2015", "Luxury Weddings", "Dedicated social celebrations vertical — destination weddings across India and abroad."],
              ["2020", "National Presence", "25+ cities. Pan-India creative, production and logistics network fully integrated."],
              ["2023", "The Retreat", "Private backwater property opens for executive corporate retreats."],
              ["2026", "Silver Jubilee", "Twenty-five years. One standard. Beyond expectations."],
            ].map(([y, t, d], i) => (
              <div key={y} className="grid grid-cols-[80px_1fr] md:grid-cols-[140px_1fr] gap-6 md:gap-12 border border-brand-black/10 rounded-xl p-6 bg-brand-white">
                <span className={`font-serif text-3xl md:text-4xl ${i === 6 ? "text-brand-orange" : "text-brand-black"}`}>{y}</span>
                <div>
                  <h3 className="font-serif text-2xl md:text-3xl">{t}</h3>
                  <p className="text-neutral-500 mt-3 max-w-[60ch] leading-relaxed">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTAStrip />
    </SiteShell>
  );
}

export function CTAStrip() {
  return (
    <section className="bg-brand-black text-brand-white py-32 px-6 lg:px-10 text-center">
      <h2 className="font-serif text-5xl md:text-7xl leading-[0.98] text-balance max-w-[20ch] mx-auto">
        Let&rsquo;s create something <em className="text-brand-orange not-italic">extraordinary.</em>
      </h2>
      <Link
        to="/contact"
        className="inline-block mt-10 bg-brand-orange text-brand-white py-4 px-10 rounded-lg text-[11px] uppercase tracking-[0.3em] hover:bg-brand-white hover:text-brand-black transition-colors"
      >
        Start Your Journey →
      </Link>
    </section>
  );
}