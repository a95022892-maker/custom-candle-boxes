import Link from "next/link";
import type { ProductPage } from "@/types";

const PHOTO_FOLDER = "/images/product_pages_images/candle_subscription_boxes";

export const CANDLE_SUBSCRIPTION_BOXES: ProductPage = {
  slug: "candle-subscription-boxes",
  name: "Candle Subscription Boxes",
  title: "Candle Subscription Boxes",
  metaTitle: "Custom Candle Subscription Boxes (Wholesale Rates)",
  metaDescription:
    "Order candle subscription boxes with inserts for safe shipping. With custom sizes, eco-friendly materials, free shipping, and no MOQ, get the best deals today.",
  photos: [
    {
      src: `${PHOTO_FOLDER}/candle-subscription-box.webp`,
      alt: "Purple candle subscription mailer box filled with candles and gifts",
    },
    {
      src: `${PHOTO_FOLDER}/rigid-candle-subscription-box.webp`,
      alt: "Pink rigid subscription box holding two jar candles",
    },
    {
      src: `${PHOTO_FOLDER}/candle-subscription-box-with-ribbon.webp`,
      alt: "Blue two piece subscription box with a gold ribbon",
    },
    {
      src: `${PHOTO_FOLDER}/drawer-candle-subscription-box.webp`,
      alt: "Drawer style subscription box with two candles inside",
    },
  ],
  sections: [
    {
      heading:
        "Candle Subscription Packaging Boxes for Safe, Repeat Deliveries",
      content: [
        "Candle subscription packaging boxes are designed for brands that ship candles on a fixed schedule. These specialized candle shipping boxes focus on protection because the candle needs to travel a long distance, be consistent, and be easy to handle.",
        "The box structure supports glass jars, tins, and votives, keeping each unit stable from packaging to unboxing. With the right materials and inserts, brands can reduce transit damage and maintain product condition over time.",
      ],
    },
    {
      heading: "Built to Protect and Transport Candle Wax Securely",
      content: [
        "As candles are sensitive to heat, pressure, and impact, their packaging should preserve their texture. This is why we offer corrugated mailer boxes for candles that are widely used. Corrugated stock, such as E-flute or B-flute, adds extra cushioning, while choosing rigid boxes can add a luxurious touch.",
        "These luxury candle packaging boxes can be customized with foil stamping, spot UV, embossing, and debossing for added appeal. A subscription package may include a whole package with the wicks, packaging cards, instruction guides, and multi-candle sets.",
        "For this, custom candle boxes with inserts hold each item snugly. These inserts can be die-cut cardboard dividers, molded pulp trays, or EVA foam supports for fragile glass containers. The aim is to prevent movement, avoid cracks, and keep the lids intact during shipping.",
      ],
    },
    {
      heading: "Sizes and Configurations That Fit Subscription Models",
      content: [
        "Monthly subscription box packaging for candles requires accurate sizing to match different candle sets. Packaging can be tailored for single candles, duo sets, or multi-item assortments.",
        "A well-fitted box with precise dimensions reduces empty space, which helps control shipping costs and limits product movement. Many brands also prefer candle gift box packaging styles for curated deliveries, while others use compact mailer boxes for routine shipments.",
        "Custom sizing ensures each candle fits without pressure or excess gaps. Some popular options include:",
        <ul key="list-1">
          <li>Single candle mailer boxes</li>
          <li>Multi-slot boxes for subscription assortments</li>
          <li>Two-piece boxes for gift-style presentation</li>
          <li>Drawer-style boxes for easy access</li>
        </ul>,
      ],
    },
    {
      heading: "Materials That Match Product Needs",
      content: [
        "As the material selection has a major influence on both durability and sustainability, we offer eco-friendly candle packaging. You can pick the best materials among:",
        <ul key="list-1">
          <li>Kraft</li>
          <li>SBS paperboard</li>
          <li>Rigid stock</li>
          <li>Corrugated with liners and flutes</li>
        </ul>,
        "For premium ranges, businesses opt for branded subscription packaging boxes, offering a more structured feel while keeping candles secure during repeated deliveries.",
      ],
    },
    {
      heading: "Printing and Labeling for Clear Identification",
      content: [
        "Clear printing is essential for subscription orders. To make your brand visible and stand out in a competitive market, you can add scent names, usage instructions, handling notes, logos, intricate patterns, and other elements that reflect your business.",
        "This not only enhances your branding but also helps users quickly identify each delivery and understand the contents. Finish your candle subscription boxes with matte or gloss coatings that look premium and also keep the text easy to read.",
      ],
    },
    {
      heading: "Practical Choice for Subscription Brands",
      content: [
        <p key="text-1">
          Custom candle subscription packaging boxes combine protection, fit,
          and consistent structure for ongoing deliveries. From custom candle
          boxes with inserts to eco-friendly candle packaging, each element
          supports safe shipping and organized packing. These boxes are a
          reliable option for brands managing monthly deliveries while keeping
          candles secure and ready for use upon arrival. Partner with{" "}
          <Link href="/">Custom Candle Boxes</Link> to get the most compatible
          services that match your business requirements. From wholesale prices
          to high-end candle boxes that are free shipped and have no MOQ, we
          offer feasibility at every step. Fill out the quote form now!
        </p>,
      ],
    },
  ],
  faqs: [
    {
      question: "What are candle subscription packaging boxes used for?",
      answer:
        "These boxes are designed for repeated deliveries of candles. They keep products secure during transit and ensure each shipment arrives in good condition, whether it’s a single item or a multi-candle set.",
    },
    {
      question: "Do custom candle boxes with inserts really prevent damage?",
      answer:
        "Yes, our custom candle boxes with inserts are made to hold each candle in place. Inserts reduce movement inside the box, lowering the risk of cracks, chipped glass, or loose lids during shipping.",
    },
    {
      question:
        "Are candle gift box packaging options suitable for subscriptions?",
      answer:
        "Yes, you can use your custom boxes for any purpose in any setting freely.",
    },
    {
      question: "Is eco-friendly candle packaging durable enough for shipping?",
      answer:
        "Yes, each of our material options is transformed into sturdy boxes that fulfill sustainable practices.",
    },
    {
      question:
        "What printing options are available for branded subscription packaging boxes?",
      answer:
        "You can choose digital, offset, rotogravure, or flexography printing techniques that give high-res and crisp results.",
    },
    {
      question: "What is your MOQ?",
      answer:
        "We offer no minimum order quantity, allowing businesses of all sizes to order as much as they need.",
    },
  ],
};
