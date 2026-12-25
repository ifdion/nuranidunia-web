import { escapeHtml } from "./html";
import { localeHref, type Locale } from "./i18n";
import { fillUi, getUi } from "../data/i18n/ui";

/** Two plain-text location paragraphs beside a single-place map. */
export function mapPlaceContent(_locale: Locale, paragraphs: [string, string]): string {
  return `<div class="places place-aside">${paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}</div>`;
}

/** Trusted map-side HTML; all data-derived text and URLs are escaped here. */
export function mapLocationContent(
  locale: Locale,
  {
    name,
    href,
    national = false,
    program = false,
  }: {
    name: string;
    href?: string;
    national?: boolean;
    program?: boolean;
  },
): string {
  const ui = getUi(locale);
  const label = escapeHtml(name);
  const localHref = href ? localeHref(locale, href) : undefined;
  const regionsHref = localeHref(locale, "/wilayah/");
  return `<div class="places place-aside">
    <section>
      <h3>${escapeHtml(ui.mapRecordedLocation)}</h3>
      <dl class="page-meta">
        <dt>${escapeHtml(ui.mapPlaceTerm)}</dt><dd>${localHref ? `<a href="${escapeHtml(localHref)}">${label}</a>` : label}</dd>
        ${national ? `<dt>${escapeHtml(ui.mapScope)}</dt><dd>${escapeHtml(ui.mapNational)}</dd>` : ""}
      </dl>
    </section>
    <p class="meta">${program ? `${escapeHtml(fillUi(ui.mapProgramRecordedAt, { place: name }))} ` : ""}${escapeHtml(ui.mapNote)}</p>
    <p><a class="home-button home-button--outline" href="${escapeHtml(regionsHref)}">${escapeHtml(ui.mapOtherRegions)}
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" /></svg>
    </a></p>
  </div>`;
}

export function mapPlacesContent(locale: Locale, places: { name: string; href?: string }[]): string {
  const ui = getUi(locale);
  return `<div class="places">
    <section class="section-place-list">
      <h3>${escapeHtml(ui.mapRecordedPlaces)}</h3>
      <ul>${places.map(({ name, href }) => {
        const localHref = href ? localeHref(locale, href) : undefined;
        return `<li>${localHref ? `<a href="${escapeHtml(localHref)}">${escapeHtml(name)}</a>` : escapeHtml(name)}</li>`;
      }).join("")}</ul>
      <span class="count">${escapeHtml(fillUi(ui.mapPlaceCount, { count: places.length }))}</span>
    </section>
  </div>`;
}
