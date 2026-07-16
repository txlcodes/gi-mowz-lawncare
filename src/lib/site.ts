export const site = {
  name: "G.I. MOWZ Lawncare",
  shortName: "G.I. MOWZ",
  phone: "(806) 420-7905",
  phoneHref: "tel:+18064207905",
  email: "info@gimowzlawncare.com", // placeholder — confirm with client
  address: "Amarillo, TX", // mobile lawn care, no storefront
  mapsHref: "https://maps.google.com/?q=Amarillo,+TX",
  hours: "Call ahead to confirm today's hours",
  tagline: "Veteran-Owned & Operated — honest lawn care for Amarillo, done right.",
  serving: "Mowing, lawn maintenance & yard care for Amarillo & the Texas Panhandle",
  city: "Amarillo",
  region: "Texas Panhandle", // broader service region, used in narrative copy
  license: "", // no license number applicable — leave blank

  // ── Logo ──────────────────────────────────────────────────────────────
  logo: {
    mode: "wordmark" as "image" | "wordmark",
    tagline: "Veteran-Owned & Operated",
  },

  // ── Header strip ─────────────────────────────────────────────────
  headerTag: "Veteran-Owned & Operated — Amarillo's Reliable Lawn Care",

  // ── Footer ────────────────────────────────────────────────────────────
  footerBlurb:
    "Veteran-owned lawn care for Amarillo and the surrounding Texas Panhandle — mowing, edging, trimming, fertilization and seasonal cleanup, done with the discipline and reliability you'd expect from a G.I.",
  footerVisitLine: "Mobile service — we come to you",
  footerAreaSuffix: "and surrounding Texas Panhandle communities.",

  // ── CTA band (bottom of every page) ─────────────────────────────────
  ctaHeading: "Ready for a lawn",
  ctaHeadingAccent: "that shows up on time, every time?",
  ctaSub:
    "Call or text for a free quote — veteran-owned, dependable, and easy to work with. We'll get your lawn on the schedule.",

  // ── ChatBot ───────────────────────────────────────────────────────────
  chatbot: {
    icon: "leaf" as "leaf" | "droplets" | "paintroller" | "wrench" | "flame",
    greeting: "Hey there! 👋 Welcome to G.I. MOWZ Lawncare. What can we help you with?",
    quick: [
      { key: "quote", label: "✂️ Get a mowing quote" },
      { key: "recurring", label: "📅 Set up recurring service" },
      { key: "cleanup", label: "🍂 Seasonal cleanup" },
      { key: "areas", label: "📍 Check my area" },
      { key: "human", label: "💬 Talk to a person" },
    ],
    topicMap: {
      quote: "Mowing quote",
      recurring: "Recurring service",
      cleanup: "Seasonal cleanup",
      human: "General question",
    } as Record<string, string>,
    detailPrompt: "Got it. Briefly, what's your address or neighborhood and how big is the yard?",
  },

  // ── Page <title>/<meta description> ─────────────────────────────────
  pageMeta: {
    home: {
      title: "G.I. MOWZ Lawncare | Veteran-Owned Lawn Care in Amarillo, TX",
      description:
        "G.I. MOWZ Lawncare is Amarillo, TX's veteran-owned lawn care company: mowing, edging, trimming, fertilization and seasonal cleanup. Dependable, honest service. Call (806) 420-7905.",
      keywords: [
        "lawn care Amarillo TX",
        "veteran owned lawn care Amarillo",
        "mowing service Amarillo",
        "lawn mowing Amarillo Texas",
        "yard maintenance Amarillo",
        "fertilization Amarillo TX",
        "seasonal cleanup Amarillo",
        "Texas Panhandle lawn care",
      ],
    },
    services: {
      title: "Services | G.I. MOWZ Lawncare — Amarillo, TX",
      description:
        "Mowing, edging, trimming, fertilization and seasonal cleanup for Amarillo and the Texas Panhandle. Veteran-owned and operated. Call (806) 420-7905.",
    },
    contact: {
      title: "Contact | G.I. MOWZ Lawncare — Amarillo, TX",
      description:
        "Call or text (806) 420-7905 for a free lawn care quote in Amarillo, TX. Veteran-owned, dependable mowing and yard maintenance.",
    },
  },
};

