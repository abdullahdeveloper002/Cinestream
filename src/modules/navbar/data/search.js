import { CircleHelp, Gem, MonitorSmartphone } from "lucide-react";
import { MEDIA } from "@/shared/data/media";

/**
 * What the search overlay can find. This is a single-page landing, so each
 * result scrolls to the section where the title lives. `where` names that
 * section in the result row.
 */
const HERO = { href: "#home", where: "Featured" };
const TASTE = { href: "#taste", where: "Your taste" };
const POPULAR = { href: "#popular", where: "Popular" };

export const SEARCH_INDEX = [
  { id: "sky-riders", title: "Sky Riders", kind: "Series", genre: "Adventure", year: 2024, image: MEDIA.wide.skyRiders, ...HERO },
  { id: "into-the-green", title: "Into the Green", kind: "Movie", genre: "Family", year: 2023, image: MEDIA.wide.intoTheGreen, ...HERO },
  { id: "dragons-hoard", title: "Dragon's Hoard", kind: "Movie", genre: "Fantasy", year: 2024, image: MEDIA.wide.dragonsHoard, ...HERO },
  { id: "city-of-rain", title: "City of Rain", kind: "Series", genre: "Drama", year: 2021, image: MEDIA.wide.cityOfRain, ...HERO },
  { id: "lantern-night", title: "Lantern Night", kind: "Movie", genre: "Mystery", year: 2023, image: MEDIA.wide.lanternNight, ...HERO },
  { id: "autumn-rendezvous", title: "Autumn Rendezvous", kind: "Movie", genre: "Romance", year: 2025, image: MEDIA.wide.autumnRendezvous, ...HERO },
  { id: "sky-island", title: "Sky Island", kind: "Anime", genre: "Adventure", year: 2024, image: MEDIA.tall.skyIsland, ...TASTE },
  { id: "ember-queen", title: "Ember Queen", kind: "Anime", genre: "Fantasy", year: 2023, image: MEDIA.tall.emberQueen, ...TASTE },
  { id: "lotus-lake", title: "Lotus Lake", kind: "Anime", genre: "Slice of life", year: 2025, image: MEDIA.tall.lotusLake, ...TASTE },
  { id: "hooded-wanderer", title: "Hooded Wanderer", kind: "Series", genre: "Mystery", year: 2022, image: MEDIA.tall.hoodedWanderer, ...TASTE },
  { id: "crown-of-komona", title: "Crown of Komona", kind: "Series", genre: "Drama", year: 2024, image: MEDIA.tall.crownOfKomona, ...TASTE },
  { id: "spring-pages", title: "Spring Pages", kind: "Movie", genre: "Romance", year: 2023, image: MEDIA.tall.springPages, ...TASTE },
  { id: "night-flight", title: "Night Flight", kind: "Anime", genre: "Adventure", year: 2022, image: MEDIA.tall.nightFlight, ...TASTE },
  { id: "kaze-road", title: "Kaze Road", kind: "Anime", genre: "Adventure", year: 2024, image: MEDIA.square.rainbowBroom, ...POPULAR },
  { id: "sakura-lane", title: "Sakura Lane", kind: "Anime", genre: "Romance", year: 2023, image: MEDIA.square.cozy, ...POPULAR },
  { id: "pup-squad", title: "Pup Squad", kind: "Animation", genre: "Comedy", year: 2022, image: MEDIA.square.alleyCats, ...POPULAR },
  { id: "sky-lanterns", title: "Sky Lanterns", kind: "Animation", genre: "Family", year: 2021, image: MEDIA.square.heartBalloons, ...POPULAR },
  { id: "tree-house", title: "Tree House", kind: "Animation", genre: "Family", year: 2025, image: MEDIA.square.forestRun, ...POPULAR },
  { id: "night-shift", title: "Night Shift", kind: "Series", genre: "Thriller", year: 2024, image: MEDIA.square.spookyHouse, ...POPULAR },
];

/** Filter chips under the input. `kinds: null` matches everything. */
export const SEARCH_SCOPES = [
  { id: "all", label: "All", kinds: null },
  { id: "movies", label: "Movies", kinds: ["Movie"] },
  { id: "series", label: "Series", kinds: ["Series"] },
  { id: "anime", label: "Anime", kinds: ["Anime", "Animation"] },
];

/** Shown as posters before the user types. */
export const TRENDING_IDS = ["lotus-lake", "sky-riders", "ember-queen", "dragons-hoard", "night-flight", "kaze-road"];

export const QUICK_LINKS = [
  { label: "Plans & pricing", hint: "From $4.99 / month", href: "#plans", icon: Gem },
  { label: "Every screen", hint: "TV, phone, tablet, web", href: "#devices", icon: MonitorSmartphone },
  { label: "Help & FAQ", hint: "Answers in a minute", href: "#faq", icon: CircleHelp },
];
