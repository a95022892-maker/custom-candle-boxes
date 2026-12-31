import FaqItem from "@/components/ui/FaqItem";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Faq } from "@/types";
import styles from "@/app/allCss/template/faq.module.css";

/** The first row starts open to show how the list works. */
const INITIALLY_OPEN = 2;

interface FaqsProps {
  id?: string;
  eyebrow?: string;
  /** Final words of the title, e.g. "Custom Candle Boxes". */
  highlight: string;
  items: Faq[];
}

export default function Faqs({ id, eyebrow, highlight, items }: FaqsProps) {
  return (
    <section className="section section-flush-top" id={id}>
      <div className="container">
        <Reveal>
          <SectionHeading
            centered
            eyebrow={eyebrow}
            title="Frequently Asked Questions About"
            highlight={highlight}
            lead="We've answered all the common questions you may have before ordering custom candle packaging."
          />
        </Reveal>
        <div className={styles.faqGrid}>
          {items.map((faq, index) => (
            <Reveal key={faq.question} delay={(index % 2) * 0.08}>
              <FaqItem faq={faq} defaultOpen={index < INITIALLY_OPEN} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
