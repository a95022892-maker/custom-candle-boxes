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
  "Kraft Candle Boxes",
  "Hexagonal Candle Boxes",
  "Spot UV Candle Boxes",
  "Window Candle Boxes",
  "Tuck Top Candle Boxes",
  "Sleeve Candle Boxes",
  "Matte Laminated Candle Boxes",
  "Recycled Candle Boxes",
  "Rigid Chipboard Candle Boxes",
  "Lock Bottom Candle Boxes",
  "Candle Gift Boxes with Ribbon",
  "Corrugated Candle Boxes",
  "Cardboard Candle Boxes",
  "Candle Display Boxes",
  "Gloss UV Candle Boxes",
  "Custom Candle Jar Boxes",
  "Debossed Candle Boxes",
  "Embossed Candle Boxes",
  "Foil Stamped Candle Boxes",
];

/** Products that have their own page. The others open the quote form. */
export const PRODUCT_PAGE_LINKS: Record<string, string | undefined> = {
  "Pillar Candle Boxes": "/product/pillar-candle-boxes",
  "Two Piece Candle Boxes": "/product/two-piece-candle-boxes",
  "Candle Shipping Boxes": "/product/candle-shipping-boxes",
  "Candle Dust Covers": "/product/candle-dust-covers",
  "Candle Subscription Boxes": "/product/candle-subscription-boxes",
  "Votive Candle Boxes": "/product/votive-candle-boxes",
  "Wax Melt Boxes": "/product/wax-melt-packaging-boxes",
  "Luxury Candle Boxes": "/product/luxury-candle-boxes",
  "Magnetic Closure Boxes": "/product/magnetic-closure-candle-boxes",
  "Custom Candle Labels": "/product/custom-candle-labels",
  "Kraft Candle Boxes": "/product/kraft-candle-boxes",
  "Hexagonal Candle Boxes": "/product/hexagonal-candle-boxes",
  "Spot UV Candle Boxes": "/product/spot-uv-candle-boxes",
  "Window Candle Boxes": "/product/window-candle-boxes",
  "Tuck Top Candle Boxes": "/product/tuck-top-candle-boxes",
  "Sleeve Candle Boxes": "/product/sleeve-candle-boxes",
  "Matte Laminated Candle Boxes": "/product/matte-laminated-candle-boxes",
  "Recycled Candle Boxes": "/product/recycled-candle-boxes",
  "Rigid Chipboard Candle Boxes": "/product/rigid-chipboard-candle-boxes",
  "Lock Bottom Candle Boxes": "/product/lock-bottom-candle-boxes",
  "Candle Gift Boxes with Ribbon": "/product/candle-gift-boxes-with-ribbon",
  "Corrugated Candle Boxes": "/product/corrugated-candle-boxes",
  "Cardboard Candle Boxes": "/product/cardboard-candle-boxes",
  "Candle Display Boxes": "/product/candle-display-boxes",
  "Gloss UV Candle Boxes": "/product/gloss-uv-candle-boxes",
  "Custom Candle Jar Boxes": "/product/candle-jar-boxes",
  "Debossed Candle Boxes": "/product/debossed-candle-boxes",
  "Embossed Candle Boxes": "/product/embossed-candle-boxes",
  "Foil Stamped Candle Boxes": "/product/foil-stamped-candle-boxes",
  // The home page card uses a longer name for the same product.
  "Custom Wax Melt Packaging Boxes": "/product/wax-melt-packaging-boxes",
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
  { label: "About Us", href: "/about-us" },
  { label: "Blog", href: "/#faq" },
  { label: "Contact Us", href: "/contact-us" },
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
