import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buttonClass } from "@/components/ui/ButtonStyles";
import SocialLinks from "@/components/ui/SocialLinks";
import { SITE } from "@/data/site";
import { classNames } from "@/lib/class-names";
import styles from "@/app/allCss/randomPagesCss/thank-you.module.css";

export const metadata: Metadata = {
  title: "Thank you - Custom Candle Boxes",
  description: "Your order has been received by Custom Candle Boxes.",
  // Visitors only see this page after sending a form, so Google should skip it.
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <main className={styles.page}>
      <div className={classNames("container", styles.card)}>
        <Image
          src="/images/thank-you/candle-boxes-thank-you.webp"
          alt="Two people lifting the words thank you out of a decorated box"
          width={1000}
          height={778}
          sizes="(max-width: 900px) 84vw, 580px"
          loading="eager"
        />
        <div className={styles.copy}>
          <h1>Thank you</h1>
          <p>
            Your order has been received and our team will be in touch within
            12–24 hours.
          </p>
          <Link href="/#products" className={buttonClass()}>
            View More Products
          </Link>
          <a className={styles.email} href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
          <SocialLinks className={styles.socials} />
        </div>
      </div>
    </main>
  );
}
