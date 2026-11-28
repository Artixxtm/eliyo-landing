"use client";

import Image from "next/image";
import { useEffect } from "react";
import { FaInstagram, FaLinkedinIn, FaThreads } from "react-icons/fa6";
import { localeConfig, localizedPath, resourceCopy } from "./resource-copy";
import type { Locale } from "./site-copy";
import { socialProfiles } from "./site-socials";

export const OPEN_COOKIE_SETTINGS_EVENT = "eliyo:open-cookie-settings";

const footerLabels = {
  en: { resources: "Legal and support", social: "Eliyo on social media" },
  uk: { resources: "Правова інформація та підтримка", social: "Eliyo в соцмережах" },
  pl: { resources: "Informacje prawne i pomoc", social: "Eliyo w mediach społecznościowych" },
  ru: { resources: "Правовая информация и поддержка", social: "Eliyo в соцсетях" },
} satisfies Record<Locale, { resources: string; social: string }>;

const socialIcons = { Instagram: FaInstagram, Threads: FaThreads, LinkedIn: FaLinkedinIn };

export function SiteFooter({
  locale,
  landing = false,
}: {
  locale: Locale;
  landing?: boolean;
}) {
  const t = resourceCopy[locale];

  useEffect(() => {
    document.documentElement.lang = localeConfig[locale].lang;
  }, [locale]);

  const links = (
    <nav className="site-footer__links" aria-label={footerLabels[locale].resources}>
      <a href={localizedPath(locale, "privacy")}>{t.footer.privacy}</a>
      <a href={localizedPath(locale, "terms")}>{t.footer.terms}</a>
      <a href={localizedPath(locale, "support")}>{t.footer.support}</a>
      <a href={localizedPath(locale, "delete-account")}>{t.footer.deleteAccount}</a>
      <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT))}>
        {t.footer.cookieSettings}
      </button>
    </nav>
  );

  const socials = (
    <nav className="site-footer__socials" aria-label={footerLabels[locale].social}>
      {socialProfiles.map(({ name, url }) => {
        const Icon = socialIcons[name];

        return (
          <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name}>
            <Icon aria-hidden="true" focusable="false" />
          </a>
        );
      })}
    </nav>
  );

  if (landing) {
    return (
      <footer className="site-footer site-footer--landing" id="footer">
        <div className="site-footer__landing-main">
          <a className="site-footer__brand" href="#top">
            <Image src="/eliyo-mark.svg" width={27} height={30} alt="" />
            <span>Eliyo</span>
          </a>
          {socials}
          <a
            className="site-footer__product-hunt"
            href="https://www.producthunt.com/products/eliyo?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-eliyo"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1332458&theme=light&t=1795723342298"
              alt="Eliyo - Your personal car assistant | Product Hunt"
              width={250}
              height={54}
              referrerPolicy="no-referrer"
              unoptimized
            />
          </a>
        </div>
        <div className="site-footer__landing-bottom">
          {links}
          <div className="site-footer__landing-meta">
            <a href="mailto:eliyo.app@gmail.com">eliyo.app@gmail.com</a>
            <span>{t.footer.copyright}</span>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="site-footer">
      <span className="site-footer__copyright">{t.footer.copyright}</span>
      {links}
      {socials}
    </footer>
  );
}
