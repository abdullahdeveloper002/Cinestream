/**
 * What the search overlay can find. Each entry scrolls to the section where
 * the title lives (this is a single-page landing, so results are anchors).
 */
export const SEARCH_INDEX = [
  { id: "bilinear", title: "Bilinear brothers II", kind: "Series", href: "#home" },
  { id: "family-summer", title: "Family Summer time", kind: "Series", href: "#home" },
  { id: "dune-riders", title: "Dune Riders", kind: "Movie", href: "#home" },
  { id: "city-lights", title: "City of Lights", kind: "Series", href: "#home" },
  { id: "midnight-road", title: "Midnight Road", kind: "Movie", href: "#home" },
  { id: "last-bridge", title: "The Last Bridge", kind: "Movie", href: "#home" },
  { id: "luck-animation", title: "Luck Animation", kind: "Animation", href: "#taste" },
  { id: "summer-shades", title: "Summer Shades", kind: "Romance", href: "#taste" },
  { id: "above-clouds", title: "Above Clouds", kind: "Adventure", href: "#taste" },
  { id: "harbour-tales", title: "Harbour Tales", kind: "Drama", href: "#taste" },
  { id: "wild-spots", title: "Wild Spots", kind: "Nature", href: "#taste" },
  { id: "quiet-shore", title: "Quiet Shore", kind: "Mystery", href: "#taste" },
  { id: "vintage-drive", title: "Vintage Drive", kind: "Movie", href: "#popular" },
  { id: "good-boy", title: "Good Boy", kind: "Movie", href: "#popular" },
  { id: "night-shift", title: "Night Shift", kind: "TV Show", href: "#popular" },
  { id: "turbo-tails", title: "Turbo Tails", kind: "Animation", href: "#popular" },
  { id: "sky-lanterns", title: "Sky Lanterns", kind: "Animation", href: "#popular" },
  { id: "neon-nights", title: "Neon Nights", kind: "Series", href: "#devices" },
];

/** Shown before the user types. */
export const TRENDING_IDS = ["luck-animation", "bilinear", "dune-riders", "night-shift", "turbo-tails"];

export const QUICK_LINKS = [
  { label: "Plans & pricing", href: "#plans" },
  { label: "Watch on every screen", href: "#devices" },
  { label: "Help & FAQ", href: "#faq" },
];
