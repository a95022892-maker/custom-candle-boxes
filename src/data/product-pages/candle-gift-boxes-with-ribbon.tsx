import Link from "next/link";
import type { ProductPage } from "@/types";

const PHOTO_FOLDER =
  "/images/product_pages_images/candle_gift_boxes_with_ribbon";

export const CANDLE_GIFT_BOXES_WITH_RIBBON: ProductPage = {
  slug: "candle-gift-boxes-with-ribbon",
  name: "Candle Gift Boxes with Ribbon",
  title: "Candle Gift Boxes with Ribbon",
  metaTitle: "Shop Candle Gift Boxes with Ribbon at No MOQ",
  metaDescription:
    "Candle gift boxes with ribbon fully customizable in sizes, materials, and shapes. Wholesale and no minimum options—Order Yours Today!",
  photos: [
    {
      src: `${PHOTO_FOLDER}/pink-candle-gift-box-with-ribbon.webp`,
      alt: "Pink gift box with a cream ribbon beside three candles",
    },
    {
      src: `${PHOTO_FOLDER}/magnetic-candle-gift-box-with-ribbon.webp`,
      alt: "Closed box with a ribbon beside an open box with a candle",
    },
    {
      src: `${PHOTO_FOLDER}/candle-gift-box-with-window-and-ribbon.webp`,
      alt: "Green gift box with a window and a brown ribbon",
    },
    {
      src: `${PHOTO_FOLDER}/green-candle-gift-box-with-ribbon.webp`,
      alt: "Dark green gift box with a green satin bow",
    },
  ],
  sections: [
    {
      heading: "Candle Gift Boxes with Ribbon",
      content: [
        <p key="text-1">
          Let customers unwrap pure elegance with premium candle gift boxes with
          ribbon. Our <Link href="/">customized candle boxes</Link> blend luxury
          with superior protection. They fit everything from delicate glass jars
          to massive three-wick statement pieces. Choose from durable,
          eco-friendly materials, unique styles, and custom sizes tailored to
          your candles.
        </p>,
        "We design these exceptional boxes for perfect displays in high-end retailers, wedding favors, and corporate gifting. You are free to customize every detail, from vibrant printing to unique layouts. Adding your brand logo, candle details, and lovely silk or satin ribbon—leave it to us. By choosing custom candle gift boxes with ribbon, you deliver an exclusive unboxing experience that customers will remember.",
        "Get a free quote today to start designing your candle gift boxes with ribbons!",
      ],
    },
  ],
  faqs: [
    {
      question:
        "Q1. Will the ribbon stay secure during shipping or will it come loose?",
      answer:
        "Yes. The ribbon is properly integrated into the box structure with secure fastening points, so it stays firmly in place during shipping and handling.",
    },
    {
      question:
        "Q2. Can the ribbon handle heavier candle jars or will it tear?",
      answer:
        "We match the ribbon type and thickness with the candle weight. For heavier glass jars, we use stronger satin or grosgrain ribbon combined with reinforced box construction to provide safe lifting and closing without tearing.",
    },
    {
      question: "Q3. Will the ribbon affect how tightly the box closes?",
      answer:
        "The ribbon is designed as a decorative and functional closure. The box structure is engineered to stay closed properly and ribbon improves presentation without compromising security.",
    },
    {
      question: "Q4. Does adding a ribbon weaken the box structure?",
      answer:
        "No. The ribbon is the part of a properly designed and reinforced box structure. The box’s strength comes from the material and locking system, not the ribbon, so packaging stays durable and secure.",
    },
    {
      question:
        "Q5. Is it possible to add branding on both the box and ribbon?",
      answer:
        "Yes. We can print logos and messaging on the box surface and also offer custom-printed ribbons. This creates a more premium unboxing experience.",
    },
    {
      question:
        "Q6. Can ribbon candle boxes be made for fragile glass candles safely?",
      answer:
        "Absolutely. By combining ribbon closures with internal inserts and snug-fit box dimensions can keep glass candles stable. This provides reliable protection during handling and delivery.",
    },
    {
      question:
        "Q7. Can I choose different ribbon materials and colors for branding?",
      answer:
        "Yes. You can fully customize ribbon material, type, width, texture, and color to match your brand identity.",
    },
    {
      question: "Q8. Will the ribbon get damaged during storage or stacking?",
      answer:
        "No, the ribbon stays in good condition when the boxes are stored and stacked properly. We design the packaging so it can be kept flat-packed and handled safely.",
    },
  ],
};
