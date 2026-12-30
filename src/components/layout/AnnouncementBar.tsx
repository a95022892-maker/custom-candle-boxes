import { ANNOUNCEMENTS } from "@/data/site";
import styles from "@/app/allCss/template/announcement-bar.module.css";

/** Must be even: the animation loops after moving half of the track. */
const REPEATS = 8;

export default function AnnouncementBar() {
  const items = Array.from({ length: REPEATS }, () => ANNOUNCEMENTS).flat();

  return (
    <div className={styles.bar} aria-hidden="true">
      <div className={styles.track}>
        {items.map((item, index) => (
          <span key={index}>{item}</span>
        ))}
      </div>
    </div>
  );
}
