import type { Metadata } from "next";
import ContactForm from "@/components/forms/ContactForm";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { ClockIcon, GlobeIcon, MailIcon, PinIcon } from "@/components/ui/Icons";
import SocialLinks from "@/components/ui/SocialLinks";
import { SITE } from "@/data/site";
import { classNames } from "@/lib/class-names";
import styles from "@/app/allCss/randomPagesCss/contact-us.module.css";

export const metadata: Metadata = {
  title: "Contact Us | Custom Candle Boxes",
  description:
    "Contact Custom Candle Boxes to start your custom candle packaging. Send us a message or email our team, and get a free custom quote.",
};

const CONTACT_DETAILS = [
  { title: "Address", Icon: PinIcon, content: SITE.address },
  {
    title: "Email Us",
    Icon: MailIcon,
    content: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>,
  },
  { title: "Working Hours", Icon: ClockIcon, content: SITE.hours },
  {
    title: "Follow Us",
    Icon: GlobeIcon,
    content: <SocialLinks className={styles.socials} />,
  },
];

const MAP_URL = `https://www.google.com/maps?q=${encodeURIComponent(SITE.address)}&output=embed`;

export default function ContactUsPage() {
  return (
    <main className={styles.page}>
      <Breadcrumb current="Contact Us" />

      <div className={classNames("container", styles.heading)}>
        <h1>Contact Us</h1>
        <p>
          Ready to start your custom candle packaging journey with us? Fill in
          the form below to receive a free custom quote.
        </p>
      </div>

      <div className={classNames("container", styles.details)}>
        {CONTACT_DETAILS.map(({ title, Icon, content }) => (
          <section key={title} className={styles.card}>
            <span className={styles.icon}>
              <Icon size={24} />
            </span>
            <h2>{title}</h2>
            <div>{content}</div>
          </section>
        ))}
      </div>

      <div className={classNames("container", styles.columns)}>
        <ContactForm />
        <iframe
          className={styles.map}
          src={MAP_URL}
          title={`Map showing ${SITE.address}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </main>
  );
}
