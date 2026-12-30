import Image from "next/image";
import Link from "next/link";
import PaymentBadges from "@/components/layout/footer/PaymentBadges";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  XIcon,
} from "@/components/ui/Icons";
import { FOOTER_COLUMNS, SITE, SOCIAL_LINKS } from "@/data/site";
import { classNames } from "@/lib/class-names";
import styles from "@/app/allCss/template/footer.module.css";

const SOCIALS = [
  { label: "Facebook", href: SOCIAL_LINKS.facebook, Icon: FacebookIcon },
  { label: "X", href: SOCIAL_LINKS.x, Icon: XIcon },
  { label: "Instagram", href: SOCIAL_LINKS.instagram, Icon: InstagramIcon },
  { label: "LinkedIn", href: SOCIAL_LINKS.linkedin, Icon: LinkedInIcon },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={classNames("container", styles.content)}>
        <div className={styles.columns}>
          <div className={styles.brand}>
            <Link href="/#top">
              <Image
                className={styles.logo}
                src="/images/home/candle.logo/logo.png"
                alt={`${SITE.name} home`}
                width={760}
                height={237}
                sizes="205px"
              />
            </Link>
            <p>{SITE.address}</p>
            <p>{SITE.hours}</p>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <nav
              key={column.title}
              className={styles.column}
              aria-label={column.title}
            >
              <h3>{column.title}</h3>
              {column.links.map((link) => (
                <Link key={link.label} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </nav>
          ))}

          <div className={styles.column}>
            <h3>NEED HELP?</h3>
            <a className={styles.email} href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
            <div className={styles.socials}>
              {SOCIALS.map(({ label, href, Icon }) => (
                <a key={label} href={href} aria-label={label}>
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>Copyright © 2026 {SITE.name} – All Rights Reserved.</p>
          <PaymentBadges />
        </div>
      </div>
    </footer>
  );
}
