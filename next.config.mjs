/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // posters, backdrops and cast photos from The Movie Database
    remotePatterns: [new URL("https://image.tmdb.org/t/p/**")],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
