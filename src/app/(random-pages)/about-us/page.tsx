import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { buttonClass } from "@/components/ui/ButtonStyles";
import {
  ClockIcon,
  LayersIcon,
  LeafIcon,
  PaletteIcon,
  PencilIcon,
  PrinterIcon,
} from "@/components/ui/Icons";
import Reveal from "@/components/ui/Reveal";
import { classNames } from "@/lib/class-names";
import { QUOTE_PAGE_HREF } from "@/lib/quote";
import styles from "@/app/allCss/randomPagesCss/about-us.module.css";

export const metadata: Metadata = {
  title: "About us - Custom Candle Boxes",
  description:
    "Learn about Custom Candle Boxes: our story, our mission, and our commitment to quality, customer service, and eco-friendly candle packaging.",
};

const AIMS = [
  {
    title: "Innovation:",
    text: "Constantly exploring new materials and printing techniques for luxury candle boxes.",
    Icon: PaletteIcon,
  },
  {
    title: "Accessibility:",
    text: "Offering no minimum order quantities (MOQs) to support growing candle businesses while providing the capacity for high-volume wholesale production.",
    Icon: LayersIcon,
  },
  {
    title: "Excellence:",
    text: "Ensuring that every box we produce reflects the quality and beauty of the candle inside.",
    Icon: PencilIcon,
  },
];

const PILLARS = [
  {
    title: "Uncompromising Quality",
    text: "We use only the finest cardboard, kraft, corrugated, and rigid stock to ensure your delicate candles are protected and presented flawlessly.",
    Icon: PrinterIcon,
  },
  {
    title: "Customer-Centric Service",
    text: (
      <>
        From the initial design consultation to the final delivery, our expert
        team is dedicated to meeting your expectations. We pride ourselves on
        transparent communication, fast turnaround times, and a{" "}
        <strong>“perfectionist”</strong> approach to quality control.
      </>
    ),
    Icon: ClockIcon,
  },
  {
    title: "Environmental Responsibility",
    text: "We prioritize eco-friendly packaging options, using recyclable materials and soy-based inks to help candle brands reduce their carbon footprint.",
    Icon: LeafIcon,
  },
];

export default function AboutUsPage() {
  return (
    <main className={styles.page}>
      <Breadcrumb current="About Us" />
      <h1 className={classNames("container", styles.title)}>
        About Custom Candle Boxes Co
      </h1>

      <section className={classNames("container", styles.story)}>
        <Reveal from="left" className={styles.photo}>
          <Image
            src="/images/home/colourful-candle-boxes.webp"
            alt="Colourful custom candle boxes in green, pink and navy"
            fill
            sizes="(max-width: 900px) 92vw, 590px"
          />
        </Reveal>
        <Reveal from="right" className={styles.copy}>
          <h2>Our Story</h2>
          <p>
            <Link href="/">Custom Candle Boxes</Link> was founded on a simple
            realization: the first time a customer experiences a scent is
            actually through their eyes. In an industry driven by aesthetics and
            atmosphere, we saw a gap between high-quality candle makers and
            premium, accessible packaging.
          </p>
          <p>
            We’ve dedicated 3 years to perfecting the balance between structural
            integrity and aesthetic design to deliver candle packaging
            solutions.
          </p>
          <p>
            Our clients’ success defines our journey, one beautifully crafted
            candle box at a time. By combining modern printing technology with a
            deep understanding of marketing, we’ve helped brands—from boutique
            shops to retailers—transform their candles into{" "}
            <strong>“must-have” luxury items</strong>.
          </p>
        </Reveal>
      </section>

      <section className={classNames("container", styles.block)}>
        <div className={styles.intro}>
          <h2>Our Mission</h2>
          <p>
            Our mission is to empower candle makers by providing high-end,
            sustainable, and affordable custom packaging that tells their unique
            brand story.
          </p>
          <p>We are highly passionate people who aim for:</p>
        </div>
        <ul className={styles.cards}>
          {AIMS.map(({ title, text, Icon }) => (
            <li key={title} className={styles.card}>
              <span className={styles.icon}>
                <Icon size={24} />
              </span>
              <strong>{title}</strong> {text}
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.commitment}>
        <div className="container">
          <div className={styles.intro}>
            <h2>Our Commitment</h2>
            <p>
              At Custom Candle Boxes, we don’t just manufacture boxes; we build
              partnerships.
            </p>
            <p>
              Our commitment to our clients is rooted in three core pillars.
            </p>
          </div>
          <div className={styles.cards}>
            {PILLARS.map(({ title, text, Icon }) => (
              <div key={title} className={styles.pillar}>
                <span className={styles.icon}>
                  <Icon size={24} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={classNames("container", styles.closing)}>
        <div className={styles.photo}>
          <Image
            src="/images/home/green-jar-kraft-box.webp"
            alt="Green jar candle beside its kraft custom box"
            fill
            sizes="(max-width: 900px) 92vw, 590px"
          />
        </div>
        <div className={styles.closingCopy}>
          <p>
            When you choose <strong>Custom Candle Boxes</strong>, you partner
            with a company dedicated to elevating your brand’s presence and
            ensuring your candles leave a memorable impression.
          </p>
          <Link href={QUOTE_PAGE_HREF} className={buttonClass()}>
            Get a Free Quote
          </Link>
        </div>
      </section>
    </main>
  );
}
