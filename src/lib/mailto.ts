import { SITE } from "@/data/site";

/** A link that opens a pre-filled email to the sales team. */
export function buildMailto(subject: string, lines: string[]) {
  const body = encodeURIComponent(lines.join("\r\n"));
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${body}`;
}
