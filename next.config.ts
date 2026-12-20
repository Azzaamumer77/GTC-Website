import type { NextConfig } from "next";

// Set LARAVEL_URL on the server to the internal Laravel address.
// VPS example:  LARAVEL_URL=http://127.0.0.1:8080
// Local dev:    uses the XAMPP Apache path below
const LARAVEL = process.env.LARAVEL_URL ?? "http://localhost/laravel-dummy/public";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.google.com",
        pathname: "/s2/favicons**",
      },
      // Allow images served from the same domain's /storage path
      {
        protocol: "https",
        hostname: "globetrekconsultants.com",
        pathname: "/storage/**",
      },
    ],
  },
  async redirects() {
    // Turkey-only for now: the multi-country overview goes straight to Turkey.
    return [
      { source: "/destinations", destination: "/destinations/turkey", permanent: false },
      // Other countries are not offered yet — send visitors to the Turkey page
      ...["uk", "malaysia", "canada", "europe"].map((slug) => ({
        source: "/destinations/" + slug,
        destination: "/destinations/turkey",
        permanent: false,
      })),
      // Old per-service URLs → sections of the single /services page
      { source: "/services/:slug(admissions|visa|airport|scholarships|test-prep|pre-departure)", destination: "/services#:slug", permanent: false },
      { source: "/testimonials", destination: "/students", permanent: false },
    ];
  },
  async rewrites() {
    return [
      // /admin  →  Laravel CRM SPA (local dev only; on VPS Nginx handles this)
      {
        source: "/admin",
        destination: `${LARAVEL}/admin`,
      },
      // /crm-api/*  →  Laravel API  (browser-side API calls, no CORS needed)
      {
        source: "/crm-api/:path*",
        destination: `${LARAVEL}/api/v1/:path*`,
      },
      // /storage/*  →  Laravel uploaded files
      {
        source: "/storage/:path*",
        destination: `${LARAVEL}/storage/:path*`,
      },
    ];
  },
};

export default nextConfig;
