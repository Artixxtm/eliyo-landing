import type { MetadataRoute } from "next";
import { localeOrder } from "./resource-copy";
import { localizedAlternates, siteOrigin } from "./site-metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const resources = ["", "/lab", "/privacy", "/terms", "/support", "/delete-account"] as const;

  return resources.flatMap((resource) => {
    const languages = Object.fromEntries(
      Object.entries(localizedAlternates(resource)).map(([language, path]) => [language, new URL(path, siteOrigin).href]),
    );

    return localeOrder.map((locale) => ({
      url: languages[locale],
      alternates: { languages },
    }));
  });
}
