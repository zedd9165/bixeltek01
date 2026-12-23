import type { PageData } from "./types";
import hyderabadMobileAppData from "./hyderabad-mobile-app.data";
import bangaloreMobileAppData from "./bangalore-mobile-app.data";
import riyadhMobileAppData from "./riyadh-mobile-app-development.data";
import dammamMobileAppData from "./dammam-mobile-app-development.data";
import khobarMobileAppData from "./khobar-mobile-app-development.data";
import jeddahMobileAppData from "./jeddah-mobile-app-development.data";
import torontoMobileAppData from "./toronto-mobile-app-development.data";
import mississaugaMobileAppData from "./mississauga-mobile-app-development.data";
import vancouverMobileAppData from "./vancouer-mobile-app-development.data";
import chennaiMobileAppData from "./chennai-mobile-app.data";
import delhiMobileAppData from "./delhi-mobile-app.data";
import mumbaiMobileAppData from "./mumbai-mobile-app.data";
import puneMobileAppData from "./pune-mobile-app.data";

export interface CityServiceRouteEntry {
  country: string;
  city: string;
  service: string;
  template?: string;
  data: PageData;
}

export const CITY_SERVICE_ROUTES: CityServiceRouteEntry[] = [
  {
    country: "india",
    city: "hyderabad",
    service: "mobile-app-development",
    template: "consult-build",
    data: hyderabadMobileAppData,
  },
  {
    country: "india",
    city: "bangalore",
    service: "mobile-app-development",
    template: "consult-build",
    data: bangaloreMobileAppData,
  },
  {
    country: "india",
    city: "banglore",
    service: "mobile-app-development",
    template: "consult-build",
    data: bangaloreMobileAppData,
  },
  {
    country: "saudi-arabia",
    city: "riyadh",
    service: "mobile-app-development",
    template: "consult-build",
    data: riyadhMobileAppData,
  },
  {
    country: "saudi-arabia",
    city: "dammam",
    service: "mobile-app-development",
    template: "consult-build",
    data: dammamMobileAppData,
  },
  {
    country: "saudi-arabia",
    city: "khobar",
    service: "mobile-app-development",
    template: "consult-build",
    data: khobarMobileAppData,
  },
  {
    country: "saudi-arabia",
    city: "jeddah",
    service: "mobile-app-development",
    template: "consult-build",
    data: jeddahMobileAppData,
  },
  {
    country: "canada",
    city: "toronto",
    service: "mobile-app-development",
    template: "consult-build",
    data: torontoMobileAppData,
  },
  {
    country: "canada",
    city: "mississauga",
    service: "mobile-app-development",
    template: "consult-build",
    data: mississaugaMobileAppData,
  },
  {
    country: "canada",
    city: "vancouver",
    service: "mobile-app-development",
    template: "consult-build",
    data: vancouverMobileAppData,
  },
  {
    country: "india",
    city: "chennai",
    service: "mobile-app-development",
    template: "consult-build",
    data: chennaiMobileAppData,
  },
  {
    country: "india",
    city: "delhi",
    service: "mobile-app-development",
    template: "consult-build",
    data: delhiMobileAppData,
  },
  {
    country: "india",
    city: "mumbai",
    service: "mobile-app-development",
    template: "consult-build",
    data: mumbaiMobileAppData,
  },
  {
    country: "india",
    city: "pune",
    service: "mobile-app-development",
    template: "consult-build",
    data: puneMobileAppData,
  },
];

export function findCityServiceRoute(
  country: string,
  city: string,
  service: string
): CityServiceRouteEntry | undefined {
  const c = country.toLowerCase();
  const ct = city.toLowerCase();
  const s = service.toLowerCase();
  return CITY_SERVICE_ROUTES.find(
    (entry) => entry.country === c && entry.city === ct && entry.service === s
  );
}
