import type { ReactNode } from "react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import TopicMenu from "@/components/ui/TopicMenu";
import { classNames } from "@/lib/class-names";
import type { PolicySection } from "@/types";
import styles from "@/app/allCss/randomPagesCss/policy.module.css";

interface PolicyPageProps {
  breadcrumb: string;
  title: string;
  intro: ReactNode;
  sections: PolicySection[];
}

/** The layout shared by the shipping, terms and other policy pages. */
export default function PolicyPage({
  breadcrumb,
  title,
  intro,
  sections,
}: PolicyPageProps) {
  return (
    <main className={styles.page}>
      <Breadcrumb current={breadcrumb} />

      <div className={classNames("container", styles.heading)}>
        <h1>{title}</h1>
        <p>{intro}</p>
      </div>

      <div className={classNames("container", styles.columns)}>
        <TopicMenu label="On this page" topics={sections} />
        <div className={styles.document}>
          {sections.map(({ id, title: heading, content }) => (
            <section key={id} id={id}>
              <h2>{heading}</h2>
              {content}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
