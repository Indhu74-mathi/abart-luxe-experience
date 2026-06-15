/**
 * SEO Service Registry
 *
 * One entry per service landing page. Each page renders the shared
 * `SeoServicePage` component with this content. Copy is written to
 * target the keywords listed in `keywords` while reading naturally —
 * no stuffing, no thin pages.
 */

import sCorp from "@/assets/service-corporate.jpg";
import sSocial from "@/assets/service-social.jpg";
import sBrand from "@/assets/service-brand.jpg";
import sCreative from "@/assets/service-creative.jpg";
import sRetreat from "@/assets/service-retreat.jpg";
import hero from "@/assets/hero.jpg";
import legacy from "@/assets/legacy.jpg";
import p1 from "@/assets/portfolio-1.jpg";
import p2 from "@/assets/portfolio-2.jpg";
import p3 from "@/assets/portfolio-3.jpg";
import p4 from "@/assets/portfolio-4.jpg";
import p5 from "@/assets/portfolio-5.jpg";
import p6 from "@/assets/portfolio-6.jpg";

export interface ServiceContent {
  slug: string;
  eyebrow: string;
  h1: string;
  h1Accent: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  heroImage: string;
  intro: string;
  overview: string[];
  benefitsTitle: string;
  benefits: { title: string; copy: string }[];
  types: { title: string; copy: string }[];
  faqs: { q: string; a: string }[];
  gallery: { img: string; caption: string }[];
  related: { slug: string; title: string; blurb: string }[];
  locationIntro: string;
}

/* ──────────────────────────────────────────────────────────
 * SHARED MODULES — used by every service page
 * ────────────────────────────────────────────────────────── */

export const PRIMARY_CITIES = [
  "Chennai",
  "Bangalore",
  "Coimbatore",
  "Hyderabad",
  "Mumbai",
  "Pune",
  "Delhi",
  "Kochi",
] as const;

export const WHY_CHOOSE = [
  {
    title: "25 Years of Pan-India Delivery",
    copy: "Since 2001, ABART Enterprises has produced more than 2,400 events across India — from boardroom strategy days in Bangalore to 10,000-pax dealer summits in Mumbai. Two and a half decades of repeat clients in every major industry.",
  },
  {
    title: "One Accountable Producer",
    copy: "Every brief is owned end-to-end by a single senior producer. No hand-offs, no diluted vendors, no surprises on show day — one phone number, one signature, one standard.",
  },
  {
    title: "In-House Creative, Production & Logistics",
    copy: "Concept design, stage architecture, AV engineering, talent management, hospitality and logistics live under one roof. That control is why our events hit cue marks the way the best film sets do.",
  },
  {
    title: "Verified Vendor Network Across India",
    copy: "Forty thousand vetted partners across Tier-1, Tier-2 and Tier-3 cities — venues, decor crews, technical suppliers, F&B teams. Pre-negotiated rates and pre-audited safety standards.",
  },
  {
    title: "Transparent Budgets, Audited Spend",
    copy: "Itemised costing, real vendor invoices, no hidden mark-ups. Finance teams across listed conglomerates rely on our reconciliation files for board reporting.",
  },
  {
    title: "Insurance, Safety & Compliance Built-In",
    copy: "Public-liability cover, fire-safety NOCs, crowd-management plans, on-site medical and permitted talent contracts — standard on every production, not bolted on.",
  },
] as const;

export const INDUSTRIES = [
  "Information Technology & SaaS",
  "Automotive & Mobility",
  "Banking, Financial Services & Insurance",
  "Pharmaceuticals & Healthcare",
  "Manufacturing & Engineering",
  "FMCG & Consumer Goods",
  "Real Estate & Infrastructure",
  "Retail, E-commerce & Lifestyle",
] as const;

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Brief",
    desc: "A structured intake — business outcome, audience profile, brand codes, budget envelope, success metrics. We listen first, propose later.",
  },
  {
    step: "02",
    title: "Concept & Creative",
    desc: "A single creative direction, presented as a complete world — narrative, design language, format, key moments, talent and music palette.",
  },
  {
    step: "03",
    title: "Planning & Budgeting",
    desc: "Detailed production schedule, itemised costing, vendor lock-ins, permits and compliance — signed off before a single rupee is spent.",
  },
  {
    step: "04",
    title: "Production & Build",
    desc: "Stage architecture, AV, decor, hospitality and logistics — built by ABART crews and audited supplier partners under one production lead.",
  },
  {
    step: "05",
    title: "Show Day Execution",
    desc: "Cue-sheet precision, dedicated on-ground producers, redundancy for every critical system. We deliver to film-set discipline.",
  },
  {
    step: "06",
    title: "Debrief & Hand-back",
    desc: "Post-event analytics, candid debrief, ROI summary, reusable assets and vendor reconciliation — closing the loop in seven working days.",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "ABART has been our event partner for nine years across three CMOs. They understand brand, they understand business, they understand the pressure of a launch week. Nothing else needs saying.",
    person: "Brand Director",
    company: "Listed automotive group",
  },
  {
    quote:
      "Our annual dealer summit moves between cities every year. ABART travels with us. Same crew, same standard, same calm. That continuity is rare in this industry.",
    person: "VP Sales",
    company: "Global IT services firm",
  },
  {
    quote:
      "We trusted ABART with our daughter's wedding the way we trust our private bankers — quietly, completely, without micromanaging. Every detail landed.",
    person: "Father of the bride",
    company: "Private family, Chennai",
  },
] as const;

/* ──────────────────────────────────────────────────────────
 * Per-service location SEO copy
 * Returns 8 paragraphs (one per city) lightly customised for
 * the service. Keeps language natural; reads like a brochure.
 * ────────────────────────────────────────────────────────── */

export function buildLocationCopy(servicePhrase: string, cityHook: Partial<Record<typeof PRIMARY_CITIES[number], string>> = {}) {
  const defaults: Record<typeof PRIMARY_CITIES[number], string> = {
    Chennai:
      `As one of the most experienced ${servicePhrase} companies in Chennai, ABART operates from a permanent studio in the city with a full production crew, owned AV inventory and long-standing partnerships with every major five-star and convention venue — ITC Grand Chola, Taj Coromandel, Leela Palace, Hyatt Regency and the Chennai Trade Centre included.`,
    Bangalore:
      `Our Bangalore operation has supported listed technology, BFSI and aerospace clients with ${servicePhrase} across Whitefield, Outer Ring Road and the central business district. We hold preferred-partner status with Bangalore International Exhibition Centre, ITC Gardenia, The Leela Palace and JW Marriott.`,
    Coimbatore:
      `For ${servicePhrase} in Coimbatore, ABART brings the same metro-grade production standard to a city known for its industrial and textile clients. CODISSIA Trade Fair Complex, Le Méridien, Vivanta and Radisson Blu have been our regular venues for the past decade.`,
    Hyderabad:
      `Hyderabad's pharmaceutical, IT and BFSI clusters rely on ABART for ${servicePhrase} at HICC Novotel, Trident, Park Hyatt, Taj Krishna and the Hyderabad International Convention Centre — with permit and protocol support built in.`,
    Mumbai:
      `In Mumbai, ABART delivers ${servicePhrase} at the city's most demanding venues — Jio World Centre, Bombay Convention & Exhibition Centre, Trident BKC, The Taj Mahal Palace and the Grand Hyatt — with the logistical discipline Mumbai timelines demand.`,
    Pune:
      `Pune's automotive, manufacturing and education clients commission ABART for ${servicePhrase} at JW Marriott, Conrad, The Westin and Hyatt Regency, supported by our Mumbai production base for rapid mobilisation.`,
    Delhi:
      `Across Delhi NCR, ABART produces ${servicePhrase} at The Leela Palace, ITC Maurya, Taj Palace, Yashobhoomi, Bharat Mandapam, Pragati Maidan and India Expo Centre Greater Noida — with full government-liaison and permit support.`,
    Kochi:
      `In Kochi, ABART pairs ${servicePhrase} expertise with privileged access to backwater resorts, heritage venues and Le Méridien Convention Centre — making the city a natural destination for off-site corporate experiences and luxury celebrations.`,
  };
  return PRIMARY_CITIES.map((c) => ({
    city: c,
    copy: cityHook[c] ?? defaults[c],
  }));
}

/* ──────────────────────────────────────────────────────────
 * 13 SERVICE ENTRIES
 * ────────────────────────────────────────────────────────── */

