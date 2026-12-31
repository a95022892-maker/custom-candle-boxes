import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { buttonClass } from "@/components/ui/ButtonStyles";
import FaqItem from "@/components/ui/FaqItem";
import TopicMenu from "@/components/ui/TopicMenu";
import { FAQ_TOPICS } from "@/data/faq-page";
import { SITE } from "@/data/site";
import { classNames } from "@/lib/class-names";
import { QUOTE_PAGE_HREF } from "@/lib/quote";
import styles from "@/app/allCss/randomPagesCss/faq-page.module.css";

export const metadata: Metadata = {
  title: "Custom Candle Boxes FAQ | Ordering, Materials & Shipping",
  description:
    "Find answers to common questions about custom candle box ordering, materials, printing, sizes, samples, turnaround time, MOQ and global shipping on our FAQ page.",
};

export default function FaqPage() {
  return (
    <main className={styles.page}>
      <Breadcrumb current="FAQs" />

      <div className={classNames("container", styles.heading)}>
        <h1>Frequently Asked Questions</h1>
        <p>
          The world of custom boxes and box manufacturers can be confusing, as
          we have our unique terms, languages, and conventions. Please explore
          our frequently asked questions for clear answers on the custom candle
          packaging ordering process, design support, printing, shipping, and
          more.
        </p>
      </div>

      <div className={classNames("container", styles.columns)}>
        <TopicMenu label="FAQ topics" topics={FAQ_TOPICS} />

        <div className={styles.topics}>
          {FAQ_TOPICS.map(({ id, title, faqs }, topicIndex) => (
            <section key={id} id={id}>
              <h2>{title}</h2>
              <div className={styles.questions}>
                {faqs.map((faq, index) => (
                  <FaqItem
                    key={faq.question}
                    faq={faq}
                    defaultOpen={topicIndex === 0 && index === 0}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      <div className="container">
        <section className={styles.contact}>
          <h2>Still Have a Question?</h2>
          <p>
            Email us at <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or
            send us your box details for a free quote.
          </p>
          <Link href={QUOTE_PAGE_HREF} className={buttonClass()}>
            Get a Free Quote
          </Link>
        </section>
      </div>
    </main>
  );
}
