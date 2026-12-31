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
  /** Use "h1" for the main title of a page. */
  as?: "h1" | "h2";
}

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  lead,
  centered = false,
  as: Heading = "h2",
}: SectionHeadingProps) {
  return (
    <div className={centered ? styles.centered : undefined}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Heading className={styles.title}>
        {title} <span className={styles.highlight}>{highlight}</span>
      </Heading>
      {lead && <p className={styles.lead}>{lead}</p>}
    </div>
  );
}
