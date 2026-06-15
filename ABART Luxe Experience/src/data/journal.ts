import p1 from "@/assets/portfolio-1.jpg";
import p2 from "@/assets/portfolio-2.jpg";
import p3 from "@/assets/portfolio-3.jpg";
import p4 from "@/assets/portfolio-4.jpg";
import p5 from "@/assets/portfolio-5.jpg";
import p6 from "@/assets/portfolio-6.jpg";

export type JournalPost = {
  slug: string;
  cat: string;
  title: string;
  date: string;
  readTime: string;
  author: string;
  excerpt: string;
  cover: string;
  body: string[];
};

export const posts: JournalPost[] = [
  {
    slug: "new-playbook-dealer-summits",
    cat: "Corporate",
    title: "The new playbook for dealer summits",
    date: "Mar 2026",
    readTime: "6 min read",
    author: "ABART Editorial",
    excerpt:
      "Dealer meets are no longer sales decks with dinner — they are brand theatre. Here is how the format is changing.",
    cover: p1,
    body: [
      "For two decades the dealer summit was a predictable beast: a ballroom, three keynotes, an awards dinner, and a goodie bag on the way out. It worked because the audience expected nothing else. In 2026, that audience has changed.",
      "Dealers are running businesses that look more like media companies — they post, they livestream, they court their own communities. When they arrive at a brand's annual summit, they expect the same production value they bring to their own content.",
      "The new playbook starts before anyone lands. A 90-second teaser film, a personalised invite kit, and a private content channel. The summit is no longer a single evening — it is a fortnight-long brand moment.",
      "Inside the venue, the stage is just one of five touchpoints. We design experiential zones, a content studio for dealers to shoot in, structured peer-to-peer rooms, and a quiet, almost residential lounge for the senior network. Every zone is photographable; every zone tells the same brand story in a different register.",
      "The result is measurable. Post-event sentiment scores have moved from a vanity metric to a board-level KPI, and we now design the summit backwards from that score.",
    ],
  },
  {
    slug: "wedding-around-a-single-object",
    cat: "Weddings",
    title: "Designing a wedding around a single object",
    date: "Feb 2026",
    readTime: "5 min read",
    author: "ABART Editorial",
    excerpt:
      "The most memorable weddings we have produced started with one heirloom — a sari, a letter, a brass lamp.",
    cover: p2,
    body: [
      "Every wedding brief arrives full of references — Pinterest boards, mood films, colour palettes pulled from a hundred other weddings. We always ask the same first question instead: is there one object that matters?",
      "Last winter, a Mumbai family handed us a sari their grandmother had worn at her own wedding in 1958. It became the entire design language — the gold thread set the metal finishes, the border pattern became the mandap fretwork, and a single block of its colour ran through invitations, table linens, and the bride's farewell outfit.",
      "Designing around an object forces restraint. You stop borrowing trends and start composing. Vendors push back at first; nothing on Pinterest matches. That is the point.",
      "Guests notice. They cannot articulate why a wedding feels coherent versus chaotic, but they remember the ones that felt like a single, considered gesture.",
    ],
  },
  {
    slug: "activations-vs-ads",
    cat: "Brand",
    title: "Why activations beat ads — and when they don't",
    date: "Feb 2026",
    readTime: "7 min read",
    author: "ABART Editorial",
    excerpt:
      "Activations are having a moment, but they are not always the right answer. A field guide for marketing leads.",
    cover: p3,
    body: [
      "The pitch is seductive: a single weekend in three cities, a queue around the block, a million organic impressions. Activations are the rare marketing format where the audience pays you in attention and content.",
      "But activations are expensive per head and unforgiving when they miss. A weak ad burns budget; a weak activation burns the brand in public. The decision is rarely about which channel is better — it is about which problem you are solving.",
      "Use activations to build memory structure for a new product, to reposition a tired brand, or to defend a city you are losing. Use ads for reach, frequency, and price-led conversion.",
      "The clients who get the most out of activations treat them as content sets first, experiences second. The audience in the room is the cast; the audience online is the box office.",
    ],
  },
  {
    slug: "indian-events-trends-2026",
    cat: "Trends",
    title: "Six trends shaping Indian events in 2026",
    date: "Jan 2026",
    readTime: "8 min read",
    author: "ABART Editorial",
    excerpt:
      "From hyper-local craft to AI-assisted production, the forces redrawing the Indian events landscape this year.",
    cover: p4,
    body: [
      "1. Hyper-local craft. Clients are commissioning regional artisans for set pieces that used to be imported. The supply chain is shorter, the story is richer, and the photography is dramatically better.",
      "2. Smaller guest lists, larger production budgets. The 1,200-person wedding is being quietly replaced by a 280-person event with three times the per-head spend.",
      "3. The rise of the in-house content team. Brands now travel with their own creators; we design briefing rooms and shoot floors into every event plan.",
      "4. AI-assisted production. We are using generative tools for moodboards, table layouts, and lighting previews — never for the final creative, always for the iteration speed.",
      "5. Wellness as a non-negotiable. Hydration walls, quiet rooms, and a real attention to acoustics are no longer luxuries.",
      "6. Post-event measurement. Sentiment, share-of-voice, and earned media are now expected within 72 hours of the last guest leaving.",
    ],
  },
  {
    slug: "city-wide-cultural-week",
    cat: "Festivals",
    title: "How we built a city-wide cultural week",
    date: "Dec 2025",
    readTime: "9 min read",
    author: "ABART Editorial",
    excerpt:
      "Twelve venues, four hundred performers, one city. Notes on producing a public-scale festival end-to-end.",
    cover: p5,
    body: [
      "A city-wide festival is not a bigger event — it is a different category of work. You are not producing a show; you are producing a week-long civic experience that has to coexist with traffic, weather, schools, and a thousand small businesses.",
      "We started a year out with a single map. Twelve venues, walking distances marked, public-transport overlays, and a heat map of where the audience actually lives. Programming flowed from the map, not the other way around.",
      "The production model is federated. Each venue has its own producer who owns their site end-to-end, with a central control room handling cross-venue logistics, safety, and the master content calendar.",
      "The hardest lesson: leave room for the city to participate. The most-photographed moments of the week were not the headline acts — they were the impromptu performances that happened in the gaps we deliberately left open.",
    ],
  },
  {
    slug: "questions-for-your-event-partner",
    cat: "Tips",
    title: "What to ask your event partner before signing",
    date: "Nov 2025",
    readTime: "4 min read",
    author: "ABART Editorial",
    excerpt:
      "Ten questions that separate a vendor from a partner — borrowed from twenty-five years of pitches on both sides of the table.",
    cover: p6,
    body: [
      "Who, specifically, will be on site for my event? Not the agency, the names. Senior people sell, junior people execute — make sure you know which is which.",
      "What is your override protocol? When the kitchen is late, the AV fails, or a VIP shifts the schedule, who has the authority to make the call without escalating to the client?",
      "Show me a budget you went over on. Every partner has one. The interesting answer is what they did next.",
      "What is your post-event report? If the answer is a photo album, keep interviewing.",
      "What will you say no to? A partner who agrees with everything in the pitch will agree with everything on site, including the things that quietly damage your event.",
    ],
  },
];

export function getPostBySlug(slug: string) {
  return posts.find((p) => p.slug === slug);
}