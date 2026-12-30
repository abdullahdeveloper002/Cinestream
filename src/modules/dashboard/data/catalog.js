import { MEDIA } from "@/shared/data/media";

/**
 * Every title the dashboard shows. `art` is 16:9 key art (spotlight and
 * continue watching), `poster` a 2:3 or 1:1 tile. Ratings are out of 5.
 */
export const CATALOG = {
  "sky-riders": {
    title: "Sky Riders",
    kind: "Series",
    genre: "Adventure",
    year: 2024,
    rating: 4.8,
    length: "3 seasons",
    age: "7+",
    art: MEDIA.wide.skyRiders,
    poster: MEDIA.tall.skyIsland,
    synopsis:
      "Broomsticks, floating islands and the friends worth flying for. Season two picks up above the cloud line.",
  },
  "dragons-hoard": {
    title: "Dragon's Hoard",
    kind: "Movie",
    genre: "Fantasy",
    year: 2024,
    rating: 4.7,
    length: "1h 52m",
    age: "10+",
    art: MEDIA.wide.dragonsHoard,
    poster: MEDIA.square.sleepingDragon,
    synopsis:
      "A young witch, a sleeping dragon and a treasure that is not at all what the village thinks it is.",
  },
  "city-of-rain": {
    title: "City of Rain",
    kind: "Series",
    genre: "Drama",
    year: 2021,
    rating: 4.6,
    length: "2 seasons",
    age: "13+",
    art: MEDIA.wide.cityOfRain,
    poster: MEDIA.tall.rainyHood,
    synopsis:
      "Every umbrella in the old town hides a story. Some hide two. A slow, beautiful drama about the people who stay.",
  },
  "into-the-green": {
    title: "Into the Green",
    kind: "Movie",
    genre: "Family",
    year: 2023,
    rating: 4.5,
    length: "1h 38m",
    age: "All",
    art: MEDIA.wide.intoTheGreen,
    poster: MEDIA.square.forestRun,
    synopsis:
      "Two friends follow a lost cat deep into a forest that remembers everyone who ever walked it.",
  },
  "lantern-night": {
    title: "Lantern Night",
    kind: "Movie",
    genre: "Mystery",
    year: 2023,
    rating: 4.4,
    length: "1h 44m",
    age: "10+",
    art: MEDIA.wide.lanternNight,
    poster: MEDIA.square.lanternWell,
    synopsis:
      "A quiet forest, a glowing path and a cat who knows the way home.",
  },
  "autumn-rendezvous": {
    title: "Autumn Rendezvous",
    kind: "Movie",
    genre: "Romance",
    year: 2025,
    rating: 4.3,
    length: "1h 41m",
    age: "13+",
    art: MEDIA.wide.autumnRendezvous,
    poster: MEDIA.tall.springPages,
    synopsis: "One bench, one season, two people who keep almost meeting.",
  },
  "the-market": {
    title: "The Market",
    kind: "Series",
    genre: "Comedy",
    year: 2025,
    rating: 4.5,
    length: "1 season",
    age: "7+",
    art: MEDIA.wide.market,
    poster: MEDIA.square.alleyCats,
    synopsis:
      "Potions at half price, a goat that runs the stall next door and a very long Saturday.",
  },
  "enchanted-pages": {
    title: "Enchanted Pages",
    kind: "Anime",
    genre: "Fantasy",
    year: 2024,
    rating: 4.9,
    length: "24 episodes",
    age: "10+",
    art: MEDIA.wide.enchantedPages,
    poster: MEDIA.tall.crownOfKomona,
    synopsis:
      "A library where every book is a door, and a librarian who has stopped counting the ones left open.",
  },
  "sky-island": {
    title: "Sky Island",
    kind: "Anime",
    genre: "Adventure",
    year: 2024,
    rating: 4.7,
    length: "12 episodes",
    age: "7+",
    poster: MEDIA.tall.skyIsland,
  },
  "ember-queen": {
    title: "Ember Queen",
    kind: "Anime",
    genre: "Fantasy",
    year: 2023,
    rating: 4.8,
    length: "26 episodes",
    age: "13+",
    poster: MEDIA.tall.emberQueen,
  },
  "lotus-lake": {
    title: "Lotus Lake",
    kind: "Anime",
    genre: "Slice of life",
    year: 2025,
    rating: 4.6,
    length: "12 episodes",
    age: "All",
    poster: MEDIA.tall.lotusLake,
  },
  "hooded-wanderer": {
    title: "Hooded Wanderer",
    kind: "Series",
    genre: "Mystery",
    year: 2022,
    rating: 4.5,
    length: "2 seasons",
    age: "13+",
    poster: MEDIA.tall.hoodedWanderer,
  },
  "crown-of-komona": {
    title: "Crown of Komona",
    kind: "Series",
    genre: "Drama",
    year: 2024,
    rating: 4.6,
    length: "1 season",
    age: "13+",
    poster: MEDIA.tall.crownOfKomona,
  },
  "spring-pages": {
    title: "Spring Pages",
    kind: "Movie",
    genre: "Romance",
    year: 2023,
    rating: 4.2,
    length: "1h 36m",
    age: "All",
    poster: MEDIA.tall.springPages,
  },
  "night-flight": {
    title: "Night Flight",
    kind: "Anime",
    genre: "Adventure",
    year: 2022,
    rating: 4.7,
    length: "13 episodes",
    age: "10+",
    poster: MEDIA.tall.nightFlight,
  },
  "rainy-hood": {
    title: "Rainy Hood",
    kind: "Series",
    genre: "Drama",
    year: 2023,
    rating: 4.3,
    length: "1 season",
    age: "10+",
    poster: MEDIA.tall.rainyHood,
  },
  "kaze-road": {
    title: "Kaze Road",
    kind: "Anime",
    genre: "Adventure",
    year: 2024,
    rating: 4.6,
    length: "12 episodes",
    age: "7+",
    poster: MEDIA.square.rainbowBroom,
  },
  "holiday-glow": {
    title: "Holiday Glow",
    kind: "Movie",
    genre: "Family",
    year: 2022,
    rating: 4.4,
    length: "1h 29m",
    age: "All",
    poster: MEDIA.square.holidayGlow,
  },
  "tree-house": {
    title: "Tree House",
    kind: "Animation",
    genre: "Family",
    year: 2025,
    rating: 4.5,
    length: "20 episodes",
    age: "All",
    poster: MEDIA.square.forestRun,
  },
  "alley-cats": {
    title: "Alley Cats",
    kind: "Series",
    genre: "Comedy",
    year: 2022,
    rating: 4.3,
    length: "2 seasons",
    age: "All",
    poster: MEDIA.square.alleyCats,
  },
  "sky-lanterns": {
    title: "Sky Lanterns",
    kind: "Animation",
    genre: "Family",
    year: 2021,
    rating: 4.4,
    length: "1h 25m",
    age: "All",
    poster: MEDIA.square.heartBalloons,
  },
  pepper: {
    title: "Pepper",
    kind: "Series",
    genre: "Comedy",
    year: 2024,
    rating: 4.8,
    length: "3 seasons",
    age: "All",
    poster: MEDIA.square.pepper,
  },
  "lantern-well": {
    title: "Lantern Well",
    kind: "Movie",
    genre: "Mystery",
    year: 2023,
    rating: 4.2,
    length: "1h 47m",
    age: "10+",
    poster: MEDIA.square.lanternWell,
  },
  "sunset-temple": {
    title: "Sunset Temple",
    kind: "Anime",
    genre: "Adventure",
    year: 2023,
    rating: 4.5,
    length: "12 episodes",
    age: "10+",
    poster: MEDIA.square.sunsetTemple,
  },
  "dragon-rider": {
    title: "Dragon Rider",
    kind: "Anime",
    genre: "Fantasy",
    year: 2025,
    rating: 4.7,
    length: "24 episodes",
    age: "10+",
    poster: MEDIA.square.dragonRider,
  },
  waterfall: {
    title: "Waterfall",
    kind: "Movie",
    genre: "Drama",
    year: 2022,
    rating: 4.1,
    length: "1h 58m",
    age: "13+",
    poster: MEDIA.square.waterfall,
  },
  dawn: {
    title: "Dawn",
    kind: "Series",
    genre: "Drama",
    year: 2025,
    rating: 4.4,
    length: "1 season",
    age: "13+",
    poster: MEDIA.square.dawn,
  },
  "winter-fairies": {
    title: "Winter Fairies",
    kind: "Animation",
    genre: "Family",
    year: 2021,
    rating: 4.3,
    length: "1h 22m",
    age: "All",
    poster: MEDIA.square.winterFairies,
  },
  "spooky-house": {
    title: "Spooky House",
    kind: "Animation",
    genre: "Comedy",
    year: 2023,
    rating: 4.2,
    length: "16 episodes",
    age: "7+",
    poster: MEDIA.square.spookyHouse,
  },
  cozy: {
    title: "Cozy",
    kind: "Series",
    genre: "Slice of life",
    year: 2024,
    rating: 4.6,
    length: "2 seasons",
    age: "All",
    poster: MEDIA.square.cozy,
  },
  "rabbit-hole": {
    title: "Rabbit Hole",
    kind: "Anime",
    genre: "Mystery",
    year: 2024,
    rating: 4.5,
    length: "12 episodes",
    age: "10+",
    poster: MEDIA.square.rabbitHole,
  },
};

