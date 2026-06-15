import { createFileRoute, Link, notFound, useRouter } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { CTAStrip } from "./about";
import { SITE_URL, absUrl, breadcrumbJsonLd } from "@/lib/seo";
import { getPostBySlug, posts } from "@/data/journal";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPostBySlug(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ params, loaderData }) => {
    const post = loaderData?.post;
    if (!post) {
      return {
        meta: [{ title: "Journal — ABART Enterprises India" }],
      };
    }
    const url = `${SITE_URL}/blog/${params.slug}`;
    return {
      meta: [
        { title: `${post.title} — The Journal · ABART` },
        { name: "description", content: post.excerpt },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.excerpt },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "og:image", content: absUrl(post.cover) },
        { property: "twitter:image", content: absUrl(post.cover) },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.excerpt,
            image: absUrl(post.cover),
            datePublished: post.date,
            author: { "@type": "Organization", name: post.author },
            articleSection: post.cat,
            mainEntityOfPage: url,
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Journal", path: "/blog" },
              { name: post.title, path: `/blog/${params.slug}` },
            ]),
          ),
        },
      ],
    };
  },
  component: JournalDetail,
  notFoundComponent: JournalNotFound,
  errorComponent: JournalError,
});

function JournalDetail() {
  const { post } = Route.useLoaderData();
  const index = posts.findIndex((p) => p.slug === post.slug);
  const prev = index > 0 ? posts[index - 1] : null;
  const next = index < posts.length - 1 ? posts[index + 1] : null;

  return (
    <SiteShell>
      {/* HERO */}
      <section className="relative bg-brand-black text-brand-white pt-40 pb-24 px-6 lg:px-10 overflow-hidden">
        <img
          src={post.cover}
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black/50 via-brand-black/70 to-brand-black" />
        <div className="relative max-w-[1100px] mx-auto">
          <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-brand-orange mb-8">
            <Link to="/blog" className="text-white/50 hover:text-brand-orange transition-colors">
              ← The Journal
            </Link>
            <span className="text-white/20">/</span>
            <span>{post.cat}</span>
          </div>
          <h1 className="font-serif text-[clamp(40px,6vw,84px)] leading-[1.02] text-balance max-w-[22ch]">
            {post.title}
          </h1>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-[11px] uppercase tracking-[0.3em] text-white/50">
            <span>{post.date}</span>
            <span className="w-1 h-1 rounded-full bg-white/30" />
            <span>{post.readTime}</span>
            <span className="w-1 h-1 rounded-full bg-white/30" />
            <span>{post.author}</span>
          </div>
        </div>
      </section>

      {/* COVER IMAGE */}
      <section className="bg-brand-white px-6 lg:px-10 -mt-12">
        <div className="max-w-[1100px] mx-auto">
          <img
            src={post.cover}
            alt={post.title}
            className="w-full aspect-[16/9] object-cover rounded-xl shadow-2xl"
          />
        </div>
      </section>

      {/* BODY */}
      <article className="bg-brand-white py-24 px-6 lg:px-10">
        <div className="max-w-[760px] mx-auto">
          <p className="font-serif text-2xl md:text-3xl text-brand-black leading-snug text-balance">
            {post.excerpt}
          </p>
          <div className="mt-12 h-px w-16 bg-brand-orange" />
          <div className="mt-10 space-y-7 text-lg md:text-xl text-neutral-700 leading-relaxed font-light">
            {post.body.map((para: string, i: number) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </article>

      {/* PREV / NEXT */}
      {(prev || next) && (
        <section className="bg-brand-gray py-20 px-6 lg:px-10 border-y border-brand-black/5">
          <div className="max-w-[1100px] mx-auto grid md:grid-cols-2 gap-6">
            {prev ? (
              <Link
                to="/blog/$slug"
                params={{ slug: prev.slug }}
                className="group block bg-brand-white rounded-xl p-8 border border-brand-black/5 hover:border-brand-orange/30 transition-colors"
              >
                <span className="text-[10px] uppercase tracking-[0.3em] text-neutral-400">
                  ← Previous
                </span>
                <h3 className="font-serif text-xl md:text-2xl mt-4 text-brand-black group-hover:text-brand-orange transition-colors">
                  {prev.title}
                </h3>
              </Link>
            ) : (
              <div />
            )}
            {next ? (
              <Link
                to="/blog/$slug"
                params={{ slug: next.slug }}
                className="group block bg-brand-white rounded-xl p-8 border border-brand-black/5 hover:border-brand-orange/30 transition-colors md:text-right"
              >
                <span className="text-[10px] uppercase tracking-[0.3em] text-neutral-400">
                  Next →
                </span>
                <h3 className="font-serif text-xl md:text-2xl mt-4 text-brand-black group-hover:text-brand-orange transition-colors">
                  {next.title}
                </h3>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </section>
      )}

      <CTAStrip />
    </SiteShell>
  );
}

function JournalNotFound() {
  const { slug } = Route.useParams();
  return (
    <SiteShell>
      <section className="bg-brand-black text-brand-white pt-40 pb-32 px-6 lg:px-10 text-center">
        <span className="text-[10px] uppercase tracking-[0.4em] text-brand-orange">
          404
        </span>
        <h1 className="font-serif text-5xl md:text-7xl mt-6 max-w-[18ch] mx-auto">
          We couldn't find <em className="not-italic text-brand-orange">"{slug}"</em>
        </h1>
        <p className="text-white/60 mt-8 max-w-[50ch] mx-auto font-light">
          The journal entry you're looking for may have moved. Return to the journal index
          to keep reading.
        </p>
        <Link
          to="/blog"
          className="inline-block mt-12 bg-brand-orange text-brand-white text-[11px] uppercase tracking-[0.25em] font-medium py-4 px-9 rounded-lg hover:bg-brand-white hover:text-brand-black transition-colors"
        >
          Back to The Journal
        </Link>
      </section>
    </SiteShell>
  );
}

function JournalError({ reset }: { reset: () => void }) {
  const router = useRouter();
  return (
    <SiteShell>
      <section className="bg-brand-black text-brand-white pt-40 pb-32 px-6 lg:px-10 text-center">
        <h1 className="font-serif text-5xl md:text-7xl">Something went wrong.</h1>
        <button
          onClick={() => {
            reset();
            router.invalidate();
          }}
          className="inline-block mt-12 bg-brand-orange text-brand-white text-[11px] uppercase tracking-[0.25em] font-medium py-4 px-9 rounded-lg hover:bg-brand-white hover:text-brand-black transition-colors"
        >
          Try again
        </button>
      </section>
    </SiteShell>
  );
}