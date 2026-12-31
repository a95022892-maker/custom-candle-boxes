import type { ReactNode } from "react";
import styles from "@/app/allCss/template/form.module.css";

interface FieldProps {
  label: string;
  children: ReactNode;
}

/** A form input with its label above it. */
export default function Field({ label, children }: FieldProps) {
  return (
    <label className={styles.field}>
      <span>{label}</span>
      {children}
    </label>
  );
}
