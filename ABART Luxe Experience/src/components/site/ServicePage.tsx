import { Link } from "@tanstack/react-router";
import { SiteShell } from "./SiteShell";
import { MasonryGallery, type GalleryItem } from "./MasonryGallery";
import { Reveal, Parallax } from "./motion";

export interface ServicePageProps {
  eyebrow: string;
  title: React.ReactNode;
  intro: string;
  heroImage: string;
  offerings: string[];
  process: { step: string; title: string; desc: string }[];
  faqs: { q: string; a: string }[];
  gallery?: GalleryItem[];
}

export function ServicePage(p: ServicePageProps) {
  return (
    <SiteShell>
      {/* Hero */}
      <section className="relative h-[80vh] min-h-[600px] bg-brand-black text-brand-white overflow-hidden">
        <Parallax speed={0.4} className="absolute inset-0">
          <img
            src={p.heroImage}
            alt=""
            className="absolute -inset-y-[10%] inset-x-0 w-full h-[120%] object-cover opacity-45"
          />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black/50 via-transparent to-brand-black" />
        <div className="relative h-full flex flex-col justify-end pb-24 px-6 lg:px-10">
          <div className="max-w-[1600px] mx-auto w-full">
            <Reveal variant="fade" delay={100}>
              <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em] font-medium">{p.eyebrow}</span>
            </Reveal>
            <Reveal variant="up" delay={250}>
              <h1 className="font-serif text-[clamp(48px,9vw,140px)] leading-[0.92] mt-6 max-w-[16ch] text-balance">
                {p.title}
              </h1>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-32 px-6 lg:px-10 bg-brand-white">
        <Reveal variant="up" className="max-w-[900px] mx-auto">
          <p className="font-serif text-2xl md:text-3xl text-brand-black leading-snug text-balance">{p.intro}</p>
        </Reveal>
      </section>

      {/* Offerings */}
      <section className="py-32 px-6 lg:px-10 bg-brand-gray">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-16">
          <Reveal variant="up" className="lg:col-span-4">
            <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em] font-medium">Capabilities</span>
            <h2 className="font-serif text-4xl md:text-5xl mt-6 leading-[1.02]">What we deliver</h2>
          </Reveal>
          <Reveal variant="stagger" className="lg:col-span-7 lg:col-start-6 grid sm:grid-cols-2 gap-x-10 gap-y-8">
            {p.offerings.map((o, i) => (
              <div key={o} data-reveal-child className="border border-brand-black/10 rounded-xl p-6 bg-brand-white pt-5">
                <span className="text-brand-orange text-xs font-mono">{String(i + 1).padStart(2, "0")}</span>
                <h4 className="font-serif text-xl mt-2">{o}</h4>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Gallery */}
      {p.gallery && p.gallery.length > 0 && (
        <section className="py-32 px-6 lg:px-10 bg-brand-white">
          <div className="max-w-[1600px] mx-auto">
            <Reveal variant="up" className="mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
              <div>
                <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em] font-medium">
                  Selected Work
                </span>
                <h2 className="font-serif text-4xl md:text-6xl mt-6 leading-[1.02]">
                  From the archive.
                </h2>
              </div>
              <p className="text-neutral-500 max-w-[40ch] font-light">
                Hover any frame for context. Click to view in full.
              </p>
            </Reveal>
            <Reveal variant="up" delay={150}>
              <MasonryGallery items={p.gallery} />
            </Reveal>
          </div>
        </section>
      )}

      {/* Process */}
      <section className="py-32 px-6 lg:px-10 bg-brand-dark text-brand-white">
        <div className="max-w-[1400px] mx-auto">
          <Reveal variant="up">
            <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em] font-medium">The Method</span>
            <h2 className="font-serif text-4xl md:text-6xl mt-6 mb-16 leading-[1.02]">How an ABART event is built</h2>
          </Reveal>
          <Reveal variant="stagger" className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {p.process.map((s) => (
              <div key={s.step} data-reveal-child className="border border-white/15 rounded-xl p-6 pt-6">
                <span className="text-brand-orange font-mono text-xs">{s.step}</span>
                <h4 className="font-serif text-2xl mt-3 mb-3">{s.title}</h4>
                <p className="text-white/55 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-32 px-6 lg:px-10 bg-brand-white">
        <Reveal variant="up" className="max-w-[1000px] mx-auto">
          <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em] font-medium">Frequently Asked</span>
          <h2 className="font-serif text-4xl md:text-6xl mt-6 mb-16 leading-[1.02]">Questions, answered.</h2>
          <div className="space-y-2">
            {p.faqs.map((f) => (
              <details key={f.q} className="group border border-brand-black/10 rounded-xl py-6 px-6">
                <summary className="flex justify-between items-start gap-6 cursor-pointer list-none">
                  <h4 className="font-serif text-xl md:text-2xl">{f.q}</h4>
                  <span className="text-brand-orange text-2xl shrink-0 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="text-neutral-500 mt-4 max-w-[70ch] leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="bg-brand-black text-brand-white py-32 px-6 lg:px-10 text-center">
        <Reveal variant="up">
          <h2 className="font-serif text-5xl md:text-7xl leading-[0.98] text-balance max-w-[20ch] mx-auto">
            Brief us on your <em className="text-brand-orange not-italic">next moment.</em>
          </h2>
          <Link
            to="/contact"
            className="inline-block mt-10 bg-brand-orange text-brand-white py-4 px-10 rounded-lg text-[11px] uppercase tracking-[0.3em] hover:bg-brand-white hover:text-brand-black transition-colors"
          >
            Start the Conversation →
          </Link>
        </Reveal>
      </section>
    </SiteShell>
  );
}