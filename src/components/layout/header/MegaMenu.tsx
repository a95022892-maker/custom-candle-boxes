import Image from "next/image";
import Link from "next/link";
import { type MouseEvent, useEffect, useRef } from "react";
import ProductLink from "@/components/forms/ProductLink";
import QuoteLink from "@/components/forms/QuoteLink";
import { BOX_STYLES } from "@/data/box-styles";
import {
  PRODUCT_LINKS,
  PRODUCT_PERKS,
  STATE_LINKS,
  STATE_PERKS,
} from "@/data/navigation";
import { classNames } from "@/lib/class-names";
import {
  QUOTE_PAGE_HREF,
  openQuotePage,
  stateQuoteSubject,
} from "@/lib/quote";
import styles from "@/app/allCss/template/header.module.css";

export type MegaMenuId = "products" | "states";

interface FeatureProps {
  href: string;
  image: string;
  alt: string;
  title: string;
  text: string;
  action: string;
  onClick: (event: MouseEvent<HTMLAnchorElement>) => void;
}

function Feature({ href, image, alt, title, text, action, onClick }: FeatureProps) {
  return (
    <Link href={href} className={styles.megaFeature} onClick={onClick}>
      <Image src={image} alt={alt} fill sizes="360px" />
      <span className={styles.megaFeatureText}>
        <b>{title}</b>
        <small>{text}</small>
        <em>{action} →</em>
      </span>
    </Link>
  );
}

function Perks({ items }: { items: string[] }) {
  return (
    <ul className={styles.megaPerks}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function ProductsPanel({ onNavigate }: { onNavigate: () => void }) {
  return (
    <>
      <div className={classNames(styles.megaColumns, styles.megaProductColumns)}>
        <div>
          <span className={styles.megaHeading}>Box Styles</span>
          {BOX_STYLES.map((style) => (
            <QuoteLink
              key={style.name}
              subject={style.quoteSubject}
              className={styles.megaStyleLink}
              onClick={onNavigate}
            >
              <b>{style.name}</b>
              <small>{style.tagline}</small>
            </QuoteLink>
          ))}
        </div>
        <div className={styles.megaLinkGrid}>
          <span className={styles.megaHeading}>Shop Products</span>
          {PRODUCT_LINKS.map((product) => (
            <ProductLink
              key={product}
              product={product}
              className={styles.megaLink}
              onClick={onNavigate}
            >
              {product}
            </ProductLink>
          ))}
          <Link
            href="/#products"
            className={classNames(styles.megaLink, styles.megaViewAll)}
            onClick={onNavigate}
          >
            View All Products
          </Link>
        </div>
        <Feature
          href="/#products"
          image="/images/home/box-styles/magnetic-open.jpg"
          alt="Magnetic rigid candle box open with candle inside"
          title="Magnetic Rigid Boxes"
          text="Luxury packaging for candle gifts"
          action="Explore products"
          onClick={onNavigate}
        />
      </div>
      <Perks items={PRODUCT_PERKS} />
    </>
  );
}

function StatesPanel({ onNavigate }: { onNavigate: () => void }) {
  return (
    <>
      <div className={classNames(styles.megaColumns, styles.megaStateColumns)}>
        <div className={styles.megaLinkGrid}>
          <span className={styles.megaHeading}>Shipping to your state</span>
          {STATE_LINKS.map(({ state, label }) => (
            <QuoteLink
              key={state}
              subject={stateQuoteSubject(state)}
              className={styles.megaLink}
              onClick={onNavigate}
            >
              {label}
            </QuoteLink>
          ))}
        </div>
        <Feature
          href={QUOTE_PAGE_HREF}
          image="/images/home/box-styles/mailer-open.jpg"
          alt="Mailer candle box open with candle inside"
          title="Free shipping, every state"
          text="Mailer boxes built for glass jars & scent"
          action="Get a free quote"
          onClick={(event) => {
            openQuotePage(event);
            onNavigate();
          }}
        />
      </div>
      <Perks items={STATE_PERKS} />
    </>
  );
}

const PANELS = { products: ProductsPanel, states: StatesPanel };

interface MegaMenuProps {
  id: MegaMenuId;
  label: string;
  openMenu: MegaMenuId | null;
  onChange: (id: MegaMenuId | null) => void;
}

/** Opens on hover through CSS, and on click for touch and keyboard users. */
export default function MegaMenu({ id, label, openMenu, onChange }: MegaMenuProps) {
  const ref = useRef<HTMLDivElement>(null);
  const open = openMenu === id;
  const panelId = `mega-menu-${id}`;
  const Panel = PANELS[id];

  useEffect(() => {
    if (!open) return;

    const closeOnOutsideClick = (event: globalThis.MouseEvent) => {
      if (!ref.current?.contains(event.target as Node)) onChange(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onChange(null);
    };

    document.addEventListener("click", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("click", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open, onChange]);

  return (
    <div ref={ref} className={classNames(styles.megaItem, open && styles.megaOpen)}>
      <button
        type="button"
        className={styles.megaTrigger}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => onChange(open ? null : id)}
      >
        {label}
        <span className={styles.megaChevron} aria-hidden="true">
          ▾
        </span>
      </button>
      <div id={panelId} className={styles.megaPanel}>
        <Panel onNavigate={() => onChange(null)} />
      </div>
    </div>
  );
}