export const titleById = (id) => ({ id, ...CATALOG[id] });

/** One-line description for titles that have no synopsis of their own. */
export function blurb(item) {
  if (item.synopsis) return item.synopsis;
  const kind = item.kind === "Movie" ? "film" : item.kind.toLowerCase();
  return `A ${item.genre.toLowerCase()} ${kind} from ${item.year}, rated ${item.rating} by viewers like you.`;
}

/** Every title, in editorial ("popular") order. */
export const ALL_TITLES = Object.keys(CATALOG).map(titleById);

/** Copy for the Series / Movies / Anime pages. `kind` filters the catalogue. */
export const KIND_PAGES = {
  series: {
    kind: "Series",
    title: "Series",
    description:
      "Binge-worthy shows, from cosy slice of life to sweeping fantasy sagas.",
  },
  movies: {
    kind: "Movie",
    title: "Movies",
    description:
      "Feature-length adventures for movie night, all in up to 4K.",
  },
  anime: {
    kind: "Anime",
    title: "Anime",
    description:
      "Hand-drawn worlds, new simulcasts every week, subbed and dubbed.",
  },
};

export const SORTS = [
  { id: "popular", label: "Most popular" },
  { id: "rating", label: "Top rated" },
  { id: "newest", label: "Newest" },
  { id: "title", label: "A to Z" },
];

