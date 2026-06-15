import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import img from "@/assets/service-creative.jpg";
import p3 from "@/assets/portfolio-3.jpg";
import p5 from "@/assets/portfolio-5.jpg";
import p2 from "@/assets/portfolio-2.jpg";
import hero from "@/assets/hero.jpg";
import legacy from "@/assets/legacy.jpg";

export const Route = createFileRoute("/services/creative-experiences")({
  head: () => ({
    meta: [
      { title: "Creative Experiences — ABART Enterprises India" },
      { name: "description", content: "Theme parties, festivals, entertainment, cultural programs and celebrity management." },
      { property: "og:title", content: "Creative Experiences — ABART" },
      { property: "og:description", content: "Avant-garde entertainment and theme curation." },
      { property: "og:image", content: img },
    ],
  }),
  component: () => (
    <ServicePage
      eyebrow="04 / Creative"
      title={<>Creative <em className="not-italic text-brand-orange">experiences.</em></>}
      intro="When the brief calls for something the audience has never seen — themes, festivals, talent, spectacle. We compose the night and run the show."
      heroImage={img}
      offerings={[
        "Themed parties & private revels",
        "Festival celebrations",
        "Entertainment & live shows",
        "Cultural programs",
        "Celebrity management & bookings",
        "Immersive installations",
      ]}
      process={[
        { step: "01", title: "Idea", desc: "A single creative spine the entire night hangs from." },
        { step: "02", title: "Cast", desc: "Talent, performers, hosts, music — booked and briefed." },
        { step: "03", title: "Stage", desc: "Set, light, sound, AV — built to the concept, not the catalogue." },
        { step: "04", title: "Run", desc: "Show-calling, cue control, contingency — handled silently." },
      ]}
      faqs={[
        { q: "Do you book celebrity talent?", a: "Yes — long-standing relationships across Bollywood, regional industries, music and international acts." },
        { q: "Can you design original themes?", a: "Always. Our in-house creative studio designs every world from scratch." },
        { q: "What about technical production?", a: "Owned in-house: stage, audio, video, lighting, special effects — one team accountable." },
        { q: "Can you scale a theme across cities?", a: "Yes, with a single creative blueprint replicated city-to-city to the same standard." },
      ]}
      gallery={[
        { img: p3, category: "Theme", title: "Haute Couture Night", meta: "Bombay · SS24", ratio: "tall" },
        { img: p5, category: "Festival", title: "Cultural Rhythms", meta: "Jaipur heritage", ratio: "square" },
        { img: hero, category: "Spectacle", title: "Opening Ceremony", meta: "Stadium · 20k crowd", ratio: "wide" },
        { img: legacy, category: "Talent", title: "Headliner Concert", meta: "International act", ratio: "portrait" },
        { img: p2, category: "Immersive", title: "Installation Night", meta: "Multi-room journey", ratio: "wide" },
      ]}
    />
  ),
});