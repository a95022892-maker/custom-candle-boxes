import Link from "next/link";
import type { ProductPage } from "@/types";

const PHOTO_FOLDER = "/images/product_pages_images/cardboard_candle_boxes";

export const CARDBOARD_CANDLE_BOXES: ProductPage = {
  slug: "cardboard-candle-boxes",
  name: "Cardboard Candle Boxes",
  title: "Cardboard Candle Boxes",
  metaTitle: "Cardboard Candle Boxes | Wholesale and No MOQ",
  metaDescription:
    "Design cardboard candle boxes for retail displays and shipping. Choose from a wide variety of sizes, shapes, and styles—Order today and get free shipping!",
  photos: [
    {
      src: `${PHOTO_FOLDER}/cardboard-candle-box-with-insert.webp`,
      alt: "Open green cardboard box with two jars in an insert",
    },
    {
      src: `${PHOTO_FOLDER}/cardboard-candle-box-with-window.webp`,
      alt: "Hanging cardboard box with a window beside pink tealights",
    },
    {
      src: `${PHOTO_FOLDER}/display-cardboard-candle-box.webp`,
      alt: "Green cardboard display box holding rows of tealights",
    },
    {
      src: `${PHOTO_FOLDER}/tuck-cardboard-candle-box.webp`,
      alt: "Open green tuck box with a jar candle inside",
    },
  ],
  sections: [
    {
      heading: "Cardboard Candle Boxes",
      content: [
        <p key="text-1">
          Elevate your candle presentation with cardboard candle boxes that
          offer elegance and vibrant style. Whether you need elegant cardboard
          packaging or fully tailored solutions, our{" "}
          <Link href="/">custom candle boxes</Link> help brands create memorable
          presentations that stand out. These boxes provide lightweight strength
          and crisp, sharp printing for any design. They are fully customizable
          to standard votives, tall pillars, and colorful jar candles.
        </p>,
        "Unleash your creativity with our endless design possibilities. Choose from a variety of custom sizes, material thicknesses, stunning full-color graphics, and premium finishes. We ensure your creative artwork, unique brand logo, and lively graphics are flawlessly printed, keeping your customers coming back for more.",
        "Place your order for cardboard candle boxes at wholesale prices today!",
      ],
    },
  ],
  faqs: [
    {
      question:
        "Q1. Will cardboard candle boxes protect my candles during shipping?",
      answer:
        "Yes. The level of protection depends on the material thickness and box design. Choosing the right cardboard stock and adding inserts when needed provides reliable protection during shipping.",
    },
    {
      question: "Q2. Can cardboard candle boxes support premium branding?",
      answer:
        "Absolutely. Cardboard offers excellent print quality and works well with premium finishes like foil stamping, embossing, debossing, spot UV, and soft-touch coatings to help candles stand out on store shelves.",
    },
    {
      question:
        "Q3. Can I customize the shape and size of my cardboard candle boxes?",
      answer:
        "Yes. Cardboard candle boxes can be manufactured in custom sizes and styles to match specific candle dimension and branding requirements.",
    },
    {
      question: "Q4. Will colors and artwork print accurately on cardboard?",
      answer:
        "Yes. High-quality printing method can reproduce brand colors, logos, and graphics accurately. Helping maintain a consistent and professional brand appearance across the packaging.",
    },
    {
      question: "Q5. Are cardboard candle boxes suitable for retail display?",
      answer:
        "Definitely. Cardboard packaging is designed to breathe a strong shelf presence and provide enough space for branding, fragrance information, product details, and regulatory requirements.",
    },
    {
      question: "Q6. Can cardboard candle boxes be made eco-friendly?",
      answer:
        "Yes. recyclable cardboard materials are available that allows brands to reduce environmental impact and maintain packaging quality and product protection.",
    },
    {
      question: "Q7. Can cardboard candle boxes include windows?",
      answer:
        "Yes. Custom window cutouts can be added to allow customers to view candles inside the box while protecting them.",
    },
    {
      question: "Q8. Can I order cardboard candle boxes in small quantities?",
      answer:
        "Yes. We have no MOQ requirements, so you can order cardboard candle boxes that suit your business needs.",
    },
    {
      question:
        "Q9. What is the typical turnaround time for cardboard candle boxes?",
      answer:
        "Turnaround time depends on the order size, design, complexity, and finishing requirements. Simple designs are produced faster while complex custom work may take some time longer due to printing and finishes. Usually, it takes 8-12 business days. To get the exact timeline for your order, feel free to contact our customer support team.",
    },
    {
      question: "Q10. What if I need the boxes urgently?",
      answer:
        "Rush production options are available depending on the order volume. Please note that extra charges may apply in this scenario.",
    },
  ],
};
