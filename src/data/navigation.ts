import type { NavLink } from "@/types";

export const PRODUCT_LINKS = [
  "Custom Candle Labels",
  "Magnetic Closure Boxes",
  "Candle Subscription Boxes",
  "Votive Candle Boxes",
  "Two Piece Candle Boxes",
  "Pillar Candle Boxes",
  "Candle Shipping Boxes",
  "Wax Melt Boxes",
  "Luxury Candle Boxes",
  "Candle Dust Covers",
];

/** Products that have their own page. The others open the quote form. */
export const PRODUCT_PAGE_LINKS: Record<string, string | undefined> = {
  "Pillar Candle Boxes": "/products/pillar-candle-boxes",
  "Two Piece Candle Boxes": "/products/two-piece-candle-boxes",
  "Candle Shipping Boxes": "/products/candle-shipping-boxes",
};

export const STATE_LINKS = [
  { state: "Georgia", label: "Custom Candle Boxes Georgia" },
  { state: "North Carolina", label: "Custom Candle Boxes North Carolina" },
  { state: "Michigan", label: "Custom Candle Boxes Michigan" },
  { state: "New Jersey", label: "Custom Candle Boxes New Jersey" },
  { state: "Illinois", label: "Custom Candle Boxes Illinois" },
  { state: "New York", label: "Custom Candle Boxes New York" },
  { state: "Florida", label: "Custom Candle Boxes Florida" },
  { state: "Washington", label: "Custom Candle Packaging Washington" },
  { state: "Texas", label: "Custom Candle Boxes Texas" },
  { state: "California", label: "Custom Candle Packaging California" },
];

export const PAGE_LINKS: NavLink[] = [
  { label: "About Us", href: "/#about" },
  { label: "Blog", href: "/#faq" },
  { label: "Contact Us", href: "/#quote" },
];

export const PRODUCT_PERKS = [
  "10% off your first order",
  "No minimum order",
  "Free design assistance",
  "Free shipping worldwide",
];

export const STATE_PERKS = [
  "Fast turnaround",
  "Fitted inserts for glass jars",
  "Eco-friendly & FSC-certified",
];
