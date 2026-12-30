import { classNames } from "@/lib/class-names";
import styles from "@/app/allCss/template/bullet-list.module.css";

interface BulletListProps {
  items: string[];
  large?: boolean;
}

export default function BulletList({ items, large = false }: BulletListProps) {
  return (
    <ul className={classNames(styles.list, large && styles.large)}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
