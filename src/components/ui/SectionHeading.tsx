import styles from "@/app/allCss/template/section-heading.module.css";

function Eyebrow({ children }: { children: string }) {
  return <span className={styles.eyebrow}>{children}</span>;
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  /** Final words of the title, shown with the brand gradient. */
  highlight: string;
  lead?: string;
  centered?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  lead,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div className={centered ? styles.centered : undefined}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className={styles.title}>
        {title} <span className={styles.highlight}>{highlight}</span>
      </h2>
      {lead && <p className={styles.lead}>{lead}</p>}
    </div>
  );
}
