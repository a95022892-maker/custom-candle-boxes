import Link from "next/link";
import ProductLink from "@/components/forms/ProductLink";
import QuoteLink from "@/components/forms/QuoteLink";
import { buttonClass } from "@/components/ui/ButtonStyles";
import { PAGE_LINKS, PRODUCT_LINKS, STATE_LINKS } from "@/data/navigation";
import { classNames } from "@/lib/class-names";
import {
  QUOTE_SECTION_HREF,
  scrollToQuoteForm,
  stateQuoteSubject,
} from "@/lib/quote";
import styles from "@/app/allCss/template/header.module.css";

interface MobileMenuProps {
  id: string;
  open: boolean;
  onNavigate: () => void;
}

export default function MobileMenu({ id, open, onNavigate }: MobileMenuProps) {
  return (
    <nav
      id={id}
      className={classNames("container", styles.mobileMenu)}
      aria-label="Mobile"
      hidden={!open}
    >
      <details className={styles.mobileGroup}>
        <summary>Products</summary>
        {PRODUCT_LINKS.map((product) => (
          <ProductLink
            key={product}
            product={product}
            className={styles.mobileLink}
            onClick={onNavigate}
          >
            {product}
          </ProductLink>
        ))}
        <Link
          href="/#products"
          className={classNames(styles.mobileLink, styles.mobileViewAll)}
          onClick={onNavigate}
        >
          View All Products →
        </Link>
      </details>

      <details className={styles.mobileGroup}>
        <summary>Candle Boxes by State</summary>
        {STATE_LINKS.map(({ state, label }) => (
          <QuoteLink
            key={state}
            subject={stateQuoteSubject(state)}
            className={styles.mobileLink}
            onClick={onNavigate}
          >
            {label}
          </QuoteLink>
        ))}
      </details>

      {PAGE_LINKS.map((link) => (
        <Link
          key={link.label}
          href={link.href}
          className={styles.mobileLink}
          onClick={onNavigate}
        >
          {link.label}
        </Link>
      ))}

      <div className={styles.mobileCta}>
        <Link
          href={QUOTE_SECTION_HREF}
          className={buttonClass({ fullWidth: true })}
          onClick={(event) => {
            scrollToQuoteForm(event);
            onNavigate();
          }}
        >
          Get A Quote
        </Link>
      </div>
    </nav>
  );
}
