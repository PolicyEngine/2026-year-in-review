export const SLUG = '2026-year-in-review';
export const COUNTRIES = ['us', 'uk'] as const;
export type Country = (typeof COUNTRIES)[number];

/** The page's public address. The website serves it there through a rewrite. */
export const publicUrl = (country: Country) => `https://policyengine.org/${country}/${SLUG}`;

/** Where the other country's page is, from the address the reader is on. */
export function countryPath(id: string, pathname: string) {
  return /^\/(us|uk)\//.test(pathname) ? `/${id}/${SLUG}` : `/${SLUG}/${id}`;
}

/** The picture a shared link shows: the film's opening frame. */
export const PREVIEW = {
  url: `https://www.policyengine.org/${SLUG}/film.jpg`,
  width: 1920,
  height: 1080,
  alt: 'The PolicyEngine logo above the year 2026, in white lights on a dark background',
};
