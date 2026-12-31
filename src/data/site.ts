import type { NavLink } from "@/types";

export const SITE = {
  name: "Custom Candle Boxes",
  url: "https://customcandleboxes.co",
  email: "sales@customcandleboxes.co",
  address: "94 Monroe St #2, Douglas, MA 01516, USA",
  hours: "Monday – Friday: 8:00 am – 7:00pm",
} as const;

export const ANNOUNCEMENTS = [
  "10% Off Your First Order",
  "Quality Packaging",
  "Free Shipping",
];

/** Links marked "#" are placeholders until those pages exist. */
export const SOCIAL_LINKS = {
  facebook: "#",
  x: "#",
  instagram: "#",
  linkedin: "#",
} as const;

export const FOOTER_COLUMNS: { title: string; links: NavLink[] }[] = [
  {
    title: "Company",
    links: [
      { label: "Contact Us", href: "/contact-us" },
      { label: "About Us", href: "/about-us" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Condition", href: "/terms-conditions" },
      { label: "Shipping & Return Policy", href: "/shipping-policy" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blogs", href: "#" },
      { label: "FAQS", href: "/faq" },
      { label: "How to Order", href: "/#process" },
      { label: "Materials", href: "/materials" },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "Shipping Candle Boxes", href: "/product/candle-shipping-boxes" },
      { label: "Pillar Candle Boxes", href: "/product/pillar-candle-boxes" },
      { label: "Votive Candle Boxes", href: "/product/votive-candle-boxes" },
      { label: "Two piece Candle Boxes", href: "/product/two-piece-candle-boxes" },
    ],
  },
];
