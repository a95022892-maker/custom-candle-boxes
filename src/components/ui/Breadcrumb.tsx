import Link from "next/link";
import styles from "@/app/allCss/template/breadcrumb.module.css";

export default function Breadcrumb({ current }: { current: string }) {
  return (
    <nav className="container" aria-label="Breadcrumb">
      <ol className={styles.breadcrumb}>
        <li>
          <Link href="/">Home</Link>
        </li>
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}
