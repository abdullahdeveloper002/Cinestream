/**
 * Central image registry. Every image in the UI resolves through here, so
 * swapping the artwork for real key art is a one-file change.
 *
 * Artwork: David Revoy, "Pepper&Carrot" (https://www.peppercarrot.com),
 * licensed CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/).
 * Cropped and resized for this site. The credit is shown in the footer.
 */
export const MEDIA_CREDIT = {
  author: "David Revoy",
  work: "Pepper&Carrot",
  workUrl: "https://www.peppercarrot.com",
  license: "CC BY 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
};

const src = (name) => `/media/${name}.jpg`;

export const MEDIA = {
  /** 16:9 key art: hero slides and the devices TV. */
  wide: {
    skyRiders: src("sky-riders"),
    intoTheGreen: src("into-the-green"),
    dragonsHoard: src("dragons-hoard"),
    cityOfRain: src("city-of-rain"),
    lanternNight: src("lantern-night"),
    autumnRendezvous: src("autumn-rendezvous"),
    market: src("the-market"),
    /** 16:10, production section. */
    enchantedPages: src("enchanted-pages"),
  },
  /** 2:3 posters: taste carousel and the devices phone. */
  tall: {
    skyIsland: src("sky-island"),
    emberQueen: src("ember-queen"),
    lotusLake: src("lotus-lake"),
    hoodedWanderer: src("hooded-wanderer"),
    crownOfKomona: src("crown-of-komona"),
    springPages: src("spring-pages"),
    nightFlight: src("night-flight"),
    rainyHood: src("rainy-hood"),
  },
  /** 1:1 tiles: popular shows grid. */
  square: {
    rainbowBroom: src("rainbow-broom"),
    holidayGlow: src("holiday-glow"),
    forestRun: src("forest-run"),
    alleyCats: src("alley-cats"),
    heartBalloons: src("heart-balloons"),
    pepper: src("pepper"),
    lanternWell: src("lantern-well"),
    sunsetTemple: src("sunset-temple"),
    dragonRider: src("dragon-rider"),
    waterfall: src("waterfall"),
    dawn: src("dawn"),
    winterFairies: src("winter-fairies"),
    spookyHouse: src("spooky-house"),
    sleepingDragon: src("sleeping-dragon"),
    cozy: src("cozy"),
    rabbitHole: src("rabbit-hole"),
  },
};
