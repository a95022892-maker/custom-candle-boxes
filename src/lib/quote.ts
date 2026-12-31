import type { MouseEvent } from "react";
import { SITE } from "@/data/site";

export const QUOTE_PAGE_HREF = "/get-a-quote";
export const QUOTE_ROBOT_MESSAGE =
  "Fill out the form to get your desired box! 😊";

/**
 * Finds the quote form on the current page. Next.js can keep the previous page
 * hidden in memory, so forms that are not visible are skipped.
 */
export function findQuoteForm() {
  const forms = document.querySelectorAll<HTMLFormElement>("[data-quote-form]");
  return [...forms].find((form) => form.checkVisibility());
}

/**
 * For links to QUOTE_PAGE_HREF about one product: pages with their own form
 * scroll to it, and all other pages follow the link to the quote page.
 */
export function scrollToQuoteForm(event: MouseEvent) {
  const opensNewTab = event.metaKey || event.ctrlKey || event.shiftKey;
  if (opensNewTab) return;

  const form = findQuoteForm();
  if (!form) return;
  event.preventDefault();
  form.scrollIntoView();
}

/**
 * For general "Get a Quote" buttons: they always open the quote page, and
 * scroll to the form when the visitor is already there.
 */
export function openQuotePage(event: MouseEvent) {
  if (window.location.pathname === QUOTE_PAGE_HREF) scrollToQuoteForm(event);
}

export function quoteMessage(subject: string) {
  return `Hi! I'd like a quote for ${subject}. `;
}

export function stateQuoteSubject(state: string) {
  return `custom candle boxes shipped to ${state}`;
}

/** Turns the submitted quote form into a pre-filled email to the sales team. */
export function buildQuoteMailto(form: FormData) {
  const text = (field: string) => String(form.get(field) ?? "").trim();
  const product = [text("product"), text("customProduct")]
    .filter(Boolean)
    .join(" / ");
  const artwork = form.get("artwork");
  const artworkName = artwork instanceof File ? artwork.name : "";

  const lines = [
    "Hi! I'd like a quote for custom candle boxes.",
    "",
    // Only the quote page asks for the product.
    ...(product ? [`Product: ${product}`] : []),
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
