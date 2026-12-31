import styles from "@/app/allCss/template/topic-menu.module.css";

interface TopicMenuProps {
  label: string;
  topics: { id: string; title: string }[];
}

/** Links that jump to the parts of a long page. */
export default function TopicMenu({ label, topics }: TopicMenuProps) {
  return (
    <nav className={styles.menu} aria-label={label}>
      {topics.map(({ id, title }) => (
        <a key={id} href={`#${id}`}>
          {title}
        </a>
      ))}
    </nav>
  );
}
