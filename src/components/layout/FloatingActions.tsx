"use client";

import Link from "next/link";
import { buttonClass } from "@/components/ui/ButtonStyles";
import RobotAssistant from "@/components/ui/robot-assistant/RobotAssistant";
import {
  QUOTE_ROBOT_MESSAGE,
  QUOTE_SECTION_HREF,
  scrollToQuoteForm,
} from "@/lib/quote";
import { useScrolledPast } from "@/lib/use-scrolled-past";
import styles from "@/app/allCss/template/floating-actions.module.css";

export default function FloatingActions() {
  const visible = useScrolledPast(650);

  return (
    <div className={visible ? styles.visible : undefined}>
      <div className={styles.quote}>
        <RobotAssistant size="small" message={QUOTE_ROBOT_MESSAGE}>
          <Link
            href={QUOTE_SECTION_HREF}
            className={buttonClass()}
            onClick={scrollToQuoteForm}
          >
            <span aria-hidden="true">🕯️</span> Get a Quote
          </Link>
        </RobotAssistant>
      </div>
      <button
        type="button"
        className={styles.toTop}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0 })}
      >
        ↑
      </button>
    </div>
  );
}
