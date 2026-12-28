"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { QUOTE_NAME_FIELD_ID } from "@/lib/quote";

const SCROLL_DURATION_MS = 800;

interface QuoteContextValue {
  /** The product or style the visitor last asked about. */
  subject: string;
  requestQuote: (subject: string) => void;
}

const QuoteContext = createContext<QuoteContextValue | null>(null);

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [subject, setSubject] = useState("");

  const requestQuote = useCallback((nextSubject: string) => {
    setSubject(nextSubject);
    // Wait for the smooth scroll to finish before moving focus to the form.
    setTimeout(() => {
      document
        .getElementById(QUOTE_NAME_FIELD_ID)
        ?.focus({ preventScroll: true });
    }, SCROLL_DURATION_MS);
  }, []);

  const value = useMemo(
    () => ({ subject, requestQuote }),
    [subject, requestQuote],
  );

  return <QuoteContext value={value}>{children}</QuoteContext>;
}

export function useQuote() {
  const context = useContext(QuoteContext);
  if (!context) throw new Error("useQuote must be used inside QuoteProvider");
  return context;
}
