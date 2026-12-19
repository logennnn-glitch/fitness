/**
 * Single source of truth for all brand content.
 * Edit this file to change copy, prices, contact details and section content.
 */

export const SITE = {
  name: "Fitness Hub",
  nameLocal: "Pusat Senaman Fitness Hub",
  tagline: "TRAIN. TRANSFORM. THRIVE.",
  secondaryTagline: "LET'S ACHIEVE MORE TOGETHER",
  opening: "GRAND OPENING JANUARY 2027",
  openingShort: "GRAND OPENING • JANUARY 2027",
  phoneDisplay: "017 900 1122",
  phoneIntl: "60179001122",
  address: [
    "VV eMall, Block E",
    "Jalan Bayu Laut 15A/KS09",
    "Taman Kota Bayu Emas",
    "Pendamar Klang, Port Klang",
  ],
  hours: "Opening hours coming soon",
  copyright: "© 2026–2027 Fitness Hub",
} as const;

export type PlanId = "monthly" | "annual" | "couples";

export interface Plan {
  id: PlanId;
  name: string;
  /** Label used in WhatsApp messages */
  waLabel: string;
  price: string;
  period: string;
  /** Normal (non-presale) price, shown struck through */
  normalPrice: string;
  normalNote?: string;
  blurb: string;
  features: string[];
  highlight?: boolean;
  badge?: string;
}

export const PLANS: Plan[] = [
  {
    id: "monthly",
    name: "Monthly",
    waLabel: "Monthly RM 99",
    price: "RM 99",
    period: "/ month",
    normalPrice: "RM 120",
    normalNote: "+ RM 150 registration",
    blurb: "Flexible entry. Full gym & class access.",
    features: ["Full gym & class access", "No registration fee", "Founding Member presale rate"],
  },
  {
    id: "annual",
    name: "Annual",
    waLabel: "Annual RM 999",
    price: "RM 999",
    period: "/ year",
    normalPrice: "RM 1,200",
    blurb: "Our best-value Founding Member rate.",
    features: ["Full gym & class access", "Best-value Founding Member rate", "One payment, train all year"],
    highlight: true,
    badge: "MOST POPULAR",
  },
  {
    id: "couples",
    name: "Couples",
    waLabel: "Couples RM 1,499",
    price: "RM 1,499",
    period: "/ year",
    normalPrice: "RM 1,699",
    blurb: "2 pax. Train together & save.",
    features: ["Full gym & class access for 2", "Train together, save together", "Founding Member presale rate"],
  },
];

export const PILLARS = [
  { icon: "dumbbell", title: "State-of-the-Art Equipment", text: "Modern strength and cardio machines, ready for your first session." },
  { icon: "users", title: "Supportive Fitness Community", text: "Train alongside people who push you and cheer you on." },
  { icon: "sparkles", title: "Clean & Modern Facilities", text: "A bright, spacious studio kept spotless every day." },
  { icon: "calendar", title: "Flexible Membership Plans", text: "Monthly, annual or couples. Pick what fits your life." },
] as const;

export type WorkoutCategory = "STRENGTH" | "HIIT & CARDIO" | "HYBRID" | "MOBILITY";

export interface Workout {
  name: string;
  category: WorkoutCategory;
  duration: string;
  /** 1 (easy) to 5 (all out) */
  intensity: 1 | 2 | 3 | 4 | 5;
  focus: string;
  blurb: string;
}

export const WORKOUT_FILTERS: ("ALL" | WorkoutCategory)[] = ["ALL", "STRENGTH", "HIIT & CARDIO", "HYBRID", "MOBILITY"];

// Draft names for review. Confirm the final class list with the client before launch.
export const WORKOUTS: Workout[] = [
  { name: "IRON HUB", category: "STRENGTH", duration: "45 MIN", intensity: 4, focus: "Strength & power", blurb: "Coached barbell and machine lifting built around the big movements." },
  { name: "FORGE", category: "STRENGTH", duration: "45 MIN", intensity: 3, focus: "Muscle building", blurb: "Controlled tempo sets on selectorised machines for steady, visible progress." },
  { name: "PULSE", category: "HIIT & CARDIO", duration: "45 MIN", intensity: 5, focus: "Cardio & conditioning", blurb: "Work-and-rest intervals that keep your heart rate high and the clock moving." },
  { name: "RUSH", category: "HIIT & CARDIO", duration: "45 MIN", intensity: 4, focus: "Endurance & fat burn", blurb: "Fast, music-driven cardio blocks that build stamina without the monotony." },
  { name: "HUB 45", category: "HYBRID", duration: "45 MIN", intensity: 4, focus: "Total body", blurb: "Strength and cardio stations in one signature session. Rotate, repeat, improve." },
  { name: "STACK", category: "HYBRID", duration: "45 MIN", intensity: 3, focus: "Full-body circuit", blurb: "A team circuit that mixes lifting, core and conditioning for a complete workout." },
  { name: "FLOW", category: "MOBILITY", duration: "45 MIN", intensity: 2, focus: "Mobility & flexibility", blurb: "Open up tight hips, shoulders and spine to move better in every other session." },
  { name: "RESET", category: "MOBILITY", duration: "45 MIN", intensity: 1, focus: "Recovery", blurb: "Slow stretching and breathwork to recover well and come back stronger." },
];

export const MARQUEE_ITEMS = ["TRAIN. TRANSFORM. THRIVE.", "LET'S ACHIEVE MORE TOGETHER", "FOUNDING MEMBER PRESALE"];

/**
 * PLACEHOLDER quotes. The studio has not opened yet, so these are samples.
 * Replace them with real member quotes (and set sample: false) before launch.
 */
export const SHOW_SAMPLE_BADGE = true;
export const TESTIMONIALS = [
  { quote: "Finally a gym that feels like a community, not just a room full of machines.", name: "Sample Member", detail: "Founding Member", sample: true },
  { quote: "The presale price made the decision easy. I can't wait for opening day.", name: "Sample Member", detail: "Founding Member", sample: true },
  { quote: "Training with my partner under one Couples plan is a great way to stay consistent.", name: "Sample Member", detail: "Couples Member", sample: true },
];

// Draft FAQ copy for review.
export const FAQ = [
  { q: "When does Fitness Hub open?", a: "Our Grand Opening is in January 2027. The exact date will be announced to Founding Members first." },
  { q: "Where is Fitness Hub?", a: "We're at VV eMall, Block E, Jalan Bayu Laut 15A/KS09, Taman Kota Bayu Emas, Pendamar Klang, Port Klang." },
  { q: "What is the Founding Member presale?", a: "A limited-time offer to lock in special launch pricing before our doors open: Monthly RM 99, Annual RM 999, or Couples RM 1,499." },
  { q: "How do I reserve my spot?", a: "Tap Claim Presale Spot, choose your plan and share your name and phone number. We'll open WhatsApp with your details filled in so our team can confirm your reservation." },
  { q: "Is there a registration fee?", a: "Not on the presale Monthly plan. The normal Monthly rate includes a RM 150 registration fee." },
  { q: "What are the opening hours?", a: "Opening hours will be announced soon. Message us on WhatsApp and we'll keep you updated." },
];

export const PRESALE_TERMS =
  "Founding Member presale rates are limited and subject to availability. Full terms are confirmed on reservation.";
