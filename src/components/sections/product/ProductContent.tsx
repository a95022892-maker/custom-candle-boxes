import { Fragment } from "react";
import QuoteLink from "@/components/forms/QuoteLink";
import { buttonClass } from "@/components/ui/ButtonStyles";
import { classNames } from "@/lib/class-names";
import type { ProductPage } from "@/types";
import styles from "@/app/allCss/productCss/product.module.css";

export default function ProductContent({ product }: { product: ProductPage }) {
  return (
    <div className={classNames("container", styles.content)}>
      {product.sections.map(({ heading, content }) => (
        <section key={heading}>
          <h2>{heading}</h2>
          {content.map((block, index) => (
            <Fragment key={index}>
              {typeof block === "string" ? <p>{block}</p> : block}
            </Fragment>
          ))}
        </section>
      ))}
      <div className={styles.contentAction}>
        <QuoteLink subject={product.name} className={buttonClass()}>
          Get A Quote
        </QuoteLink>
      </div>
    </div>
  );
}
