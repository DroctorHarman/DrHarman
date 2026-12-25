import type { NextConfig } from "next";

// The dashboard is previewed inside Arena's browser iframe. In development we
// allow that preview origin; production keeps the strict DENY policy.
const isDev = process.env.NODE_ENV !== "production";

const nextConfig: NextConfig = {
  // Arena/Vercel preview iframes serve the app from *.e2b.app; without this the
  // dev server blocks its own HMR/asset requests cross-origin.
  allowedDevOrigins: ["*.e2b.app"],
  async redirects() {
    return [{ source: "/education", destination: "/conditions", permanent: false }];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          ...(isDev ? [] : [{ key: "X-Frame-Options", value: "DENY" }]),
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' https://vercel-insights.com",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: blob: https:",
              "font-src 'self' data:",
              "connect-src 'self' https://vercel-insights.com https://*.vercel-insights.com",
              `frame-ancestors ${isDev ? "'self' https://*.e2b.app" : "'none'"}`,
              "base-uri 'self'",
              "form-action 'self'",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
