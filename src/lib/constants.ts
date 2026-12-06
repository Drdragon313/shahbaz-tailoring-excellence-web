import ContentCutOutlined from "@mui/icons-material/ContentCutOutlined";
import CheckroomOutlined from "@mui/icons-material/CheckroomOutlined";
import DiamondOutlined from "@mui/icons-material/DiamondOutlined";
import MilitaryTechOutlined from "@mui/icons-material/MilitaryTechOutlined";
import type { ServiceItem, TimelineEvent, ClientPartner, NavLink } from "@/types";

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#hero" },
  { label: "Services", href: "#services" },
  { label: "Our Story", href: "#heritage" },
  { label: "Our Shop", href: "#shop" },
  { label: "Partners", href: "#partners" },
  { label: "Contact", href: "#contact" },
];

export const WHATSAPP_NUMBER = "923165376708";
export const PHONE_NUMBER = "03165376708";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Shahbaz%20Tailoring%20Excellence!%20I%20would%20like%20to%20inquire%20about%20your%20services.`;
export const PHONE_LINK = `tel:${PHONE_NUMBER}`;
export const PHONE_NUMBER_2 = "03165352120";
export const PHONE_LINK_2 = `tel:${PHONE_NUMBER_2}`;
export const ADDRESS = "Shop No. 9, Square Plaza, Commercial Markaz, Pakistan Town 1, Islamabad";
export const GOOGLE_MAPS_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1662.1655876410935!2d73.13555415525519!3d33.570749631460494!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df190d7864c72d%3A0x144e3eac1232faa4!2sShahbaz%20tailoring%20excellence!5e0!3m2!1sen!2s!4v1792951700161!5m2!1sen!2s";
export const GOOGLE_MAPS_LINK =
  "https://maps.google.com/?q=Shahbaz+tailoring+excellence+Pakistan+Town+Islamabad";

export const SERVICES: ServiceItem[] = [
  {
    id: "tailoring",
    title: "Men & Women Tailoring",
    description:
      "Expert tailoring for both Eastern and Western styles. From shalwar kameez to formal trousers, every stitch reflects our legacy of precision.",
    icon: ContentCutOutlined,
  },
  {
    id: "suiting",
    title: "Suiting Excellence",
    description:
      "Premium bespoke suits for men and women. Handcrafted with the finest fabrics, tailored to perfection for your distinguished look.",
    icon: CheckroomOutlined,
  },
  {
    id: "wedding",
    title: "Wedding Collection",
    description:
      "Stunning sherwanis, prince coats, and bridal couture. Make your special day unforgettable with our heritage craftsmanship.",
    icon: DiamondOutlined,
  },
  {
    id: "uniforms",
    title: "Uniforms & Institutional",
    description:
      "Trusted by Pakistan's defense forces for 30+ years. We deliver impeccable uniforms for military, corporate, and educational institutions.",
    icon: MilitaryTechOutlined,
  },
];

export const TIMELINE: TimelineEvent[] = [
  {
    id: "origins",
    year: "The Beginning",
    title: "Crescent Tailors, Lahore",
    description:
      "Founded by the visionary Baney Khan in Lahore, Crescent Tailors quickly became the go-to name for Lollywood's biggest stars. From elaborate costumes to everyday elegance, Baney Khan's masterful craftsmanship defined an era of tailoring excellence.",
    align: "right",
  },
  {
    id: "golden-era",
    year: "The Golden Era",
    title: "Dressing Lollywood's Finest",
    description:
      "During the golden age of Pakistani cinema, Crescent Tailors crafted costumes for legendary actors and actresses. Each piece was a work of art: meticulous, bold, and unforgettable.",
    align: "left",
  },
  {
    id: "legacy",
    year: "The Legacy",
    title: "Knowledge Passed Down",
    description:
      "Baney Khan transferred his decades of expertise and unmatched skills to his son, Muhammad Shahbaz, instilling in him the values of precision, dedication, and the relentless pursuit of perfection.",
    align: "right",
  },
  {
    id: "partnership",
    year: "30+ Years of Trust",
    title: "Serving Pakistan's Defense",
    description:
      "Muhammad Shahbaz earned the trust of Pakistan Air Force and Pakistan Aeronautical Complex (Kamra), delivering impeccable uniforms and formal wear for over 30 years, a testament to uncompromising quality.",
    align: "left",
  },
  {
    id: "today",
    year: "Today",
    title: "Shahbaz Tailoring Excellence",
    description:
      "Now expanding to Islamabad's civil sector, Shahbaz Tailoring Excellence brings heritage craftsmanship to a new audience. Located in Pakistan Town, we continue the legacy, one perfect stitch at a time.",
    align: "right",
  },
];

export const PARTNERS: ClientPartner[] = [
  {
    id: "paf",
    name: "Pakistan Air Force",
    logoSrc: "/images/logos/paf.png",
    years: "30+",
  },
  {
    id: "pac",
    name: "Pakistan Aeronautical Complex",
    logoSrc: "/images/logos/pac.png",
    years: "30+",
  },
  {
    id: "buraq",
    name: "Buraq Space Camp",
    logoSrc: "/images/logos/buraq.png",
  },
  {
    id: "air-uni",
    name: "Air University Kamra",
    logoSrc: "/images/logos/air-university.png",
  },
];
