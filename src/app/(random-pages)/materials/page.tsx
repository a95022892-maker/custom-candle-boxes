import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { buttonClass } from "@/components/ui/ButtonStyles";
import TopicMenu from "@/components/ui/TopicMenu";
import { MATERIAL_GROUPS } from "@/data/materials-page";
import { SITE } from "@/data/site";
import { classNames } from "@/lib/class-names";
import { QUOTE_PAGE_HREF } from "@/lib/quote";
import styles from "@/app/allCss/randomPagesCss/materials.module.css";

const title = "Custom Candle Boxes Materials | Cardboard, Kraft & Rigid";
const description =
  "Explore material options for custom candle boxes — from sturdy cardboard and rigid stock to eco‑friendly kraft and corrugated for protection and premium presentation.";
const banner = {
  src: "/images/materials/banner.webp",
  alt: "Materials and options library",
};

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    siteName: SITE.name,
    type: "website",
    url: "/materials",
    images: [{ url: banner.src, alt: banner.alt }],
  },
};

export default function MaterialsPage() {
  return (
    <main className={styles.page}>
      <Breadcrumb current="Materials" />

      <div className="container">
        <div className={styles.hero}>
          <div className={styles.heroPhoto}>
            <Image
              src={banner.src}
              alt={banner.alt}
              fill
              preload
              sizes="(max-width: 900px) 170vw, 1240px"
            />
          </div>
          <div className={styles.heroCopy}>
            <h1>Materials & Options Library</h1>
            <p>
              Explore our diverse range of custom product boxes and styles.
              Select your ideal packaging and personalize it to suit your needs.
            </p>
            <Link href={QUOTE_PAGE_HREF} className={buttonClass()}>
              Get a Free Quote
            </Link>
          </div>
        </div>
      </div>

      <div className={classNames("container", styles.columns)}>
        <TopicMenu label="Material topics" topics={MATERIAL_GROUPS} />

        <div className={styles.groups}>
          {MATERIAL_GROUPS.map(({ id, title, options }) => (
            <section key={id} id={id}>
              <h2>{title}</h2>
              <ul className={styles.cards}>
                {options.map(({ name, image, text }) => (
                  <li key={name} className={styles.card}>
                    <div className={styles.photo}>
                      <Image
                        src={image}
                        alt={name}
                        fill
                        sizes="(max-width: 560px) 92vw, (max-width: 900px) 46vw, 450px"
                      />
                    </div>
                    <div className={styles.cardCopy}>
                      <h3>{name}</h3>
                      <p>{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
