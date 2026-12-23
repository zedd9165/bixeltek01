import type { EcommerceCityPage } from "../types";
import hyderabadEcommerce from "./hyderabad-ecommerce";
import bangaloreEcommerce from "./bangalore-ecommerce";
import delhiEcommerce from "./delhi-ecommerce";
import chennaiEcommerce from "./chennai-ecommerce";
import puneEcommerce from "./pune-ecommerce";
import mumbaiEcommerce from "./mumbai-ecommerce";

export interface EcommerceCityRouteEntry {
  country: string;
  city: string;
  service: string;
  data: EcommerceCityPage;
}

export const ECOMMERCE_CITY_ROUTES: EcommerceCityRouteEntry[] = [
  {
    country: "india",
    city: "hyderabad",
    service: "ecommerce-development",
    data: hyderabadEcommerce,
  },
  {
    country: "india",
    city: "bangalore",
    service: "ecommerce-development",
    data: bangaloreEcommerce,
  },
  {
    country: "india",
    city: "delhi",
    service: "ecommerce-development",
    data: delhiEcommerce,
  },
  {
    country: "india",
    city: "chennai",
    service: "ecommerce-development",
    data: chennaiEcommerce,
  },
  {
    country: "india",
    city: "pune",
    service: "ecommerce-development",
    data: puneEcommerce,
  },
  {
    country: "india",
    city: "mumbai",
    service: "ecommerce-development",
    data: mumbaiEcommerce,
  },
];

export function findEcommerceCityRoute(
  country: string,
  city: string,
  service: string
): EcommerceCityRouteEntry | undefined {
  const c = country.toLowerCase();
  const ct = city.toLowerCase();
  const s = service.toLowerCase();
  return ECOMMERCE_CITY_ROUTES.find(
    (entry) => entry.country === c && entry.city === ct && entry.service === s
  );
}
