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

export * from "./types";

/** Add new cities here: `chennai: chennaiMetaAds,` */
export const metaAdsCities: Record<string, MetaAdsCityPageData> = {
  hyderabad: hyderabadMetaAds,
  bangalore: bangaloreMetaAds,
  riyadh: riyadhMetaAds,
  dammam: dammamMetaAds,
  khobar: khobarMetaAds,
  jeddah: jeddahMetaAds,
  toronto: torontoMetaAds,
  mississauga: mississaugaMetaAds,
  vancouver: vancouverMetaAds,
  delhi: delhiMetaAds,
  mumbai: mumbaiMetaAds,
  chennai: chennaiMetaAds,
  pune: puneMetaAds,
};

export {
  hyderabadMetaAds,
  bangaloreMetaAds,
  riyadhMetaAds,
  dammamMetaAds,
  khobarMetaAds,
  jeddahMetaAds,
  torontoMetaAds,
  mississaugaMetaAds,
  vancouverMetaAds,
  delhiMetaAds,
  mumbaiMetaAds,
  chennaiMetaAds,
  puneMetaAds,
};
