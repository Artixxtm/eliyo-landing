import type { Metadata } from "next";
import { localeConfig, localeOrder } from "./resource-copy";

export const siteOrigin = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://eliyo.app").origin;

export function localizedAlternates(suffix = "") {
  const languages = Object.fromEntries(localeOrder.map((locale) => {
    const { lang, prefix } = localeConfig[locale];
    return [lang, `${prefix}${suffix}` || "/"];
  }));

  return { ...languages, "x-default": languages.en };
}

const socialImage = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Eliyo personal car assistant",
};

export function createPageMetadata({
  title,
  description,
  path,
  locale,
  suffix = "",
}: {
  title: string;
  description: string;
  path: string;
  locale: string;
  suffix?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
      languages: localizedAlternates(suffix),
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "Eliyo",
      locale,
      type: "website",
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage.url],
    },
  };
}
