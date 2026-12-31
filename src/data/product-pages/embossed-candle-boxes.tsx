import type { ProductPage } from "@/types";

const PHOTO_FOLDER = "/images/product_pages_images/embossed_candle_boxes";

export const EMBOSSED_CANDLE_BOXES: ProductPage = {
  slug: "embossed-candle-boxes",
  name: "Embossed Candle Boxes",
  title: "Embossed Candle Boxes",
  metaTitle: "Custom Embossed Candle Boxes | Luxury Candle Boxes",
  metaDescription:
    "Design custom embossed candle boxes in any shape, size, and style. Place your order for embossed candle boxes now—no minimums required.",
  photos: [
    {
      src: `${PHOTO_FOLDER}/shoulder-neck-embossed-candle-box.webp`,
      alt: "Dark green shoulder neck box with embossed leaves",
    },
    {
      src: `${PHOTO_FOLDER}/rigid-embossed-candle-boxes.webp`,
      alt: "Two green rigid boxes with a raised logo, one open",
    },
    {
      src: `${PHOTO_FOLDER}/tuck-top-embossed-candle-box.webp`,
      alt: "Striped tuck top box with a window and a raised logo",
    },
    {
      src: `${PHOTO_FOLDER}/two-piece-embossed-candle-box.webp`,
      alt: "Green two piece box holding two jar candles",
    },
  ],
  sections: [
    {
      heading: "Embossed Candle Boxes",
      content: [
        "Elevate your candle presentation with the stunning, three-dimensional texture of our embossed candle boxes. These boxes raise your custom designs off the paper for a premium tactile feel, perfect for heritage brands, botanical candle lines, and intricate, artistic wax creations.",
        "Made of selected materials, our custom embossed candle boxes shield your delicate glass vessels while inviting customers to run their fingers over your brand logo. The resulting shadows and highlights create a timeless, artistic look that speaks of pure luxury. With your branded artwork, unique styles, and printing, these boxes deliver an exceptional display that feels incredibly high-end.",
        "Get a free quote for embossed candle boxes today!",
      ],
    },
  ],
  faqs: [
    {
      question:
        "Q1. Will embossing affect the print clarity of my candle box design?",
      answer:
        "No, not in a negative way when it is properly planned. Embossing is applied to carefully selected areas like logos or key design elements, which keeps the main artwork untouched and visually clean. When bold shapes and well-branded spacing are used, the raised effect enhances the design and gives your candle boxes a more premium feel.",
    },
    {
      question:
        "Q2. Can embossed candle boxes still handle shipping without the design getting crushed?",
      answer:
        "They can, when the board thickness and embossed depth matched properly. That is why we offer strong rigid material for embossing so that it manages embossing depth and holds pressure during stacking.",
    },
    {
      question:
        "Q3. Will embossing still be visible on textured or kraft-style boxes?",
      answer:
        "It depends on the paper. Light embossing may blend into heavily textured kraft surfaces, making the effect less noticeable. Whereas, on smoother or lightly textured premium boards, the raised design is much more defined and visually consistent.",
    },
    {
      question:
        "Q4. Does embossing interfere with fragrance labeling or scent information?",
      answer:
        "Not directly, but it can create layout limitations. If too much space is allocated to embossing, you may have less room for scent descriptions, burn time, or usage details.",
    },
    {
      question:
        "Q5. Will embossed areas look uneven between production catches?",
      answer:
        "Yes. it can happen if not done carefully, that is why we use precision tools and quality control measures to maintain a consistent embossed appearance across the production run. We also make sure to closely monitor the embossing depth and alignment to provide you high-end embossed candle boxes.",
    },
    {
      question: "Q6. Does embossing increase the risk of packaging delays?",
      answer:
        "Yes, but sometimes. Embossing requires custom dies and setup time, which increases lead time than usual.",
    },
    {
      question:
        "Q7. Is embossed candle packaging practical for high-volume e-commerce orders?",
      answer:
        "Yes. Embossed packaging is widely used for high-volume candle e-commerce orders because it adds a premium look while remaining durable for shipping.",
    },
  ],
};
