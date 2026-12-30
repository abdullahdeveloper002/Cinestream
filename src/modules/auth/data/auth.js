import { MEDIA } from "@/shared/data/media";

/** Artwork that cycles in the full page backdrop behind the form. */
export const SHOWCASE_SLIDES = [
  {
    id: "lantern-night",
    image: MEDIA.wide.lanternNight,
    eyebrow: "Now streaming",
    title: "Lantern Night",
    caption: "A quiet forest, a glowing path and a cat who knows the way home.",
  },
  {
    id: "sky-riders",
    image: MEDIA.wide.skyRiders,
    eyebrow: "New season",
    title: "Sky Riders",
    caption: "Broomsticks, floating islands and the friends worth flying for.",
  },
  {
    id: "city-of-rain",
    image: MEDIA.wide.cityOfRain,
    eyebrow: "Critics' pick",
    title: "City of Rain",
    caption: "Every umbrella in the old town hides a story. Some hide two.",
  },
];

export const AUTH_COPY = {
  login: {
    title: "Welcome back",
    subtitle: "Log in to pick up right where you left off.",
    submit: "Log in",
    switchPrompt: "New to CineStream?",
    switchLabel: "Create an account",
    switchHref: "/signup",
    successTitle: "You're in",
    successText: "Your watchlist and progress are ready on every screen.",
  },
  signup: {
    title: "Create your account",
    subtitle: "Start your free trial. Cancel any time.",
    submit: "Create account",
    switchPrompt: "Already have an account?",
    switchLabel: "Log in",
    switchHref: "/login",
    successTitle: "Your account is ready",
    successText:
      "We've sent a confirmation link to your inbox. Enjoy your first stream.",
  },
};

/** Plan names, so /signup?plan=… can confirm the plan picked on the pricing cards. */
export const PLAN_LABELS = {
  basic: "Basic",
  standard: "Standard",
  premium: "Premium",
};
