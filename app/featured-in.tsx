import Image from "next/image";
import type { Locale } from "./site-copy";
import { founder } from "./site-founder";
import { socialProfiles } from "./site-socials";
import styles from "./featured-in.module.css";

type ArticleCredit = { name: string; url: string };

type PressArticle = {
  publisher: string;
  publisherName?: string;
  headline: string;
  datePublished: string;
  url: string;
  language: "en" | "uk";
  aboutFounder: boolean;
  sourceUrl?: string;
  logo?: { src: string; width: number; height: number; className?: string };
  author?: ArticleCredit;
  editor?: ArticleCredit;
};

const mistoArticleUrl = "https://misto.media/news/6171-ukrayinskyy-rozrobnyk-stvoryv-tsyfrovoho-pomichnyka-dlia-obliku-vytrat-i-remontu-avto";

const coverage: PressArticle[] = [
  {
    publisher: "dev.ua",
    headline: "Український розробник створив цифрового помічника для обслуговування автомобіля. Першу 1000 користувачів Eliyo він залучив через Threads",
    datePublished: "2026-11-16T12:01:00+02:00",
    url: "https://dev.ua/news/eliyo-1794815807",
    language: "uk",
    aboutFounder: true,
    logo: { src: "/press/dev-ua.svg", width: 99, height: 28 },
  },
  {
    publisher: "#ШОТАМ",
    headline: "План техоглядів, облік витрат і сімейний доступ: українець створив застосунок для водіїв",
    datePublished: "2026-11-17T12:57:08+00:00",
    url: "https://shotam.info/plan-tekhohliadiv-oblik-vytrat-i-simeynyy-dostup-ukrainets-stvoryv-zastosunok-dlia-vodiiv/",
    language: "uk",
    aboutFounder: true,
    logo: { src: "/press/shotam.svg", width: 132, height: 23 },
  },
  {
    publisher: "Lutsk Investment",
    headline: "Ukrainian developer created a digital assistant for car maintenance. He attracted the first 1000 Eliyo users through Threads",
    datePublished: "2026-11-16T10:01:00+02:00",
    url: "https://invest-ua.com/en/news/ukrayinskyy-rozrobnyk-stvoryv-tsyfrovoho-pomichnyka-dlya-obsluhovuvannya-avtomobilya-pershu-1000-korystuvachiv-eliyo-vin",
    language: "en",
    aboutFounder: true,
  },
  {
    publisher: "UKR.NET",
    headline: "Лучанам презентували цифрового помічника для обліку витрат і ремонту авто",
    datePublished: "2026-11-29T15:01:00+02:00",
    url: "https://www.ukr.net/news/details/lutsk/120744135.html",
    language: "uk",
    aboutFounder: false,
    sourceUrl: mistoArticleUrl,
    logo: { src: "/press/ukr-net.svg", width: 235, height: 69, className: styles.ukrNetLogo },
  },
  {
    publisher: "misto.media",
    headline: "Український розробник створив цифрового помічника для обліку витрат і ремонту авто",
    datePublished: "2026-11-29T15:00:00+02:00",
    url: mistoArticleUrl,
    language: "uk",
    aboutFounder: true,
    logo: { src: "/press/misto-media.svg", width: 130, height: 15 },
    author: { name: "Анна Артюх", url: "https://misto.media/authors/anna-artiukh" },
    editor: { name: "Тетяна Приймачок", url: "https://misto.media/authors/tetiana-pryymachok" },
  },
  {
    publisher: "Інформатор",
    publisherName: "Інформатор Україна",
    headline: "Український розробник створив застосунок Eliyo для обслуговування авто і набрав тисячу користувачів через Threads",
    datePublished: "2026-11-18T06:53:44+02:00",
    url: "https://informator.ua/uk/ukrajinskiy-rozrobnik-stvoriv-zastosunok-eliyo-dlya-obslugovuvannya-avto-i-nabrav-tisyachu-koristuvachiv-cherez-threads",
    language: "uk",
    aboutFounder: true,
    logo: { src: "/press/informator.svg", width: 144, height: 22 },
  },
];

const copy = {
  en: { heading: "Featured in", article: "Read about Eliyo in" },
  uk: { heading: "Про нас у медіа", article: "Читати про Eliyo в медіа" },
  pl: { heading: "O nas w mediach", article: "Przeczytaj o Eliyo w serwisie" },
  ru: { heading: "О нас в СМИ", article: "Читать о Eliyo в издании" },
} satisfies Record<Locale, { heading: string; article: string }>;

const siteUrl = "https://eliyo.app/";
const appId = `${siteUrl}#app`;
const productHuntProfile = "https://www.producthunt.com/products/eliyo";
const articleRefs = coverage.map(({ url }) => ({ "@id": url }));

const application = {
  "@type": "MobileApplication",
  "@id": appId,
  name: "Eliyo",
  url: siteUrl,
  description: "Eliyo is a personal car assistant for maintenance reminders, mileage, expenses, documents and service history. It is free to download and offers an optional Eliyo+ subscription.",
  operatingSystem: ["iOS", "Android"],
  applicationCategory: "UtilitiesApplication",
  applicationSubCategory: "Automotive",
  offers: { "@type": "Offer", name: "Free download", price: 0 },
  sameAs: [
    "https://apps.apple.com/us/app/eliyo-your-car-assistant/id6819023327",
    "https://play.google.com/store/apps/details?id=app.eliyo.mobile",
    "https://peerlist.io/artemnaumenko/project/eliyo--personal-car-assistant",
    ...socialProfiles.map(({ url }) => url),
    ...(process.env.NEXT_PUBLIC_ELIYO_PRODUCT_HUNT_LIVE === "true" ? [productHuntProfile] : []),
  ],
  creator: { "@id": founder.id },
  subjectOf: articleRefs,
};

const person = {
  "@type": "Person",
  "@id": founder.id,
  name: founder.name,
  alternateName: founder.alternateName,
  givenName: founder.givenName,
  familyName: founder.familyName,
  jobTitle: founder.jobTitle,
  description: founder.description,
  knowsAbout: founder.knowsAbout,
  sameAs: founder.profiles.map(({ url }) => url),
  subjectOf: coverage.filter(({ aboutFounder }) => aboutFounder).map(({ url }) => ({ "@id": url })),
};

const articles = coverage.map(
  ({ publisher, publisherName, headline, datePublished, url, language, author, editor, aboutFounder, sourceUrl }) => ({
    "@type": sourceUrl ? "WebPage" : "NewsArticle",
    "@id": url,
    url,
    headline,
    datePublished,
    inLanguage: language,
    publisher: { "@type": "Organization", name: publisherName ?? publisher },
    author: author && { "@type": "Person", ...author },
    editor: editor && { "@type": "Person", ...editor },
    about: [{ "@id": appId }, ...(aboutFounder ? [{ "@id": founder.id }] : [])],
    isBasedOn: sourceUrl && { "@id": sourceUrl },
  }),
);

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [application, person, ...articles],
};

export function FeaturedIn({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <section className={styles.section} aria-labelledby="featured-in-title">
      <h3 id="featured-in-title">{t.heading}</h3>
      <ul className={styles.logos} role="list">
        {coverage.map(({ publisher, url, logo, language }) => (
          <li key={url}>
            <a
              href={url}
              hrefLang={language}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.article} ${publisher}`}
            >
              {logo ? (
                <Image {...logo} alt={publisher} />
              ) : (
                <span className={styles.wordmark}>{publisher}</span>
              )}
            </a>
          </li>
        ))}
      </ul>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </section>
  );
}
