# CineStream — streaming landing page

A Next.js (App Router, JavaScript) build of the CineStream landing page:
dark "cinema" surfaces, lemon accents, a bent-screen hero carousel and
choreographed motion throughout.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Stack

| Concern        | Library |
| -------------- | ------- |
| Framework      | Next.js 16 (App Router, Turbopack) |
| Styling        | Tailwind CSS v4 (tokens in `src/app/globals.css` `@theme`) |
| Motion         | Framer Motion (layout, gestures, scroll, variants) |
| Smooth scroll  | Lenis |
| Icons          | lucide-react (+ hand-drawn brand marks, Lucide dropped them) |
| Utilities      | clsx + tailwind-merge (`cn`) |
| Font           | Outfit via `next/font` (self-hosted, Gilroy-like geometric) |

## Folder structure (module-based)

```
src/
├─ app/                     # routing only: layout, page, global tokens
│  ├─ (auth)/               #  /login + /signup share one layout (AuthShell)
│  └─ (app)/dashboard/      #  signed-in area: home, discover, series, movies, anime,
│                           #  my-list, continue-watching, coming-soon (shared layout)
├─ modules/                 # one folder per page feature, self-contained
│  ├─ intro/                #  splash → logo flight → unlock (context + overlay)
│  ├─ navbar/               #  NavPill, search, mobile menu, sticky glass bar
│  ├─ hero/                 #  headline + bent-screen CurvedCarousel
│  ├─ features/             #  "Whats different?" cards with guide lines
│  ├─ taste/                #  coverflow carousel + pill pagination
│  ├─ production/           #  "Video Production Platform" split section
│  ├─ popular/              #  grow-from-dot tabs + scroll-linked poster rows
│  ├─ plans/                #  pricing tiers + monthly/yearly toggle
│  ├─ devices/              #  "watch on every screen" TV + phone showcase
│  ├─ faq/                  #  accordion + support card
│  ├─ newsletter/           #  curved lemon CTA + subscribe form
│  ├─ auth/                 #  login / signup forms, validation, demo session cookie
│  ├─ dashboard/            #  collapsible sidebar + drawer, top bar, page views, rows
│  └─ footer/
│     ├─ components/
│     ├─ data/              #  copy & content live next to the feature
│     ├─ hooks/  lib/       #  feature-only logic (when needed)
│     └─ index.js           #  public API: import from "@/modules/<name>"
└─ shared/                  # reusable, feature-agnostic building blocks
   ├─ components/  (ui, motion, shape, decor, icons, brand)
   ├─ hooks/       (useCarousel, useElementSize, useMediaQuery)
   ├─ lib/         (cn, motion tokens, curved-shape geometry)
   ├─ providers/   (SmoothScroll, Motion)
   ├─ data/media.js  # single image registry
   └─ config/site.js
```

Rule of thumb: **modules may import from `shared`, never from each other's
internals** — only through a module's `index.js` (e.g. navbar uses
`@/modules/intro`).

## Design system

- **Colour**: `ink #0E0F12` (page), `surface #1C1D20` / `surface-2` (cards),
  `lemon #FCF6A1` (brand accent), `olive #77723F` (icon tiles).
- **Themes**: dark (default) and light, switched by `ThemeToggle` (navbar,
  sticky bar, mobile menu). The choice is saved, applied before first paint
  and revealed with a circular View Transition. Components use semantic
  tokens only (`canvas`, `surface`, `surface-2`, `fg`, `accent`, `tile`,
  `lemon`). `ink` and `white` are reserved for text on lemon and on photos.
- **Type scale**: `text-display`, `text-title`, `text-heading`, `text-lead`,
  `text-body`, `text-small`, `text-caption` (fluid `@theme` tokens, also
  registered with tailwind-merge in `shared/lib/cn.js`).
- **Brand**: the cursor triangle is the logo mark (`BrandMark`) and the
  favicon (`app/icon.svg`, `favicon.ico`, `apple-icon.png`).
- **Spacing & shape**: every content section uses the `section-y` rhythm.
  Content follows a heading at `mt-10 md:mt-14`. Cards use `rounded-card`
  (1.75rem); the lemon panels use the curved surface.
- **Shape language**: the "bent screen". `shared/lib/shapes.js` builds a
  rounded-rect SVG path whose edges bow downward. `CurvedSurface` applies it
  as a `clip-path` and spring-animates the bow. The hero and coverflow apply
  the same arc to whole carousels (shear + lift per slot).
- **Motion tokens** (`shared/lib/motion.js`): one easing family
  (`EASE_OUT` / `EASE_IN_OUT`), shared springs, `fadeUp`, and a common
  viewport config. Choreography mirrors the reference video:
  - `RevealText`: headlines brighten word by word (blur → sharp).
  - `GrowPill`: pills (nav, buttons, tabs, email field) start as a dot,
    pop to a circle, then stretch open from the centre.
  - `TypeText` / `useTypewriter`: button labels, the footer wordmark and
    the email placeholder type themselves in once their pill is open.
  - **Bubble hover** (`bubble` utility in `globals.css`): every button
    fills from the middle of its bottom edge with a bubble that floods the
    pill and drains back down on leave. Variants set `--bubble-fill`.
    Hover-capable pointers only; keyboard focus shows the same fill.
- **Accessibility**: keyboard-operable carousels (← →), ARIA tablist with
  roving focus, live regions for slide changes, visible focus rings,
  `prefers-reduced-motion` honoured (Framer `MotionConfig`, Lenis disabled,
  scroll-linked drift disabled, intro skipped).

## Swapping in real artwork

The artwork in `public/media` is from David Revoy's
[Pepper&Carrot](https://www.peppercarrot.com), licensed
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). It has been
cropped and resized for each slot (16:9 hero, 2:3 posters, 1:1 tiles), and
the required credit is shown in the footer (`MEDIA_CREDIT`). Every image is referenced through
`src/shared/data/media.js`, so replace files or paths there and every
section updates.

## Real movies (TMDB) and free films

**Movies page with real data.** `/dashboard/movies` shows live films from
[The Movie Database](https://www.themoviedb.org): trending, in cinemas,
popular, top rated and upcoming, plus search, a detail page per film
(`/dashboard/movies/[id]`: cast, trailer, similar titles) and official
YouTube trailers.

1. Create a free account at themoviedb.org, then go to
   *Settings → API* and request an API key (choose "Developer", personal use).
2. Create `.env.local` in the project root (it is git-ignored) with **one** of:

   ```bash
   TMDB_API_KEY=your_v3_api_key
   # or
   TMDB_READ_ACCESS_TOKEN=your_v4_read_access_token
   ```

3. Restart `npm run dev`.

Without a key the page falls back to the built-in catalogue (and shows a
setup hint in development). The key stays on the server: pages call
`src/modules/tmdb/lib/tmdb.js`, and search goes through
`/api/tmdb/search`. TMDB's free API is for non-commercial use, and its
terms ask apps to credit TMDB (logo plus "This product uses the TMDB API
but is not endorsed or certified by TMDB") somewhere visible.

**Free full-length films.** `/dashboard/free-movies` streams the Blender
Foundation open movies (Sintel, Big Buck Bunny, Tears of Steel, Elephants
Dream), which are licensed Creative Commons Attribution, from the Internet
Archive. The player (`src/modules/watch/components/VideoPlayer.jsx`) has
custom controls, keyboard shortcuts, picture in picture, playback speed,
and remembers where you stopped.
