import type { Metadata } from "next";
import QuoteForm from "@/components/forms/QuoteForm";
import Faqs from "@/components/sections/Faqs";
import QuoteSidebar from "@/components/sections/quote/QuoteSidebar";
import Breadcrumb from "@/components/ui/Breadcrumb";
import SectionHeading from "@/components/ui/SectionHeading";
import { QUOTE_FAQS } from "@/data/quote-page";
import { classNames } from "@/lib/class-names";
import styles from "@/app/allCss/randomPagesCss/get-a-quote.module.css";

export const metadata: Metadata = {
  title: "Get a Free Quote | Custom Candle Boxes",
  description:
    "Request a free quote for custom candle boxes. Share your size, quantity, material, and printing, and get your price within 24 hours. No minimum order.",
};

export default function GetAQuotePage() {
  return (
    <main className={styles.page}>
      <Breadcrumb current="Get a Quote" />

      <div className={classNames("container", styles.heading)}>
        <SectionHeading
          as="h1"
          centered
          title="Get a Free Quote for"
          highlight="Custom Candle Boxes"
          lead="Share the basics and we'll send your custom quote within 24 hours. No minimum order and no payment required."
        />
      </div>

      <div className={classNames("container", styles.columns)}>
        <QuoteForm variant="page" />
        <QuoteSidebar />
      </div>

      <Faqs highlight="Getting a Quote" items={QUOTE_FAQS} />
    </main>
  );
}
