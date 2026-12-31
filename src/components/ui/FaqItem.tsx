"use client";

import { useId, useState } from "react";
import { classNames } from "@/lib/class-names";
import type { Faq } from "@/types";
import styles from "@/app/allCss/template/faq.module.css";

interface FaqItemProps {
  faq: Faq;
  defaultOpen?: boolean;
}

/** One question that opens and closes its answer. */
export default function FaqItem({ faq, defaultOpen = false }: FaqItemProps) {
  const [open, setOpen] = useState(defaultOpen);
  const answerId = useId();

  return (
    <div className={classNames(styles.faqItem, open && styles.faqOpen)}>
      <h3>
        <button
          type="button"
          className={styles.faqQuestion}
          aria-expanded={open}
          aria-controls={answerId}
          onClick={() => setOpen(!open)}
        >
          {faq.question}
          <span className={styles.faqChevron} aria-hidden="true">
            ▾
          </span>
        </button>
      </h3>
      <div id={answerId} className={styles.faqAnswer}>
        <div>
          <div className={styles.faqText}>
            {typeof faq.answer === "string" ? <p>{faq.answer}</p> : faq.answer}
          </div>
        </div>
      </div>
    </div>
  );
}
