"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import IconButton from "@/components/ui/IconButton";
import { classNames } from "@/lib/class-names";
import styles from "@/app/allCss/template/modal.module.css";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  position?: "center" | "top";
  children: ReactNode;
}

/** Native dialog, so the browser handles Escape, focus and the backdrop. */
export default function Modal({
  open,
  onClose,
  title,
  position = "center",
  children,
}: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (open) ref.current?.showModal();
    else ref.current?.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={classNames(styles.modal, position === "top" && styles.top)}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        // The dialog itself is only the click target on its backdrop or padding.
        const { left, right, top, bottom } =
          event.currentTarget.getBoundingClientRect();
        const inside =
          event.clientX >= left &&
          event.clientX <= right &&
          event.clientY >= top &&
          event.clientY <= bottom;
        if (event.target === event.currentTarget && !inside) onClose();
      }}
    >
      {open && (
        <>
          <div className={styles.header}>
            <h2 id={titleId}>{title}</h2>
            <IconButton aria-label="Close" onClick={onClose}>
              ✕
            </IconButton>
          </div>
          {children}
        </>
      )}
    </dialog>
  );
}
