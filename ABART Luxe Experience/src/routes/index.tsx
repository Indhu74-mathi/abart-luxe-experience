import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { SiteShell } from "@/components/site/SiteShell";
import { MasonryGallery, type GalleryItem } from "@/components/site/MasonryGallery";
import { Reveal, Parallax } from "@/components/site/motion";
import hero from "@/assets/hero.jpg";
import legacy from "@/assets/legacy.jpg";
import sCorp from "@/assets/service-corporate.jpg";
import sSocial from "@/assets/service-social.jpg";
import sBrand from "@/assets/service-brand.jpg";
import sCreative from "@/assets/service-creative.jpg";
import sRetreat from "@/assets/service-retreat.jpg";
import p1 from "@/assets/portfolio-1.jpg";
import p2 from "@/assets/portfolio-2.jpg";
import p3 from "@/assets/portfolio-3.jpg";
import p4 from "@/assets/portfolio-4.jpg";
import p5 from "@/assets/portfolio-5.jpg";
import p6 from "@/assets/portfolio-6.jpg";
import retreatHero from "@/assets/retreat-hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ABART Enterprises India — Beyond Expectations · 25 Years" },
      { name: "description", content: "India's premier luxury event management company. 25 years of crafting extraordinary corporate events, brand activations, weddings and retreats." },
      { property: "og:title", content: "ABART Enterprises India — Beyond Expectations" },
      { property: "og:description", content: "Celebrating 25 Years of Creating Extraordinary Experiences Across India." },
    ],
    links: [
      { rel: "preload", as: "image", href: hero, fetchpriority: "high" },
    ],
  }),
  component: Index,
});

const services = [
  { n: "01", title: "Corporate Events", to: "/services/corporate-events", img: sCorp, blurb: "Conferences, dealer meets, product launches, annual summits." },
  { n: "02", title: "Social Celebrations", to: "/services/social-celebrations", img: sSocial, blurb: "Weddings, anniversaries and family milestones." },
  { n: "03", title: "Brand Promotions", to: "/services/brand-promotions", img: sBrand, blurb: "Activations, exhibitions, trade shows, road shows." },
  { n: "04", title: "Creative Experiences", to: "/services/creative-experiences", img: sCreative, blurb: "Theme parties, festivals, celebrity & entertainment." },
  { n: "05", title: "Corporate Retreats", to: "/services/corporate-retreats", img: sRetreat, blurb: "Private backwater property. Where teams reconnect." },
] as const;

const clients = [
  "TATA", "RELIANCE", "MAHINDRA", "HDFC", "INFOSYS", "BMW INDIA", "L'ORÉAL",
  "BAJAJ", "ITC", "ADITYA BIRLA", "MARRIOTT", "HYUNDAI",
];

const heroSlides = [
  {
    img: hero,
    kicker: "Est. 2001 · Celebrating 25 Years",
    titleTop: "Beyond",
    titleBottom: "Expectations",
    blurb:
      "Crafting extraordinary experiences across India for a quarter century — corporate, brand and personal.",
  },
  {
    img: sCorp,
    kicker: "Corporate · Brand · Activation",
    titleTop: "Iconic",
    titleBottom: "Moments",
    blurb:
      "Conferences, dealer meets and launches engineered end-to-end with cinematic precision.",
  },
  {
    img: sSocial,
    kicker: "Weddings · Celebrations",
    titleTop: "Timeless",
    titleBottom: "Celebrations",
    blurb:
      "Bespoke weddings and milestones, designed with the discretion and detail of true luxury.",
  },
  {
    img: retreatHero,
    kicker: "Private Backwater Property",
    titleTop: "Curated",
    titleBottom: "Retreats",
    blurb:
      "Where leadership teams reconnect — secluded, sensorial, unmistakably ABART.",
  },
];

