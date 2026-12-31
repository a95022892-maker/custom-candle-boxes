import type { ComponentType, ReactElement, ReactNode } from "react";

/** Plain text is shown as a paragraph. Use elements for links and lists. */
export type RichText = string | ReactElement;

export interface NavLink {
  label: string;
  href: string;
}

export interface IconFeature {
  title: string;
  Icon: ComponentType<{ size?: number }>;
}

export interface ProcessStep extends IconFeature {
  description: string;
}

export type ProductCategory = "retail" | "shipping" | "luxury" | "inserts";

export interface Product {
  name: string;
  category: ProductCategory;
  tag: string;
  image: string;
  alt: string;
  highlights: string[];
}

export interface ProductPhoto {
  src: string;
  alt: string;
}

export interface ProductPage {
  /** Last part of the address, e.g. "pillar-candle-boxes". */
  slug: string;
  /** Name shown in the breadcrumb and added to quote requests. */
  name: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  photos: ProductPhoto[];
  sections: { heading: string; content: RichText[] }[];
  faqs: Faq[];
}

export interface MailerFeature {
  title: string;
  paragraphs: string[];
  image: string;
  alt: string;
}

export interface BoxStyle {
  name: string;
  tagline: string;
  quoteSubject: string;
}

export interface Material {
  name: string;
  /** Used where space is tight, such as the product page cards. */
  shortName?: string;
  bestFor: string;
  image: string;
  thicknessMm: number;
  thicknessLabel: string;
  highlights: string[];
}

export interface OptionCard {
  title: string;
  /** Shown on the product pages. */
  image: string;
  description: string;
}

export interface ColorSwatch {
  name: string;
  note: string;
  background: string;
  /** Shown on the product pages instead of the background. */
  image?: string;
}

export interface Faq {
  question: string;
  answer: RichText;
}

export interface FaqTopic {
  /** Used in links, e.g. /faq#shipping. */
  id: string;
  title: string;
  faqs: Faq[];
}

export interface PolicySection {
  /** Used in links, e.g. /shipping-policy#order-processing. */
  id: string;
  title: string;
  content: ReactNode;
}

export type PanelTone = "default" | "front" | "lid" | "window";

export interface DielinePanel {
  x: number;
  y: number;
  width: number;
  height: number;
  label?: string;
  tone?: PanelTone;
}

export interface Dieline {
  id: string;
  name: string;
  panels: DielinePanel[];
  /** Fold lines as [x1, y1, x2, y2]. */
  folds: [number, number, number, number][];
  /** Die-cut windows and magnets drawn on top of the panels. */
  circles?: { cx: number; cy: number; r: number; kind: "cutout" | "magnet" }[];
  notes?: { x: number; y: number; text: string }[];
}
