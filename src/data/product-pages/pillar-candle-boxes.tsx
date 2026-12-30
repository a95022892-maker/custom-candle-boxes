import Link from "next/link";
import { FAQS } from "@/data/faqs";
import type { ProductPage } from "@/types";

const PHOTO_FOLDER = "/images/product_pages_images/pillar_candle_boxes";

export const PILLAR_CANDLE_BOXES: ProductPage = {
  slug: "pillar-candle-boxes",
  name: "Pillar Candle Boxes",
  title: "Custom Pillar Candle Boxes",
  metaTitle: "Custom Pillar Candle Boxes — Custom Candle Boxes",
  metaDescription:
    "Custom printed pillar candle boxes for retail, gifting and shipping. Choose your size, material and finish, and get a free custom quote.",
  photos: [
    {
      src: `${PHOTO_FOLDER}/pillar-candle-box-with-window.webp`,
      alt: "Green pillar candle box with a window showing three candles",
    },
    {
      src: `${PHOTO_FOLDER}/pillar-candle-box.webp`,
      alt: "Brown printed box beside a tall LED pillar candle",
    },
    {
      src: `${PHOTO_FOLDER}/two-piece-pillar-candle-box.webp`,
      alt: "Burgundy two piece box with gold lettering and pillar candles inside",
    },
    {
      src: `${PHOTO_FOLDER}/pillar-candle-box-with-handle.webp`,
      alt: "Kraft and green pillar candle box with a hanging tab",
    },
  ],
  sections: [
    {
      heading: "Why Do Our Pillar Candle Boxes Work for Your Business?",
      paragraphs: [
        "Packaging for pillar candles needs to balance protection, cost efficiency, and visual impact, and our boxes are engineered to meet all three. They are built to prevent dents, scratches, and breakage during handling, structured for easy stacking and retail display, and designed with precise customization options for seasonal or bulk production.",
        "They are also suitable for both e-commerce shipping and in-store merchandising, which is why businesses from small batch candle makers to large distributors choose these candle boxes to simplify logistics while elevating product presentation.",
      ],
    },
    {
      heading:
        "Popular Pillar Candle Box Styles for Retail, Gift, and Premium Packaging",
      paragraphs: [
        "Our popular box styles for pillar candles include tuck end boxes, which are a practical option for retail shelves and high-volume production thanks to their easy assembly and cost efficiency.",
        "Two-piece rigid boxes are ideal for premium candles and gift sets because they provide a strong structure and a luxury unboxing experience.",
        "Window boxes feature a die-cut window that allows customers to see the candle color and texture before purchase, while sleeve boxes use an inner tray and outer sleeve to create a modern presentation with added protection.",
      ],
    },
    {
      heading: "Custom Pillar Candle Box Material Options for Retail and Shipping",
      paragraphs: [
        <>
          At <Link href="/">custom candle boxes</Link>, we provide material
          options that are designed to give you both flexibility and confidence
          in your packaging.
        </>,
        "Cardboard and paperboard offer a versatile, print-friendly surface that brings your branding to life on retail shelves, while kraft paperboard delivers a natural, authentic look that eco-conscious brands love.",
        "For added strength, corrugated board provides dependable protection for heavier or taller pillar candles during shipping, and rigid board creates a thick, sturdy structure perfect for premium and luxury collections.",
        "You can also tailor material thickness and inserts to match your candle's weight and fragility, ensuring every product is protected and presented exactly the way you intend.",
      ],
    },
    {
      heading: "Custom Printing, Finishes and Branding Options",
      paragraphs: [
        "Your packaging should communicate quality at first glance. We offer a wide range of printing and finishing techniques. Offset printing for high volume runs with consistent color, whereas digital printing for shorter runs and faster turnaround.",
        "Finishing options add the final touch that upgrade your pillar candle boxes from simple packaging to a strong brand statement. Choose matte or gloss lamination for protection and visual appeal, spot UV or foil stamping to highlight key elements, and embossing or debossing for a tactile feel.",
        "With custom sizes, Pantone color matching, inside printing, and inserts for single or multi candle sets, you can create packaging that stands out while staying practical.",
      ],
    },
    {
      heading:
        "Get Custom Pillar Candle Boxes With Wholesale Pricing and Expert Support",
      paragraphs: [
        "We are a trusted pillar candle boxes manufacturer dedicated to delivering high quality packaging that supports your brand at every stage, from product protection to shelf appeal. When you request a quote, you receive competitive wholesale pricing along with expert design guidance and free shipping support to keep your operations running smoothly.",
        "Whether you need a small run for a new product or large scale packaging for retail distribution, our team can help you choose the right solution.",
        "Share your specifications or speak with a packaging specialist to get started on packaging that protects your candles and strengthens your brand presence.",
      ],
    },
  ],
  // The same questions as the home page. Replace with a list to customise.
  faqs: FAQS,
};
