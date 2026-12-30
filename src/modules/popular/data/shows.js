import { MEDIA } from "@/shared/data/media";

export const POPULAR_COPY = {
  title: "Popular shows",
  subtitle: "Online Streaming",
};

export const CATEGORIES = [
  { id: "movies", label: "Movies" },
  { id: "tv", label: "TV Shows" },
  { id: "animation", label: "Animation" },
  { id: "anime", label: "Anime" },
];

const IMAGES = Object.values(MEDIA.square);

const TITLES = {
  movies: [
    "Vintage Drive", "Good Boy", "Golden Mile", "Green Valley", "Summit", "Player One", "Spring Bloom", "The Pier",
    "Sand Sea", "Falls", "Violet", "Deep Woods", "Shutter", "Old Reel", "Long Path", "Weekend",
  ],
  tv: [
    "Night Shift", "Paws & Co.", "Sunset Diaries", "Hillside", "Base Camp", "Level Up", "Blossom Street", "Harbor",
    "Dust", "Wild Water", "Bloom", "The Grove", "Focus", "Rewind", "Trailheads", "Lazy Days",
  ],
  animation: [
    "Turbo Tails", "Pup Squad", "Sky Lanterns", "Meadow Mice", "Snow Peak", "Pixel Pals", "Petal Town", "Bay Buddies",
    "Dune Dash", "River Run", "Little Violet", "Tree House", "Snap!", "Toon Tape", "Path Finders", "Kick Back",
  ],
  anime: [
    "Kaze Road", "Inu Days", "Yuuhi", "Midori", "Yama", "Gēmu", "Sakura Lane", "Minato",
    "Suna", "Taki", "Sumire", "Mori", "Shashin", "Kinema", "Michi", "Yasumi",
  ],
};

const GENRES = ["Drama", "Comedy", "Adventure", "Family", "Thriller", "Fantasy", "Romance", "Mystery"];

/** Each category reuses the image pool in a different rotation so tabs feel distinct. */
function buildCategory(id, rotation) {
  return TITLES[id].map((title, i) => ({
    id: `${id}-${i}`,
    title,
    image: IMAGES[(i + rotation) % IMAGES.length],
    genre: GENRES[(i + rotation) % GENRES.length],
    year: 2019 + ((i + rotation) % 7),
  }));
}

export const SHOWS_BY_CATEGORY = {
  movies: buildCategory("movies", 0),
  tv: buildCategory("tv", 5),
  animation: buildCategory("animation", 9),
  anime: buildCategory("anime", 13),
};