// Google Maps embed src, derived from the address so it's never hand-typed wrong
export function mapEmbedSrc(address: string = site.address) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
export function mapTitle(name: string = site.name, address: string = site.address) {
  return `${name} — ${address}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/61568488563464", icon: "facebook" },
  { label: "Google", href: "https://maps.google.com/?q=Amarillo,+TX", icon: "google" },
  { label: "Instagram", href: "#", icon: "youtube" }, // placeholder — confirm real page
];

// Contact form service dropdown
export const contactServices = [
  "Mowing & Edging",
  "Trimming",
  "Fertilization",
  "Seasonal Cleanup",
  "Recurring Service",
  "One-Time Service",
  "Something Else",
];
export const contactFormButtonLabel = "Get My Free Quote";

// Icon strip directly under the hero
export const serviceStrip = [
  { label: "Mowing & Edging", icon: "leaf" },
  { label: "Trimming", icon: "wrench" },
  { label: "Fertilization", icon: "droplets" },
  { label: "Seasonal Cleanup", icon: "sun" },
];

// "Tired of…" pain points
export const painPoints = [
  "Lawn crews that no-show or show up whenever they feel like it",
  "A quote that changes once the truck is already in your driveway",
  "Scalped grass and sloppy edges from a rushed mow-and-go crew",
  "No one answering the phone when you need a follow-up",
  "Weeds and overgrowth creeping back in a week after \"cleanup\"",
  "A different guy on your lawn every single time",
];

// 2×2 value grid
export const valueProps = [
  {
    icon: "shield",
    title: "Veteran-Owned & Operated",
    desc: "Run with the discipline, punctuality and follow-through you'd expect from someone who served — we show up when we say we will.",
  },
  {
    icon: "handshake",
    title: "Upfront, Honest Pricing",
    desc: "One clear quote before we touch your yard. No surprise add-ons once the mower's already out of the trailer.",
  },
  {
    icon: "leaf",
    title: "Real Agriculture Know-How",
    desc: "Backgrounded in plant and soil science — we treat your lawn's health, not just its length.",
  },
  {
    icon: "warehouse",
    title: "Local & Dependable",
    desc: "A local Amarillo crew, not a franchise call center. Same reliable service, mow after mow.",
  },
];

// "Here's what you can expect"
export const expectBullets = [
  "Veteran-owned crew that shows up on schedule",
  "Upfront pricing before any work begins",
  "Clean, consistent mowing and sharp edges every visit",
  "Recurring service or one-time cleanups — your call",
  "Residential and commercial properties, done right",
];

// Trust strip
export const trustBadges = [
  "Veteran Owned",
  "Upfront Pricing",
  "Reliable Scheduling",
  "Insured",
  "Residential & Commercial",
  "Local & Dependable",
];

// What We Do (image cards)
export const services = [
  {
    title: "Mowing & Edging",
    desc: "Consistent, clean cuts and sharp edges every visit — on a schedule you can count on, not a maybe.",
    img: "/images/mowing.jpg",
  },
  {
    title: "Trimming",
    desc: "Hedges, shrubs and overgrowth kept neat and shaped, so your property always looks cared for.",
    img: "/images/hedge.jpg",
  },
  {
    title: "Fertilization",
    desc: "Soil-smart fertilization programs that build a healthier, greener lawn season over season.",
    img: "/images/gardenbed.jpg",
  },
  {
    title: "Seasonal Cleanup",
    desc: "Leaf removal, debris cleanup and end-of-season prep so your yard is ready for whatever's next.",
    img: "/images/cleanup.jpg",
  },
  {
    title: "Edging & Detail Work",
    desc: "The finishing touches that separate a rushed mow from a lawn that actually looks finished.",
    img: "/images/mowing-action.jpg",
  },
  {
    title: "Recurring Lawn Maintenance",
    desc: "Weekly or bi-weekly visits on a set schedule — the same dependable crew, every time.",
    img: "/images/frontyard.jpg",
  },
];

export const reasons = [
  {
    title: "Veteran-Owned, Mission-Driven",
    desc: "We run this business the way we were trained to operate — on time, accountable, and done right the first time.",
  },
  {
    title: "Upfront Pricing on Every Job",
    desc: "You'll know the price before the mower comes off the trailer. No surprise numbers once the job's underway.",
  },
  {
    title: "Soil & Plant Science Background",
    desc: "Agriculture education means we treat the health of your lawn, not just cut the grass and leave.",
  },
  {
    title: "Hometown, Not a Franchise",
    desc: "A local Amarillo crew — straight answers and fair prices, every visit and every job.",
  },
];

export const steps = [
  {
    title: "Call or Text",
    desc: "Tell us your address and what you need — a one-time cleanup or recurring mowing service.",
  },
  {
    title: "Free, Upfront Quote",
    desc: "We give you a clear price before any work starts — no guessing games.",
  },
  {
    title: "We Get You Scheduled",
    desc: "Weekly, bi-weekly, or a one-time visit — whatever fits your yard and your budget.",
  },
  {
    title: "The Work Gets Done Right",
    desc: "Mowing, edging, trimming and cleanup handled with the same care and discipline every time.",
  },
  {
    title: "A Lawn You're Proud Of",
    desc: "Consistent, dependable service that keeps your yard looking sharp all season long.",
  },
];

export const testimonials = [
  {
    name: "Denise W. (placeholder)",
    area: "Amarillo, TX",
    text: "Finally a lawn crew that actually shows up when they say they will. Being veteran-owned really shows in how they run the business — punctual and professional every time.",
  },
  {
    name: "Marcus T. (placeholder)",
    area: "Canyon, TX",
    text: "Switched to G.I. MOWZ after our last company kept flaking on us. Upfront pricing, clean edges, and the lawn has never looked better.",
  },
  {
    name: "Paula S. (placeholder)",
    area: "Bushland, TX",
    text: "They handled our fall cleanup and it was the most thorough job we've had in years. You can tell they actually know plants and soil, not just mowing.",
  },
];

export const areas = [
  "Amarillo",
  "Canyon",
  "Bushland",
  "Randall County",
  "Potter County",
  "Panhandle",
  "River Road",
  "Bishop Hills",
  "Timbercreek",
  "Wolflin",
  "Puckett",
  "Palisades",
];

export const faqs = [
  {
    q: "Are you really veteran-owned?",
    a: "Yes — G.I. MOWZ Lawncare is owned and operated by a veteran, and we run the business with the same discipline, reliability and attention to detail that comes with that background.",
  },
  {
    q: "Do you offer recurring lawn service or just one-time jobs?",
    a: "Both. Most customers set up weekly or bi-weekly mowing service, but we're happy to handle a one-time mow, cleanup or trim if that's all you need.",
  },
  {
    q: "How fast can you get me a quote?",
    a: "Call or text us your address and a bit about your yard, and we'll get you a clear, upfront quote — usually the same day.",
  },
  {
    q: "Do you do fall and spring cleanups?",
    a: "Yes — leaf removal, debris cleanup and seasonal prep are all part of what we offer, on their own or as an add-on to recurring service.",
  },
  {
    q: "What areas do you serve?",
    a: "We serve Amarillo and the surrounding Texas Panhandle communities, including Canyon and Bushland. Call and we'll confirm if we cover your address.",
  },
  {
    q: "Do you do commercial properties too?",
    a: "We do. Residential yards and commercial properties both get the same dependable, upfront-priced service.",
  },
  {
    q: "Is there a contract or can I cancel anytime?",
    a: "No long-term contract required. We earn your business visit to visit — cancel or adjust your schedule anytime.",
  },
  {
    q: "How do I pay?",
    a: "We'll go over payment options when we schedule your first visit — easy and straightforward, no surprises.",
  },
];

export const gallery = [
  { img: "/images/mowing.jpg", title: "Mowing & lawn cuts" },
  { img: "/images/hedge.jpg", title: "Hedge & shrub trimming" },
  { img: "/images/gardenbed.jpg", title: "Garden bed & border work" },
  { img: "/images/cleanup.jpg", title: "Seasonal leaf cleanup" },
  { img: "/images/leafblower.jpg", title: "Debris & yard cleanup" },
  { img: "/images/mowing-action.jpg", title: "Mowing in action" },
  { img: "/images/frontyard.jpg", title: "Front yard maintenance" },
  { img: "/images/reelmower.jpg", title: "Detail edging & cuts" },
];
