import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHeader } from "@/components/site/PageHeader";
import { CTAStrip } from "./about";
import { SITE_URL, breadcrumbJsonLd } from "@/lib/seo";
import { posts } from "@/data/journal";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "The Journal — ABART Enterprises India" },
      { name: "description", content: "Notes from 25 years of building extraordinary events across India." },
      { property: "og:title", content: "The Journal — ABART" },
      { property: "og:description", content: "Field notes from 25 years of building extraordinary events across India." },
      { property: "og:url", content: `${SITE_URL}/blog` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/blog` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Journal", path: "/blog" },
          ]),
        ),
      },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  return (
    <SiteShell>
      <PageHeader eyebrow="The Journal" title={<>Notes from <em className="not-italic text-brand-orange">the field.</em></>} subtitle="Twenty-five years of building experiences across India — shared in writing." />
      <section className="py-32 px-6 lg:px-10 bg-brand-white">
        <div className="max-w-[1400px] mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {posts.map((p) => (
            <Link
              to="/blog/$slug"
              params={{ slug: p.slug }}
              key={p.slug}
              className="group border border-brand-black/10 rounded-xl overflow-hidden hover:border-brand-orange/30 transition-colors flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={p.cover}
                  alt={p.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <article className="p-8 flex-1 flex flex-col">
                <div className="flex justify-between text-[10px] uppercase tracking-[0.3em]">
                  <span className="text-brand-orange">{p.cat}</span>
                  <span className="text-neutral-400">{p.date}</span>
                </div>
                <h3 className="font-serif text-2xl md:text-3xl mt-6 leading-snug group-hover:text-brand-orange transition-colors">
                  {p.title}
                </h3>
                <p className="mt-4 text-neutral-500 text-sm leading-relaxed line-clamp-3">
                  {p.excerpt}
                </p>
                <span className="inline-block mt-6 text-[11px] uppercase tracking-[0.3em] border-b border-brand-orange pb-1 self-start">
                  Read →
                </span>
              </article>
            </Link>
          ))}
        </div>
      </section>
      <CTAStrip />
    </SiteShell>
  );
}