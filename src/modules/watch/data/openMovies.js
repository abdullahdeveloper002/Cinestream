/**
 * Free, legal, full-length films: the Blender Foundation open movies.
 * Each is released under a Creative Commons Attribution licence, so it may
 * be streamed and shared as long as the credit below is shown. The files
 * are streamed from the Internet Archive; the stills in /public/media/open
 * are frames from the films themselves.
 */
export const OPEN_MOVIES = [
  {
    slug: "sintel",
    title: "Sintel",
    year: 2010,
    minutes: 15,
    genre: "Fantasy",
    age: "13+",
    director: "Colin Levy",
    synopsis:
      "A lonely girl nurses a wounded baby dragon back to health. When he is taken, she crosses a frozen world to find him, whatever it costs.",
    art: "/media/open/sintel.jpg",
    src: "https://archive.org/download/Sintel/sintel-2048-stereo.mp4",
    source: "https://archive.org/details/Sintel",
    site: "https://durian.blender.org",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
  },
  {
    slug: "big-buck-bunny",
    title: "Big Buck Bunny",
    year: 2008,
    minutes: 10,
    genre: "Comedy",
    age: "All",
    director: "Sacha Goedegebure",
    synopsis:
      "A gentle giant rabbit's perfect morning in the meadow is ruined by three bored bullies. So he plans a revenge as elaborate as it is fluffy.",
    art: "/media/open/big-buck-bunny.jpg",
    src: "https://archive.org/download/BigBuckBunnyFULLHD60FPS/Big%20Buck%20Bunny%20-%20FULL%20HD%2060FPS.mp4",
    source: "https://archive.org/details/BigBuckBunnyFULLHD60FPS",
    site: "https://peach.blender.org",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
  },
  {
    slug: "tears-of-steel",
    title: "Tears of Steel",
    year: 2012,
    minutes: 12,
    genre: "Sci-fi",
    age: "13+",
    director: "Ian Hubert",
    synopsis:
      "In a future Amsterdam, a band of scientists try to stop an army of robots by reliving the one moment that started it all: a breakup.",
    art: "/media/open/tears-of-steel.jpg",
    src: "https://archive.org/download/Tears-of-Steel/tears_of_steel_1080p.mp4",
    source: "https://archive.org/details/Tears-of-Steel",
    site: "https://mango.blender.org",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
  },
  {
    slug: "elephants-dream",
    title: "Elephants Dream",
    year: 2006,
    minutes: 11,
    genre: "Sci-fi",
    age: "7+",
    director: "Bassam Kurdali",
    synopsis:
      "Two men wander an endless, impossible machine. Old Proog sees wonders around every corner; young Emo only sees the danger.",
    art: "/media/open/elephants-dream.jpg",
    src: "https://archive.org/download/satplus-elephants-dream/elephantsdream-720-h264-st-aac.mp4",
    source: "https://archive.org/details/satplus-elephants-dream",
    site: "https://orange.blender.org",
    license: "CC BY 2.5",
    licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
  },
];

export const openMovieBySlug = (slug) =>
  OPEN_MOVIES.find((m) => m.slug === slug) ?? null;

/** The film after this one, wrapping round: "Up next" when one ends. */
export function nextOpenMovie(slug) {
  const i = OPEN_MOVIES.findIndex((m) => m.slug === slug);
  return OPEN_MOVIES[(i + 1) % OPEN_MOVIES.length];
}

export const OPEN_MOVIES_CREDIT =
  "Films © Blender Foundation, released under Creative Commons Attribution.";
