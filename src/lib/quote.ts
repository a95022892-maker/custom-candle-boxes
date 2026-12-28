import { SITE } from "@/data/site";

export const QUOTE_SECTION_HREF = "/#quote";
export const QUOTE_ROBOT_MESSAGE =
  "Fill out the form to get your desired box! 😊";
export const QUOTE_NAME_FIELD_ID = "quote-name";

export function quoteMessage(subject: string) {
  return `Hi! I'd like a quote for ${subject}. `;
}

export function stateQuoteSubject(state: string) {
  return `custom candle boxes shipped to ${state}`;
}

/** Turns the submitted quote form into a pre-filled email to the sales team. */
export function buildQuoteMailto(form: FormData) {
  const text = (field: string) => String(form.get(field) ?? "").trim();
  const artwork = form.get("artwork");
  const artworkName = artwork instanceof File ? artwork.name : "";

  const lines = [
    "Hi! I'd like a quote for custom candle boxes.",
    "",
    `Size: ${text("length")} x ${text("width")} x ${text("height")} ${text("unit")}`,
    `Quantity: ${text("quantity")}`,
    `Material: ${text("material")}`,
    `Printing: ${text("printing")}`,
    // mailto: links cannot carry attachments, so remind the sender.
    ...(artworkName ? [`Artwork: ${artworkName} (please attach this file)`] : []),
    "",
    `Name: ${text("name")}`,
    `Email: ${text("email")}`,
    `Phone: ${text("phone")}`,
    `Brand / Website: ${text("brand")}`,
    "",
    `Message: ${text("message")}`,
  ];

  const subject = encodeURIComponent("Quote Request — Custom Candle Boxes");
  const body = encodeURIComponent(lines.join("\r\n"));
  return `mailto:${SITE.email}?subject=${subject}&body=${body}`;
}
