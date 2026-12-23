import type { NextConfig } from "next";

const isStaticExport = process.env.BUILD_TARGET === "static";
const isProd = process.env.NODE_ENV === "production";

const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isProd ? "" : " 'unsafe-eval'"}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "frame-src https://www.google.com https://maps.google.com",
  // ws/wss: Turbopack HMR in dev; keeps connect-src from blocking live reload
  `connect-src 'self'${isProd ? "" : " ws: wss:"}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const imageConfig = {
  loader: "custom" as const,
  loaderFile: "./src/lib/image-loader.ts",
  deviceSizes: [960, 1600, 1920, 2560],
  imageSizes: [480],
};

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Panel /admin (hasło demo w przeglądarce) tylko w `next dev`.
  // W buildzie produkcyjnym pliki *.dev.tsx nie tworzą tras.
  pageExtensions: isProd ? ["tsx", "ts"] : ["dev.tsx", "tsx", "ts"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: imageConfig,
  ...(isStaticExport
    ? {
        output: "export" as const,
        trailingSlash: true,
      }
    : {
        async redirects() {
          return [
            {
              source: "/sala-koncertowa",
              destination: "/przestrzenie/sala-glowna",
              permanent: true,
            },
            {
              source: "/sala-koncertowa/",
              destination: "/przestrzenie/sala-glowna",
              permanent: true,
            },
            {
              source: "/sala-konferencyjne",
              destination: "/przestrzenie/sale-konferencyjne",
              permanent: true,
            },
            {
              source: "/sala-konferencyjne/",
              destination: "/przestrzenie/sale-konferencyjne",
              permanent: true,
            },
            {
              source: "/foyer",
              destination: "/przestrzenie/foyer",
              permanent: true,
            },
            {
              source: "/foyer/",
              destination: "/przestrzenie/foyer",
              permanent: true,
            },
            {
              source: "/kawiarnia",
              destination: "/przestrzenie/kawiarnia",
              permanent: true,
            },
            {
              source: "/kawiarnia/",
              destination: "/przestrzenie/kawiarnia",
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
        async headers() {
          return [
            {
              source: "/(.*)",
              headers: [
                { key: "X-Content-Type-Options", value: "nosniff" },
                { key: "X-Frame-Options", value: "DENY" },
                {
                  key: "Referrer-Policy",
                  value: "strict-origin-when-cross-origin",
                },
                {
                  key: "Permissions-Policy",
                  value: "camera=(), microphone=(), geolocation=()",
                },
                {
                  key: "Strict-Transport-Security",
                  value: "max-age=31536000; includeSubDomains",
                },
                {
                  key: "Content-Security-Policy",
                  value: contentSecurityPolicy,
                },
              ],
            },
          ];
        },
      }),
};

export default nextConfig;
