import type { CountryPageData } from "../types";
import canada from "./canada";
import germany from "./germany";
import india from "./india";
import ireland from "./ireland";
import saudiArabia from "./saudi-arabia";
import uae from "./uae";
import uk from "./uk";
import usa from "./usa";

/** One entry per country page served at /[country]. */
export const COUNTRY_ROUTES: CountryPageData[] = [india, saudiArabia, canada, uae, usa, uk, ireland, germany];

export function findCountryRoute(country: string): CountryPageData | undefined {
  const c = country.toLowerCase();
  return COUNTRY_ROUTES.find((entry) => entry.slug === c);
}
