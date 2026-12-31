import type { ColorSwatch, Material, OptionCard } from "@/types";

export const MATERIALS: Material[] = [
  {
    name: "Rigid Stock",
    shortName: "Rigid",
    bestFor: "Luxury & Magnetic",
    image: "/images/home/materials/rigid-stock.jpg",
    thicknessMm: 2,
    thicknessLabel: "2.0 mm",
    highlights: [
      "Thick, premium board",
      "For luxury two-piece & magnetic boxes",
      "Feels substantial in hand",
    ],
  },
  {
    name: "Cardboard",
    bestFor: "Retail Everyday",
    image: "/images/home/materials/cardboard.jpg",
    thicknessMm: 0.5,
    thicknessLabel: "0.5 mm",
    highlights: [
      "Versatile everyday board",
      "Smooth print surface",
      "Made for retail candle boxes",
    ],
  },
  {
    name: "Paperboard",
    bestFor: "Votive & Tealight",
    image: "/images/home/materials/paperboard.jpg",
    thicknessMm: 0.35,
    thicknessLabel: "0.35 mm",
    highlights: [
      "Lightweight yet sturdy",
      "Perfect for votive & tealight",
      "Ideal for wax melt packaging",
    ],
  },
  {
    name: "Kraft Paper",
    shortName: "Kraft",
    bestFor: "Eco & Minimalist",
    image: "/images/home/materials/kraft-paper.jpg",
    thicknessMm: 0.4,
    thicknessLabel: "0.4 mm",
    highlights: [
      "Natural brown eco look",
      "Recyclable & biodegradable",
      "Pairs with minimalist branding",
    ],
  },
  {
    name: "Corrugated Cardboard",
    shortName: "Corrugated",
    bestFor: "Shipping & Protection",
    image: "/images/home/materials/corrugated-cardboard.jpg",
    thicknessMm: 3,
    thicknessLabel: "3.0 mm · E-Flute",
    highlights: [
      "E-flute corrugated structure",
      "Protects glass jars in transit",
      "Best for eCommerce shipping",
    ],
  },
];

export const PRINTING_OPTIONS: OptionCard[] = [
  {
    title: "Offset Printing",
    image: "/images/materials/offset.webp",
    description:
      "Crisp, colour-accurate artwork for larger runs — every box matches your brand exactly.",
  },
  {
    title: "Digital Printing",
    image: "/images/materials/digital.webp",
    description:
      "Fast and flexible for small batches, seasonal scents, and design testing.",
  },
  {
    title: "Inside & Outside Print",
    image: "/images/materials/inside-outside-printing.webp",
    description:
      "Print the interior too, so the unboxing moment carries your story, care tips, or a thank-you note.",
  },
];

export const COLOR_SWATCHES: ColorSwatch[] = [
  {
    name: "CMYK Full Colour",
    image: "/images/materials/cmyk.webp",
    note: "Any artwork",
    background: "linear-gradient(140deg, #29abe2, #ec008c 55%, #fff200)",
  },
  {
    name: "Pantone (PMS)",
    image: "/images/materials/pantone-colors.webp",
    note: "Exact brand match",
    background: "linear-gradient(140deg, #ef5958, #c94f8e)",
  },
  {
    name: "Deep Forest",
    note: "#32513c",
    background: "linear-gradient(140deg, #3d6149, #263f30)",
  },
  {
    name: "Warm Amber",
    note: "#FFB347",
    background: "linear-gradient(140deg, #ffd76a, #ff8a3d)",
  },
  {
    name: "Lavender Mist",
    note: "#b6b0d2",
    background: "linear-gradient(140deg, #e6e2f2, #b7a6dd)",
  },
  {
    name: "Natural Kraft",
    note: "Eco brown",
    background: "linear-gradient(140deg, #d9b285, #b98a5a)",
  },
];

export const FINISHING_OPTIONS: OptionCard[] = [
  {
    title: "Spot UV",
    image: "/images/materials/spot-uv.webp",
    description:
      "A glossy raised coating over selected areas (like your logo) that catches the light against a matte background.",
  },
  {
    title: "Foil Stamping",
    image: "/images/materials/foil-stamping.webp",
    description:
      "Metallic gold, silver, or rose-gold foil pressed into the board for a true luxury shimmer.",
  },
  {
    title: "Embossing",
    image: "/images/materials/embossing-debossing.webp",
    description:
      "Raised artwork you can feel with your fingertips, adding tactile depth to logos and patterns.",
  },
  {
    title: "Matte Lamination",
    image: "/images/materials/matte-lamination.webp",
    description:
      "A smooth, non-reflective protective film for an understated, premium look.",
  },
  {
    title: "Gloss Lamination",
    image: "/images/materials/gloss-lamination.webp",
    description: "A shiny protective finish that makes colours pop on the shelf.",
  },
  {
    title: "Soft Touch Lamination",
    image: "/images/materials/soft-touch.webp",
    description:
      "A velvety, peach-skin feel that makes customers linger on the unboxing.",
  },
];

export const ADD_ONS: OptionCard[] = [
  {
    title: "Custom Inserts",
    image: "/images/materials/custom-inserts.webp",
    description:
      "EVA foam or cardboard inserts that cradle each jar so nothing moves, chips, or rattles.",
  },
  {
    title: "Candle Dust Covers",
    image: "/images/product_pages_images/candle_dust_covers/printed-candle-dust-covers.webp",
    description:
      "Precision-cut discs, printed with your logo, keeping wax clean and gift-ready.",
  },
  {
    title: "Labels & Stickers",
    image: "/images/product_pages_images/custom_candle_labels/candle-label-rolls.webp",
    description:
      "Matching candle labels, scent stickers, and tamper seals in the same print run.",
  },
  {
    title: "Ribbon & Twine",
    image: "/images/product_pages_images/candle_gift_boxes_with_ribbon/pink-candle-gift-box-with-ribbon.webp",
    description:
      "Satin ribbon closures and rustic twine for gift-ready, shelf-stopping presentation.",
  },
  {
    title: "Thank-You Cards",
    image: "/images/thank-you/candle-boxes-thank-you.webp",
    description:
      "Insert cards for care instructions, scent stories, or a discount on the next order.",
  },
  {
    title: "Window Cut-Outs",
    image: "/images/materials/die-cut.webp",
    description:
      "Die-cut windows (with optional clear film) so shoppers see the candle before they buy.",
  },
];
