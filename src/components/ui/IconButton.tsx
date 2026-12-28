import type { ComponentProps } from "react";
import styles from "./IconButton.module.css";

interface IconButtonProps extends Omit<ComponentProps<"button">, "className"> {
  "aria-label": string;
}

export default function IconButton(props: IconButtonProps) {
  return <button type="button" className={styles.button} {...props} />;
}
