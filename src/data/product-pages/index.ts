import { CANDLE_SHIPPING_BOXES } from "@/data/product-pages/candle-shipping-boxes";
import { PILLAR_CANDLE_BOXES } from "@/data/product-pages/pillar-candle-boxes";
import { TWO_PIECE_CANDLE_BOXES } from "@/data/product-pages/two-piece-candle-boxes";
import type { ProductPage } from "@/types";

/**
 * Every product that has its own page. After adding one here, also add its
 * address to PRODUCT_PAGE_LINKS in `src/data/navigation.ts`.
 */
export const PRODUCT_PAGES: ProductPage[] = [
  PILLAR_CANDLE_BOXES,
  TWO_PIECE_CANDLE_BOXES,
  CANDLE_SHIPPING_BOXES,
];

export function findProductPage(slug: string) {
  return PRODUCT_PAGES.find((page) => page.slug === slug);
}
