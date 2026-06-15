import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

type NavLink = {
  to: string;
  label: string;
  mega?: {
    intro: { eyebrow: string; title: string; copy: string };
    columns: {
      heading: string;
      items: { to: string; label: string; hint?: string }[];
    }[];
  };
};

const links: NavLink[] = [
  { to: "/", label: "Home" },
  { to: "/about", label: "Legacy" },
  {
    to: "/services",
    label: "Services",
    mega: {
      intro: {
        eyebrow: "Signature Practice",
        title: "Six disciplines. One obsession with detail.",
        copy: "From boardroom galas to once-in-a-lifetime celebrations, every ABART production is engineered around a single promise — beyond expectations.",
      },
      columns: [
        {
          heading: "Corporate",
          items: [
            { to: "/services/corporate-events", label: "Corporate Events", hint: "Conferences, galas, launches" },
            { to: "/services/brand-promotions", label: "Brand Promotions", hint: "Activations & roadshows" },
            { to: "/services/corporate-retreats", label: "Corporate Retreats", hint: "Offsites & leadership escapes" },
          ],
        },
        {
          heading: "Celebrations",
          items: [
            { to: "/services/social-celebrations", label: "Social Celebrations", hint: "Weddings & milestones" },
            { to: "/services/creative-experiences", label: "Creative Experiences", hint: "Cinematic, bespoke moments" },
            { to: "/retreats", label: "Sanctuary Retreats", hint: "Curated destinations" },
          ],
        },
      ],
    },
  },
  { to: "/retreats", label: "Retreats" },
  { to: "/blog", label: "Journal" },
  { to: "/contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [openMega, setOpenMega] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileMega, setMobileMega] = useState<string | null>(null);
  const location = useLocation();
  const isHome = location.pathname === "/";
  // Transparent header lives over the dark hero on the home page until the user scrolls.
  const transparent = isHome && !scrolled && !openMega && !mobileOpen;
  // When the mobile drawer is open we want the header to read as a fully solid
  // surface immediately — no fade — so the logo, links and drawer share one
  // opaque chrome. Same goes for an open mega panel.
  const forceSolid = mobileOpen || !!openMega;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeAll = () => {
    setOpenMega(null);
    setMobileOpen(false);
    setMobileMega(null);
  };

  return (
    <>
      <nav
        onMouseLeave={() => setOpenMega(null)}
        data-surface={transparent ? "transparent" : "solid"}
        data-mobile-open={mobileOpen ? "true" : "false"}
        className={`fixed top-0 z-50 w-full border-b ${forceSolid
          ? "transition-none"
          : "transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500"
          } ${transparent
            ? "bg-transparent border-transparent text-white"
            : "bg-brand-white border-black/5 text-brand-black shadow-[0_8px_30px_-12px_rgba(0,0,0,0.12)] backdrop-blur-xl"
          }`}
      >
        <div className="max-w-[1600px] mx-auto px-6 lg:px-10 h-[96px] flex items-center justify-between">
          <Link
            to="/"
            className="shrink-0 py-2 -my-2 transition-transform duration-500 hover:scale-[1.02]"
            onClick={closeAll}
          >
            <Logo
              variant="full"
              className={`h-[68px] md:h-[80px] ${forceSolid ? "" : "transition-[filter] duration-500"
                } ${transparent
                  ? "[filter:brightness(0)_invert(1)_drop-shadow(0_2px_10px_rgba(0,0,0,0.4))]"
                  : "dark:[filter:brightness(0)_invert(1)_drop-shadow(0_0_18px_rgba(255,107,0,0.35))]"
                }`}
            />
          </Link>
          <div className={`hidden md:flex items-center gap-1 text-[11px] uppercase tracking-[0.5px] font-semibold ${transparent ? "text-white/85" : "text-neutral-700 dark:text-white/80"
            }`}>
            {links.map((l) => {
              const isOpen = openMega === l.label;
              return (
                <div
                  key={l.to}
                  className="relative"
                  onMouseEnter={() => setOpenMega(l.mega ? l.label : null)}
                >
                  <Link
                    to={l.to}
                    activeOptions={{ exact: l.to === "/" }}
                    activeProps={{ className: "text-brand-orange" }}
                    className={`group relative px-4 py-3 inline-flex items-center gap-2 transition-colors duration-300 ${transparent ? "hover:text-white" : "hover:text-brand-black dark:hover:text-white"
                      }`}
                  >
                    <span className="relative">
                      {l.label}
                      <span
                        className={`pointer-events-none absolute left-0 -bottom-1 h-px bg-brand-orange transition-all duration-500 ${isOpen ? "w-full" : "w-0 group-hover:w-full"
                          }`}
                      />
                    </span>
                    {l.mega && (
                      <span
                        className={`text-brand-orange transition-transform duration-300 ${isOpen ? "rotate-180" : ""
                          }`}
                        aria-hidden
                      >
                        ⌄
                      </span>
                    )}
                  </Link>
                </div>
              );
            })}
          </div>
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/contact"
              onClick={closeAll}
              className="group relative inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-semibold text-white px-6 py-3 rounded-full overflow-hidden bg-gradient-to-r from-[#FF6B00] to-[#FF8A1F] shadow-[0_10px_30px_-10px_rgba(255,107,0,0.55)] transition-all duration-500 hover:shadow-[0_18px_45px_-12px_rgba(255,107,0,0.7)] hover:-translate-y-0.5"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-[#FF8A1F] to-[#FF6B00] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="relative z-10">Plan Your Event</span>
              <span className="relative z-10 transition-transform duration-500 group-hover:translate-x-0.5">→</span>
            </Link>
            <ThemeToggle surface={transparent ? "transparent" : "solid"} />
          </div>
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => {
              setMobileOpen(!mobileOpen);

              if (mobileOpen) {
                setMobileMega(null);
                setOpenMega(null);
              }
            }}
            className="md:hidden relative w-10 h-10 flex items-center justify-center ml-auto mr-2 z-[100000]"
          >
            <span
              className={`absolute h-0.5 w-6 bg-brand-black dark:bg-white transition-all duration-300 ${mobileOpen ? "rotate-45" : "-translate-y-2"
                }`}
            />

            <span
              className={`absolute h-0.5 w-6 bg-brand-orange transition-all duration-300 ${mobileOpen ? "opacity-0" : "opacity-100"
                }`}
            />

            <span
              className={`absolute h-0.5 w-6 bg-brand-black dark:bg-white transition-all duration-300 ${mobileOpen ? "-rotate-45" : "translate-y-2"
                }`}
            />
          </button>
          <div className="md:hidden ml-3">
            <ThemeToggle surface={transparent ? "transparent" : "solid"} />
          </div>
        </div>

        {/* Desktop mega menu panel */}
        <div
          className={`hidden md:block absolute left-0 right-0 top-full border-t border-black/5 bg-brand-white backdrop-blur-2xl shadow-[0_24px_60px_-20px_rgba(0,0,0,0.18)] overflow-hidden transition-[max-height,opacity] duration-500 ease-out ${openMega ? "max-h-[520px] opacity-100" : "max-h-0 opacity-0"
            }`}
        >
          {links
            .filter((l) => l.mega && l.label === openMega)
            .map((l) => (
              <div
                key={l.to}
                className="max-w-[1600px] mx-auto px-6 lg:px-10 py-14 grid grid-cols-12 gap-10 text-brand-black dark:text-white"
              >
                <div className="col-span-4">
                  <div className="text-[10px] uppercase tracking-[0.35em] text-brand-orange mb-4">
                    {l.mega!.intro.eyebrow}
                  </div>
                  <h3 className="font-serif text-3xl leading-tight mb-4">
                    {l.mega!.intro.title}
                  </h3>
                  <p className="text-sm text-neutral-500 dark:text-white/60 leading-relaxed max-w-sm">
                    {l.mega!.intro.copy}
                  </p>
                  <Link
                    to={l.to}
                    onClick={closeAll}
                    className="inline-flex items-center gap-2 mt-6 text-[11px] uppercase tracking-[0.25em] text-brand-orange hover:gap-4 transition-all"
                  >
                    Explore all <span>→</span>
                  </Link>
                </div>
                {l.mega!.columns.map((col) => (
                  <div key={col.heading} className="col-span-4">
                    <div className="text-[10px] uppercase tracking-[0.35em] text-neutral-400 dark:text-white/40 mb-5 pb-3 border-b border-neutral-200 dark:border-white/10">
                      {col.heading}
                    </div>
                    <ul className="space-y-4">
                      {col.items.map((it) => (
                        <li key={it.to}>
                          <Link
                            to={it.to}
                            onClick={closeAll}
                            className="group block"
                          >
                            <div className="flex items-baseline justify-between gap-4">
                              <span className="font-serif text-lg text-brand-black dark:text-white group-hover:text-brand-orange transition-colors">
                                {it.label}
                              </span>
                              <span className="text-brand-orange opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                                →
                              </span>
                            </div>
                            {it.hint && (
                              <div className="text-xs text-neutral-400 dark:text-white/40 mt-1">
                                {it.hint}
                              </div>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
        </div>

        {/* Mobile Fullscreen Menu */}
        {mobileOpen && (
          <div className="md:hidden fixed inset-0 z-[99999] w-screen h-screen min-h-screen bg-white dark:bg-black flex flex-col">

            <div className="flex flex-col h-full pt-32 px-8 pb-8">

              <ul className="flex-1 overflow-y-auto space-y-8">

                <li>
                  <Link
                    to="/"
                    onClick={closeAll}
                    className="block text-4xl font-serif text-brand-orange"
                  >
                    Home
                  </Link>
                </li>

                <li>
                  <Link
                    to="/about"
                    onClick={closeAll}
                    className="block text-4xl font-serif text-brand-black dark:text-white"
                  >
                    Legacy
                  </Link>
                </li>

                <li>
                  <div className="border-b border-neutral-200 dark:border-white/10 pb-5">
                    <button
                      onClick={() =>
                        setMobileMega(
                          mobileMega === "Services"
                            ? null
                            : "Services"
                        )
                      }
                      className="w-full flex items-center justify-between text-4xl font-serif text-brand-black dark:text-white"
                    >
                      <span>Services</span>
                      <span className="text-brand-orange">
                        {mobileMega === "Services" ? "−" : "+"}
                      </span>
                    </button>

                    {mobileMega === "Services" && (
                      <div className="mt-6 pl-4 space-y-4">

                        <Link
                          to="/services/corporate-events"
                          onClick={closeAll}
                          className="block text-lg text-neutral-600 dark:text-white/70"
                        >
                          Corporate Events
                        </Link>

                        <Link
                          to="/services/brand-promotions"
                          onClick={closeAll}
                          className="block text-lg text-neutral-600 dark:text-white/70"
                        >
                          Brand Promotions
                        </Link>

                        <Link
                          to="/services/corporate-retreats"
                          onClick={closeAll}
                          className="block text-lg text-neutral-600 dark:text-white/70"
                        >
                          Corporate Retreats
                        </Link>

                        <Link
                          to="/services/social-celebrations"
                          onClick={closeAll}
                          className="block text-lg text-neutral-600 dark:text-white/70"
                        >
                          Social Celebrations
                        </Link>

                        <Link
                          to="/services/creative-experiences"
                          onClick={closeAll}
                          className="block text-lg text-neutral-600 dark:text-white/70"
                        >
                          Creative Experiences
                        </Link>

                      </div>
                    )}
                  </div>
                </li>

                <li>
                  <Link
                    to="/retreats"
                    onClick={closeAll}
                    className="block text-4xl font-serif text-brand-black dark:text-white"
                  >
                    Retreats
                  </Link>
                </li>

                <li>
                  <Link
                    to="/blog"
                    onClick={closeAll}
                    className="block text-4xl font-serif text-brand-black dark:text-white"
                  >
                    Journal
                  </Link>
                </li>

                <li>
                  <Link
                    to="/contact"
                    onClick={closeAll}
                    className="block text-4xl font-serif text-brand-black dark:text-white"
                  >
                    Contact
                  </Link>
                </li>

              </ul>

              <Link
                to="/contact"
                onClick={closeAll}
                className="mt-auto w-full flex items-center justify-center py-4 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#FF8A1F] text-white uppercase tracking-[0.2em] text-xs font-semibold"
              >
                Plan Your Event →
              </Link>

            </div>
          </div>
        )}
      </nav>

      {/* Floating CTA */}
      <Link
        to="/contact"
        onClick={closeAll}
        aria-label="Begin an inquiry with ABART"
        className={`group fixed z-40 bottom-6 right-6 md:bottom-8 md:right-8 inline-flex items-center gap-3 bg-brand-orange text-brand-black text-[11px] uppercase tracking-[0.25em] font-medium pl-5 pr-3 py-3 rounded-full shadow-[0_20px_60px_-15px_rgba(255,107,0,0.55)] transition-all duration-500 hover:pr-5 hover:shadow-[0_25px_80px_-15px_rgba(255,107,0,0.7)] ${scrolled && !mobileOpen
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-4 pointer-events-none"
          }`}
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full rounded-full bg-brand-black/40 animate-ping" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-black" />
        </span>
        <span>Begin Inquiry</span>
        <span className="h-7 w-7 grid place-items-center rounded-full bg-brand-black text-brand-orange transition-transform duration-500 group-hover:rotate-45">
          →
        </span>
      </Link>
    </>
  );
}