export const SERVICES: Record<string, ServiceContent> = {
  /* 1 ────────────────────────────────────────────────────── */
  "corporate-events": {
    slug: "corporate-events",
    eyebrow: "01 · Corporate Events Management",
    h1: "Corporate Event Management Company",
    h1Accent: "across India.",
    metaTitle: "Corporate Event Management Company in India — ABART Enterprises",
    metaDescription:
      "Corporate event management company with 25 years across Chennai, Bangalore, Mumbai, Delhi and beyond. Conferences, dealer meets, product launches, annual days — owned end-to-end.",
    keywords: [
      "corporate event management company",
      "corporate event organizers",
      "corporate event planning services",
      "annual day event management",
      "conference event management",
      "dealer meet organizers",
      "corporate event management company in chennai",
      "corporate event management company in bangalore",
      "corporate event management company in india",
    ],
    heroImage: sCorp,
    intro:
      "From a 5,000-pax annual summit to an intimate board offsite, ABART Enterprises engineers corporate events that move audiences and shift business outcomes — end-to-end, owned by one accountable crew.",
    overview: [
      "ABART Enterprises is a corporate event management company with a 25-year operating history across India. Since 2001 we have produced more than 2,400 corporate events — conferences, dealer meets, product launches, annual general meetings, town halls, recognition galas and investor days — for listed multinationals, family-run conglomerates and growth-stage businesses.",
      "Our work as corporate event organizers is built on a single principle: a corporate event is a business intervention, not a party. Every production decision — venue, format, talent, run-of-show, technology — is engineered against the outcome the leadership team has defined, whether that is sales mobilisation, channel loyalty, brand reposition or culture reset.",
      "Corporate event planning services from ABART include end-to-end creative direction, production design, AV engineering, talent management, hospitality, F&B curation, on-ground logistics, vendor management, compliance and post-event reporting. Clients work with one senior producer from brief to debrief — no agency-relay games, no diluted accountability.",
      "We operate as a corporate event management company in Chennai, Bangalore, Mumbai, Delhi, Hyderabad, Pune, Coimbatore and Kochi with permanent production crews, owned equipment and venue partnerships in each city. For Tier-2 and Tier-3 deployments — dealer meets in Indore, leadership offsites in Goa, plant openings in Jamshedpur — we mobilise from the nearest hub with the same standards.",
    ],
    benefitsTitle: "Why corporate teams choose ABART",
    benefits: [
      { title: "Outcome-Engineered Formats", copy: "Every minute of run-of-show is mapped to a business KPI — recall, conversion, NPS, channel sentiment." },
      { title: "Hybrid & Multi-City Capability", copy: "Simultaneous broadcasts, regional dealer meets and global town halls delivered with a single command desk." },
      { title: "Brand-Safe Production", copy: "Brand guideline adherence, legal review of every script, controlled photography and post-event asset handover." },
      { title: "Executive-Grade Hospitality", copy: "C-suite green rooms, protocol officers, dedicated transport and discreet on-ground concierge." },
      { title: "Real-Time Show Telemetry", copy: "Live attendance, engagement and satisfaction dashboards delivered to your team during the event." },
      { title: "Audited Post-Event Reporting", copy: "Vendor reconciliation, ROI summary, recordings, photography and a candid post-mortem within seven working days." },
    ],
    types: [
      { title: "Conferences & Summits", copy: "Industry conferences, customer summits, leadership offsites and analyst days — main-stage production, breakout choreography and delegate experience." },
      { title: "Seminars & Workshops", copy: "Knowledge-led formats with subject-matter speakers, structured discussion design and post-event content packages." },
      { title: "Dealer Meets & Channel Conclaves", copy: "National and regional dealer summits, channel awards, distributor incentives and partner conventions — across single-city and multi-city formats." },
      { title: "Product Launches & Unveils", copy: "Cinematic reveals for automotive, technology, FMCG and pharma launches — with press, dealer and consumer formats." },
      { title: "Annual Day Events", copy: "Annual day event management for employee bases of 100 to 10,000 — from intimate gatherings to stadium-scale productions with celebrity acts." },
      { title: "Award Functions & Galas", copy: "Recognition nights, sales awards, long-service felicitations and CEO-led ceremonies with full broadcast production." },
      { title: "Corporate Gatherings & Town Halls", copy: "All-hands town halls, quarterly business reviews and culture days delivered to a uniform standard across cities." },
      { title: "Investor & Analyst Days", copy: "Capital markets days, investor offsites and AGMs with disclosure-controlled production, transcripts and recordings." },
    ],
    faqs: [
      {
        q: "What does a corporate event management company actually do?",
        a: "A corporate event management company takes a business objective — sales mobilisation, product launch, channel loyalty, annual recognition, culture moment — and translates it into a complete, executed event. That includes concept and creative, venue selection, production design, AV and broadcast engineering, speaker management, F&B and hospitality, logistics, compliance, on-ground execution and post-event reporting. ABART does all of this end-to-end, with a single senior producer accountable from brief to debrief.",
      },
      {
        q: "How much does corporate event management cost in India?",
        a: "Cost depends on scale, city, format and production ambition. As an indicative range, a single-day town hall for 200 delegates in a metro starts at around ₹15–25 lakh; a national dealer summit for 1,500 delegates with talent and full broadcast typically falls between ₹1.2–3 crore; a multi-city product launch can range from ₹3–10 crore. ABART issues itemised costing before sign-off and reconciles vendor invoices in writing post-event.",
      },
      {
        q: "How early should we engage a conference event management partner?",
        a: "For a flagship annual summit, conference or dealer meet, we recommend engaging 12–16 weeks ahead — that timeline lets us lock venues, talent, hospitality and broadcast inventory at fair prices and run a full rehearsal week. For tighter timelines we maintain a rapid-response crew that can deliver corporate events in 3–4 weeks where venue and budget permit.",
      },
      {
        q: "Do you handle annual day event management for large employee bases?",
        a: "Yes. We have delivered annual day event management for organisations of 100 to 10,000 employees — single-day, multi-day and multi-city formats. Typical scope includes venue, stage and AV, theming, celebrity performances, F&B, transport, on-ground coordination, photography, videography and post-event content packaging.",
      },
      {
        q: "Can you act as dealer meet organizers across multiple cities in the same quarter?",
        a: "Yes. As experienced dealer meet organizers, ABART runs back-to-back regional summits across India under a single command desk — uniform stage design, uniform run-of-show, uniform delegate experience. Our largest comparable engagement was 14 city activations over six weeks for a national IT distributor.",
      },
      {
        q: "Are you a corporate event management company in Chennai or do you serve other cities?",
        a: "Both. We are headquartered as a corporate event management company in Chennai with a permanent production base, and we operate equally as a corporate event management company in Bangalore, Mumbai, Delhi, Hyderabad, Pune, Coimbatore and Kochi. Permanent local crews, owned inventory and venue partnerships exist in each city — not a sales office with a freelance roster.",
      },
    ],
    gallery: [
      { img: p1, caption: "Tech Summit · Mumbai · 5,000 delegates" },
      { img: hero, caption: "Annual Awards Night · Bangalore" },
      { img: legacy, caption: "Investor Day · Listed conglomerate" },
      { img: p4, caption: "Automotive Unveil · Auto Expo Delhi" },
      { img: p3, caption: "All-Hands Town Hall · Hyderabad · Hybrid" },
      { img: p2, caption: "Dealer Conclave · National rollout" },
    ],
    related: [
      { slug: "product-launch", title: "Product Launch Events", blurb: "Cinematic reveals for automotive, FMCG, tech and pharma." },
      { slug: "exhibition-management", title: "Exhibitions & Trade Shows", blurb: "Pavilion design and exhibitor-side execution for B2B audiences." },
      { slug: "corporate-retreats", title: "Corporate Retreats", blurb: "Executive offsites at our private backwater property in Kerala." },
    ],
    locationIntro:
      "ABART operates as a corporate event management company across India with permanent crews and venue partnerships in every primary city.",
  },

  /* 2 ────────────────────────────────────────────────────── */
  "wedding-management": {
    slug: "wedding-management",
    eyebrow: "02 · Wedding Management Services",
    h1: "Luxury Wedding Planner",
    h1Accent: "for India's most discerning families.",
    metaTitle: "Wedding Planner & Luxury Wedding Management Company in India — ABART",
    metaDescription:
      "Wedding planner and wedding event management company across Chennai, Bangalore, Goa and beyond. Traditional, luxury and destination weddings curated as private theatre.",
    keywords: [
      "wedding planner",
      "wedding event management company",
      "wedding organizers",
      "destination wedding planner",
      "luxury wedding planner",
      "wedding management company in chennai",
      "wedding management company in bangalore",
    ],
    heroImage: sSocial,
    intro:
      "Weddings are family legacy made visible. As a luxury wedding planner with 25 years of practice across India, ABART produces ceremonies, receptions and destination weeks with the discretion of a private banker and the discipline of a film crew.",
    overview: [
      "ABART Enterprises is a wedding event management company that has produced more than 600 weddings since 2001 — traditional South Indian ceremonies, multi-day North Indian celebrations, intimate court weddings, luxury hotel receptions and destination wedding weeks across India and abroad.",
      "As wedding organizers, we operate by invitation and referral. Families come to us when they want a planner who will own the entire arc — concept, design, venue, decor, ritual coordination, hospitality, logistics, photography and the dozens of small judgements that separate a beautiful wedding from a flawless one — without ever turning the family into a project manager.",
      "A luxury wedding planner relationship with ABART typically begins 9–12 months before the date. A single senior producer is assigned to your family and remains the only point of contact through every meeting, vendor lock-in, tasting and rehearsal. The day itself is run by a dedicated on-ground team of 20–60 people, briefed to be invisible and indispensable.",
      "We work as a wedding management company in Chennai and a wedding management company in Bangalore from permanent local studios, and as a destination wedding planner at every preferred destination in India — Udaipur, Jaipur, Jodhpur, Goa, Kerala backwaters, Mahabalipuram, Hampi, Coorg and Mussoorie — as well as Sri Lanka, Bali, Phuket and the UAE for families that travel.",
    ],
    benefitsTitle: "What an ABART wedding feels like",
    benefits: [
      { title: "One Family, One Producer", copy: "A single senior producer owns your wedding from first meeting to final farewell — your only phone number." },
      { title: "Tradition With Editorial Eye", copy: "Rituals honoured precisely; design treated with the rigour of a luxury fashion shoot." },
      { title: "Vendor Discretion", copy: "Vetted photographers, designers, jewellers, florists and chefs — chosen for craft and for confidentiality." },
      { title: "Family Calm, Not Family Logistics", copy: "Your parents, in-laws and bridal party never touch a vendor invoice or a venue schedule." },
      { title: "Destination Logistics, Solved", copy: "Charter flights, guest hospitality, visa support, in-room amenities, transport — handled by named team members." },
      { title: "Privacy Protocols", copy: "Phone, drone and press protocols enforced on every property. Released photography only by permission." },
    ],
    types: [
      { title: "Traditional South Indian Weddings", copy: "Brahmin, Chettiar, Iyengar, Nair, Reddy and Lingayat rituals coordinated with named priests and choreographed muhurtam timing." },
      { title: "North Indian Weddings", copy: "Multi-day Punjabi, Marwari, Sindhi and Gujarati celebrations — sangeet, mehendi, haldi, baraat, pheras and reception." },
      { title: "Luxury Weddings", copy: "Editorial-grade design, named chefs, couture coordination, international entertainment and bespoke gifting." },
      { title: "Destination Weddings in India", copy: "As destination wedding planner partners with palaces, backwater resorts, beach properties and heritage forts across India." },
      { title: "International Destination Weddings", copy: "Sri Lanka, Maldives, Bali, Phuket, Dubai, Abu Dhabi and Mediterranean destinations — full local-permit and crew mobilisation." },
      { title: "Reception Events", copy: "Standalone reception evenings for 200–2,000 guests with full hospitality, design and entertainment." },
      { title: "Wedding Coordination", copy: "Day-of and weekend-of coordination for couples who have planned themselves but want professional show control." },
      { title: "Pre-Wedding Functions", copy: "Engagement, mehendi, sangeet, cocktail and welcome dinners — each given its own design language and run-of-show." },
    ],
    faqs: [
      {
        q: "What does a luxury wedding planner actually do?",
        a: "A luxury wedding planner owns the entire arc of your wedding — concept, design, venue selection, decor, ritual coordination, photography, hospitality, transport, gifting, guest experience and finance — so the family never has to coordinate vendors themselves. ABART works by retainer with a single senior producer, a dedicated on-ground crew and a small finance team that issues itemised costing and reconciles every invoice.",
      },
      {
        q: "How early should we engage a wedding event management company?",
        a: "For a flagship wedding we recommend engaging 9–12 months ahead — that timeline lets us lock the best venue dates, photographers, designers and priests, and gives the family room to enjoy the planning. For destination wedding planner engagements we recommend 12–14 months. Shorter timelines are possible and we have delivered full weddings in 8–10 weeks; the trade-off is choice of venue and key vendors.",
      },
      {
        q: "Are you a wedding management company in Chennai only, or do you work elsewhere?",
        a: "ABART operates as a wedding management company in Chennai with a permanent local team, and equally as a wedding management company in Bangalore. We routinely produce weddings in Mumbai, Delhi, Hyderabad, Coimbatore and Kochi, and as destination wedding planner partners across India and abroad.",
      },
      {
        q: "How much does a luxury wedding cost?",
        a: "A flagship luxury wedding in India typically falls between ₹1.5 crore and ₹15 crore depending on guest count, number of functions, venue type and design ambition. Destination wedding weeks abroad start higher. ABART issues a transparent itemised budget at sign-off and reconciles vendor invoices in writing after the event.",
      },
      {
        q: "Do you handle smaller, intimate weddings?",
        a: "Yes. We produce intimate weddings of 40–150 guests with the same senior producer, vendor quality and discretion as flagship weddings. Many of our most repeated families ask for very private ceremonies followed by larger receptions.",
      },
      {
        q: "How do you protect family privacy during a wedding?",
        a: "Standard protocols include phone and drone restrictions, vetted photography teams under NDA, controlled guest entry, dedicated security and a release process for any photo or video that leaves the property. Wedding event management for high-profile families is run with the same protocols a private bank applies to its clients.",
      },
    ],
    gallery: [
      { img: sSocial, caption: "Reception · Five-star ballroom · Chennai" },
      { img: p5, caption: "Destination wedding · Backwater estate · Kerala" },
      { img: p6, caption: "Sangeet night · Editorial design" },
      { img: p2, caption: "Traditional muhurtam · South Indian wedding" },
      { img: p3, caption: "Court wedding & private dinner · Bangalore" },
      { img: p1, caption: "Welcome dinner · Heritage palace" },
    ],
    related: [
      { slug: "anniversary-events", title: "Anniversary Events", blurb: "Wedding anniversaries, silver and golden jubilees curated as legacy moments." },
      { slug: "birthday-events", title: "Birthday Events", blurb: "Milestone birthdays for children and adults with the same wedding-grade craft." },
      { slug: "theme-party", title: "Theme Parties", blurb: "Editorial theme parties for engagements, sangeets and family milestones." },
    ],
    locationIntro:
      "ABART is a wedding event management company across India with permanent crews in the South and pre-vetted destination partners nationwide.",
  },

  /* 3 ────────────────────────────────────────────────────── */
  "birthday-events": {
    slug: "birthday-events",
    eyebrow: "03 · Birthday Event Management",
    h1: "Birthday Event Planner",
    h1Accent: "for once-in-a-lifetime moments.",
    metaTitle: "Birthday Party Organizers & Birthday Event Planner in India — ABART",
    metaDescription:
      "Birthday party organizers and birthday event planner across India. Kids birthday event management, milestone birthdays, themed decor and full hospitality.",
    keywords: [
      "birthday party organizers",
      "birthday event planner",
      "kids birthday event management",
      "birthday decoration services",
    ],
    heroImage: sCreative,
    intro:
      "A first birthday, a sixteenth, a thirtieth, a sixtieth — every milestone deserves a producer, not a checklist. ABART is a birthday event planner that treats family milestones with the same craft as a flagship wedding.",
    overview: [
      "ABART Enterprises is a birthday event planner with two decades of practice producing milestone birthdays across India. We work as birthday party organizers for first birthdays, children's themed parties, sweet sixteens, twenty-firsts, thirtieth and fortieth milestones, fiftieth and sixtieth landmark celebrations, and intimate eightieth and ninetieth gatherings.",
      "Kids birthday event management is its own discipline. Themed worlds, age-appropriate entertainment, food children actually eat, parent-friendly seating and discreet safety supervision are all engineered in. We have produced themed kids' birthdays for children of Fortune 500 founders, film personalities and listed-family principals — under privacy protocols that protect the family.",
      "For adult milestone birthdays we work the way a private wedding planner does — one senior producer, vetted vendors, editorial design, controlled photography, full hospitality. Birthday decoration services from ABART are designed and built in-house, never franchised to a balloon vendor. The output is always closer to a fashion editorial than a banquet hall package.",
      "We deliver birthday events across Chennai, Bangalore, Coimbatore, Hyderabad, Mumbai, Pune, Delhi and Kochi, with destination options at our preferred resort partners in Goa, Kerala and Rajasthan for families who want to fly guests in for a long weekend.",
    ],
    benefitsTitle: "Why families repeat-book ABART for birthdays",
    benefits: [
      { title: "Single Producer, Full Custody", copy: "One senior planner owns concept, design, hospitality and on-ground execution — your only point of contact." },
      { title: "In-House Decor & Theming", copy: "Sets, props, florals, lighting and signage designed and built by our studio — never franchised." },
      { title: "Kid-Safe Production", copy: "Soft-edge construction, vetted entertainers under NDA, dedicated child supervisors and on-site medical for kids' parties." },
      { title: "Editorial Photography", copy: "A vetted lifestyle photographer and videographer included as standard — privacy-protected delivery." },
      { title: "Parent-Friendly Hospitality", copy: "A second design layer for adults — bar, lounge, cuisine and music — running parallel to the child experience." },
      { title: "Confidentiality By Default", copy: "NDAs with every vendor, no social posting from crew, family-only release of photography." },
    ],
    types: [
      { title: "First Birthday Celebrations", copy: "Intimate ceremonies with ritual coordination, themed photography, family hospitality and curated gifting." },
      { title: "Themed Kids' Birthdays", copy: "Full-world design — jungle, space, princess, sports, anime, science — with vetted entertainers and craft stations." },
      { title: "Sweet Sixteens & Twenty-Firsts", copy: "Editorial party design with DJ, performance acts, signature cocktails and lifestyle photography." },
      { title: "Milestone Adult Birthdays", copy: "30th, 40th, 50th, 60th — formal dinners, themed parties and surprise productions, often combined with travel." },
      { title: "Family Gatherings", copy: "Multi-generational birthday weekends with welcome dinners, the main party and a Sunday brunch sequence." },
      { title: "Destination Birthday Weekends", copy: "Full hospitality at private villas and resorts — Goa, Coorg, Munnar, Udaipur and abroad." },
      { title: "Surprise Productions", copy: "Logistically complex surprise reveals — venue, transport, guest list and timing all coordinated invisibly." },
      { title: "Decoration-Only Services", copy: "Birthday decoration services for families with their own venue, F&B and entertainment — design, install and dismantle handled in full." },
    ],
    faqs: [
      {
        q: "What does a birthday event planner do that a decorator does not?",
        a: "A birthday event planner owns the entire experience — design, venue, hospitality, F&B, entertainment, photography, gifting, guest logistics and on-ground execution — not just the look of the room. A decorator delivers props; a planner delivers a milestone. ABART operates as a planner, with decor as one of many in-house disciplines.",
      },
      {
        q: "How early should we book birthday party organizers?",
        a: "For a themed kids' birthday, 4–6 weeks is comfortable. For a milestone adult birthday or destination weekend, 8–12 weeks lets us secure venues, talent and the best dates. We have produced full birthday events in two weeks where needed.",
      },
      {
        q: "Do you offer kids birthday event management with safety supervision?",
        a: "Yes. Every kids' party is staffed with dedicated child supervisors trained in basic first aid, soft-edge set construction, vetted entertainers under NDA and on-call medical support. Vendor staff working with children sign safeguarding protocols.",
      },
      {
        q: "Can you handle birthday decoration services only?",
        a: "Yes. If a family has their own venue, caterer and entertainment plan, we will deliver design, fabrication, installation and dismantle as a standalone scope — with the same in-house decor team that builds for our flagship weddings.",
      },
      {
        q: "How much does a milestone birthday cost?",
        a: "Themed kids' birthdays typically range from ₹2–10 lakh; milestone adult birthdays in a metro from ₹5–30 lakh; destination birthday weekends from ₹20 lakh upward depending on guest count and property. Itemised budgets are issued before sign-off.",
      },
      {
        q: "Do you protect family privacy at private birthday events?",
        a: "Yes — vendor NDAs, no crew posting, controlled photography and family-only release. Most of our birthday work is for families who specifically value discretion.",
      },
    ],
    gallery: [
      { img: sCreative, caption: "Themed kids' birthday · Chennai" },
      { img: p6, caption: "Milestone 50th · Private residence" },
      { img: p5, caption: "Sweet Sixteen · Editorial party" },
      { img: p2, caption: "First birthday · Family ritual" },
      { img: p3, caption: "Destination 40th · Backwater villa" },
      { img: p1, caption: "Adult milestone dinner · Bangalore" },
    ],
    related: [
      { slug: "anniversary-events", title: "Anniversary Events", blurb: "Wedding anniversaries and family milestones with the same craft." },
      { slug: "theme-party", title: "Theme Parties", blurb: "Editorial theme parties for any occasion." },
      { slug: "wedding-management", title: "Wedding Management", blurb: "Full wedding planning by the same senior producers." },
    ],
    locationIntro:
      "Birthday event planning across India — metropolitan cities and destination weekends supported equally.",
  },

  /* 4 ────────────────────────────────────────────────────── */
  "anniversary-events": {
    slug: "anniversary-events",
    eyebrow: "04 · Anniversary Event Management",
    h1: "Wedding Anniversary Planning",
    h1Accent: "for legacy moments.",
    metaTitle: "Anniversary Event Organizers — Silver, Golden & Wedding Anniversaries — ABART",
    metaDescription:
      "Anniversary event organizers across India. Wedding anniversary planning, silver jubilee celebrations and golden jubilee event management — curated as legacy moments.",
    keywords: [
      "anniversary event organizers",
      "wedding anniversary planning",
      "silver jubilee celebration",
      "golden jubilee event management",
    ],
    heroImage: sSocial,
    intro:
      "Twenty-five years of marriage, fifty years of business, seventy-five years of a family name — an anniversary is a quiet kind of achievement that deserves a loud kind of evening. ABART produces anniversary events as legacy moments.",
    overview: [
      "ABART Enterprises is an anniversary event organizer for both family and institutional milestones — wedding anniversaries, silver and golden jubilees, founder's-day celebrations and corporate platinum anniversaries. Our practice covers everything from intimate twenty-fifth anniversaries for forty guests to thousand-pax fiftieth anniversary galas for listed family enterprises.",
      "Wedding anniversary planning at ABART is treated as a curated retrospective. We work with the couple's children or grandchildren to design an evening that genuinely honours the relationship — through narrative, photography, music, ritual and the right room. Surprise productions, renewal-of-vows ceremonies and intimate family dinners are all part of the practice.",
      "Silver jubilee celebrations and golden jubilee event management for businesses, schools, hospitals and family trusts are produced as cultural events — heritage exhibitions, founder tributes, archival film, alumni outreach and a flagship evening with talent and hospitality at scale. We have produced golden jubilee galas for educational institutions, listed manufacturing groups and family conglomerates across India.",
      "Anniversary events are delivered across Chennai, Bangalore, Coimbatore, Hyderabad, Mumbai, Pune, Delhi and Kochi, with destination weekends at our preferred heritage and resort partners for families that want to gather guests over three days.",
    ],
    benefitsTitle: "How ABART approaches anniversaries",
    benefits: [
      { title: "Narrative-Led Design", copy: "Every anniversary starts with a story — the relationship, the institution, the journey — that shapes design, scripting and music." },
      { title: "Curated Photography Archive", copy: "Family photo, archival film and printed retrospective handled in-house with full digital archive delivered after." },
      { title: "Multi-Generational Hospitality", copy: "Seating, menu, entertainment and accessibility designed around the actual guest list, not a venue template." },
      { title: "Discreet Surprise Production", copy: "Genuinely surprise productions — guest mobilisation, travel and reveals coordinated invisibly." },
      { title: "Renewal & Ritual Coordination", copy: "Renewal of vows, family blessings and faith-led rituals coordinated with the right priests and protocols." },
      { title: "Foundation & Legacy Linkage", copy: "Anniversaries paired with family-foundation announcements, philanthropic moments or institutional milestones, when desired." },
    ],
    types: [
      { title: "Wedding Anniversary Dinners", copy: "Intimate dinners for 30–80 guests with narrative design, photography retrospectives and curated menus." },
      { title: "Silver Jubilee Celebrations", copy: "Twenty-fifth anniversaries for families and institutions — full evening production with talent and design." },
      { title: "Golden Jubilee Event Management", copy: "Fiftieth anniversary galas for businesses, schools, hospitals and trusts — heritage exhibitions and flagship evenings." },
      { title: "Renewal of Vows", copy: "Couples re-affirming the marriage in front of family — coordinated with the right priest, venue and reception sequence." },
      { title: "Surprise Anniversary Productions", copy: "Children planning a surprise for parents — guest mobilisation, travel and reveal all coordinated invisibly." },
      { title: "Corporate Founder's Day", copy: "Annual founder's-day and incorporation-day celebrations for family businesses and listed enterprises." },
      { title: "Institutional Anniversaries", copy: "Schools, hospitals, hotels and clubs celebrating their own milestones with alumni and heritage programming." },
      { title: "Destination Anniversary Weekends", copy: "Three-day weekends at heritage and resort properties for extended family gatherings." },
    ],
    faqs: [
      {
        q: "What is an anniversary event organizer responsible for?",
        a: "An anniversary event organizer owns the full evening — concept, design, narrative scripting, venue, hospitality, photography, entertainment, guest logistics and on-ground execution. ABART works to a single senior producer model and treats anniversaries as legacy moments rather than templated events.",
      },
      {
        q: "How does wedding anniversary planning differ from wedding planning?",
        a: "Wedding anniversary planning is fundamentally retrospective — it honours decades of a relationship through narrative, archival photography, music and ritual. Wedding planning is forward-looking. The producer skillset is similar; the design language and pacing are different. ABART treats anniversaries as fully bespoke productions, not scaled-down weddings.",
      },
      {
        q: "Do you handle silver jubilee celebrations for institutions?",
        a: "Yes. Silver jubilee celebrations for schools, hospitals, family businesses and listed enterprises are a major part of our practice — heritage exhibitions, alumni outreach, archival films and flagship galas with talent and hospitality at scale.",
      },
      {
        q: "What does golden jubilee event management typically cover?",
        a: "Golden jubilee event management at ABART covers narrative design, archival research, exhibition build, photography and film production, a flagship evening event, and commemorative print and gifting. Many golden jubilee engagements run for 9–12 months and include staff and stakeholder programming through the year.",
      },
      {
        q: "Can you coordinate a surprise anniversary for parents?",
        a: "Yes — and we do, regularly. Surprise anniversary planning at ABART includes invisible guest mobilisation, travel and accommodation, controlled venue access, vendor NDAs and a rehearsed reveal sequence so the surprise actually lands.",
      },
      {
        q: "How much does a milestone anniversary cost?",
        a: "Intimate anniversary dinners typically range from ₹5–25 lakh; silver jubilee celebrations from ₹20 lakh to ₹2 crore; golden jubilee galas from ₹50 lakh to ₹5 crore depending on scale and ambition. Transparent itemised costing is issued at sign-off.",
      },
    ],
    gallery: [
      { img: sSocial, caption: "Silver Jubilee · Family business · Chennai" },
      { img: p5, caption: "Wedding anniversary dinner · Backwaters" },
      { img: p6, caption: "Golden Jubilee Gala · Listed group" },
      { img: p2, caption: "Renewal of vows · Intimate ceremony" },
      { img: p3, caption: "Institutional anniversary · Bangalore" },
      { img: p1, caption: "Founder's Day · Industrial group" },
    ],
    related: [
      { slug: "wedding-management", title: "Wedding Management", blurb: "Full wedding planning by the same senior producers." },
      { slug: "corporate-events", title: "Corporate Events", blurb: "Founder's days and corporate anniversaries at scale." },
      { slug: "cultural-events", title: "Cultural Events", blurb: "Heritage exhibitions and institutional programming." },
    ],
    locationIntro:
      "Anniversary event management for families and institutions across India.",
  },

  /* 5 ────────────────────────────────────────────────────── */
  "product-launch": {
    slug: "product-launch",
    eyebrow: "05 · Product Launch Event Management",
    h1: "Product Launch Event Company",
    h1Accent: "for launches that move markets.",
    metaTitle: "Product Launch Event Company & Brand Launch Event Management — ABART India",
    metaDescription:
      "Product launch event company for automotive, technology, FMCG and pharma launches. Brand launch event management and corporate launch event services across India.",
    keywords: [
      "product launch event company",
      "product launch organizers",
      "brand launch event management",
      "corporate launch event services",
    ],
    heroImage: sCorp,
    intro:
      "A launch is a single moment that has to do three things at once — tell the story, prove the product and move the market. ABART produces product launches as cinematic interventions, not press events.",
    overview: [
      "ABART Enterprises is a product launch event company that has produced flagship launches for automotive, technology, FMCG, pharmaceutical and consumer-electronics brands across India. Since 2001 we have delivered over 320 product and brand launches — from intimate dealer-and-press previews of fifty people to stadium-scale consumer launches with celebrity talent.",
      "Our work as product launch organizers begins with the launch architecture: who needs to see what, in what order, and what should they feel and do next? Press, dealer, channel, employee and consumer audiences all need different things; great launches sequence them deliberately rather than collapsing them into a single event.",
      "Brand launch event management at ABART covers concept and creative, stage and reveal mechanics, AV and broadcast engineering, press logistics, talent management, dealer hospitality, digital amplification, on-ground PR liaison and content capture for paid and earned channels. The output is engineered for the recap film and the headline, not only for the people in the room.",
      "Corporate launch event services from ABART are delivered across Chennai, Bangalore, Mumbai, Delhi, Hyderabad, Pune, Coimbatore and Kochi, with multi-city rollouts coordinated under one production lead. For Tier-2 and Tier-3 launches — model city pilots, regional press tours, dealer previews — we mobilise from the nearest hub with the same standards.",
    ],
    benefitsTitle: "What ABART brings to a launch",
    benefits: [
      { title: "Cinematic Reveal Mechanics", copy: "Engineered reveals — kinetic stages, projection mapping, audio choreography — built to land the brand frame, not show off the tech." },
      { title: "Press, Dealer & Consumer Sequencing", copy: "Multi-audience launches sequenced over a day or a week so each audience gets the right format." },
      { title: "Embargoed Broadcast Capability", copy: "Time-locked broadcast streams for global launches with disclosure-controlled production." },
      { title: "Content-First Production", copy: "Every launch is shot, edited and packaged for owned, earned and paid channels — content treated as primary deliverable." },
      { title: "Dealer & Channel Hospitality", copy: "Dedicated dealer journeys with hospitality, test-drive logistics and gifting designed in." },
      { title: "Regulated-Industry Experience", copy: "Pharma, BFSI and listed-company launches produced under MR/DPCO/SEBI-aware protocols and legal review." },
    ],
    types: [
      { title: "Automotive Launches", copy: "Vehicle reveals for press, dealer and consumer audiences — kinetic stages, test-drive logistics and pan-India dealer roll-outs." },
      { title: "Technology & SaaS Launches", copy: "Keynote-format launches with on-stage demos, broadcast streams, customer panels and analyst briefings." },
      { title: "FMCG & Consumer Goods Launches", copy: "Trade-and-consumer launches with sampling, retail activation linkage and influencer programming." },
      { title: "Pharmaceutical Launches", copy: "Clinician-facing launches under MR-compliant protocols with KOL management and CME-linked formats." },
      { title: "Consumer Electronics Launches", copy: "Editorial press previews, retail launch waves and influencer hands-on events." },
      { title: "Real Estate Launches", copy: "Project unveils, model-villa previews and broker conclaves for residential and commercial projects." },
      { title: "Brand Identity Launches", copy: "Rebrand reveals — corporate identity, logo, positioning — for internal and external audiences." },
      { title: "Multi-City Roadshows", copy: "National launch sequences across 6–14 cities, with a single command desk and identical stage design." },
    ],
    faqs: [
      {
        q: "What does a product launch event company actually deliver?",
        a: "A product launch event company delivers the entire architecture of a launch — concept, audience sequencing, venue and stage, reveal mechanics, AV and broadcast, talent and KOL management, press and dealer hospitality, content capture and post-launch amplification. ABART takes accountability from the launch strategy briefing through to the recap film and post-launch debrief.",
      },
      {
        q: "How early should we engage product launch organizers?",
        a: "For a flagship launch we recommend 10–14 weeks; for a multi-city rollout, 14–20 weeks. That timeline lets us lock venues, talent, broadcast inventory and dealer logistics at fair prices and run a full rehearsal. Tighter launches are possible — we have produced press-and-dealer launches in three weeks.",
      },
      {
        q: "How is brand launch event management different from product launch?",
        a: "Brand launch event management focuses on identity, positioning and story — typically targeting internal audiences, channel partners and earned media — while product launches focus on a specific product, its features and the commercial reaction. Stage mechanics differ accordingly. ABART produces both, often together when a brand and flagship product are reset at the same time.",
      },
      {
        q: "Can you handle pan-India multi-city rollouts?",
        a: "Yes. Multi-city launches up to 14 simultaneous and sequential cities have been delivered under a single command desk — same stage design, same run-of-show, same dealer experience in each city. Our largest comparable rollout was a 12-city automotive sub-brand launch over five weeks.",
      },
      {
        q: "Do you provide corporate launch event services with broadcast?",
        a: "Yes. Broadcast-grade keynote production, embargoed live streams, multi-camera capture and post-launch content packaging are all in-house capabilities. Streams are time-locked and disclosure-controlled where regulatory frameworks require.",
      },
      {
        q: "How much does a flagship product launch cost in India?",
        a: "Indicative ranges: a press-and-dealer launch in one city, ₹40 lakh to ₹2 crore; a flagship consumer launch with talent and full broadcast, ₹2–8 crore; a national multi-city automotive launch, ₹5–25 crore. ABART issues an itemised budget at sign-off and reconciles vendor invoices in writing after the launch.",
      },
    ],
    gallery: [
      { img: p4, caption: "Automotive launch · Auto Expo · Delhi" },
      { img: p1, caption: "Tech keynote · Bangalore" },
      { img: hero, caption: "FMCG launch · National rollout" },
      { img: p3, caption: "Pharma launch · KOL conclave · Hyderabad" },
      { img: p6, caption: "Real-estate launch · Chennai" },
      { img: p2, caption: "Brand identity reveal · Listed enterprise" },
    ],
    related: [
      { slug: "corporate-events", title: "Corporate Events", blurb: "Conferences, dealer meets, annual summits — pan-India." },
      { slug: "brand-activation", title: "Brand Activation", blurb: "On-ground experiential marketing and retail activation." },
      { slug: "exhibition-management", title: "Exhibitions & Trade Shows", blurb: "Pavilion design and on-floor execution." },
    ],
    locationIntro:
      "Product launches across India — single-city flagships and national multi-city rollouts.",
  },

  /* 6 ────────────────────────────────────────────────────── */
  "exhibition-management": {
    slug: "exhibition-management",
    eyebrow: "06 · Exhibition Management Services",
    h1: "Exhibition Organizers",
    h1Accent: "for B2B audiences across India.",
    metaTitle: "Exhibition Organizers & B2B Exhibition Management Company — ABART India",
    metaDescription:
      "Exhibition organizers and exhibition event company for B2B audiences across India. Pavilion design, exhibitor-side execution and full trade show management.",
    keywords: [
      "exhibition organizers",
      "trade show management",
      "exhibition event company",
      "b2b exhibition management",
    ],
    heroImage: sBrand,
    intro:
      "An exhibition pavilion is a product — engineered, manufactured, deployed and measured. ABART builds and runs exhibition presences for India's most demanding B2B brands.",
    overview: [
      "ABART Enterprises is an exhibition event company with two decades of practice in B2B exhibition management across India and abroad. We work as exhibition organizers for industry bodies running their own shows, and as exhibitor-side specialists for brands that need their pavilion to perform on the floor.",
      "Trade show management at ABART covers strategy, pavilion design, fabrication, deployment, on-floor staffing, lead capture, hospitality, demo orchestration, on-stand AV, content production and post-show analytics. Our pavilions are designed first and foremost as conversion environments — every architectural decision answers a footfall, dwell or qualified-lead question.",
      "B2B exhibition management for sectors like automotive, manufacturing, IT, pharmaceutical, defence, real estate and renewable energy demands different things — regulatory awareness, security protocols, dealer hospitality, KOL management. ABART has produced exhibitor pavilions and visitor experiences at Auto Expo, India Mobile Congress, IDEX, Pharmac India, Acetech, Defexpo, Renewable Energy India Expo and equivalent global shows.",
      "Pavilions and exhibition experiences have been delivered for ABART clients across Chennai (Chennai Trade Centre), Bangalore (Bangalore International Exhibition Centre), Hyderabad (HITEX), Mumbai (Bombay Convention & Exhibition Centre, Jio World), Delhi NCR (Pragati Maidan, Bharat Mandapam, Yashobhoomi, India Expo Centre Greater Noida), Pune, Coimbatore (CODISSIA) and Kochi.",
    ],
    benefitsTitle: "What ABART brings to your pavilion",
    benefits: [
      { title: "Pavilion Engineered for Conversion", copy: "Footfall, dwell and qualified-lead numbers modelled at design stage and tracked live during the show." },
      { title: "In-House Fabrication & Deployment", copy: "Owned fabrication facility, owned trucking network and trained installation crews across India." },
      { title: "On-Stand AV & Content", copy: "Interactive demos, kinetic walls, projection mapping, AR/VR experiences — designed and produced in-house." },
      { title: "Lead Capture & CRM Integration", copy: "Tablet-based lead capture, qualification scripts and direct CRM push for next-day sales follow-up." },
      { title: "Dealer & Buyer Hospitality", copy: "Private meeting rooms, hosted-buyer programmes, F&B and dedicated relationship managers on stand." },
      { title: "Post-Show Analytics", copy: "Footfall heatmaps, dwell analytics, lead-quality reports and ROI summary delivered within seven working days." },
    ],
    types: [
      { title: "Auto Expo & Mobility Shows", copy: "Full vehicle reveals, multi-level pavilions, dealer hospitality and press hosting." },
      { title: "IT & Telecom Exhibitions", copy: "Interactive product walls, live demo theatres and analyst briefing rooms at India Mobile Congress and similar shows." },
      { title: "Pharma & Healthcare Expos", copy: "Clinician-facing pavilions with MR-compliant content, KOL hosting and CME-linked sessions." },
      { title: "Manufacturing & Industrial Shows", copy: "Heavy-machinery deployment with permits, safety planning and live demonstration sequences." },
      { title: "Defence & Aerospace Exhibitions", copy: "Security-cleared pavilions for DefExpo, Aero India and equivalent shows." },
      { title: "Real Estate & Lifestyle Expos", copy: "Walkthrough environments, VR project tours and on-stand booking infrastructure." },
      { title: "Renewable & Sustainability Expos", copy: "Pavilions for India Energy Week, RE+India and equivalent platforms — content-led design." },
      { title: "Custom B2B Pop-Ups", copy: "Off-show exhibition experiences — partner days, customer experience centres, mobile showrooms." },
    ],
    faqs: [
      {
        q: "What does an exhibition event company do beyond stand fabrication?",
        a: "An exhibition event company owns the pavilion as a business asset — strategy, design, fabrication, deployment, staffing, lead capture, hospitality, post-show analytics and content. Fabricators only build walls. ABART operates at the strategy-to-analytics level and partners with in-house fabrication.",
      },
      {
        q: "How early should we engage exhibition organizers for a flagship show?",
        a: "For a major industry show like Auto Expo or India Mobile Congress, we recommend 14–20 weeks. That timeline lets us lock space, design and approve the pavilion, fabricate, deploy and rehearse demos. Tighter timelines are possible for smaller shows.",
      },
      {
        q: "Do you handle B2B exhibition management for regulated industries?",
        a: "Yes — pharma, BFSI, defence and listed-company exhibitions are produced under regulated protocols with appropriate legal review, content approval and security-clearance support.",
      },
      {
        q: "Can you act as the official organizer of an industry exhibition?",
        a: "Yes. Beyond exhibitor-side work, ABART acts as official trade show management partner for industry bodies and associations — venue contracting, exhibitor sales, sponsorship management, visitor experience, hospitality and on-ground operations.",
      },
      {
        q: "What scale of pavilion can you build?",
        a: "From 9-square-metre shell schemes through to 2,000-plus-square-metre multi-storey pavilions. Our largest comparable build was a 3,200 sqm automotive pavilion with a kinetic vehicle stage at Auto Expo.",
      },
      {
        q: "How is success measured on an exhibition pavilion?",
        a: "We baseline footfall, dwell time, qualified-lead count, lead-to-deal velocity and content reach. Heatmaps and lead-quality scoring are delivered within seven working days of show close, alongside a candid debrief.",
      },
    ],
    gallery: [
      { img: sBrand, caption: "Automotive pavilion · Auto Expo" },
      { img: p4, caption: "Tech pavilion · India Mobile Congress" },
      { img: p1, caption: "Pharma KOL pavilion · Hyderabad" },
      { img: p2, caption: "Manufacturing demo zone · BIEC Bangalore" },
      { img: p3, caption: "Real-estate walkthrough · Chennai Trade Centre" },
      { img: p6, caption: "Defence pavilion · DefExpo" },
    ],
    related: [
      { slug: "trade-show-management", title: "Trade Shows", blurb: "Trade fair management and industrial exhibitions." },
      { slug: "product-launch", title: "Product Launches", blurb: "Reveals and launches that move the market." },
      { slug: "brand-activation", title: "Brand Activation", blurb: "On-ground experiential marketing and retail." },
    ],
    locationIntro:
      "Exhibition pavilions and trade show management across every primary venue in India.",
  },

  /* 7 ────────────────────────────────────────────────────── */
  "trade-show-management": {
    slug: "trade-show-management",
    eyebrow: "07 · Trade Show Event Management",
    h1: "Trade Show Organizers",
    h1Accent: "and trade fair management.",
    metaTitle: "Trade Show Organizers & Industrial Exhibition Management Company — ABART India",
    metaDescription:
      "Trade show organizers and trade fair management company. Industrial exhibition management for manufacturing, automotive, defence and B2B sectors across India.",
    keywords: [
      "trade show organizers",
      "trade fair management company",
      "industrial exhibition management",
    ],
    heroImage: sBrand,
    intro:
      "Industrial trade shows reward two things — discipline and craft. ABART runs both ends of the floor: official trade fair management for industry bodies, and exhibitor-side execution for India's most serious B2B brands.",
    overview: [
      "ABART Enterprises is a trade fair management company and trade show organizer with two decades of experience across India. We run both sides of the floor — as official trade show organizers for industry bodies and associations, and as exhibitor-side specialists for brands competing for share of voice in their category.",
      "Industrial exhibition management at ABART covers venue contracting, hall design, exhibitor sales and onboarding, visitor experience design, hosted-buyer programmes, conference programming, hospitality, security, signage, way-finding, on-ground operations and post-show analytics. The trade-show-organizer view of the floor is fundamentally operational, and ABART brings the same logistical discipline an airline brings to a hub.",
      "Exhibitor-side work for trade fairs covers strategy, pavilion design, fabrication, on-floor staffing, demo orchestration, lead capture, hospitality and post-show measurement. Our largest comparable engagement combined official trade show management for an industry association with exhibitor-side pavilions for three of the show's anchor sponsors — without any conflict of interest, because each engagement is contractually firewalled.",
      "Trade shows are delivered across Chennai (Chennai Trade Centre), Bangalore (Bangalore International Exhibition Centre), Coimbatore (CODISSIA), Hyderabad (HITEX), Mumbai (BCEC, Jio World), Delhi NCR (Pragati Maidan, Bharat Mandapam, Yashobhoomi, India Expo Centre Greater Noida), Pune and Kochi.",
    ],
    benefitsTitle: "Why associations and exhibitors trust ABART",
    benefits: [
      { title: "Two-Sided Floor Experience", copy: "We have run both the organizer side and the exhibitor side at the same show — rare in the industry." },
      { title: "Venue & Hall Mastery", copy: "Long-standing relationships with every primary trade venue in India — pre-negotiated rates and floor-plan literacy." },
      { title: "Hosted-Buyer Programmes", copy: "End-to-end hosted-buyer management — travel, hospitality, meeting scheduling and conversion tracking." },
      { title: "On-Floor Operations Discipline", copy: "Trained operations crews, walkie protocols, redundancy plans and incident command — airline-grade discipline." },
      { title: "Sponsorship & Exhibitor Sales", copy: "Optional sponsorship and exhibitor sales support for industry bodies — pricing, packages and category management." },
      { title: "Post-Show Reporting", copy: "Footfall analytics, exhibitor satisfaction, sponsor ROI and visitor NPS in a single board-ready report." },
    ],
    types: [
      { title: "Manufacturing & Engineering Trade Fairs", copy: "Heavy-machinery deployment, live demonstrations, plant-buyer hosting." },
      { title: "Automotive Trade Shows", copy: "Dealer-and-press programming layered into industry trade fairs." },
      { title: "IT, Telecom & Electronics Shows", copy: "Demo theatres, hackathons and analyst briefing rooms layered onto the floor." },
      { title: "Pharmaceutical & Healthcare Trade Fairs", copy: "Clinician hosting, CME-linked programming and MR-compliant content." },
      { title: "Defence & Aerospace Exhibitions", copy: "Security-cleared production, KOL hosting and live capability demonstrations." },
      { title: "Textile, Leather & Lifestyle Trade Fairs", copy: "Buyer-seller meet programming and hosted-buyer fly-ins for export-led shows." },
      { title: "Renewable & Sustainability Trade Fairs", copy: "Content-led floors with thought-leadership programming and policy briefings." },
      { title: "Regional Industry Conclaves", copy: "Trade-fair-style conclaves for industry bodies in Tier-2 and Tier-3 cities." },
    ],
    faqs: [
      {
        q: "What does a trade fair management company actually do?",
        a: "A trade fair management company runs the operational backbone of an industry exhibition — venue, hall design, exhibitor onboarding, hosted-buyer programmes, conference programming, hospitality, security and on-ground operations — for the industry body or association that owns the show. ABART has done this for multiple industry bodies across India.",
      },
      {
        q: "How are trade show organizers different from exhibition fabricators?",
        a: "Trade show organizers are accountable for the entire visitor experience — exhibitor mix, programming, footfall, hospitality, satisfaction. Fabricators build walls. ABART works at the trade-show-organizer level, with fabrication as one of many in-house disciplines, and contractually firewalls organizer-side and exhibitor-side engagements at the same show.",
      },
      {
        q: "Do you handle industrial exhibition management for heavy machinery?",
        a: "Yes — manufacturing, engineering, automotive and defence exhibitions involving heavy equipment, live demos and crane deployment have been part of our practice for over a decade. We carry the permits, safety planning and crew training for it.",
      },
      {
        q: "Can you support hosted-buyer programmes for export-led shows?",
        a: "Yes. Hosted-buyer management is a discrete service line — buyer identification, travel, hospitality, meeting scheduling and conversion tracking — usually contracted by export-promotion councils and industry bodies.",
      },
      {
        q: "How early should we engage you to run a flagship trade fair?",
        a: "For an industry-body trade fair we recommend a 9–12 month engagement, with active operations starting 4–5 months out. Tighter timelines are possible for regional and conclave-scale events.",
      },
      {
        q: "How do you measure success on a trade show?",
        a: "Footfall, dwell, exhibitor satisfaction, sponsor ROI, hosted-buyer conversion and visitor NPS — measured live and consolidated in a board-ready report within seven working days of show close.",
      },
    ],
    gallery: [
      { img: p4, caption: "Manufacturing trade fair · BIEC Bangalore" },
      { img: sBrand, caption: "Automotive trade show · National rollout" },
      { img: p1, caption: "Defence exhibition · Security-cleared pavilion" },
      { img: p2, caption: "Pharma trade fair · Hyderabad" },
      { img: p3, caption: "IT & electronics show · Mumbai" },
      { img: p6, caption: "Textile buyer-seller meet · Coimbatore" },
    ],
    related: [
      { slug: "exhibition-management", title: "Exhibitions", blurb: "Exhibitor-side pavilion design and on-floor execution." },
      { slug: "brand-activation", title: "Brand Activation", blurb: "On-ground experiential and retail activation." },
      { slug: "corporate-events", title: "Corporate Events", blurb: "Conferences, dealer meets and annual summits." },
    ],
    locationIntro:
      "Trade fair management and industrial exhibition delivery across every primary trade venue in India.",
  },

  /* 8 ────────────────────────────────────────────────────── */
  "brand-activation": {
    slug: "brand-activation",
    eyebrow: "08 · Brand Activation Services",
    h1: "Brand Activation Agency",
    h1Accent: "for experiential marketing.",
    metaTitle: "Brand Activation Agency & Experiential Marketing Agency — ABART India",
    metaDescription:
      "Brand activation agency and experiential marketing agency across India. Brand promotion company for retail activation, sampling, mall and on-ground campaigns.",
    keywords: [
      "brand activation agency",
      "brand promotion company",
      "experiential marketing agency",
      "retail activation services",
    ],
    heroImage: sBrand,
    intro:
      "On-ground activation is the only marketing that meets the customer face to face. ABART is a brand activation agency that designs and runs that meeting — with the discipline of a retail operation and the imagination of a film set.",
    overview: [
      "ABART Enterprises is a brand activation agency and experiential marketing agency with two decades of practice across India. As a brand promotion company we have run more than 1,800 activations — retail activation, mall promotions, society sampling, college campaigns, transit media, modern-trade in-store, festival activation and roadshow caravans — for FMCG, BFSI, telecom, automotive, lifestyle and consumer-electronics brands.",
      "Retail activation services from ABART are designed as conversion environments first. Footfall, sampling, demonstration, capture and re-marketing flows are engineered in. Our floor staff are recruited, trained, scripted and managed by ABART — not handed off to a temporary-staffing partner — which is why our brands see consistent conversion across cities.",
      "Experiential marketing at ABART means controlled environments that meaningfully change how a customer feels about a brand: travelling brand homes, immersive pop-ups, mall takeovers, festival activations and consumer events that turn product trial into long-term affinity. Content capture is engineered into every activation, so the work lives on owned and earned channels beyond the activation footprint.",
      "Brand activation campaigns are delivered across Chennai, Bangalore, Coimbatore, Hyderabad, Mumbai, Pune, Delhi and Kochi, with Tier-2 and Tier-3 extension on the same scripts, training and reporting standards. National roll-outs over six to twelve weeks are routine.",
    ],
    benefitsTitle: "Why CMOs commission ABART",
    benefits: [
      { title: "Conversion-Engineered Footprints", copy: "Every activation is modelled for footfall, dwell, sampling and capture — not just visual appeal." },
      { title: "ABART-Employed Floor Crew", copy: "Trained, scripted and managed in-house — not handed to a temporary-staffing vendor." },
      { title: "Content as Primary Deliverable", copy: "Every activation is shot and packaged for paid, owned and earned amplification." },
      { title: "Multi-City Standard Operating Discipline", copy: "Identical training, identical scripts, identical reporting across every city in a national roll-out." },
      { title: "Live Campaign Dashboards", copy: "Daily footfall, conversion and content-output dashboards delivered to your team during the campaign." },
      { title: "Compliance & Permit Handling", copy: "Municipal permits, society approvals, mall licensing and police NOCs handled in-house." },
    ],
    types: [
      { title: "Retail & Modern-Trade Activation", copy: "In-store and front-of-store activations with trained promoters, demo units and conversion tracking." },
      { title: "Mall Activation", copy: "Atrium activations, kiosk programmes and travelling mall tours across India's tier-1 and tier-2 mall networks." },
      { title: "Society & Residential Sampling", copy: "Apartment-society and gated-community sampling for FMCG and consumer brands." },
      { title: "College Campus Activation", copy: "Brand programmes inside engineering, management and arts colleges across India." },
      { title: "Festival Activation", copy: "On-ground brand presence at music festivals, marathons, food festivals and cultural events." },
      { title: "Roadshow Caravans", copy: "Travelling brand homes — branded vehicles, set-up-and-strike crews and city-to-city movement." },
      { title: "Transit Media Activation", copy: "Airport, metro and intercity transit activations with controlled environments." },
      { title: "Pop-Up Experience Stores", copy: "Short-run experience stores in high-footfall districts — staffed, stocked and reported in full." },
    ],
    faqs: [
      {
        q: "What does a brand activation agency do?",
        a: "A brand activation agency designs and runs on-ground meetings between a brand and its customer — retail activation, sampling, demonstration, pop-up experiences, festival presence, college and society programmes. ABART takes the campaign from strategy through to live operations, content capture and post-campaign reporting.",
      },
      {
        q: "How is an experiential marketing agency different from an event company?",
        a: "An experiential marketing agency designs ongoing customer-facing campaigns; an event company produces single occasions. ABART operates as both, because the same skills — design, production, hospitality, content — apply. The discipline is different: experiential work runs for weeks or months, with daily operations dashboards.",
      },
      {
        q: "Do you provide retail activation services in modern trade?",
        a: "Yes. Modern-trade activations — in-store demonstrations, front-of-store sampling, branded zones, promoter programmes — are a core capability, including category-management compliance and chain-specific operating standards.",
      },
      {
        q: "Can you act as a brand promotion company across multiple cities?",
        a: "Yes. As a brand promotion company we routinely run 6–14 city activations in a single quarter, with identical training, identical scripts and identical reporting standards across every city. A single command desk consolidates daily performance.",
      },
      {
        q: "How do you measure success on a brand activation?",
        a: "Footfall, sampling rate, conversion to purchase or capture, qualified lead count, content output and cost per qualified lead. Daily dashboards during the campaign; consolidated ROI report within seven working days of campaign close.",
      },
      {
        q: "How much does brand activation cost?",
        a: "Activation costs vary by footprint — a single-city mall activation typically falls between ₹6–25 lakh per fortnight; multi-city activations from ₹30 lakh to ₹3 crore per quarter; national roll-outs from ₹2 crore upwards depending on city count and complexity. Itemised costing is issued at sign-off.",
      },
    ],
    gallery: [
      { img: sBrand, caption: "Mall takeover · Bangalore" },
      { img: p4, caption: "Retail activation · Modern trade · National" },
      { img: p2, caption: "Pop-up experience store · Mumbai" },
      { img: p1, caption: "Festival activation · Music festival" },
      { img: p3, caption: "Society sampling · Chennai" },
      { img: p6, caption: "Roadshow caravan · Multi-city" },
    ],
    related: [
      { slug: "product-launch", title: "Product Launches", blurb: "Cinematic reveals for new product launches." },
      { slug: "exhibition-management", title: "Exhibitions", blurb: "B2B pavilions and on-floor execution." },
      { slug: "entertainment-management", title: "Entertainment", blurb: "Celebrity, music and live entertainment programming." },
    ],
    locationIntro:
      "Brand activation campaigns across India — metropolitan and Tier-2 city footprints supported equally.",
  },

  /* 9 ────────────────────────────────────────────────────── */
  "cultural-events": {
    slug: "cultural-events",
    eyebrow: "09 · Cultural Event Management",
    h1: "Cultural Event Organizers",
    h1Accent: "and cultural program management.",
    metaTitle: "Cultural Event Organizers & College Event Management — ABART India",
    metaDescription:
      "Cultural event organizers and cultural program management across India. College event management and entertainment event organizers for institutions and brands.",
    keywords: [
      "cultural event organizers",
      "cultural program management",
      "college event management",
      "entertainment event organizers",
    ],
    heroImage: sCreative,
    intro:
      "Cultural events are how institutions remember who they are. ABART produces cultural programmes, college fests and arts evenings with the production discipline of a touring company.",
    overview: [
      "ABART Enterprises is a cultural event organizer with two decades of practice across India. We work with educational institutions, cultural societies, corporate foundations, government bodies and arts trusts to produce cultural programmes that are coherent, well-paced and beautifully staged — not bolted together from individual acts.",
      "Cultural program management at ABART begins with a curatorial point of view. What is the institution trying to say? Who is the audience? What artists, formats and traditions belong on this stage? Programmes are designed as a unified arc, then produced to broadcast standards.",
      "College event management is a major part of this practice — flagship college festivals, inter-collegiate cultural meets, alumni reunions, founder's-day evenings and annual cultural weeks. We have produced cultural festivals for engineering, medical, management, arts and law schools across India.",
      "As entertainment event organizers, ABART manages artist booking, technical riders, hospitality, transport, ticketing, accessibility and safety with the same protocols a touring festival applies. Cultural events are delivered across Chennai, Bangalore, Coimbatore, Hyderabad, Mumbai, Pune, Delhi and Kochi.",
    ],
    benefitsTitle: "How ABART approaches culture",
    benefits: [
      { title: "Curatorial First, Production Second", copy: "Programmes designed as a coherent arc — not a calendar of disconnected acts." },
      { title: "Touring-Grade Production", copy: "Stage architecture, AV and lighting engineered to the standards of touring festivals." },
      { title: "Artist & Talent Management", copy: "Technical riders, hospitality, transport and rehearsal time managed end-to-end." },
      { title: "Accessibility & Safety Built In", copy: "Crowd planning, accessibility infrastructure, safety briefings and on-site medical." },
      { title: "Heritage Sensitivity", copy: "Traditional formats produced with respect — guru protocol, ritual sequencing and stage etiquette honoured." },
      { title: "Archive & Documentation", copy: "Each evening filmed, photographed and archived to broadcast standards for institutional use." },
    ],
    types: [
      { title: "College Cultural Festivals", copy: "Flagship inter-collegiate festivals with main-stage, fringe and competitive events across days." },
      { title: "Institutional Cultural Programmes", copy: "Founder's day, annual day and convocation cultural evenings for educational institutions." },
      { title: "Music & Dance Concerts", copy: "Classical, semi-classical and contemporary concerts at heritage and contemporary venues." },
      { title: "Theatre & Performing Arts", copy: "Curated theatre nights, dramatic readings and dance-theatre productions." },
      { title: "Literary & Arts Festivals", copy: "Multi-day literary festivals, arts weekends and curated symposia." },
      { title: "Government & Civic Cultural Events", copy: "State-led cultural evenings, festival programming and civic celebrations." },
      { title: "Corporate Cultural Programmes", copy: "Diwali, Pongal, Onam, Christmas and equivalent corporate cultural evenings — at scale." },
      { title: "Alumni Cultural Reunions", copy: "Alumni evenings combining a curated cultural programme with reunion hospitality." },
    ],
    faqs: [
      {
        q: "What does a cultural event organizer do?",
        a: "A cultural event organizer takes responsibility for the curation, production and delivery of a cultural programme — artist selection, run-of-show, stage and AV, hospitality, ticketing and on-ground operations. ABART works to the same accountability model as a touring festival.",
      },
      {
        q: "Do you handle cultural program management for educational institutions?",
        a: "Yes — college fests, university cultural weeks, founder's day, convocation and annual day cultural programmes are a major part of our practice across India.",
      },
      {
        q: "Are you experienced with college event management for flagship fests?",
        a: "Yes. College event management at ABART covers main-stage celebrity acts, competitive event operations, fringe programming, hospitality, ticketing, safety and crowd management. We have produced flagship college fests with daily footfall of 15,000+.",
      },
      {
        q: "Do you book celebrity artists as entertainment event organizers?",
        a: "Yes. We carry direct artist relationships across Indian and international acts — Bollywood, regional cinema, classical music, contemporary music, EDM, theatre and dance. Booking, riders, hospitality and on-ground management are handled in-house.",
      },
      {
        q: "How is cultural programming priced?",
        a: "Cultural programmes range from ₹8 lakh for an intimate evening with one anchor artist to ₹3 crore-plus for multi-day fests with multiple celebrity acts. Itemised costing is issued at sign-off, with talent fees disclosed in full.",
      },
      {
        q: "Do you handle accessibility and safety for cultural events?",
        a: "Yes — accessibility infrastructure, crowd planning, fire-safety NOCs, security planning and on-site medical are standard inclusions on every production, not optional add-ons.",
      },
    ],
    gallery: [
      { img: sCreative, caption: "College cultural festival · Chennai" },
      { img: p6, caption: "Music concert · Heritage venue" },
      { img: p2, caption: "Classical dance evening · Bangalore" },
      { img: p3, caption: "Theatre night · Curated programme" },
      { img: p1, caption: "Literary festival · Multi-day" },
      { img: p5, caption: "Corporate Diwali · National rollout" },
    ],
    related: [
      { slug: "festival-management", title: "Festival Management", blurb: "Corporate and community festival programming." },
      { slug: "entertainment-management", title: "Entertainment", blurb: "Celebrity and live entertainment production." },
      { slug: "anniversary-events", title: "Anniversary Events", blurb: "Institutional jubilees and cultural milestones." },
    ],
    locationIntro:
      "Cultural events across India — institutional, corporate and civic programming delivered to touring-festival standards.",
  },

  /* 10 ───────────────────────────────────────────────────── */
  "festival-management": {
    slug: "festival-management",
    eyebrow: "10 · Festival Event Management",
    h1: "Festival Event Organizers",
    h1Accent: "for brands and communities.",
    metaTitle: "Festival Event Organizers & Corporate Festival Celebration — ABART India",
    metaDescription:
      "Festival event organizers across India. Corporate festival celebration, festival decoration services and community festival production at scale.",
    keywords: [
      "festival event organizers",
      "corporate festival celebration",
      "festival decoration services",
    ],
    heroImage: sCreative,
    intro:
      "Festivals are how a community marks time. ABART produces festival programmes for corporates and communities with the design taste of a luxury brand and the operational discipline of a touring festival.",
    overview: [
      "ABART Enterprises is a festival event organizer that produces corporate and community festival programmes across India — Diwali, Pongal, Onam, Christmas, Eid, Ganesh Chaturthi, Navratri, Holi, regional new years and curated thematic festivals. We treat festivals as cultural moments first and brand opportunities second, which is why our work feels celebratory rather than promotional.",
      "Corporate festival celebration at ABART means designing the festival around the organisation's people — not around a generic banquet template. For listed conglomerates we have produced national festival rollouts that hit every office on the same week with the same standard of design, food, music and hospitality. For family-run businesses we have produced quieter, more traditional festivals that honour family customs precisely.",
      "Festival decoration services from ABART are designed and built in-house by our studio. Florals, lighting, signage, set pieces and ritual installations are produced as a coherent design system, not a parade of franchised vendors. Every install is briefed for safe deployment and clean dismantle to leave venues exactly as we found them.",
      "Festival programmes are delivered across Chennai, Bangalore, Coimbatore, Hyderabad, Mumbai, Pune, Delhi and Kochi, with simultaneous multi-city rollouts coordinated under a single command desk for organisations that want a unified festival experience.",
    ],
    benefitsTitle: "What ABART festivals feel like",
    benefits: [
      { title: "Cultural Authenticity", copy: "Rituals, food, music and design honoured precisely — never reduced to brand templates." },
      { title: "In-House Design Studio", copy: "Decor, signage and installations designed and fabricated by our own studio — never franchised." },
      { title: "Multi-City Festival Rollouts", copy: "Identical festival experience across every office and city in a corporate group, under one command desk." },
      { title: "Curated Festival Catering", copy: "Regional menus designed with named chefs — not a banquet template." },
      { title: "Family-Inclusive Hospitality", copy: "Programming and food designed for employees, partners and children to attend together." },
      { title: "Safe Install & Clean Dismantle", copy: "Fire-safety compliance, safe scaffolding and a contractual leave-no-trace dismantle on every install." },
    ],
    types: [
      { title: "Diwali Corporate Celebrations", copy: "Office, factory and partner Diwali programmes — design, food, music, gifting and family hospitality." },
      { title: "Pongal & Regional New Year", copy: "Authentic regional festival programming across the South — Pongal, Vishu, Ugadi and Bihu." },
      { title: "Onam Celebrations", copy: "Onam sadya, pookalams, kaikottikali and full traditional programmes for corporates and communities in Kerala and beyond." },
      { title: "Christmas Programmes", copy: "Office, school and community Christmas evenings with curated programming and family hospitality." },
      { title: "Ganesh Chaturthi & Navratri", copy: "Community festival programming with ritual coordination, music, dance and crowd planning at scale." },
      { title: "Holi & Spring Festivals", copy: "Safe, designed Holi festivals for corporates and residential communities — natural colours, music and curated food." },
      { title: "Brand-Led Festival Activation", copy: "Festival sponsorship and brand activation at major community festivals, with content capture engineered in." },
      { title: "Curated Thematic Festivals", copy: "Multi-day food, music, art and film festivals curated end-to-end for institutions and city governments." },
    ],
    faqs: [
      {
        q: "What does a festival event organizer cover?",
        a: "A festival event organizer takes responsibility for the curation, design, production and on-ground operations of the festival — programme design, ritual coordination, decor and installations, F&B, hospitality, entertainment, crowd planning and safety. ABART covers all of this with in-house teams.",
      },
      {
        q: "Can you handle corporate festival celebration across multiple cities?",
        a: "Yes. Multi-city corporate festival celebration is a routine engagement — identical design, F&B and programming standards across every office, coordinated under a single command desk.",
      },
      {
        q: "Do you offer festival decoration services as a standalone scope?",
        a: "Yes. If a client has their own venue, catering and programming and only needs decor and installations, ABART can deliver design, fabrication, installation and dismantle as a discrete scope.",
      },
      {
        q: "How early should we plan a major festival programme?",
        a: "For corporate Diwali rollouts we recommend engagement by August. For Onam, Pongal and other regional festivals, 8–10 weeks ahead. For community festivals like Ganesh Chaturthi and Navratri, 10–14 weeks given the permitting cycle.",
      },
      {
        q: "How much does a corporate festival cost?",
        a: "Single-office festival evenings typically range from ₹4–20 lakh; multi-office national rollouts from ₹40 lakh to ₹3 crore; community-scale festivals can range significantly higher depending on talent and footprint. Itemised costing is issued at sign-off.",
      },
      {
        q: "Do you produce content from festivals for our communications team?",
        a: "Yes. Editorial photography, recap film, social-channel cutdowns and an internal-comms package are standard deliverables, owned by you and delivered within seven working days.",
      },
    ],
    gallery: [
      { img: sCreative, caption: "Corporate Diwali · National rollout" },
      { img: p6, caption: "Onam programme · Kerala" },
      { img: p2, caption: "Christmas evening · Chennai" },
      { img: p3, caption: "Pongal celebration · Coimbatore" },
      { img: p1, caption: "Holi festival · Bangalore" },
      { img: p5, caption: "Ganesh Chaturthi · Community festival" },
    ],
    related: [
      { slug: "cultural-events", title: "Cultural Events", blurb: "Institutional cultural programmes and college fests." },
      { slug: "theme-party", title: "Theme Parties", blurb: "Editorial theme parties for any occasion." },
      { slug: "brand-activation", title: "Brand Activation", blurb: "Festival sponsorship and on-ground activation." },
    ],
    locationIntro:
      "Festival programmes for corporates and communities across India — single-city and national rollouts.",
  },

  /* 11 ───────────────────────────────────────────────────── */
  "theme-party": {
    slug: "theme-party",
    eyebrow: "11 · Theme Party Management",
    h1: "Theme Party Organizers",
    h1Accent: "and editorial theme events.",
    metaTitle: "Theme Party Organizers & Corporate Theme Party Management — ABART India",
    metaDescription:
      "Theme party organizers and theme event management across India. Corporate theme party design and editorial private theme events.",
    keywords: [
      "theme party organizers",
      "theme event management",
      "corporate theme party",
    ],
    heroImage: sCreative,
    intro:
      "A theme is only as good as its production. ABART designs and produces theme parties as editorial worlds — a single design language carried through every detail, with no franchised props in sight.",
    overview: [
      "ABART Enterprises is a theme event management company with two decades of experience producing editorial theme parties for corporates, brands and private families across India. From annual day theme nights for listed conglomerates to one-off birthday and engagement theme parties, every production starts with a single creative direction and a single design language.",
      "As theme party organizers, we design themes as worlds — not as decor templates. A 1920s Gatsby evening, a Marrakech night, a future-noir launch, a fairy-tale childhood party — each is researched, designed and built by our in-house studio, including bespoke sets, signage, soft furnishing, lighting, props and styled F&B. Vendor handovers are deliberately limited so the design language never breaks.",
      "Corporate theme parties at ABART tend to do double duty — internal celebration and external content. Themed annual nights for technology, BFSI, FMCG and automotive clients have been part of our practice for two decades, often combined with awards programming and surprise talent acts.",
      "Theme events are delivered across Chennai, Bangalore, Coimbatore, Hyderabad, Mumbai, Pune, Delhi and Kochi, with destination options at preferred resort partners for clients who want to fly guests in for a weekend.",
    ],
    benefitsTitle: "Why ABART themes do not feel templated",
    benefits: [
      { title: "Single Design Language", copy: "Every detail — from signage to napkins — designed by one studio and approved by one creative lead." },
      { title: "Bespoke Sets & Props", copy: "Sets, props and soft furnishings designed and fabricated in-house, never rented from a generic catalogue." },
      { title: "Styled F&B Integration", copy: "Menu, presentation and bar design treated as part of the theme — not a separate vendor scope." },
      { title: "Curated Music & Lighting", copy: "Sound and lighting designed by named designers as part of the theme world, not after the fact." },
      { title: "Editorial Photography", copy: "Vetted lifestyle photographer included as standard — output usable as brand or family content." },
      { title: "Guest-Experience Choreography", copy: "Arrival, signage, hospitality and surprise reveals choreographed across the evening." },
    ],
    types: [
      { title: "Corporate Annual Theme Nights", copy: "Themed annual evenings for employee bases of 100 to 5,000 — design, programming, talent and hospitality in full." },
      { title: "Brand-Led Theme Launches", copy: "Themed launch evenings that fuse the brand story with an editorial design world." },
      { title: "Private Birthday Theme Parties", copy: "Editorial birthday themes for milestone celebrations — adult and children's." },
      { title: "Engagement & Pre-Wedding Themes", copy: "Sangeet, cocktail and engagement themes designed as standalone editorial events." },
      { title: "Destination Theme Weekends", copy: "Multi-night theme weekends at private villas, resorts and heritage properties." },
      { title: "Anniversary Theme Evenings", copy: "Wedding anniversary and family-jubilee theme evenings designed as legacy moments." },
      { title: "Festival-Linked Theme Events", copy: "Diwali, Christmas, Halloween and equivalent festival evenings produced as editorial themes." },
      { title: "Children's Themed Parties", copy: "Worlds — not balloon arches — built for children's birthdays and family events." },
    ],
    faqs: [
      {
        q: "What does a theme party organizer actually do?",
        a: "A theme party organizer owns the theme as a complete world — research, design, fabrication, F&B, music, lighting, hospitality and on-ground execution. ABART operates as a studio model, with a single creative lead approving every detail so the theme never breaks.",
      },
      {
        q: "How does theme event management differ from regular event planning?",
        a: "Theme event management requires every detail — venue treatment, signage, F&B presentation, music, lighting, gifting — to share a single design language. Generic event planning treats theme as decor. ABART treats theme as direction.",
      },
      {
        q: "Do you handle corporate theme party programmes at scale?",
        a: "Yes. Corporate theme parties for employee bases up to 5,000 have been part of our practice for two decades, including back-to-back rollouts across multiple cities in a single quarter for national organisations.",
      },
      {
        q: "How early should we engage you for a flagship theme party?",
        a: "For a flagship corporate annual evening, 10–14 weeks. For a private theme party, 6–10 weeks. For destination theme weekends, 10–14 weeks. Tighter timelines are possible where venue and budget permit.",
      },
      {
        q: "Do you produce children's themed parties under safety protocols?",
        a: "Yes. Children's themed parties are produced with soft-edge set construction, vetted entertainers under NDA, dedicated child supervisors and on-call medical — the same standards we apply to all of our kids' event work.",
      },
      {
        q: "How much does a theme party cost?",
        a: "Private theme parties typically range from ₹6–40 lakh; corporate theme annual nights from ₹25 lakh to ₹2 crore; destination theme weekends from ₹40 lakh upwards. Itemised costing is issued at sign-off.",
      },
    ],
    gallery: [
      { img: sCreative, caption: "1920s Gatsby corporate night · Mumbai" },
      { img: p6, caption: "Marrakech engagement · Private estate" },
      { img: p2, caption: "Future-noir brand launch · Bangalore" },
      { img: p3, caption: "Children's enchanted-forest birthday" },
      { img: p1, caption: "Festival-themed annual night · Chennai" },
      { img: p5, caption: "Destination theme weekend · Kerala" },
    ],
    related: [
      { slug: "birthday-events", title: "Birthday Events", blurb: "Themed birthdays for children and milestone adults." },
      { slug: "festival-management", title: "Festival Management", blurb: "Corporate and community festival programmes." },
      { slug: "entertainment-management", title: "Entertainment", blurb: "Celebrity and live entertainment production." },
    ],
    locationIntro:
      "Editorial theme parties produced across India and at preferred destinations.",
  },

  /* 12 ───────────────────────────────────────────────────── */
  "entertainment-management": {
    slug: "entertainment-management",
    eyebrow: "12 · Entertainment Management",
    h1: "Entertainment Event Company",
    h1Accent: "and celebrity management services.",
    metaTitle: "Entertainment Event Company & Celebrity Management Services — ABART India",
    metaDescription:
      "Entertainment event company and celebrity management services across India. Live event organizers for music, talent, ticketed and corporate entertainment.",
    keywords: [
      "entertainment event company",
      "celebrity management services",
      "live event organizers",
    ],
    heroImage: sCreative,
    intro:
      "Entertainment is judged in seconds — by how the room responds. ABART produces live entertainment, manages talent and runs ticketed and corporate shows with the discipline of a touring company.",
    overview: [
      "ABART Enterprises is an entertainment event company that has produced live entertainment, ticketed concerts and corporate entertainment evenings across India for two decades. As live event organizers we work across the full talent stack — Bollywood, regional cinema, classical music, contemporary music, EDM, comedy, theatre and dance.",
      "Celebrity management services at ABART include artist sourcing, fee negotiation, contract management, technical rider fulfilment, hospitality, security, transport and on-ground choreography. We carry direct relationships with leading Indian and international artists, which means cleaner negotiations and faster lock-ins.",
      "Corporate entertainment evenings — annual day headliner acts, dealer-meet talent, customer-event surprise sets, family-day programming — are a core part of the practice. Surprise reveals and confidential bookings are routine for us; we have produced surprise celebrity sets at events where even the planning team did not know the artist until forty-eight hours before show.",
      "Live entertainment is delivered across Chennai, Bangalore, Coimbatore, Hyderabad, Mumbai, Pune, Delhi and Kochi, with full hospitality and security protocols on every production.",
    ],
    benefitsTitle: "How ABART runs entertainment",
    benefits: [
      { title: "Direct Artist Relationships", copy: "First-degree relationships with leading artists across genres — cleaner negotiations and faster lock-ins." },
      { title: "Technical Rider Mastery", copy: "Stage, audio, lighting and backline procured to rider specification — not approximated." },
      { title: "Confidentiality Protocols", copy: "Vendor NDAs, controlled crew lists and reveal-only briefings for surprise celebrity bookings." },
      { title: "Security & Hospitality", copy: "Dedicated artist green rooms, personal security, transport and protocol-aware hospitality." },
      { title: "Broadcast-Grade Capture", copy: "Multi-camera capture and broadcast-grade audio recording on every major production." },
      { title: "Crowd, Permit & Safety Planning", copy: "Crowd planning, fire-safety NOCs, ticketing protocols and on-site medical handled in-house." },
    ],
    types: [
      { title: "Corporate Headliner Acts", copy: "Bollywood, regional cinema and contemporary music acts for corporate annual days and dealer meets." },
      { title: "Ticketed Concerts & Tours", copy: "Single-city and multi-city ticketed concerts with full venue, ticketing and broadcast production." },
      { title: "Surprise Celebrity Reveals", copy: "Confidentially booked surprise sets for corporate, brand and family events." },
      { title: "Stand-Up Comedy & Theatre", copy: "Comedy nights, dramatic productions and theatre evenings with full venue and hospitality." },
      { title: "Classical & Heritage Music Evenings", copy: "Carnatic, Hindustani and global classical evenings at heritage and contemporary venues." },
      { title: "DJ & EDM Productions", copy: "Club-night and festival-style EDM productions with full stage, audio, lighting and VJ." },
      { title: "Brand Sponsorship Activations", copy: "Brand activation layered onto ticketed concerts and music festivals." },
      { title: "Family Festival Entertainment", copy: "Children's entertainment, magic and family-day acts at residential and corporate festivals." },
    ],
    faqs: [
      {
        q: "What does an entertainment event company do?",
        a: "An entertainment event company sources talent, negotiates contracts, manages technical riders and hospitality, runs the live show and handles security, crowd planning and content capture. ABART operates across all of these with in-house teams and direct artist relationships.",
      },
      {
        q: "How do celebrity management services actually work at scale?",
        a: "Celebrity management services at ABART cover artist sourcing, fee negotiation, contract management, technical rider fulfilment, travel, security, hospitality and on-ground production. We carry direct first-degree relationships with leading artists, which avoids agent layers and shortens lock-in.",
      },
      {
        q: "Can you book and manage confidential surprise celebrity reveals?",
        a: "Yes — and we do, regularly. NDAs with vendors, reveal-only briefings for crew and time-locked logistics make genuine surprise reveals possible. Most of our most memorable corporate entertainment moments have been surprise bookings.",
      },
      {
        q: "Do you operate as live event organizers for ticketed shows?",
        a: "Yes. Ticketed shows — single-city, multi-city and festival-style — are part of the practice, with full ticketing platform integration, crowd planning, security and broadcast production.",
      },
      {
        q: "How early should we book entertainment for a flagship corporate evening?",
        a: "Top-tier Indian artists are usually locked 8–14 weeks ahead for desirable dates. International acts require 12–20 weeks. ABART will tell you honestly whether the timeline and budget you have fit the artist you want.",
      },
      {
        q: "How are entertainment evenings priced?",
        a: "Talent fees dominate the cost and vary widely by artist. A typical corporate evening with a single anchor act usually falls between ₹40 lakh and ₹3 crore inclusive of production; flagship ticketed concerts can range significantly higher. Itemised costing with talent fees disclosed in full is issued at sign-off.",
      },
    ],
    gallery: [
      { img: sCreative, caption: "Corporate headliner act · Bangalore" },
      { img: p4, caption: "Surprise celebrity reveal · Annual day" },
      { img: p6, caption: "Ticketed concert · Mumbai" },
      { img: p3, caption: "EDM production · Festival stage" },
      { img: p2, caption: "Stand-up comedy night · Chennai" },
      { img: p1, caption: "Carnatic evening · Heritage venue" },
    ],
    related: [
      { slug: "cultural-events", title: "Cultural Events", blurb: "Institutional and college cultural programmes." },
      { slug: "theme-party", title: "Theme Parties", blurb: "Editorial theme parties for any occasion." },
      { slug: "brand-activation", title: "Brand Activation", blurb: "Brand sponsorship at concerts and festivals." },
    ],
    locationIntro:
      "Live entertainment and celebrity management across India.",
  },

  /* 13 ───────────────────────────────────────────────────── */
  "corporate-retreats": {
    slug: "corporate-retreats",
    eyebrow: "13 · Team Outing & Corporate Retreats",
    h1: "Corporate Retreat Organizers",
    h1Accent: "and team outing planners.",
    metaTitle: "Corporate Retreat Organizers & Team Outing Planners — ABART India",
    metaDescription:
      "Corporate retreat organizers and team outing planners. Corporate team building activities, employee engagement events and a private backwater retreat venue.",
    keywords: [
      "corporate retreat organizers",
      "team outing organizers",
      "corporate team building activities",
      "employee engagement events",
      "corporate retreat venue",
    ],
    heroImage: sRetreat,
    intro:
      "Retreats are how a team resets. ABART runs corporate retreats and team outings from a private backwater property in Kerala and across India's best leadership venues — with the discipline of an HR off-site and the calm of a sanctuary.",
    overview: [
      "ABART Enterprises is a corporate retreat organizer and team outing planner with two decades of experience producing offsites for leadership teams, full-org gatherings and high-performing functional teams across India. Our largest retreat engagement to date moved 1,200 people across a five-day programme on a private property.",
      "We operate a private backwater retreat venue in Kerala that is reserved by ABART for leadership offsites — a 35-acre property with full hospitality, dedicated boardrooms, an outdoor stage, watersports infrastructure and quiet wings for breakout work. The property is rarely available to the general public and is operated to executive-grade standards.",
      "Beyond our own venue, we run team outing organizers programmes at preferred retreat venues across Coorg, Munnar, Wayanad, Goa, Lonavala, Mussoorie, Coonoor, Mahabalipuram and Mahabaleshwar — the same producer, the same hospitality standard, the same retreat design discipline. Programme design pairs business outcome (strategy off-site, leadership reset, post-merger integration, culture reset) with retreat format (sanctuary, expedition, adventure, hybrid).",
      "Corporate team building activities and employee engagement events are produced as part of every retreat: facilitated workshops, leadership game design, adventure activity sequences, cultural and culinary programming, wellness modules and structured downtime — all designed by ABART, not handed to a third-party adventure vendor.",
    ],
    benefitsTitle: "Why leadership teams come back to ABART",
    benefits: [
      { title: "Private Backwater Property", copy: "A private 35-acre retreat venue in Kerala, reserved by ABART, operated to executive-grade standards." },
      { title: "Designed Programmes, Not Packages", copy: "Each retreat programme is designed against a stated business outcome — strategy, leadership, culture or integration." },
      { title: "In-House Facilitation & Activities", copy: "Workshops, leadership games and adventure modules designed and delivered by ABART — never franchised." },
      { title: "Executive Hospitality", copy: "Protocol-aware hospitality, dedicated rooms for principals and discreet on-property concierge." },
      { title: "Wellness & Quiet Programming", copy: "Yoga, meditation, breathwork and culinary programmes designed in for genuine reset, not box-ticking." },
      { title: "Safe, Insured, Permitted", copy: "Adventure activities run with certified instructors, full safety briefings, insurance and on-site medical." },
    ],
    types: [
      { title: "Leadership Strategy Offsites", copy: "Three- to five-day offsites for executive teams — strategy, M&A planning, leadership development." },
      { title: "Full-Org Annual Retreats", copy: "Full-organisation retreats for teams of 50 to 1,200 — at our private property or across destination venues." },
      { title: "Post-Merger Integration Retreats", copy: "Designed to fuse cultures post-merger — facilitated workshops, structured social design and quiet space." },
      { title: "Sales-Team Incentive Retreats", copy: "Reward retreats for top sales performers, with adventure, hospitality and discreet recognition." },
      { title: "Functional Team Offsites", copy: "Engineering, marketing, finance and HR-team offsites with workshop-led programming." },
      { title: "Founder & Family-Business Retreats", copy: "Family-business succession, governance and strategy retreats in protected settings." },
      { title: "Wellness Retreats", copy: "Yoga, ayurveda, breathwork and nutrition programmes for senior teams." },
      { title: "Adventure & Team-Building Outings", copy: "Trekking, water-sports, treasure-hunt and leadership-game-led outings with certified instructors." },
    ],
    faqs: [
      {
        q: "What do corporate retreat organizers actually deliver?",
        a: "Corporate retreat organizers take responsibility for the venue, hospitality, programme design, facilitation, activities, transport and on-ground operations of a retreat — usually against a business outcome the leadership has defined. ABART operates with a single producer model and runs an owned retreat venue in Kerala for executive engagements.",
      },
      {
        q: "Do you have a private corporate retreat venue?",
        a: "Yes. ABART operates a private 35-acre backwater retreat venue in Kerala, reserved for our retreat engagements, with full hospitality, boardrooms, an outdoor stage, watersports infrastructure and quiet wings. The property is rarely available to the general public.",
      },
      {
        q: "Can you act as team outing organizers for full-organisation retreats?",
        a: "Yes. Full-org retreats for teams of 50 to 1,200 are routine — either at our private property or across destination venues in Coorg, Munnar, Wayanad, Goa, Lonavala and Mussoorie.",
      },
      {
        q: "What kinds of corporate team building activities do you design?",
        a: "Facilitated leadership workshops, leadership games, treasure hunts, adventure sequences (trekking, watersports, cycling), culinary and cultural programming, wellness modules and structured downtime — all designed and delivered in-house, not handed to an adventure vendor.",
      },
      {
        q: "How do you make employee engagement events meaningful, not box-ticking?",
        a: "By starting with the outcome — culture reset, leadership alignment, post-merger integration, strategy day — and designing the format against it. We will tell you honestly when an offsite is the wrong instrument for the problem; sometimes a town hall is more useful than a retreat.",
      },
      {
        q: "How much does a corporate retreat cost?",
        a: "Indicative ranges: a three-day leadership offsite for 12–20 executives at our private property typically falls between ₹18–45 lakh inclusive; full-org retreats for 200 people from ₹60 lakh to ₹3 crore; major corporate retreats for 800–1,200 people from ₹3 crore upwards. Itemised costing is issued at sign-off.",
      },
    ],
    gallery: [
      { img: sRetreat, caption: "Private backwater property · Kerala" },
      { img: p5, caption: "Leadership strategy offsite · Wayanad" },
      { img: p2, caption: "Full-org annual retreat · Coorg" },
      { img: p3, caption: "Adventure team-building · Lonavala" },
      { img: p6, caption: "Wellness retreat · Munnar" },
      { img: p1, caption: "Sales incentive retreat · Goa" },
    ],
    related: [
      { slug: "corporate-events", title: "Corporate Events", blurb: "Conferences, dealer meets and annual summits at scale." },
      { slug: "cultural-events", title: "Cultural Events", blurb: "Institutional and corporate cultural programmes." },
      { slug: "festival-management", title: "Festival Management", blurb: "Corporate festival celebrations across India." },
    ],
    locationIntro:
      "Corporate retreats and team outings across India, anchored by our private backwater retreat venue in Kerala.",
  },
};

export const SERVICE_LIST = Object.values(SERVICES);

export function getService(slug: string): ServiceContent {
  const s = SERVICES[slug];
  if (!s) throw new Error(`Unknown service slug: ${slug}`);
  return s;
}

/**
 * Build a per-page list of related services with full nav data.
 * Looks up each related slug in SERVICES to surface its hero image.
 */
export function relatedFor(slug: string) {
  const svc = getService(slug);
  return svc.related.map((r) => ({
    ...r,
    img: SERVICES[r.slug]?.heroImage ?? svc.heroImage,
    href: `/services/${r.slug}`,
  }));
}