export function sortTitles(items, sort) {
  const list = [...items];
  if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
  else if (sort === "newest") list.sort((a, b) => b.year - a.year);
  else if (sort === "title") list.sort((a, b) => a.title.localeCompare(b.title));
  return list;
}

/** Rotating banner at the top of the dashboard. */
export const SPOTLIGHT = [
  { id: "sky-riders", badge: "New season", cta: "Play S2 · E1" },
  { id: "enchanted-pages", badge: "Top rated", cta: "Play E1" },
  { id: "dragons-hoard", badge: "New movie", cta: "Play" },
].map((s) => ({ ...titleById(s.id), ...s }));

export const CONTINUE_WATCHING = [
  {
    id: "city-of-rain",
    episode: "S2 · E4",
    left: "18 min left",
    progress: 0.62,
  },
  {
    id: "into-the-green",
    episode: "Movie",
    left: "41 min left",
    progress: 0.58,
  },
  { id: "the-market", episode: "S1 · E7", left: "9 min left", progress: 0.81 },
  { id: "lantern-night", episode: "Movie", left: "1h 12m left", progress: 0.3 },
  {
    id: "autumn-rendezvous",
    episode: "Movie",
    left: "26 min left",
    progress: 0.74,
  },
].map((c) => ({ ...titleById(c.id), ...c }));

