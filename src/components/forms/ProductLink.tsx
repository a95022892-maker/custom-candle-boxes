import Link from "next/link";
import type { ReactNode } from "react";
import QuoteLink from "@/components/forms/QuoteLink";
import { PRODUCT_PAGE_LINKS } from "@/data/navigation";

interface ProductLinkProps {
  product: string;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}

/** Opens the product's page, or the quote form if it has no page yet. */
export default function ProductLink({ product, ...props }: ProductLinkProps) {
  const href = PRODUCT_PAGE_LINKS[product];

  return href ? (
    <Link href={href} {...props} />
  ) : (
    <QuoteLink subject={product} {...props} />
  );
}
