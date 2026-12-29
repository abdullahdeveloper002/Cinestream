import { InstagramIcon, LinkedinIcon, PinterestIcon, XIcon } from "@/shared/components/icons/BrandIcons";

export const FOOTER_ABOUT =
  "A film production company that specializes in creating visually stunning and impactful content.";

export const FOOTER_COLUMNS = [
  {
    title: "Menu",
    links: [
      { label: "help", href: "#faq" },
      { label: "services", href: "#plans" },
      { label: "company", href: "#production" },
    ],
  },
  {
    title: "Business",
    links: [
      { label: "Movie", href: "#popular" },
      { label: "Web Series", href: "#taste" },
      { label: "Pay TV", href: "#plans" },
    ],
  },
  {
    title: "Investors",
    links: [
      { label: "Annual Report", href: "#" },
      { label: "Stocks", href: "#" },
      { label: "Financial", href: "#" },
    ],
  },
];

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com", icon: InstagramIcon },
  { label: "Pinterest", href: "https://pinterest.com", icon: PinterestIcon },
  { label: "X (Twitter)", href: "https://x.com", icon: XIcon },
  { label: "LinkedIn", href: "https://linkedin.com", icon: LinkedinIcon },
];
