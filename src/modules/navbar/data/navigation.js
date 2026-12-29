export const NAV_ITEMS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "movies", label: "Movies", href: "#popular" },
  { id: "series", label: "Series", href: "#taste" },
  { id: "kids", label: "Kids", href: "#production" },
];

/** Section id → nav item id, used to highlight the item for the section in view. */
export const SECTION_TO_NAV = {
  home: "home",
  features: "home",
  taste: "series",
  production: "kids",
  popular: "movies",
};
