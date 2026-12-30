import { classNames } from "@/lib/class-names";
import styles from "@/app/allCss/template/button.module.css";

interface ButtonStyle {
  variant?: "primary" | "ghost";
  size?: "small" | "compact" | "medium" | "large";
  fullWidth?: boolean;
}

/** Button styling that works on both links and buttons. */
export function buttonClass({
  variant = "primary",
  size = "medium",
  fullWidth = false,
}: ButtonStyle = {}) {
  return classNames(
    styles.button,
    styles[variant],
    styles[size],
    fullWidth && styles.fullWidth,
  );
}

export function ButtonArrow({ symbol = "→" }: { symbol?: string }) {
  return (
    <span className={styles.arrow} aria-hidden="true">
      {symbol}
    </span>
  );
}
