import type { CityPageData } from "@/types/cityPage";
import { hyderabadCityData } from "./india/hyderabad";
import { bangaloreCityData } from "./india/bangalore";
import { chennaiCityData } from "./india/chennai";
import { delhiCityData } from "./india/delhi";
import { mumbaiCityData } from "./india/mumbai";
import { puneCityData } from "./india/pune";
import { riyadhCityData } from "./saudi-arabia/riyadh";
import { jeddahCityData } from "./saudi-arabia/jeddah";
import { dammamCityData } from "./saudi-arabia/dammam";
import { khobarCityData } from "./saudi-arabia/khobar";
import { torontoCityData } from "./canada/toronto";
import { vancouverCityData } from "./canada/vancouver";
import { mississaugaCityData } from "./canada/mississauga";

/**
 * Registry of all reusable [country]/[city] location pages.
 * Add new city data files under `src/data/locations/<country>/<city>.ts`
 * and register them here to generate `[country]/[city]` pages automatically.
 */
export const CITY_PAGE_REGISTRY: CityPageData[] = [
  // Note: Hyderabad is currently previewed at `/hyd-2` before replacing `/hyderabad`.
  // Registering it here also enables `/india/hyderabad` in the reusable [country]/[city] architecture.
  hyderabadCityData,
  bangaloreCityData,
  chennaiCityData,
  delhiCityData,
  mumbaiCityData,
  puneCityData,
  riyadhCityData,
  jeddahCityData,
  dammamCityData,
  khobarCityData,
  torontoCityData,
  vancouverCityData,
  mississaugaCityData,
];

export function findCityPageData(
  country: string,
  city: string
): CityPageData | undefined {
  const c = country.toLowerCase();
  const ct = city.toLowerCase();
  return CITY_PAGE_REGISTRY.find(
    (entry) =>
      entry.slug.country.toLowerCase() === c &&
      entry.slug.city.toLowerCase() === ct
  );
}
