import { siteOrigin } from "./site-metadata";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/control/", "/api/internal/", "/invite/", "/r/"],
    },
    sitemap: `${siteOrigin}/sitemap.xml`,
  };
}
