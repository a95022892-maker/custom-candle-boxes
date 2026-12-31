import { TRUST_FEATURES } from "@/data/features";
import { QUOTE_NEXT_STEPS } from "@/data/quote-page";
import { SITE } from "@/data/site";
import { classNames } from "@/lib/class-names";
import styles from "@/app/allCss/randomPagesCss/get-a-quote.module.css";

/** The cards beside the form on the quote page. */
export default function QuoteSidebar() {
  return (
    <aside className={styles.sidebar} aria-label="About your quote">
      <section className={classNames(styles.card, styles.stepsCard)}>
        <h2>What Happens Next</h2>
        <ol className={styles.steps}>
          {QUOTE_NEXT_STEPS.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.card}>
        <h2>Included With Every Order</h2>
        <ul className={styles.features}>
          {TRUST_FEATURES.map(({ title, Icon }) => (
            <li key={title}>
              <span className={styles.featureIcon}>
                <Icon size={20} />
              </span>
              {title}
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.card}>
        <h2>Prefer to Email Us?</h2>
        <a className={styles.email} href={`mailto:${SITE.email}`}>
          {SITE.email}
        </a>
        <p>{SITE.hours}</p>
        <p>{SITE.address}</p>
      </section>
    </aside>
  );
}
