import { HiOutlineHeart } from "react-icons/hi";
import { HiOutlineHome } from "react-icons/hi2";
import { MdOutlineBusinessCenter } from "react-icons/md";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { TbDeviceLaptop, TbDots } from "react-icons/tb";
import type { NavColumn, FooterBarData } from "./types";

export const industriesColumns: NavColumn[] = [
  {
    id: "healthcare",
    title: "Healthcare & Medical",
    icon: <HiOutlineHeart size={20} />,
    items: [
      { name: "Dental Clinics", link: "/industries/dental-marketing-agency", badge: "Popular" },
      { name: "Medical Clinics", link: "/industries/medical-clinics" },
      { name: "Physiotherapy", link: "/industries/physiotherapy-clinics" },
      { name: "Pharma & Healthcare", link: "/industries/pharma-healthcare" },
    ],
  },
  {
    id: "home-local",
    title: "Home & Local Services",
    icon: <HiOutlineHome size={20} />,
    items: [
      { name: "HVAC", link: "/industries/hvac" },
      { name: "Plumbing", link: "/industries/plumbing" },
      { name: "Landscaping", link: "/industries/landscaping" },
    ],
  },
  {
    id: "business-professional",
    title: "Business & Professional",
    icon: <MdOutlineBusinessCenter size={20} />,
    items: [
      { name: "Real Estate", link: "/industries/real-estate" },
      { name: "Construction", link: "/industries/construction" },
      { name: "Legal", link: "/industries/legal" },
    ],
  },
  {
    id: "ecommerce-d2c",
    title: "Ecommerce & D2C",
    icon: <AiOutlineShoppingCart size={20} />,
    items: [
      { name: "Retail", link: "/industries/retail" },
      { name: "Fashion & Apparel", link: "/industries/fashion-apparel" },
      { name: "Food & Beverage", link: "/industries/food-beverage" },
    ],
  },
  {
    id: "tech-industrial",
    title: "Technology & Industrial",
    icon: <TbDeviceLaptop size={20} />,
    items: [
      { name: "Technology & SaaS", link: "/industries/technology-saas" },
      { name: "Manufacturing", link: "/industries/manufacturing" },
      { name: "Oil, Gas & Energy", link: "/industries/oil-gas-energy" },
      { name: "Automotive", link: "/industries/automotive" },
      { name: "Telecom", link: "/industries" },

    ],
  },
  {
    id: "other",
    title: "Other",
    icon: <TbDots size={20} />,
    items: [
      { name: "Hospitality", link: "/industries/hospitality" },
      { name: "Travel & Tourism", link: "/industries/travel-tourism" },
      { name: "Non-profit", link: "/industries/non-profit" },
      { name: "Government", link: "/industries/government" },
    ],
  },
];

export const industriesFooter: FooterBarData = {
  icon: <MdOutlineBusinessCenter size={20} />,
  title: "Need help finding the right solution for your industry?",
  desc: "Talk to our team and get a customized digital strategy.",
  ctaLabel: "Talk to Us",
  ctaAction: "booking",
  viewAllLabel: "View All Industries",
  viewAllLink: "/industries",
};