import type { ComponentType } from "react";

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
  bestFor: string;
  image: string;
  thicknessMm: number;
  thicknessLabel: string;
  highlights: string[];
}

export interface OptionCard {
  title: string;
  description: string;
}

export interface ColorSwatch {
  name: string;
  note: string;
  background: string;
}

export interface Faq {
  question: string;
  answer: string;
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
