import type { MetaAdsCityPageData } from "./types";
import { hyderabadMetaAds } from "./hyderabad";
import { bangaloreMetaAds } from "./banglore";
import { riyadhMetaAds } from "./riyadh";
import { dammamMetaAds } from "./dammam";
import { khobarMetaAds } from "./khobar";
import { jeddahMetaAds } from "./jeddah";
import { torontoMetaAds } from "./toronto";
import { vancouverMetaAds } from "./vancouver";
import { mississaugaMetaAds } from "./mississauga";
import { delhiMetaAds } from "./delhi";
import { mumbaiMetaAds } from "./mumbai";
import { chennaiMetaAds } from "./chennai";
import { puneMetaAds } from "./pune";

export interface MetaAdsCityRouteEntry {
  country: string;
  city: string;
  service: string;
  data: MetaAdsCityPageData;
}

export const META_ADS_CITY_ROUTES: MetaAdsCityRouteEntry[] = [
  {
    country: "india",
    city: "hyderabad",
    service: "meta-ads",
    data: hyderabadMetaAds,
  },
  {
    country: "india",
    city: "bangalore",
    service: "meta-ads",
    data: bangaloreMetaAds,
  },
  {
    country: "india",
    city: "banglore",
    service: "meta-ads",
    data: bangaloreMetaAds,
  },
  {
    country: "saudi-arabia",
    city: "riyadh",
    service: "meta-ads",
    data: riyadhMetaAds,
  },
  {
    country: "saudi-arabia",
    city: "dammam",
    service: "meta-ads",
    data: dammamMetaAds,
  },
  {
    country: "saudi-arabia",
    city: "khobar",
    service: "meta-ads",
    data: khobarMetaAds,
  },
  {
    country: "saudi-arabia",
    city: "jeddah",
    service: "meta-ads",
    data: jeddahMetaAds,
  },
  {
    country: "canada",
    city: "toronto",
    service: "meta-ads",
    data: torontoMetaAds,
  },
  {
    country: "canada",
    city: "mississauga",
    service: "meta-ads",
    data: mississaugaMetaAds,
  },
  {
    country: "canada",
    city: "vancouver",
    service: "meta-ads",
    data: vancouverMetaAds,
  },
  {
    country: "india",
    city: "delhi",
    service: "meta-ads",
    data: delhiMetaAds,
  },
  {
    country: "india",
    city: "mumbai",
    service: "meta-ads",
    data: mumbaiMetaAds,
  },
  {
    country: "india",
    city: "chennai",
    service: "meta-ads",
    data: chennaiMetaAds,
  },
  {
    country: "india",
    city: "pune",
    service: "meta-ads",
    data: puneMetaAds,
  },
];

export function findMetaAdsCityRoute(
  country: string,
  city: string,
  service: string
): MetaAdsCityRouteEntry | undefined {
  const c = country.toLowerCase();
  const ct = city.toLowerCase();
  const s = service.toLowerCase();
  return META_ADS_CITY_ROUTES.find(
    (entry) => entry.country === c && entry.city === ct && entry.service === s
  );
}
