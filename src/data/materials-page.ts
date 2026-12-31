interface MaterialGroup {
  id: string;
  title: string;
  options: { name: string; image: string; text: string }[];
}

/** Everything shown on the Materials page. Photos are in public/images/materials. */
export const MATERIAL_GROUPS: MaterialGroup[] = [
  {
    id: "materials",
    title: "Materials",
    options: [
      {
        name: "Rigid",
        image: "/images/materials/rigid.webp",
        text: "Luxury, heavy-duty boxes that offer a high-end “gift” feel for premium candle collections",
      },
      {
        name: "Cardboard",
        image: "/images/materials/cardboard.webp",
        text: "A flexible and popular choice that offers a smooth surface for high-quality graphics and solid structural integrity.",
      },
      {
        name: "Paperboard",
        image: "/images/materials/paperboard.webp",
        text: "Lightweight and cost-effective, ideal for retail displays where portability and sleek aesthetics are priorities.",
      },
      {
        name: "Kraft",
        image: "/images/materials/kraft.webp",
        text: "The eco-friendly option; biodegradable and rustic, perfect for organic or “green” candle brands.",
      },
      {
        name: "Corrugated",
        image: "/images/materials/corrugated.webp",
        text: "Layered protection that provides maximum durability for e-commerce shipping and heavy glass jars.",
      },
    ],
  },
  {
    id: "printing",
    title: "Printing",
    options: [
      {
        name: "Digital",
        image: "/images/materials/digital.webp",
        text: "Perfect for short runs and complex graphics",
      },
      {
        name: "Offset",
        image: "/images/materials/offset.webp",
        text: "Cost-effective with high-volume accuracy.",
      },
    ],
  },
  {
    id: "colors",
    title: "Colors",
    options: [
      {
        name: "Pantone Colors",
        image: "/images/materials/pantone-colors.webp",
        text: "Exact brand color matching.",
      },
      {
        name: "CMYK",
        image: "/images/materials/cmyk.webp",
        text: "Full-color photographic prints",
      },
    ],
  },
  {
    id: "finishing-options",
    title: "Finishing Options",
    options: [
      {
        name: "Matte Lamination",
        image: "/images/materials/matte-lamination.webp",
        text: "A non-glossy, smooth finish for a sophisticated look that hides scratches well and adds durability.",
      },
      {
        name: "Gloss Lamination",
        image: "/images/materials/gloss-lamination.webp",
        text: "A high-shine finish that makes colors appear more vibrant and dynamic. It’s resistant to dirt, fingerprints, and dust.",
      },
      {
        name: "Spot UV",
        image: "/images/materials/spot-uv.webp",
        text: "A clear coating applied to specific areas, such as logos or text, cured with UV light to create a high-contrast effect.",
      },
      {
        name: "Foil Stamping",
        image: "/images/materials/foil-stamping.webp",
        text: "Uses heat and pressure to apply metallic or colored foil (gold, silver, etc.) to a surface, adding a luxurious element.",
      },
      {
        name: "Soft-Touch",
        image: "/images/materials/soft-touch.webp",
        text: "Provides a velvety, luxurious texture with a matte, non-glare finish and scratch resistance.",
      },
      {
        name: "Aqueous Coating",
        image: "/images/materials/aqueous-coating.webp",
        text: "A fast-drying, water-based coating applied to the entire sheet to protect against smudges and fingerprints.",
      },
      {
        name: "Embossing & Debossing",
        image: "/images/materials/embossing-debossing.webp",
        text: "Techniques that create a 3D, tactile, or raised effect on the paper surface",
      },
    ],
  },
  {
    id: "add-ons",
    title: "Add-Ons",
    options: [
      {
        name: "Ribbons",
        image: "/images/materials/ribbons.webp",
        text: "Satin (glossy/smooth) or custom printed ribbons (for branding).",
      },
      {
        name: "Die-Cut",
        image: "/images/materials/die-cut.webp",
        text: "A hole cut in the box with or without PVC.",
      },
      {
        name: "Custom Inserts",
        image: "/images/materials/custom-inserts.webp",
        text: "Cardboard or EVA foam inserts placed inside the box.",
      },
      {
        name: "Handles",
        image: "/images/materials/handles.webp",
        text: "Ribbon handles or integrated cardboard handles.",
      },
      {
        name: "Dividers",
        image: "/images/materials/handles.webp",
        text: "Cardboard dividers to organize multiple candles in a single box.",
      },
    ],
  },
];
