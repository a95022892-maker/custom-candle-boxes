import type { Product, ProductCategory } from "@/types";

export const PRODUCT_FILTERS: { value: ProductCategory | "all"; label: string }[] = [
  { value: "all", label: "All Styles" },
  { value: "retail", label: "Retail" },
  { value: "shipping", label: "Shipping" },
  { value: "luxury", label: "Luxury" },
  { value: "inserts", label: "Inserts" },
];

export const PRODUCTS: Product[] = [
  {
    name: "Two Piece Candle Boxes",
    category: "luxury",
    tag: "Lid + Base",
    image: "/images/products/two-piece-candle-boxes.jpg",
    alt: "Rigid two piece candle box with lid",
    highlights: [
      "Two piece packaging with a lid and a base structure for securely holding every candle",
    ],
  },
  {
    name: "Pillar Candle Boxes",
    category: "retail",
    tag: "Retail Ready",
    image: "/images/products/pillar-candle-boxes.webp",
    alt: "Pillar candle beside its custom printed box",
    highlights: [
      "Sturdy, elegant pillar candle boxes built to protect your candles through every step of the journey",
      "From your studio to your customer's hands",
    ],
  },
  {
    name: "Candle Shipping Boxes",
    category: "shipping",
    tag: "Damage-Free",
    image: "/images/products/candle-shipping-boxes.webp",
    alt: "Candle shipping mailer box with protective insert",
    highlights: [
      "Durable candle shipping boxes ensuring safe, damage-free delivery while protecting candles during transit",
    ],
  },
  {
    name: "Votive Candle Boxes",
    category: "retail",
    tag: "Stack & Display",
    image: "/images/products/votive-candle-boxes.webp",
    alt: "Votive and tealight candles in a printed box",
    highlights: [
      "Thoughtfully designed votive candle boxes that protect your candles, stack neatly, and display beautifully",
    ],
  },
  {
    name: "Luxury Candle Boxes",
    category: "luxury",
    tag: "Premium",
    image: "/images/products/luxury-candle-boxes.webp",
    alt: "Black luxury rigid candle gift box opened",
    highlights: [
      "Luxury candle packaging crafted for elegance, durability, premium presentation, and memorable unboxing experiences",
    ],
  },
  {
    name: "Candle Dust Covers",
    category: "inserts",
    tag: "Precision-Cut",
    image: "/images/products/candle-dust-covers.jpg",
    alt: "Candle jar with a printed dust cover disc",
    highlights: [
      "Precision-cut inserts protecting the candle surface from dust, dirt, and debris during storage",
    ],
  },
  {
    name: "Custom Wax Melt Packaging Boxes",
    category: "retail",
    tag: "Wax Melts",
    image: "/images/products/wax-melt-packaging-boxes.jpg",
    alt: "Wax melt clamshell packaging in bright colours",
    highlights: [
      "Optimized structure for convenient storage, attractive retail display, and safe shipping",
    ],
  },
];
