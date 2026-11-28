import { founder } from "./site-founder";
import type { Locale } from "./site-copy";

const copy = {
  en: "Founder and developer of Eliyo and",
  uk: "Засновник і розробник Eliyo та",
  pl: "Założyciel i twórca Eliyo oraz",
  ru: "Основатель и разработчик Eliyo и",
} satisfies Record<Locale, string>;

export function FounderCredit({ locale }: { locale: Locale }) {
  return (
    <section className="founder-credit" id="creator" aria-labelledby="founder-name">
      <div className="founder-credit__row">
        <div>
          <h2 id="founder-name">{founder.name}</h2>
          <p>
            {copy[locale]}{" "}
            <a href={founder.chronotapUrl} target="_blank" rel="noopener noreferrer">ChronoTap</a>.
          </p>
        </div>
        <ul className="founder-credit__profiles" role="list">
          {founder.profiles.map(({ name, url }) => (
            <li key={url}>
              <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${founder.name} · ${name}`}>
                {name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
