import { FaMapMarkerAlt } from "react-icons/fa";
import { HiOutlineGlobeAlt } from "react-icons/hi";
import type { LocationRegion, FeaturedCardData, FooterBarData } from "./types";

// Flags can be swapped for actual flag icon components/images if you have a set installed.
export const locationRegions: LocationRegion[] = [
  {
    id: "india",
    title: "India",
    icon: <span>🇮🇳</span>,
    cities: [
      { name: "Hyderabad", link: "/india/hyderabad" },
      { name: "Bangalore", link: "/india/bangalore" },
      { name: "Chennai", link: "/india/chennai" },
      { name: "Delhi", link: "/india/delhi" },
      { name: "Mumbai", link: "/india/mumbai" },
      { name: "Pune", link: "/india/pune" },
    ],
    viewAllLabel: "View All India Locations",
    viewAllLink: "/india",
  },
  {
    id: "saudi",
    title: "Saudi Arabia",
    icon: <span>🇸🇦</span>,
    cities: [
      { name: "Riyadh", link: "/saudi-arabia/riyadh" },
      { name: "Dammam", link: "/saudi-arabia/dammam" },
      { name: "Khobar", link: "/saudi-arabia/al-khobar" },
      { name: "Jeddah", link: "/saudi-arabia/jeddah" },
    ],
    viewAllLabel: "View All Saudi Locations",
    viewAllLink: "/saudi-arabia",
  },
  {
    id: "canada",
    title: "Canada",
    icon: <span>🇨🇦</span>,
    cities: [
      { name: "Toronto", link: "/canada/toronto" },
      { name: "Mississauga", link: "/canada/mississauga" },
      { name: "Vancouver", link: "/canada/vancouver" },
    ],
    viewAllLabel: "View All Canada Locations",
    viewAllLink: "/canada",
  },
  {
    id: "other",
    title: "Other Markets",
    icon: <HiOutlineGlobeAlt size={18} />,
    cities: [
      { name: "UAE", link: "/uae" },
      { name: "United States", link: "/usa" },
      { name: "United Kingdom", link: "/uk" },
      { name: "Ireland", link: "/ireland" },
      { name: "Germany", link: "/germany" },
    ],
  },
];

export const locationsFeatured: FeaturedCardData = {
  title: "Local Expertise, Global Reach",
  desc: "We have teams across multiple regions to serve you better.",
  icon: <FaMapMarkerAlt size={20} />,
};

export const locationsFooter: FooterBarData = {
  icon: <FaMapMarkerAlt size={20} />,
  title: "Looking for a local team?",
  desc: "Get in touch with our regional experts and start your project today.",
  ctaLabel: "Get a Proposal",
  ctaAction: "booking",
};