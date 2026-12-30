"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useQuote } from "@/components/forms/QuoteProvider";
import { QUOTE_SECTION_HREF, scrollToQuoteForm } from "@/lib/quote";

interface QuoteLinkProps {
  /** What the visitor wants a quote for, e.g. "Pillar Candle Boxes". */
  subject: string;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}

/** Jumps to the quote form with the message already filled in. */
export default function QuoteLink({
  subject,
  className,
  onClick,
  children,
}: QuoteLinkProps) {
  const { requestQuote } = useQuote();

  return (
    <Link
      href={QUOTE_SECTION_HREF}
      className={className}
      onClick={(event) => {
        scrollToQuoteForm(event);
        requestQuote(subject);
        onClick?.();
      }}
    >
      {children}
    </Link>
  );
}
