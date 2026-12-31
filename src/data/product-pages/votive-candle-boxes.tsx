import Link from "next/link";
import type { ProductPage } from "@/types";

const PHOTO_FOLDER = "/images/product_pages_images/votive_candle_boxes";

export const VOTIVE_CANDLE_BOXES: ProductPage = {
  slug: "votive-candle-boxes",
  name: "Votive Candle Boxes",
  title: "Custom Votive Candle Boxes",
  metaTitle: "Custom Votive Candle Boxes with Logo",
  metaDescription:
    "Design custom votive candle boxes with logo that attract buyers instantly. Choose custom sizes, premium printing & durable materials. Get a free quote today!",
  photos: [
    {
      src: `${PHOTO_FOLDER}/votive-candle-box-with-window.webp`,
      alt: "Pink votive candle box with a window showing four candles",
    },
    {
      src: `${PHOTO_FOLDER}/votive-candle-box.webp`,
      alt: "Burgundy and cream box holding three votive candles",
    },
    {
      src: `${PHOTO_FOLDER}/custom-votive-candle-box.webp`,
      alt: "Blue tuck end box beside a votive candle in a glass jar",
    },
    {
      src: `${PHOTO_FOLDER}/drawer-votive-candle-box.webp`,
      alt: "Kraft drawer box with a green sleeve and soy votive candles",
    },
  ],
  sections: [
    {
      heading:
        "Purpose-Built Votive Candle Boxes for Retail, Shipping, and Gifting",
      content: [
        <p key="text-1">
          Our votive candle boxes are retail-ready and shipping-safe cartons
          designed to securely hold small candles in glass or metal containers
          while showcasing branding on every panel, making them a practical
          option within our <Link href="/">custom candle boxes</Link> range.
        </p>,
        "They are widely used for retail shelf displays in boutiques and supermarkets, e-commerce shipping for direct-to-consumer brands, gift sets, subscription boxes, and event favors such as weddings or hotel amenities.",
        "Industries that rely on votive candle packaging include candle and home fragrance brands, skincare and wellness businesses, hospitality venues like hotels and spas, event planners, and private or white-label sellers seeking protective, customizable packaging solutions.",
      ],
    },
    {
      heading:
        "Turn First Impressions Into Sales With High-Quality Candle Packaging",
      content: [
        "Great packaging does not just hold a product, it sells it and shapes how customers perceive your brand before they even light the wick. Our high-quality votive candle packaging boosts shelf appeal by using clean printing, tactile finishes, and clear presentation that attracts shoppers on crowded displays.",
        "At the same time, we provide durable materials, precise sizing, and protective inserts to keep fragile glass vessels safe from damage during transit. Beyond protection, our well-designed boxes signal superior quality and care, suggesting a better scent experience and greater value, which helps justify premium pricing and encourages repeat purchases.",
      ],
    },
    {
      heading: "Popular Styles For Custom Votive Candle Boxes",
      content: [
        "Different candle collections call for packaging that supports their positioning, pricing, and retail environment. Our custom votive candle boxes are engineered to match how your product is sold and experienced.",
        <ul key="list-1">
          <li>
            <strong>Tuck End Boxes:</strong> A cost-efficient retail staple
            designed for fast packing, clean stacking, and secure closure.
          </li>
          <li>
            <strong>Window Boxes:</strong> Built-in transparent PVC windows let
            customers instantly see the candle’s color and finish, boosting
            shelf visibility.
          </li>
          <li>
            <strong>Rigid Luxury Boxes:</strong> Structured and premium, ideal
            for high-end votive collections and gift-ready presentation.
          </li>
          <li>
            <strong>Kraft Eco Boxes:</strong> Designed for brands focused on
            sustainability, offering a natural look with recyclable materials.
          </li>
          <li>
            <strong>Sleeve Packaging:</strong> Creates a layered unboxing
            experience while adding extra space for branding and storytelling.
          </li>
        </ul>,
      ],
    },
    {
      heading: "Customize Every Detail of Your Votive Candle Packaging",
      content: [
        "Your packaging should fit your candle, not the other way around. We customize every detail so your votive candle boxes align perfectly with your product dimensions and brand vision.",
        "Choose from durable materials like smooth SBS paperboard for high-quality printing, natural kraft for an eco look, rigid board for a luxury feel, or corrugated stock for added shipping protection.",
        "Printing options include digital for short runs and quick launches or offset for precise, high-volume consistency. Upgrade presentation with finishes such as matte or gloss lamination, soft-touch coating, spot UV, foil stamping, and embossing or debossing for texture.",
        "To keep products secure, we also offer tailored inserts including cardboard supports, die-cut holders for glass votives, dividers for sets, and protective inner trays for transit.",
      ],
    },
    {
      heading:
        "Choose the Right Material to Balance Cost, Durability, and Brand Impact",
      content: [
        "Material selection shapes how your packaging looks, performs, and is perceived by customers. SBS paperboard is ideal for retail-ready presentation thanks to its smooth surface, vibrant print results, lightweight feel, and cost efficiency, making it perfect for everyday votive lines.",
        "Kraft offers a natural, eco-forward aesthetic with strong shelf appeal for clean or handmade branding, while rigid board delivers the most premium structure, supporting luxury finishes and gift-ready positioning for high-value products.",
        "For individually shipped votives, adding inserts or choosing sturdier stock helps prevent movement and damage. Combining protective packaging materials with minimal coatings or soy-based inks can further strengthen your sustainability profile.",
      ],
    },
    {
      heading:
        "Design Votive Candle Boxes That Capture Attention and Drive Conversions",
      content: [
        "If your packaging looks premium, customers expect a premium experience, and that perception directly influences buying decisions. Strategic color choices help position your product clearly within its market segment.",
        <ul key="list-1">
          <li>Warm neutrals create a handcrafted feel</li>
          <li>Black with metallic accents communicates luxury</li>
          <li>Pastels signal a fresh seasonal collection</li>
          <li>Rich jewel tones enhance gift-ready appeal</li>
        </ul>,
        "Bold, readable typography ensures your product stands out from several feet away, while a clear information hierarchy guides shoppers quickly to key details. Consistent branding elements, scent storytelling, and visual trust cues strengthen recognition, build confidence, and ultimately help turn shelf attention into sales.",
      ],
    },
    {
      heading:
        "Sustainable Votive Candle Packaging That Sells and Builds Trust",
      content: [
        "100% customers expect brands to be responsible, and eco-friendly votive candle packaging helps you meet that expectation while strengthening your market appeal. We use recyclable kraft and paperboard options, minimal plastic designs, soy-based inks, and smart structural designs that reduce waste without compromising presentation.",
        "It helps in attracting conscious buyers, boost brand image, and drive repeat sales.",
      ],
    },
    {
      heading:
        "Wholesale Votive Candle Boxes With Free Shipping, Fast Turnaround & No MOQ",
      content: [
        "Wholesale votive candle boxes at competitive prices help you protect margins while presenting your products with a premium, retail-ready look. Our wholesale program combines cost efficiency, consistent quality, free shipping, fast turnaround, and a no MOQ policy so you can order exactly what you need, from small test runs to bulk production, while staying ready for seasonal demand.",
        "Our responsive team guides you from specs to delivery, you get packaging that reduces breakage, strengthens shelf appeal, and supports brand growth.",
        "Ready for exact pricing? Get a quote with your size, quantity, and preferred style.",
      ],
    },
  ],
  faqs: [
    {
      question: "What size should votive candle boxes be?",
      answer:
        "The best size depends on your candle’s diameter, height, and container type (glass or tin). A snug fit reduces movement and breakage. For best results, measure the candle and allow minimal clearance, then add an insert if shipping is involved.",
    },
    {
      question: "What material works best for votive candle boxes?",
      answer:
        "Choose SBS paperboard for sharp, retail-ready printing, kraft for eco-forward branding, or rigid boxes for a premium gift feel. If you ship frequently, opt for sturdier stock and inserts to prevent movement and breakage.",
    },
    {
      question: "Can I order small quantities?",
      answer:
        "Yes. With our no-MOQ policy, you can order exactly the quantity you need, whether it is for a new scent launch, seasonal drop, or market test, without being tied to minimum volume requirements.",
    },
    {
      question: "Are these boxes eco-friendly?",
      answer:
        "Certainly. We offer recyclable materials, eco-forward options like kraft, and soy-ink printing. Minimal packaging designs can also reduce waste while maintaining protection.",
    },
  ],
};
