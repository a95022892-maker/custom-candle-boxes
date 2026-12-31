import Link from "next/link";
import type { ProductPage } from "@/types";

const PHOTO_FOLDER = "/images/product_pages_images/two_piece_candle_boxes";

export const TWO_PIECE_CANDLE_BOXES: ProductPage = {
  slug: "two-piece-candle-boxes",
  name: "Two Piece Candle Boxes",
  title: "Custom Two Piece Candle Boxes",
  metaTitle: "Custom Two Piece Candle Boxes Wholesale",
  metaDescription:
    "Order high-quality two piece candle boxes wholesale with free shipping. Customize durable, eco-friendly packaging for candles for retail display and gifts.",
  photos: [
    {
      src: `${PHOTO_FOLDER}/two-piece-candle-box-with-ribbon.webp`,
      alt: "Lilac two piece candle box with a pink ribbon on the lid",
    },
    {
      src: `${PHOTO_FOLDER}/printed-two-piece-candle-box.webp`,
      alt: "Red two piece candle box printed with lemons and flowers",
    },
    {
      src: `${PHOTO_FOLDER}/two-piece-candle-box-with-window.webp`,
      alt: "Pink sleeve and tray box with windows showing two candles",
    },
    {
      src: `${PHOTO_FOLDER}/custom-two-piece-candle-box.webp`,
      alt: "Peach floral two piece box with a glass jar candle in the base",
    },
  ],
  sections: [
    {
      heading: "Two Piece Candle Boxes That Sell Themselves",
      content: [
        "Candles are bought with careful consideration because people gift them, decorate them, and even use them to create a calming atmosphere after a long day.",
        "So, its packaging should support its overall buying decision. It means you cannot settle for a dull box that fails to reflect the beauty inside. Our two-piece candle boxes come with separate parts that create a firm outer shell around delicate candles.",
        "Whether you choose a box with a matchbox-style product reveal or go with a separate base and lid, each style feels solid in hand and looks aesthetic to the eye.",
        "When choosing a unique candle box style like this, your candles will remain centered inside, clean, and untouched. This smooth interaction becomes part of the overall product experience.",
      ],
    },
    {
      heading: "Choose the Best-Suited Style from Two-Piece Candle Boxes",
      content: [
        "The two-piece structure means that the box comes with separate pieces that contribute to the whole unboxing experience. It also means that you will have enough space for branding and showcasing your products. These styles include:",
        <ul key="styles">
          <li>
            <strong>Lift-off lid and base—</strong> traditional two-piece
            design; lid fits securely over the base, ideal for luxury candles.
          </li>
          <li>
            <strong>Shoulder neck boxes—</strong> two-piece boxes with a visible
            base and shoulder edge for precise alignment.
          </li>
          <li>
            <strong>Drawer-style boxes—</strong> they slide into the outer
            sleeve with a closed back for secure placement, which makes it best
            for gifting purposes.
          </li>
          <li>
            <strong>Sleeve and tray boxes—</strong> the tray holds the candle
            and slides into the sleeve, with both ends open for easy access and
            retail settings where display is crucial.
          </li>
        </ul>,
      ],
    },
    {
      heading: "Customize Your Candle Boxes to Impress",
      content: [
        "Two-piece candle boxes can be fully customized to meet both functional and branding requirements. We use eco-friendly, sustainable materials to help your brand go green with your candle box packaging.",
        "Print your logos, safety instructions, intricate designs, and other artworks with advanced technologies that give high-end results.",
        "Tailor your custom candle box with luxe finishes like matte, glossy, and soft touch. To enhance the beauty further, you can also go with embossing, debossing, spot UV, and foil stamping.",
        "Additionally, our add-ons, such as ribbons, magnetic closures, inserts, and interior printing for logos or messages, enhance the aesthetics and convenience of your 2-piece candle boxes.",
        "Both the interior and exterior can be printed with your brand information, making your two-piece candle boxes personalized.",
        "To ensure your candles stay intact, add inserts like cardboard dividers, molded pulp compartments, and EVA foam. To go the extra mile, we offer fabric liners such as velvet and silk that give your candle’s rigid boxes a premium, high-end appeal.",
      ],
    },
    {
      heading: "Get Your 2-Piece Candle Boxes Wholesale",
      content: [
        <p key="wholesale">
          Protect your candles, present them beautifully, and create a memorable
          unboxing experience. Choose <Link href="/">custom candle boxes</Link>{" "}
          to fulfill your exclusive candle packaging needs at affordable prices
          and NO MOQ.
        </p>,
        "With a 3D preview of your final box and a sample mockup, you can test your packaging before making a bulk purchase. Order your custom two piece candle boxes now and ensure every candle reaches your customers safely and in style.",
      ],
    },
  ],
  faqs: [
    {
      question: "Which wax types are compatible with these boxes?",
      answer:
        "Our boxes are suitable for all waxes, including paraffin, soy, palm, beeswax, bayberry, and liquid wax. The boxes can be tailored in size and structure to fit each type.",
    },
    {
      question: "What styles of two piece boxes are available?",
      answer:
        "Lift-off lid and base, shoulder neck, drawer style, and sleeve & tray boxes. Each style offers protection, stability, and an organized presentation.",
    },
    {
      question: "Can I customize the boxes for branding?",
      answer:
        "Yes. Options include printing (CMYK, spot UV, foil, embossing), finishes (matte, gloss, soft-touch), window panels, ribbons, magnetic closures, inserts, and interior printing for logos or messages. Eco-friendly materials are also available.",
    },
    {
      question:
        "What is the MOQ and turnaround time of two piece candle boxes?",
      answer:
        "We offer you no minimum order quantity with a fast turnaround time of 7-8 business days that makes your packaging journey more hassle-free.",
    },
    {
      question: "Are eco-friendly materials available?",
      answer:
        "Yes. You can choose kraft board, recycled rigid board, or other sustainable options without compromising durability or aesthetics.",
    },
    {
      question: "Can I use these boxes for retail display?",
      answer:
        "Yes. The sturdy construction, clean edges, and optional window panels make them ideal for shelf presentation in boutiques or stores.",
    },
  ],
};
