import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import img from "@/assets/service-brand.jpg";
import p4 from "@/assets/portfolio-4.jpg";
import p1 from "@/assets/portfolio-1.jpg";
import p5 from "@/assets/portfolio-5.jpg";
import hero from "@/assets/hero.jpg";
import sCreative from "@/assets/service-creative.jpg";

export const Route = createFileRoute("/services/brand-promotions")({
  head: () => ({
    meta: [
      { title: "Brand Promotions — ABART Enterprises India" },
      { name: "description", content: "Product launches, exhibitions, trade shows, brand activations and roadshows across India." },
      { property: "og:title", content: "Brand Promotions — ABART" },
      { property: "og:description", content: "Turning brands into experiences." },
      { property: "og:image", content: img },
    ],
  }),
  component: () => (
    <ServicePage
      eyebrow="03 / Brand"
      title={<>Brand <em className="not-italic text-brand-orange">promotions.</em></>}
      intro="A brand becomes real when people can stand inside it. We design and run the activations, exhibitions and roadshows where your audience first feels what you stand for."
      heroImage={img}
      offerings={[
        "Product launches & reveals",
        "Exhibitions & trade shows",
        "Mall, retail & street activations",
        "Multi-city roadshows",
        "Pop-ups & experiential retail",
        "Influencer & press preview events",
      ]}
      process={[
        { step: "01", title: "Strategy", desc: "Brand objective first — the activation is the answer, not the start." },
        { step: "02", title: "Concept", desc: "A single ownable idea, designed to travel across formats and cities." },
        { step: "03", title: "Produce", desc: "Builds, tech, talent, training, compliance — fully turnkey." },
        { step: "04", title: "Measure", desc: "Footfall, dwell, leads, earned media — reported with discipline." },
      ]}
      faqs={[
        { q: "Can you run multi-city activations simultaneously?", a: "Yes — we routinely run synchronized activations across 8–12 cities with consistent quality." },
        { q: "Do you handle permits and compliance?", a: "Entirely. Municipal, fire, police, GST — all owned by our compliance team." },
        { q: "Can you measure ROI?", a: "We track footfall, dwell time, lead capture, sampling, and earned media value — and report weekly." },
        { q: "Do you build the booth or just operate it?", a: "Either. Full design-build studios in-house, or operations-only when you have a preferred fabricator." },
      ]}
      gallery={[
        { img: p4, category: "Launch", title: "Automotive Unveil", meta: "Delhi · Auto Expo", ratio: "wide" },
        { img: p1, category: "Activation", title: "Mall Takeover", meta: "Pan-India · 12 cities", ratio: "portrait" },
        { img: hero, category: "Roadshow", title: "FMCG Roadshow", meta: "30 cities · 90 days", ratio: "tall" },
        { img: sCreative, category: "Pop-up", title: "Luxury Pop-up", meta: "South Bombay", ratio: "square" },
        { img: p5, category: "Preview", title: "Press & Influencer Night", meta: "Brand reveal", ratio: "wide" },
      ]}
    />
  ),
});