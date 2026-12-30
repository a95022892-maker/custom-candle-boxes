"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { classNames } from "@/lib/class-names";
import styles from "@/app/allCss/template/reveal.module.css";

interface RevealProps {
  children: ReactNode;
  className?: string;
  from?: "up" | "left" | "right";
  /** Seconds to wait before animating, used to stagger siblings. */
  delay?: number;
}

/** Fades its content in the first time it scrolls into view. */
export default function Reveal({
  children,
  className,
  from = "up",
  delay = 0,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={classNames(
        styles.reveal,
        styles[from],
        visible && styles.visible,
        className,
      )}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
}
