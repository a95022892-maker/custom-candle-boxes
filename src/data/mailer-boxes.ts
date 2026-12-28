import type { MailerFeature } from "@/types";

const CANDLE_PHOTO = {
  image: "/images/home/green-jar-kraft-box.webp",
  alt: "Green jar candle beside its printed kraft candle box",
};

/** Text cards shown beside a photo, in the order they appear. */
export const MAILER_FEATURES: [MailerFeature, MailerFeature] = [
  {
    ...CANDLE_PHOTO,
    title: "Custom Mailer Boxes: An Unboxing Delight For Customers",
    paragraphs: [
      "Did you know that around 40% of consumers share their online shopping journey on social media when the packaging is unique, helping the brand get the limelight it deserves? If you want the same for your brand, then invest in custom mailer boxes.",
      "These mailer boxes create a premium unboxing experience that encourages customers to share their purchases on social media. Unboxing videos not only showcase your products but also highlight your brand's quality and the overall buying experience. This packaging is ideal for eCommerce businesses and creators of subscription boxes as it gives them an opportunity to reach new customers.",
    ],
  },
  {
    ...CANDLE_PHOTO,
    title: "Custom Mailer Boxes: An Unboxing Delight For Customers",
    paragraphs: [
      "Did you know that around 40% of consumers share their online shopping journey on social media when the packaging is unique, helping the brand get the limelight it deserves? If you want the same for your brand, then invest in custom mailer boxes.",
      "These mailer boxes create a premium unboxing experience that encourages customers to share their purchases on social media. Unboxing videos not only showcase your products but also highlight your brand's quality and the overall buying experience. This packaging is ideal for eCommerce businesses and creators of subscription boxes as it gives them an opportunity to reach new customers.",
    ],
  },
];

export const MAILER_FINISHES = [
  "Spot UV",
  "Embossing",
  "Hot Foil Stamping",
  "Matte Lamination",
  "Gloss Lamination",
  "Soft Touch Lamination",
];
