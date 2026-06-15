import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import img from "@/assets/service-social.jpg";
import p2 from "@/assets/portfolio-2.jpg";
import p3 from "@/assets/portfolio-3.jpg";
import p5 from "@/assets/portfolio-5.jpg";
import p6 from "@/assets/portfolio-6.jpg";
import legacy from "@/assets/legacy.jpg";

export const Route = createFileRoute("/services/social-celebrations")({
  head: () => ({
    meta: [
      { title: "Social Celebrations — ABART Enterprises India" },
      { name: "description", content: "Weddings, anniversaries, family functions — curated as private theatre." },
      { property: "og:title", content: "Social Celebrations — ABART" },
      { property: "og:description", content: "Bespoke weddings and milestones, curated to perfection." },
      { property: "og:image", content: img },
    ],
  }),
  component: () => (
    <ServicePage
      eyebrow="02 / Social"
      title={<>Social <em className="not-italic text-brand-orange">celebrations.</em></>}
      intro="A wedding is not a checklist. It is a living, breathing piece of theatre. We design the world your family will remember — every flower, every light cue, every welcome."
      heroImage={img}
      offerings={[
        "Destination & resident weddings",
        "Sangeet, mehendi & cocktail nights",
        "Anniversaries & landmark birthdays",
        "Family functions & private dinners",
        "Coming-of-age & milestone events",
        "Custom themed celebrations",
      ]}
      process={[
        { step: "01", title: "Discovery", desc: "We meet the family. We learn the story behind the celebration." },
        { step: "02", title: "Design", desc: "Bespoke visual world — décor, light, music, menu, narrative." },
        { step: "03", title: "Orchestrate", desc: "Vendors, talent, logistics — managed under one ABART roof." },
        { step: "04", title: "Host", desc: "Your only job on the day is to be present. We handle the rest." },
      ]}
      faqs={[
        { q: "Do you plan destination weddings outside India?", a: "Regularly — Europe, the Gulf, Southeast Asia, with local partner networks already in place." },
        { q: "What is your typical wedding scale?", a: "From 80-guest private ceremonies to 1,500-pax multi-day celebrations." },
        { q: "Can we use our own vendors?", a: "Absolutely. We orchestrate with your preferred partners or bring in our curated network." },
        { q: "How is pricing structured?", a: "Transparent flat-fee or percentage-of-spend, agreed up front — never a surprise on invoice day." },
      ]}
      gallery={[
        { img: p2, category: "Wedding", title: "The Imperial Ceremony", meta: "Udaipur · 4 nights", ratio: "square" },
        { img: p3, category: "Sangeet", title: "Haute Couture Night", meta: "Bombay residence", ratio: "tall" },
        { img: legacy, category: "Reception", title: "Heritage Reception", meta: "Jaipur palace", ratio: "wide" },
        { img: p5, category: "Mehendi", title: "Garden Mehendi", meta: "Daytime intimate", ratio: "portrait" },
        { img: p6, category: "Anniversary", title: "Silver Anniversary", meta: "Backwater estate", ratio: "wide" },
      ]}
    />
  ),
});