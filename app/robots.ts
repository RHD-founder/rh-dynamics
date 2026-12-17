import type { MetadataRoute } from "next";
import { IS_APPS_SUBDOMAIN_LIVE } from "@/lib/apps-catalog";

export default function robots(): MetadataRoute.Robots {
  const disallowPaths = IS_APPS_SUBDOMAIN_LIVE
    ? ["/api/", "/seo-command", "/apps"]
    : ["/api/", "/seo-command"];

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/app-ads.txt"],
        disallow: disallowPaths,
      },
      {
        userAgent: ["Google-adstxt", "Mediapartners-Google"],
        allow: ["/", "/app-ads.txt"],
      },
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "GPTBot",
          "ChatGPT-User",
          "Google-Extended",
          "PerplexityBot",
          "ClaudeBot",
          "Applebot",
        ],
        allow: "/",
        disallow: disallowPaths,
      },
    ],
    sitemap: "https://rhdynamics.in/sitemap.xml",
  };
}
