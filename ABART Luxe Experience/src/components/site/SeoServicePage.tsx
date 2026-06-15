import { Link } from "@tanstack/react-router";
import { SiteShell } from "./SiteShell";
import { Reveal, Parallax } from "./motion";
import {
  type ServiceContent,
  WHY_CHOOSE,
  PROCESS_STEPS,
  INDUSTRIES,
  TESTIMONIALS,
  buildLocationCopy,
  relatedFor,
} from "@/data/seo-services";

export function SeoServicePage({ s }: { s: ServiceContent }) {
  const locations = buildLocationCopy(s.h1.toLowerCase());
  const related = relatedFor(s.slug);

  return (
    <SiteShell>
      {/* 1 · Hero */}
      <section className="relative h-[88vh] min-h-[640px] bg-brand-black text-brand-white overflow-hidden">
        <Parallax speed={0.4} className="absolute inset-0">
          <img src={s.heroImage} alt="" className="absolute -inset-y-[10%] inset-x-0 w-full h-[120%] object-cover opacity-45" />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black/50 via-transparent to-brand-black" />
        <div className="relative h-full flex flex-col justify-end pb-24 px-6 lg:px-10">
          <div className="max-w-[1600px] mx-auto w-full">
            <Reveal variant="fade" delay={100}>
              <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em] font-medium">{s.eyebrow}</span>
            </Reveal>
            <Reveal variant="up" delay={250}>
              <h1 className="font-serif text-[clamp(44px,8vw,128px)] leading-[0.95] mt-6 max-w-[18ch] text-balance">
                {s.h1} <em className="not-italic text-brand-orange">{s.h1Accent}</em>
              </h1>
            </Reveal>
            <Reveal variant="up" delay={400}>
              <p className="mt-8 max-w-[60ch] text-lg md:text-xl text-white/70 font-light leading-relaxed">{s.intro}</p>
            </Reveal>
            <Reveal variant="up" delay={550}>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link to="/contact" className="bg-brand-orange text-brand-white py-4 px-9 text-[11px] uppercase tracking-[0.25em] hover:bg-brand-white hover:text-brand-black transition-colors">Get Free Consultation</Link>
                <Link to="/contact" className="border border-white/25 text-brand-white py-4 px-9 text-[11px] uppercase tracking-[0.25em] hover:bg-brand-white hover:text-brand-black transition-colors">Request Event Proposal</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2 · Service Overview */}
      <section className="py-32 px-6 lg:px-10 bg-brand-white">
        <Reveal variant="up" className="max-w-[1000px] mx-auto">
          <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em] font-medium">Overview</span>
          <h2 className="font-serif text-4xl md:text-6xl mt-6 mb-12 text-brand-black leading-[1.04] text-balance">{s.h1}</h2>
          <div className="space-y-7 text-lg md:text-xl text-neutral-700 leading-relaxed font-light">
            {s.overview.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </Reveal>
      </section>

      {/* 3 · Why Choose ABART */}
      <section className="py-32 px-6 lg:px-10 bg-brand-gray">
        <div className="max-w-[1400px] mx-auto">
          <Reveal variant="up">
            <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em] font-medium">Why ABART</span>
            <h2 className="font-serif text-4xl md:text-6xl mt-6 mb-16 leading-[1.02] text-brand-black">A 25-year operating record.</h2>
          </Reveal>
          <Reveal variant="stagger" className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {WHY_CHOOSE.map((w, i) => (
              <div key={w.title} data-reveal-child className="border-t border-brand-black/10 pt-6">
                <span className="text-brand-orange font-mono text-xs">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-serif text-2xl mt-3 mb-3 text-brand-black">{w.title}</h3>
                <p className="text-neutral-600 leading-relaxed">{w.copy}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 4 · Process */}
      <section className="py-32 px-6 lg:px-10 bg-brand-dark text-brand-white">
        <div className="max-w-[1400px] mx-auto">
          <Reveal variant="up">
            <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em] font-medium">The Method</span>
            <h2 className="font-serif text-4xl md:text-6xl mt-6 mb-16 leading-[1.02]">How an ABART event is built.</h2>
          </Reveal>
          <Reveal variant="stagger" className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {PROCESS_STEPS.map((p) => (
              <div key={p.step} data-reveal-child className="border-t border-white/15 pt-6">
                <span className="text-brand-orange font-mono text-xs">{p.step}</span>
                <h3 className="font-serif text-2xl mt-3 mb-3">{p.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </Reveal>
          <div className="mt-16 text-center">
            <Link to="/contact" className="inline-block bg-brand-orange py-4 px-9 text-[11px] uppercase tracking-[0.25em] hover:bg-brand-white hover:text-brand-black transition-colors">Talk To Our Event Expert</Link>
          </div>
        </div>
      </section>

      {/* 5 · Types of Events */}
      <section className="py-32 px-6 lg:px-10 bg-brand-white">
        <div className="max-w-[1400px] mx-auto">
          <Reveal variant="up">
            <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em] font-medium">What We Manage</span>
            <h2 className="font-serif text-4xl md:text-6xl mt-6 mb-16 leading-[1.02] text-brand-black">Formats we run.</h2>
          </Reveal>
          <Reveal variant="stagger" className="grid md:grid-cols-2 gap-x-12 gap-y-10">
            {s.types.map((t, i) => (
              <div key={t.title} data-reveal-child className="border-t border-brand-black/10 pt-6">
                <span className="text-brand-orange font-mono text-xs">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-serif text-xl md:text-2xl mt-3 mb-3 text-brand-black">{t.title}</h3>
                <p className="text-neutral-600 leading-relaxed">{t.copy}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 6 · Industries */}
      <section className="py-32 px-6 lg:px-10 bg-brand-gray">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-16">
          <Reveal variant="up" className="lg:col-span-4">
            <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em] font-medium">Industries</span>
            <h2 className="font-serif text-4xl md:text-5xl mt-6 leading-[1.02] text-brand-black">Sectors we serve.</h2>
            <p className="mt-6 text-neutral-600 leading-relaxed">Twenty-five years of repeat clients across India's most demanding categories — listed conglomerates, multinationals and family-led enterprises.</p>
          </Reveal>
          <Reveal variant="stagger" className="lg:col-span-7 lg:col-start-6 grid sm:grid-cols-2 gap-y-5">
            {INDUSTRIES.map((ind, i) => (
              <div key={ind} data-reveal-child className="flex items-start gap-4 border-t border-brand-black/10 pt-4">
                <span className="text-brand-orange font-mono text-xs pt-1">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-serif text-lg text-brand-black">{ind}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 7 · Benefits */}
      <section className="py-32 px-6 lg:px-10 bg-brand-white">
        <div className="max-w-[1400px] mx-auto">
          <Reveal variant="up">
            <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em] font-medium">Benefits</span>
            <h2 className="font-serif text-4xl md:text-6xl mt-6 mb-16 leading-[1.02] text-brand-black">{s.benefitsTitle}</h2>
          </Reveal>
          <Reveal variant="stagger" className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {s.benefits.map((b, i) => (
              <div key={b.title} data-reveal-child className="border-t border-brand-black/10 pt-6">
                <span className="text-brand-orange font-mono text-xs">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-serif text-xl mt-3 mb-3 text-brand-black">{b.title}</h3>
                <p className="text-neutral-600 leading-relaxed">{b.copy}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 8 · Gallery */}
      <section className="py-32 px-6 lg:px-10 bg-brand-dark text-brand-white overflow-hidden">
        <div className="max-w-[1600px] mx-auto">
          <Reveal variant="up" className="mb-16">
            <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em] font-medium">Selected Work</span>
            <h2 className="font-serif text-4xl md:text-6xl mt-6 leading-[1.02]">From the archive.</h2>
          </Reveal>
          <Reveal variant="stagger" className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {s.gallery.map((g) => (
              <figure key={g.caption} data-reveal-child className="group relative overflow-hidden aspect-[4/3]">
                <img src={g.img} alt={g.caption} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-brand-black/85 to-transparent text-sm font-light">{g.caption}</figcaption>
              </figure>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 9 · FAQ */}
      <section className="py-32 px-6 lg:px-10 bg-brand-white">
        <Reveal variant="up" className="max-w-[1000px] mx-auto">
          <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em] font-medium">Frequently Asked</span>
          <h2 className="font-serif text-4xl md:text-6xl mt-6 mb-16 leading-[1.02] text-brand-black">Questions, answered.</h2>
          <div className="space-y-2">
            {s.faqs.map((f) => (
              <details key={f.q} className="group border-t border-brand-black/10 py-6">
                <summary className="flex justify-between items-start gap-6 cursor-pointer list-none">
                  <h3 className="font-serif text-xl md:text-2xl text-brand-black">{f.q}</h3>
                  <span className="text-brand-orange text-2xl shrink-0 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="text-neutral-600 mt-4 max-w-[75ch] leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 10 · Testimonials */}
      <section className="py-32 px-6 lg:px-10 bg-brand-gray">
        <div className="max-w-[1400px] mx-auto">
          <Reveal variant="up" className="mb-16">
            <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em] font-medium">Clients</span>
            <h2 className="font-serif text-4xl md:text-6xl mt-6 leading-[1.02] text-brand-black">Twenty-five years of repeat business.</h2>
          </Reveal>
          <Reveal variant="stagger" className="grid md:grid-cols-3 gap-10">
            {TESTIMONIALS.map((t) => (
              <figure key={t.person + t.company} data-reveal-child className="border-t border-brand-black/10 pt-6">
                <blockquote className="font-serif text-xl text-brand-black leading-snug">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-6 text-sm text-neutral-600">
                  <div className="font-medium text-brand-black">{t.person}</div>
                  <div className="mt-1">{t.company}</div>
                </figcaption>
              </figure>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 11 · Related Services */}
      <section className="py-32 px-6 lg:px-10 bg-brand-white">
        <div className="max-w-[1400px] mx-auto">
          <Reveal variant="up" className="mb-16">
            <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em] font-medium">Related Services</span>
            <h2 className="font-serif text-4xl md:text-6xl mt-6 leading-[1.02] text-brand-black">Explore the practice.</h2>
          </Reveal>
          <Reveal variant="stagger" className="grid md:grid-cols-3 gap-8">
            {related.map((r) => (
              <Link key={r.slug} to={r.href} data-reveal-child className="group block">
                <div className="aspect-[4/3] overflow-hidden bg-brand-black mb-5">
                  <img src={r.img} alt={r.title} loading="lazy" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000" />
                </div>
                <h3 className="font-serif text-2xl text-brand-black group-hover:text-brand-orange transition-colors">{r.title}</h3>
                <p className="mt-3 text-neutral-600 leading-relaxed">{r.blurb}</p>
                <span className="inline-block mt-4 text-[11px] uppercase tracking-[0.3em] text-brand-orange border-b border-brand-orange pb-1">Explore →</span>
              </Link>
            ))}
          </Reveal>
          <div className="mt-16 flex flex-wrap gap-6 justify-center text-sm">
            <Link to="/about" className="text-brand-black underline decoration-brand-orange underline-offset-4">About ABART</Link>
            <Link to="/blog" className="text-brand-black underline decoration-brand-orange underline-offset-4">Read the Journal</Link>
            <Link to="/services" className="text-brand-black underline decoration-brand-orange underline-offset-4">All Services</Link>
            <Link to="/contact" className="text-brand-black underline decoration-brand-orange underline-offset-4">Contact</Link>
          </div>
        </div>
      </section>

      {/* 12 · Location SEO */}
      <section className="py-32 px-6 lg:px-10 bg-brand-gray">
        <div className="max-w-[1400px] mx-auto">
          <Reveal variant="up" className="mb-16 max-w-[800px]">
            <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em] font-medium">Across India</span>
            <h2 className="font-serif text-4xl md:text-6xl mt-6 leading-[1.02] text-brand-black">Cities we operate in.</h2>
            <p className="mt-6 text-neutral-700 text-lg leading-relaxed">{s.locationIntro}</p>
          </Reveal>
          <Reveal variant="stagger" className="grid md:grid-cols-2 gap-x-12 gap-y-10">
            {locations.map((l) => (
              <article key={l.city} data-reveal-child className="border-t border-brand-black/10 pt-6">
                <h3 className="font-serif text-2xl text-brand-black">{s.h1} in {l.city}</h3>
                <p className="mt-4 text-neutral-600 leading-relaxed">{l.copy}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 13 · Contact CTA */}
      <section className="bg-brand-black text-brand-white py-32 px-6 lg:px-10 text-center">
        <Reveal variant="up">
          <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em] font-medium">Next Step</span>
          <h2 className="font-serif text-5xl md:text-7xl mt-6 leading-[0.98] text-balance max-w-[22ch] mx-auto">
            Brief us on your <em className="text-brand-orange not-italic">next moment.</em>
          </h2>
          <p className="mt-8 text-white/70 max-w-[60ch] mx-auto text-lg font-light leading-relaxed">Speak to a senior producer within 24 hours. Itemised proposal within five working days.</p>
          <div className="mt-10 flex flex-wrap gap-4 justify-center">
            <Link to="/contact" className="bg-brand-orange text-brand-white py-4 px-9 text-[11px] uppercase tracking-[0.3em] hover:bg-brand-white hover:text-brand-black transition-colors">Book A Planning Session</Link>
            <Link to="/contact" className="border border-white/25 py-4 px-9 text-[11px] uppercase tracking-[0.3em] hover:bg-brand-white hover:text-brand-black transition-colors">Request Event Proposal</Link>
          </div>
        </Reveal>
      </section>
    </SiteShell>
  );
}

/** Build a FAQPage JSON-LD payload for the route head() scripts array. */
export function faqJsonLd(s: ServiceContent) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: s.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://abart-beyond-expectations.lovable.app/" },
          { "@type": "ListItem", position: 2, name: "Services", item: "https://abart-beyond-expectations.lovable.app/services" },
          { "@type": "ListItem", position: 3, name: s.h1, item: `https://abart-beyond-expectations.lovable.app/services/${s.slug}` },
        ],
      },
    ],
  };
}