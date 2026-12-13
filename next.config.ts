import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/o-nas",
        destination: "/#gospodarz",
        permanent: true,
      },
      {
        source: "/o-nas/",
        destination: "/#gospodarz",
        permanent: true,
      },
      {
        source: "/sala-koncertowa",
        destination: "/przestrzenie#sala-glowna",
        permanent: true,
      },
      {
        source: "/sala-koncertowa/",
        destination: "/przestrzenie#sala-glowna",
        permanent: true,
      },
      {
        source: "/sala-konferencyjne",
        destination: "/przestrzenie#sale-konferencyjne",
        permanent: true,
      },
      {
        source: "/sala-konferencyjne/",
        destination: "/przestrzenie#sale-konferencyjne",
        permanent: true,
      },
      {
        source: "/foyer",
        destination: "/przestrzenie#foyer",
        permanent: true,
      },
      {
        source: "/foyer/",
        destination: "/przestrzenie#foyer",
        permanent: true,
      },
      {
        source: "/kawiarnia",
        destination: "/przestrzenie#kawiarnia",
        permanent: true,
      },
      {
        source: "/kawiarnia/",
        destination: "/przestrzenie#kawiarnia",
        permanent: true,
      },
      {
        source: "/nasze-realizacje",
        destination: "/realizacje",
        permanent: true,
      },
      {
        source: "/nasze-realizacje/",
        destination: "/realizacje",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
