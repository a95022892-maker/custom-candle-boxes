import { CANDLE_DISPLAY_BOXES } from "@/data/product-pages/candle-display-boxes";
import { CANDLE_DUST_COVERS } from "@/data/product-pages/candle-dust-covers";
import { CANDLE_GIFT_BOXES_WITH_RIBBON } from "@/data/product-pages/candle-gift-boxes-with-ribbon";
import { CANDLE_JAR_BOXES } from "@/data/product-pages/candle-jar-boxes";
import { CANDLE_SHIPPING_BOXES } from "@/data/product-pages/candle-shipping-boxes";
import { CANDLE_SUBSCRIPTION_BOXES } from "@/data/product-pages/candle-subscription-boxes";
import { CARDBOARD_CANDLE_BOXES } from "@/data/product-pages/cardboard-candle-boxes";
import { CORRUGATED_CANDLE_BOXES } from "@/data/product-pages/corrugated-candle-boxes";
import { CUSTOM_CANDLE_LABELS } from "@/data/product-pages/custom-candle-labels";
import { DEBOSSED_CANDLE_BOXES } from "@/data/product-pages/debossed-candle-boxes";
import { EMBOSSED_CANDLE_BOXES } from "@/data/product-pages/embossed-candle-boxes";
import { FOIL_STAMPED_CANDLE_BOXES } from "@/data/product-pages/foil-stamped-candle-boxes";
import { GLOSS_UV_CANDLE_BOXES } from "@/data/product-pages/gloss-uv-candle-boxes";
import { HEXAGONAL_CANDLE_BOXES } from "@/data/product-pages/hexagonal-candle-boxes";
import { KRAFT_CANDLE_BOXES } from "@/data/product-pages/kraft-candle-boxes";
import { LOCK_BOTTOM_CANDLE_BOXES } from "@/data/product-pages/lock-bottom-candle-boxes";
import { LUXURY_CANDLE_BOXES } from "@/data/product-pages/luxury-candle-boxes";
import { MAGNETIC_CLOSURE_CANDLE_BOXES } from "@/data/product-pages/magnetic-closure-candle-boxes";
import { MATTE_LAMINATED_CANDLE_BOXES } from "@/data/product-pages/matte-laminated-candle-boxes";
import { PILLAR_CANDLE_BOXES } from "@/data/product-pages/pillar-candle-boxes";
import { RECYCLED_CANDLE_BOXES } from "@/data/product-pages/recycled-candle-boxes";
import { RIGID_CHIPBOARD_CANDLE_BOXES } from "@/data/product-pages/rigid-chipboard-candle-boxes";
import { SLEEVE_CANDLE_BOXES } from "@/data/product-pages/sleeve-candle-boxes";
import { SPOT_UV_CANDLE_BOXES } from "@/data/product-pages/spot-uv-candle-boxes";
import { TUCK_TOP_CANDLE_BOXES } from "@/data/product-pages/tuck-top-candle-boxes";
import { TWO_PIECE_CANDLE_BOXES } from "@/data/product-pages/two-piece-candle-boxes";
import { VOTIVE_CANDLE_BOXES } from "@/data/product-pages/votive-candle-boxes";
import { WAX_MELT_PACKAGING_BOXES } from "@/data/product-pages/wax-melt-packaging-boxes";
import { WINDOW_CANDLE_BOXES } from "@/data/product-pages/window-candle-boxes";
import type { ProductPage } from "@/types";

/**
 * Every product that has its own page. After adding one here, also add its
 * address to PRODUCT_PAGE_LINKS in `src/data/navigation.ts`.
 */
export const PRODUCT_PAGES: ProductPage[] = [
  PILLAR_CANDLE_BOXES,
  TWO_PIECE_CANDLE_BOXES,
  CANDLE_SHIPPING_BOXES,
  CANDLE_DUST_COVERS,
  CANDLE_SUBSCRIPTION_BOXES,
  VOTIVE_CANDLE_BOXES,
  WAX_MELT_PACKAGING_BOXES,
  LUXURY_CANDLE_BOXES,
  MAGNETIC_CLOSURE_CANDLE_BOXES,
  CUSTOM_CANDLE_LABELS,
  KRAFT_CANDLE_BOXES,
  HEXAGONAL_CANDLE_BOXES,
  SPOT_UV_CANDLE_BOXES,
  WINDOW_CANDLE_BOXES,
  TUCK_TOP_CANDLE_BOXES,
  SLEEVE_CANDLE_BOXES,
  MATTE_LAMINATED_CANDLE_BOXES,
  RECYCLED_CANDLE_BOXES,
  RIGID_CHIPBOARD_CANDLE_BOXES,
  LOCK_BOTTOM_CANDLE_BOXES,
  CANDLE_GIFT_BOXES_WITH_RIBBON,
  CORRUGATED_CANDLE_BOXES,
  CARDBOARD_CANDLE_BOXES,
  CANDLE_DISPLAY_BOXES,
  GLOSS_UV_CANDLE_BOXES,
  CANDLE_JAR_BOXES,
  DEBOSSED_CANDLE_BOXES,
  EMBOSSED_CANDLE_BOXES,
  FOIL_STAMPED_CANDLE_BOXES,
];

export function findProductPage(slug: string) {
  return PRODUCT_PAGES.find((page) => page.slug === slug);
}
