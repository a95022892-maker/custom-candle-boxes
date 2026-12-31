import Link from "next/link";
import type { ProductPage } from "@/types";

const PHOTO_FOLDER = "/images/product_pages_images/candle_dust_covers";

export const CANDLE_DUST_COVERS: ProductPage = {
  slug: "candle-dust-covers",
  name: "Candle Dust Covers",
  title: "Candle Dust Covers",
  metaTitle: "Custom Candle Dust Covers for Jars, Gifts & Retail",
  metaDescription:
    "Shop custom candle dust covers made to protect candles from dust while adding a branded, professional finish. Perfect for logos, scents, gifts, and retail packaging.",
  photos: [
    {
      src: `${PHOTO_FOLDER}/round-candle-dust-cover.webp`,
      alt: "Round green and cream candle dust cover with a pull tab",
    },
    {
      src: `${PHOTO_FOLDER}/candle-dust-cover-in-jar.webp`,
      alt: "Printed dust cover inside an amber glass candle jar",
    },
    {
      src: `${PHOTO_FOLDER}/square-candle-dust-cover.webp`,
      alt: "Square dust cover on a green jar candle beside its box",
    },
    {
      src: `${PHOTO_FOLDER}/printed-candle-dust-covers.webp`,
      alt: "Round and square printed dust covers in blue and gold",
    },
  ],
  sections: [
    {
      heading: "What Are Candle Dust Covers?",
      content: [
        "Candle Dust Covers are die-cut paper discs placed directly on top of the wax surface inside candle jars. Their primary purpose is to protect the candle wax from dust, particles, and handling marks before the product reaches the customer.",
        "Many candle brands also use printed jar candle covers as an additional branding element. A well-designed cover can feature a logo, scent name, brand message, or candle care instructions. This small detail upgrades presentation and helps reinforce brand identity.",
        <p key="text-1">
          When paired with <Link href="/">custom candle boxes</Link>, printed
          candle dust covers create a cohesive branded packaging experience that
          enhances presentation from the wax surface to the outer box.
        </p>,
        "These covers are commonly used for:",
        <ul key="list-2">
          <li>Jar candles</li>
          <li>Soy candles</li>
          <li>
            <Link href="/product/luxury-candle-boxes">
              luxury candle packaging
            </Link>
          </li>
          <li>Gift candle sets</li>
          <li>Retail and e-commerce candle shipments</li>
        </ul>,
        "Custom candle dust covers provide high branding value with minimal packaging cost as they are lightweight and inexpensive to produce.",
      ],
    },
    {
      heading: "Material Options for Durable and Eco-Friendly Dust Covers",
      content: [
        "The paper material you choose affects durability, printing quality, and sustainability. Our candle dust covers are produced using high-quality paper stocks that protect wax surfaces while maintaining a clean appearance.",
        <ul key="list-1">
          <li>
            <strong>100lb Cover Stock:</strong> A sturdy and economical option
            that works well for most candle brands. It offers durability and
            smooth printing results.
          </li>
          <li>
            <strong>Cotton Letterpress Paper:</strong> A premium option with a
            soft texture that works beautifully with embossing and letterpress
            printing. Often used by luxury candle brands.
          </li>
          <li>
            <strong>100% Recycled Paper:</strong> An eco-friendly option made
            from post-consumer recycled fibers, ideal for brands focused on
            sustainable packaging.
          </li>
        </ul>,
        "We can also provide kraft paper and specialty textured stocks for brands looking for a natural or artisan aesthetic.",
        "Most of our paper options are recyclable and environmentally responsible, making them a great fit for candle companies committed to sustainable packaging.",
      ],
    },
    {
      heading: "Custom Sizes, Wick Holes, Tabs, and Printing Options",
      content: [
        "Every candle container is different, which is why our custom candle dust covers are die-cut to match your jar size. We produce covers for a wide range of candle containers including standard jar sizes as well as fully custom diameters.",
        "To provide a perfect fit and functionality, dust covers can include special design features such as center wick holes, oblong wick slots, tabs, or lift notches. These structural features improve usability while maintaining a clean presentation.",
        "For branding, we offer several professional printing methods for custom candle dust covers, including offset printing for high-volume production and digital printing for smaller runs and fast turnaround.",
        "To further improve the design of your custom jar candle dust covers, finishing options include:",
        <ul key="list-1">
          <li>Foil stamping</li>
          <li>Embossing or debossing</li>
          <li>Matte or gloss coatings</li>
          <li>Spot UV finishes</li>
        </ul>,
        "These premium finishes transform simple candle lid inserts or wax dust covers into a refined branding element that enhances your candle packaging presentation.",
      ],
    },
    {
      heading: "Order Custom Candle Dust Covers with Fast Turnaround",
      content: [
        "Whether you are launching a new candle line or scaling production for retail shelves, our custom candle dust covers are designed to support brands at every stage of growth. We work with candle manufacturers, e-commerce sellers, gift brands, and packaging distributors who need reliable, high-quality packaging components.",
        "One of the biggest advantages we offer is complete ordering flexibility. There is no minimum order quantity, so you can start with small batches for product launches or order larger quantities for wholesale distribution.",
        "Our production is fast and predictable. Standard turnaround time is 8–10 business days after artwork approval, while rush production in 6–8 business days is available for urgent projects.",
        "Getting started is simple. Share your jar diameter, artwork, and material preference, and our team will prepare a digital proof for approval before moving into production.",
        "If you are ready to elevate your packaging with custom printed candle dust covers, request a quote and start customizing your order today.",
      ],
    },
  ],
  faqs: [
    {
      question: "Q1. What size should candle dust covers be?",
      answer:
        "Dust covers are typically sized to match the inside diameter of your candle jar. Common sizes range between 2.5 inches and 3.5 inches, but custom sizes are available to fit any container.",
    },
    {
      question: "Q2. Do candle dust covers need a wick hole?",
      answer:
        "Most jar candles use center wick holes or oblong slots so the cover can sit flat on the wax while the wick passes through. This helps keep the cover properly positioned during shipping and display.",
    },
    {
      question: "Q3. Can I print my logo or fragrance name on the dust cover?",
      answer:
        "Yes. Many brands print their logo, scent name, candle care instructions, or brand message on the dust cover to create an extra branding moment when customers open the candle.",
    },
    {
      question: "Q4. Are your candle dust covers eco-friendly?",
      answer:
        "Yes. We offer 100% recycled paper and recyclable paper stocks, making them a great option for brands focused on sustainable candle packaging.",
    },
    {
      question: "Q5. Do you offer small order quantities?",
      answer:
        "Yes. We have no strict minimum order quantity, allowing startups and small candle brands to order exactly the quantity they need.",
    },
    {
      question: "Q6. How long does production take?",
      answer:
        "Standard production typically takes 8–10 business days after artwork approval. Rush production in 6–8 business days may also be available if needed.",
    },
  ],
};
