export const PLANS_COPY = {
  title: "Choose your plan",
  subtitle: "No contracts and no hidden fees. Switch or cancel whenever you like.",
};

export const BILLING = [
  { id: "monthly", label: "Monthly" },
  { id: "yearly", label: "Yearly", note: "Save 20%" },
];

/** Prices in USD. Yearly is shown per month, billed once a year. */
export const PLANS = [
  {
    id: "basic",
    name: "Basic",
    tagline: "For casual weekend watching",
    price: { monthly: 4.99, yearly: 47.9 },
    features: ["HD 720p streaming", "1 screen at a time", "Free live TV channels", "AI subtitles"],
    cta: "Choose Basic",
  },
  {
    id: "standard",
    name: "Standard",
    tagline: "Everything most households need",
    badge: "Most popular",
    featured: true,
    price: { monthly: 9.99, yearly: 95.9 },
    features: ["Full HD 1080p", "2 screens at once", "No ads on movies & series", "AI subtitles & dubbing", "Offline downloads"],
    cta: "Start free trial",
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "The full cinema experience",
    price: { monthly: 14.99, yearly: 143.9 },
    features: ["4K Ultra HD + HDR", "4 screens at once", "Spatial audio", "Early premieres", "Everything in Standard"],
    cta: "Go Premium",
  },
];