function Index() {
  const [slide, setSlide] = useState(0);
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set([0]));
  const [paused, setPaused] = useState(false);
  const [dragDx, setDragDx] = useState(0);

  const go = useCallback(
    (dir: 1 | -1) =>
      setSlide((s) => (s + dir + heroSlides.length) % heroSlides.length),
    []
  );

  // Autoplay — pause on user interaction, hidden tab, or reduced motion.
  useEffect(() => {
    if (paused) return;
    if (typeof window !== "undefined") {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (mq.matches) return;
    }
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") go(1);
    }, 6000);
    return () => window.clearInterval(id);
  }, [paused, go]);

  // Warm the next slide's image so the cross-fade is instant.
  useEffect(() => {
    const next = (slide + 1) % heroSlides.length;
    if (loaded.has(next)) return;
    const img = new Image();
    img.onload = () =>
      setLoaded((prev) => {
        if (prev.has(next)) return prev;
        const n = new Set(prev);
        n.add(next);
        return n;
      });
    img.src = heroSlides[next].img;
  }, [slide, loaded]);

  const current = heroSlides[slide];

  // Touch-swipe handling
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const isHorizontalSwipe = useRef(false);
  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touchStartX.current = t.clientX;
    touchStartY.current = t.clientY;
    isHorizontalSwipe.current = false;
    setPaused(true);
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current == null || touchStartY.current == null) return;
    const dx = e.touches[0].clientX - touchStartX.current;
    const dy = e.touches[0].clientY - touchStartY.current;
    if (!isHorizontalSwipe.current && Math.abs(dx) > Math.abs(dy) + 6) {
      isHorizontalSwipe.current = true;
    }
    if (isHorizontalSwipe.current) {
      setDragDx(Math.max(-120, Math.min(120, dx)));
    }
  };
  const onTouchEnd = () => {
    const dx = dragDx;
    setDragDx(0);
    touchStartX.current = null;
    touchStartY.current = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    // resume autoplay shortly after the gesture
    window.setTimeout(() => setPaused(false), 1200);
  };

  return (
    <SiteShell>
      {/* ─────────── HERO ─────────── */}
      <section
        className="relative min-h-svh flex flex-col bg-brand-black overflow-hidden touch-pan-y select-none"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        aria-roledescription="carousel"
      >
        <div
          className="absolute inset-0 will-change-transform"
          style={{
            transform: dragDx ? `translate3d(${dragDx * 0.25}px,0,0)` : undefined,
            transition: dragDx ? "none" : "transform 500ms cubic-bezier(0.19,1,0.22,1)",
          }}
        >
          {heroSlides.map((s, i) => {
            const isActive = i === slide;
            const shouldRender = loaded.has(i) || isActive;
            if (!shouldRender) return null;
            return (
              <img
                key={s.img}
                src={s.img}
                alt={s.titleTop + " " + s.titleBottom}
                width={1920}
                height={1080}
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
                draggable={false}
                {...(i === 0 ? { fetchPriority: "high" as const } : {})}
                className={`absolute inset-0 w-full h-full object-cover will-change-[opacity,transform] transition-[opacity,transform] duration-[1400ms] ease-out ${
                  isActive ? "opacity-50 scale-100" : "opacity-0 scale-105"
                }`}
              />
            );
          })}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black/40 via-brand-black/20 to-brand-black" />
        <div className="relative flex-1 flex flex-col justify-center px-6 lg:px-10 pt-36 pb-24 lg:pt-44 lg:pb-40 text-brand-white">
          <div className="max-w-[1600px] mx-auto w-full">
            <div key={`k-${slide}`} className="inline-flex items-center gap-3 text-brand-orange mb-8 animate-fade-in">
              <div className="w-12 h-px bg-brand-orange" />
              <span className="text-[10px] uppercase tracking-[0.45em] font-medium">
                {current.kicker}
              </span>
            </div>
            <h1 key={`h-${slide}`} className="font-serif text-[clamp(64px,13vw,180px)] leading-[0.88] text-balance max-w-[18ch] mb-10 overflow-hidden">
              <span className="block animate-fade-in">{current.titleTop}</span>
              <span className="block animate-fade-in" style={{ animationDelay: "120ms", animationFillMode: "both" }}>
                <em className="not-italic">{current.titleBottom}</em>
              </span>
            </h1>
            <p key={`p-${slide}`} className="max-w-[42ch] text-lg md:text-xl text-white/70 font-light leading-relaxed mb-12 animate-fade-in" style={{ animationDelay: "240ms", animationFillMode: "both" }}>
              {current.blurb}
            </p>
            <Reveal variant="up" delay={720} className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="bg-brand-orange text-brand-white text-[11px] uppercase tracking-[0.25em] font-medium py-4 px-9 rounded-lg hover:bg-brand-white hover:text-brand-black transition-colors"
              >
                Plan Your Event
              </Link>
              <Link
                to="/services"
                className="border border-white/25 text-brand-white text-[11px] uppercase tracking-[0.25em] font-medium py-4 px-9 rounded-lg hover:bg-brand-white hover:text-brand-black transition-colors"
              >
                Explore Our Work
              </Link>
            </Reveal>

            {/* Carousel controls */}
            <div className="mt-12 md:mt-16 flex items-center gap-4 md:gap-6">
              <div className="flex items-center gap-2.5 md:gap-3">
                {heroSlides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setSlide(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    aria-current={i === slide ? "true" : undefined}
                    className="relative h-9 px-1 -mx-1 flex items-center group"
                  >
                    <span
                      className={`block h-[3px] rounded-full transition-all duration-500 ${
                        i === slide
                          ? "w-10 md:w-12 bg-brand-orange"
                          : "w-5 md:w-6 bg-white/25 group-hover:bg-white/50"
                      }`}
                    />
                  </button>
                ))}
              </div>
              <span className="text-white/40 text-[10px] uppercase tracking-[0.4em] tabular-nums ml-auto md:ml-0">
                {String(slide + 1).padStart(2, "0")} / {String(heroSlides.length).padStart(2, "0")}
              </span>
              <div className="ml-auto hidden md:flex items-center gap-2">
                <button
                  onClick={() => go(-1)}
                  aria-label="Previous slide"
                  className="size-11 rounded-full border border-white/20 text-white/70 hover:bg-brand-orange hover:border-brand-orange hover:text-brand-white transition-colors flex items-center justify-center"
                >
                  ←
                </button>
                <button
                  onClick={() => go(1)}
                  aria-label="Next slide"
                  className="size-11 rounded-full border border-white/20 text-white/70 hover:bg-brand-orange hover:border-brand-orange hover:text-brand-white transition-colors flex items-center justify-center"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="relative bg-brand-dark/85 backdrop-blur-sm border-t border-white/5">
          <Reveal variant="stagger" delay={800} className="max-w-[1600px] mx-auto px-6 lg:px-10 py-8 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-white/10 text-brand-white">
            {[
              ["25+", "Years of Mastery"],
              ["1000+", "Events Curated"],
              ["500+", "Global Clients"],
              ["25+", "Indian Cities"],
            ].map(([num, label]) => (
              <div key={label} data-reveal-child className="lg:px-12">
                <div className="font-serif text-brand-orange text-4xl md:text-5xl tabular-nums">{num}</div>
                <div className="text-white/50 text-[10px] uppercase tracking-[0.3em] mt-2">{label}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ─────────── LEGACY / TIMELINE ─────────── */}
      {/* ─────────── SCROLLING BANNER STRIP ─────────── */}
      <section className="bg-brand-black py-6 overflow-hidden border-y border-white/5">
        <div className="relative">
          <div className="flex marquee gap-6 will-change-transform">
            {[...bannerSlides, ...bannerSlides].map((b, i) => (
              <figure
                key={`${b.title}-${i}`}
                className="gallery-luxury relative shrink-0 w-[420px] md:w-[560px] lg:w-[680px] h-[220px] md:h-[280px] lg:h-[340px] group"
              >
                <img
                  src={b.img}
                  alt={b.title}
                  loading="lazy"
                  className="gallery-luxury-img absolute inset-0 w-full h-full object-cover opacity-80"
                />
                <div className="gallery-luxury-shimmer" />
                <div className="gallery-luxury-overlay gallery-luxury-overlay--base" />
                <div className="gallery-luxury-overlay gallery-luxury-overlay--hover" />
                <div className="gallery-luxury-frame" />
                <figcaption className="absolute bottom-0 left-0 right-0 p-6 text-brand-white z-[4]">
                  <span className="gallery-luxury-category text-brand-orange text-[10px] uppercase tracking-[0.35em] font-medium block">
                    {b.category}
                  </span>
                  <h3 className="font-serif text-2xl md:text-3xl mt-2 leading-tight">
                    {b.title}
                  </h3>
                </figcaption>
              </figure>
            ))}
          </div>
          {/* edge fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-brand-black to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-brand-black to-transparent" />
        </div>
      </section>

      {/* ─────────── LEGACY / TIMELINE ─────────── */}
      <section className="py-32 lg:py-40 px-6 lg:px-10 bg-brand-gray">
        <div className="max-w-[1600px] mx-auto grid lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5">
            <Reveal variant="image" className="relative">
              <Parallax speed={0.15}>
                <img
                  src={legacy}
                  alt="Editorial luxury gala"
                  width={800}
                  height={1200}
                  loading="lazy"
                  className="w-full aspect-[2/3] object-cover"
                />
              </Parallax>
              {/* Floating secondary image */}
              <div className="hidden md:block absolute -bottom-10 -right-6 lg:-right-10 w-1/2 aspect-[4/5] overflow-hidden rounded-lg shadow-2xl ring-4 ring-brand-gray">
                <img
                  src={p2}
                  alt="ABART signature event moment"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Year badge */}
              <div className="absolute -top-6 -left-2 lg:-left-6 bg-brand-orange text-brand-white px-6 py-4 rounded-lg shadow-xl">
                <div className="font-serif text-3xl leading-none tabular-nums">25</div>
                <div className="text-[9px] uppercase tracking-[0.3em] mt-1">Years</div>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-7 lg:pt-12">
            <Reveal variant="up">
              <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em] font-medium">
                The Legacy
              </span>
              <h2 className="font-serif text-5xl md:text-7xl text-brand-black mt-6 mb-14 leading-[1.02] text-balance">
                Crafting extraordinary experiences <em className="text-brand-orange not-italic">since 2001.</em>
              </h2>
            </Reveal>
            <Reveal variant="stagger" className="space-y-14">
              {[
                ["2001", "The Inception", "Founded on the principles of precision and creative storytelling."],
                ["2010", "Major Expansion", "Scaling to multi-city operations and the first thousand events."],
                ["2020", "National Presence", "Pan-India footprint across 25+ cities and Fortune 500 clientele."],
                ["2026", "The Silver Jubilee", "Two and a half decades defining Indian experiential design."],
              ].map(([year, title, desc], i) => (
                <div key={year} data-reveal-child className="flex gap-8 group">
                  <div className="flex flex-col items-center pt-1.5">
                    <div className={`size-3 rounded-full ${i === 0 ? "bg-brand-orange ring-4 ring-brand-orange/15" : "border border-neutral-300 bg-brand-gray"}`} />
                    {i < 3 && <div className="w-px h-20 bg-neutral-300 mt-2" />}
                  </div>
                  <div>
                    <span className={`text-sm font-medium tracking-[0.3em] uppercase ${i === 0 ? "text-brand-orange" : "text-neutral-400"}`}>
                      {year}
                    </span>
                    <h3 className="font-serif text-2xl md:text-3xl mt-2 text-brand-black">{title}</h3>
                    <p className="text-neutral-500 mt-3 max-w-[50ch] leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─────────── ABOUT / STORYTELLING ─────────── */}
      <section className="py-32 lg:py-40 px-6 lg:px-10 bg-brand-white">
        <Reveal variant="up" className="max-w-[1100px] mx-auto text-center">
          <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em] font-medium">
            About ABART
          </span>
          <h2 className="font-serif text-5xl md:text-7xl text-brand-black mt-6 mb-12 leading-[1.02] text-balance">
            Every event tells a <em className="text-brand-orange not-italic">story.</em>
          </h2>
          <p className="text-lg md:text-xl text-neutral-600 leading-relaxed max-w-[64ch] mx-auto font-light">
            Founded in 2001, ABART Enterprises has spent over two decades creating
            exceptional experiences that leave lasting impressions. From corporate
            gatherings and dealer meets to weddings and large-scale brand
            activations, every event is designed with creativity, precision and
            flawless execution.
          </p>
          <Link
            to="/about"
            className="inline-block mt-12 border-b border-brand-orange pb-1 text-brand-orange text-[11px] uppercase tracking-[0.3em] font-medium hover:border-brand-black hover:text-brand-black transition-colors"
          >
            Read Our Full Story →
          </Link>
        </Reveal>
      </section>

      {/* ─────────── SIGNATURE SERVICES ─────────── */}
      <section className="bg-brand-black py-32 lg:py-40 overflow-hidden">
        <Reveal variant="up" className="max-w-[1600px] mx-auto px-6 lg:px-10 mb-20 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div className="max-w-[44ch]">
            <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em] font-medium">
              Five Pillars
            </span>
            <h2 className="font-serif text-5xl md:text-7xl text-brand-white mt-6 leading-[1.02]">
              Signature Services
            </h2>
          </div>
          <p className="text-white/50 text-lg leading-relaxed max-w-[40ch] font-light">
            Bespoke solutions curated for the most discerning clients across the
            globe — engineered end-to-end, executed without compromise.
          </p>
        </Reveal>

        <Reveal variant="stagger" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 border-y border-white/5">
          {services.map((s) => (
            <Link
              to={s.to}
              key={s.title}
              data-reveal-child
              className="gallery-luxury group relative h-[480px] lg:h-[620px] border-r border-white/5 last:border-r-0 border-b lg:border-b-0"
            >
              <img
                src={s.img}
                alt={s.title}
                loading="lazy"
                className="gallery-luxury-img absolute inset-0 w-full h-full object-cover opacity-40"
              />
              <div className="gallery-luxury-shimmer" />
              <div className="gallery-luxury-overlay gallery-luxury-overlay--base" style={{ background: 'linear-gradient(to top, rgba(17,17,17,0.85) 0%, rgba(17,17,17,0.35) 40%, transparent 70%)' }} />
              <div className="gallery-luxury-overlay gallery-luxury-overlay--hover" style={{ background: 'linear-gradient(to top, rgba(17,17,17,0.92) 0%, rgba(17,17,17,0.55) 50%, rgba(17,17,17,0.15) 100%)' }} />
              <div className="gallery-luxury-frame" />
              <div className="relative h-full p-8 flex flex-col justify-end text-brand-white z-[4]">
                <span className="gallery-luxury-category text-brand-orange text-[10px] tracking-[0.3em] font-medium mb-4 block">{s.n}</span>
                <h3 className="font-serif text-3xl lg:text-4xl mb-3">{s.title}</h3>
                <p className="text-sm text-white/0 group-hover:text-white/70 transition-colors duration-700 max-w-[36ch]">
                  {s.blurb}
                </p>
                <div className="mt-5 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-brand-orange opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  <span className="gallery-luxury-viewline" />
                  <span>Explore</span>
                  <span className="gallery-luxury-ornament" />
                </div>
              </div>
            </Link>
          ))}
        </Reveal>
      </section>

      {/* ─────────── WHY ABART ─────────── */}
      <section className="py-32 lg:py-40 px-6 lg:px-10 bg-brand-dark text-brand-white">
        <div className="max-w-[1600px] mx-auto grid lg:grid-cols-12 gap-16">
          <Reveal variant="up" className="lg:col-span-5">
            <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em] font-medium">
              Why ABART
            </span>
            <h2 className="font-serif text-5xl md:text-7xl mt-6 leading-[1.02] text-balance">
              The standard, <em className="text-brand-orange not-italic">refined.</em>
            </h2>
          </Reveal>
          <Reveal variant="stagger" className="lg:col-span-7 grid sm:grid-cols-2 gap-x-12 gap-y-10">
            {[
              ["01", "25 Years of Trust", "A quarter-century of relationships, repeated across generations of clients."],
              ["02", "Creative Innovation", "Concepts that surprise, executions that move."],
              ["03", "Professional Excellence", "Crews trained to a single, uncompromising standard."],
              ["04", "End-to-End Management", "From the first sketch to the last guest, owned entirely."],
              ["05", "Customized Experiences", "Nothing off-the-shelf. Every event built around you."],
              ["06", "Pan-India Operations", "Twenty-five cities, one consistent ABART standard."],
            ].map(([n, title, desc]) => (
              <div key={n} data-reveal-child className="border-t border-white/10 pt-6">
                <span className="text-brand-orange text-xs font-mono tracking-widest">{n}</span>
                <h4 className="font-serif text-2xl mt-3 mb-3">{title}</h4>
                <p className="text-white/50 text-sm leading-relaxed font-light">{desc}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ─────────── FEATURED EVENTS / GALLERY ─────────── */}
      <section className="py-32 lg:py-40 px-6 lg:px-10 bg-brand-gray">
        <div className="max-w-[1600px] mx-auto">
          <Reveal variant="up" className="mb-20 text-center">
            <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em] font-medium">
              Curated Portfolio
            </span>
            <h2 className="font-serif text-5xl md:text-7xl text-brand-black mt-6 leading-[1.02] text-balance">
              Capturing the <em className="not-italic">extraordinary.</em>
            </h2>
          </Reveal>

          <Reveal variant="up" delay={150}>
            <MasonryGallery items={featuredEvents} />
          </Reveal>
        </div>
      </section>

      {/* ─────────── CORPORATE RETREATS ─────────── */}
      <section className="relative py-40 px-6 lg:px-10 overflow-hidden bg-brand-black text-brand-white">
        <Parallax speed={0.4} className="absolute inset-0">
          <img
            src={retreatHero}
            alt="Backwater retreat"
            loading="lazy"
            className="absolute -inset-y-[10%] inset-x-0 w-full h-[120%] object-cover opacity-35"
          />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black/60 via-transparent to-brand-black" />
        <div className="relative max-w-[1600px] mx-auto grid lg:grid-cols-12 gap-16">
          <Reveal variant="up" className="lg:col-span-7">
            <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em] font-medium">
              The ABART Sanctuary
            </span>
            <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl mt-6 leading-[1.02] text-balance">
              Where teams<br />reconnect & <em className="text-brand-orange not-italic">reimagine.</em>
            </h2>
            <p className="text-lg text-white/70 max-w-[52ch] mt-10 leading-relaxed font-light">
              A private backwater property designed exclusively for senior teams
              to disconnect, recalibrate and chart what&rsquo;s next — in total
              seclusion.
            </p>
            <Link
              to="/retreats"
              className="inline-flex items-center gap-4 mt-12 border border-white/30 px-9 py-4 rounded-lg text-[11px] uppercase tracking-[0.25em] font-medium hover:bg-brand-orange hover:border-brand-orange transition-colors"
            >
              Explore the Retreat →
            </Link>
          </Reveal>
          <Reveal variant="stagger" delay={200} className="lg:col-span-4 lg:col-start-9 self-end">
            <ul className="space-y-6 text-white/70 font-light text-lg">
              {[
                "Private backwater property",
                "Bespoke team-building",
                "Adventure & wellness programmes",
                "Curated indoor & outdoor activities",
                "Luxury stay options",
                "Custom corporate packages",
              ].map((f) => (
                <li key={f} data-reveal-child className="flex gap-4 border-b border-white/10 pb-4">
                  <span className="text-brand-orange font-mono text-xs pt-1.5">→</span>
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ─────────── CLIENTS MARQUEE ─────────── */}
      <section className="bg-brand-white py-24 border-y border-neutral-200 overflow-hidden">
        <div className="text-center mb-12">
          <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em] font-medium">
            In Trusted Company
          </span>
          <p className="font-serif text-2xl md:text-3xl text-neutral-500 mt-4 italic">
            500+ brands, 25 years.
          </p>
        </div>
        <div className="relative">
          <div className="flex marquee gap-16 whitespace-nowrap will-change-transform">
            {[...clients, ...clients].map((c, i) => (
              <span
                key={`${c}-${i}`}
                className="font-serif text-3xl md:text-4xl text-neutral-400 tracking-widest shrink-0"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── TESTIMONIALS ─────────── */}
      <section className="py-32 lg:py-40 px-6 lg:px-10 bg-brand-gray">
        <div className="max-w-[1600px] mx-auto">
          <Reveal variant="up" className="mb-20 max-w-[44ch]">
            <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em] font-medium">
              In Their Words
            </span>
            <h2 className="font-serif text-5xl md:text-7xl mt-6 leading-[1.02] text-balance">
              Trusted by the trusted.
            </h2>
          </Reveal>
          <Reveal variant="stagger" className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {[
              ["ABART doesn't manage events — they curate memories with architectural precision and a soul.", "Marketing Director", "Fortune 500 Conglomerate"],
              ["Twenty-three years and counting. Every annual summit lands better than the last.", "Group CMO", "Indian Auto Major"],
              ["The wedding of a lifetime, run like a Swiss railway. We never noticed the machine.", "Mr. & Mrs. Mehta", "Family Client, Udaipur"],
            ].map(([quote, name, role]) => (
              <figure
                key={name}
                data-reveal-child
                className="bg-brand-white p-10 border border-neutral-200/70 backdrop-blur-sm rounded-xl"
              >
                <div className="text-brand-orange font-serif text-5xl leading-none mb-6">&ldquo;</div>
                <blockquote className="font-serif text-xl md:text-2xl text-brand-black leading-snug text-balance">
                  {quote}
                </blockquote>
                <figcaption className="mt-8 pt-6 border-t border-neutral-200">
                  <div className="text-sm font-medium text-brand-black">{name}</div>
                  <div className="text-[10px] uppercase tracking-[0.25em] text-neutral-500 mt-1">{role}</div>
                </figcaption>
              </figure>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ─────────── FINAL CTA ─────────── */}
      <section className="bg-brand-black text-brand-white py-40 px-6 lg:px-10 text-center">
        <Reveal variant="up" className="max-w-[1100px] mx-auto">
          <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em] font-medium">
            Beyond Expectations
          </span>
          <h2 className="font-serif text-6xl md:text-8xl mt-8 leading-[0.95] text-balance">
            Let&rsquo;s create something <em className="text-brand-orange not-italic">extraordinary.</em>
          </h2>
          <p className="text-lg md:text-xl text-white/50 max-w-[52ch] mx-auto leading-relaxed font-light mt-10">
            Bring your vision to life with India&rsquo;s most trusted experts in
            experiential management.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-4 bg-brand-orange text-brand-white py-5 px-12 rounded-lg mt-12 hover:bg-brand-white hover:text-brand-black transition-colors text-[11px] uppercase tracking-[0.3em] font-medium"
          >
            Start Your Journey →
          </Link>
        </Reveal>
      </section>
    </SiteShell>
  );
}

const featuredEvents: GalleryItem[] = [
  { img: p1, category: "Corporate", title: "Tech Summit · Mumbai", meta: "5,000 delegates · 2024", ratio: "portrait" },
  { img: p3, category: "Cultural", title: "Haute Couture Night", meta: "Bombay · Spring/Summer", ratio: "tall" },
  { img: p5, category: "Festival", title: "Cultural Rhythms", meta: "Jaipur Heritage Series", ratio: "square" },
  { img: p2, category: "Wedding", title: "The Imperial Ceremony", meta: "Udaipur · 4 nights", ratio: "square" },
  { img: p4, category: "Brand Launch", title: "Automotive Unveil", meta: "Delhi · Auto Expo", ratio: "wide" },
  { img: p6, category: "Retreat", title: "The Solitude Retreat", meta: "Backwaters · Senior team", ratio: "portrait" },
];

const bannerSlides = [
  { img: p1, category: "Corporate", title: "Tech Summit · Mumbai" },
  { img: p4, category: "Brand Launch", title: "Automotive Unveil · Delhi" },
  { img: p2, category: "Wedding", title: "The Imperial · Udaipur" },
  { img: p5, category: "Festival", title: "Cultural Rhythms · Jaipur" },
  { img: p3, category: "Couture", title: "Haute Couture Night · Bombay" },
  { img: p6, category: "Retreat", title: "Backwater Sanctuary · Kerala" },
] as const;