export const TOP_TEN = [
  "ember-queen",
  "sky-island",
  "night-flight",
  "crown-of-komona",
  "lotus-lake",
  "hooded-wanderer",
  "rainy-hood",
  "spring-pages",
].map(titleById);

/** Browse grid (square tiles) and its filters. */
export const BROWSE = [
  "kaze-road",
  "pepper",
  "dragon-rider",
  "cozy",
  "holiday-glow",
  "tree-house",
  "alley-cats",
  "sunset-temple",
  "rabbit-hole",
  "dawn",
  "sky-lanterns",
  "lantern-well",
  "winter-fairies",
  "spooky-house",
  "waterfall",
  "dragons-hoard",
].map(titleById);
export const BROWSE_FILTERS = ["All", "Series", "Movie", "Anime", "Animation"];
export const FILTER_LABELS = {
  All: "All",
  Series: "Series",
  Movie: "Movies",
  Anime: "Anime",
  Animation: "Animation",
};

/** Right rail. */
export const WEEK_STATS = [
  {
    id: "time",
    label: "Watch time",
    value: "12h 40m",
    delta: "+2h 10m",
    up: true,
  },
  { id: "episodes", label: "Episodes", value: "18", delta: "+5", up: true },
  {
    id: "streak",
    label: "Day streak",
    value: "6",
    delta: "Best so far",
    up: null,
  },
];

export const UP_NEXT = [
  {
    id: "sky-riders",
    episode: "S2 · E5 · Cloud Harbour",
    when: "Tonight, 8:00 PM",
  },
  {
    id: "enchanted-pages",
    episode: "E9 · The Open Door",
    when: "Tomorrow, 6:30 PM",
  },
  { id: "the-market", episode: "S1 · E8 · Goat Day", when: "Fri, 7:00 PM" },
].map((u) => ({ ...titleById(u.id), ...u }));

/** Release calendar (Fridays). The home panel shows the first three. */
export const COMING_SOON = [
  {
    id: "dragon-rider",
    day: "08",
    month: "Jan",
    weekday: "Fri",
    group: "January 2027",
    note: "Season 2",
  },
  {
    id: "dawn",
    day: "15",
    month: "Jan",
    weekday: "Fri",
    group: "January 2027",
    note: "Series premiere",
  },
  {
    id: "rabbit-hole",
    day: "22",
    month: "Jan",
    weekday: "Fri",
    group: "January 2027",
    note: "New episodes",
  },
  {
    id: "winter-fairies",
    day: "29",
    month: "Jan",
    weekday: "Fri",
    group: "January 2027",
    note: "Holiday special",
  },
  {
    id: "spooky-house",
    day: "05",
    month: "Feb",
    weekday: "Fri",
    group: "February 2027",
    note: "Season 3",
  },
  {
    id: "sunset-temple",
    day: "12",
    month: "Feb",
    weekday: "Fri",
    group: "February 2027",
    note: "Film premiere",
  },
].map((c) => ({ ...titleById(c.id), ...c }));

export const NOTIFICATIONS = [
  {
    id: "n1",
    title: "Sky Riders season 2 is here",
    text: "All 10 episodes are ready to stream.",
    time: "2h ago",
    unread: true,
  },
  {
    id: "n2",
    title: "New on your list",
    text: "Ember Queen added 2 dubbed languages.",
    time: "Yesterday",
    unread: true,
  },
  {
    id: "n3",
    title: "Your plan renews soon",
    text: "Standard plan renews on Jan 30.",
    time: "3 days ago",
    unread: false,
  },
];
