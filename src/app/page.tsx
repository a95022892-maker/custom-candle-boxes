"use client";

import Image from "next/image";
import {
  type KeyboardEvent,
  type Ref,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import QuoteForm from "@/components/forms/QuoteForm";
import QuoteLink from "@/components/forms/QuoteLink";
import BulletList from "@/components/ui/BulletList";
import { ButtonArrow, buttonClass } from "@/components/ui/ButtonStyles";
import MagneticLink from "@/components/ui/MagneticLink";
import Modal from "@/components/ui/Modal";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  ADD_ONS,
  COLOR_SWATCHES,
  FINISHING_OPTIONS,
  MATERIALS,
  PRINTING_OPTIONS,
} from "@/data/customization";
import { DIELINES } from "@/data/dielines";
import { FAQS } from "@/data/faqs";
import { PROCESS_STEPS, TRUST_FEATURES } from "@/data/features";
import { MAILER_FEATURES, MAILER_FINISHES } from "@/data/mailer-boxes";
import { PRODUCTS } from "@/data/products";
import { classNames } from "@/lib/class-names";
import { prefersReducedMotion } from "@/lib/motion";
import { QUOTE_SECTION_HREF } from "@/lib/quote";
import { usePointerTransform } from "@/lib/use-pointer-transform";
import type {
  Dieline,
  Faq,
  MailerFeature,
  OptionCard,
  PanelTone,
  Product,
} from "@/types";
import styles from "./allCss/home.module.css";

/* ---------- Hero ---------- */

const EMBER_COUNT = 55;

interface Ember {
  x: number;
  y: number;
  radius: number;
  speed: number;
  drift: number;
  opacity: number;
  hue: number;
  phase: number;
}

function createEmber(width: number, y: number): Ember {
  return {
    x: Math.random() * width,
    y,
    radius: 1 + Math.random() * 2.6,
    speed: 0.35 + Math.random() * 0.9,
    drift: (Math.random() - 0.5) * 0.6,
    opacity: 0.25 + Math.random() * 0.6,
    hue: 22 + Math.random() * 26,
    phase: Math.random() * Math.PI * 2,
  };
}

function drawEmber(context: CanvasRenderingContext2D, ember: Ember, time: number) {
  const flicker = 0.65 + 0.35 * Math.sin(time / 160 + ember.phase * 4);

  context.beginPath();
  context.arc(ember.x, ember.y, ember.radius, 0, Math.PI * 2);
  context.fillStyle = `hsla(${ember.hue}, 95%, 60%, ${ember.opacity * flicker})`;
  context.shadowColor = `hsla(${ember.hue}, 95%, 55%, 0.9)`;
  context.shadowBlur = 12;
  context.fill();
}

/** Glowing embers drifting up behind the hero. Purely decorative. */
function Embers() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context || prefersReducedMotion()) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();

    const embers = Array.from({ length: EMBER_COUNT }, () =>
      createEmber(canvas.width, Math.random() * canvas.height),
    );

    let frame = requestAnimationFrame(function animate(time) {
      context.clearRect(0, 0, canvas.width, canvas.height);

      embers.forEach((ember, index) => {
        ember.y -= ember.speed;
        ember.x += ember.drift + Math.sin(time / 900 + ember.phase) * 0.35;
        drawEmber(context, ember, time);

        if (ember.y < -12) {
          embers[index] = createEmber(canvas.width, canvas.height + 10);
        }
      });

      frame = requestAnimationFrame(animate);
    });

    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.embersCanvas} aria-hidden="true" />;
}

const TITLE_WORDS = "Design Candle Boxes To Impress Customers".split(" ");
const HIGHLIGHTED_WORDS = ["Candle", "Impress"];
const WORD_DELAY_SECONDS = 0.11;

function HeroTitle() {
  return (
    <h1 className={styles.heroTitle}>
      {TITLE_WORDS.map((word, index) => (
        <span key={word}>
          <span
            className={classNames(
              styles.heroWord,
              HIGHLIGHTED_WORDS.includes(word) && styles.heroHighlight,
            )}
            style={{ animationDelay: `${index * WORD_DELAY_SECONDS}s` }}
          >
            {word}
          </span>{" "}
        </span>
      ))}
    </h1>
  );
}

function Hero() {
  return (
    <section className={styles.hero}>
      <Embers />
      <div className={classNames("container", styles.heroGrid)}>
        <div>
          <HeroTitle />
          <p className={styles.heroIntro}>
            Make your candles stand out with custom-printed candle boxes that
            reflect your brand. From retail-ready candle packaging boxes to
            durable shipping candle boxes, customize your packaging with your
            choice of materials, sizes, designs, and finishes.
          </p>
          <div className={styles.heroActions}>
            <MagneticLink href="/#products" className={buttonClass()}>
              SHOP NOW <ButtonArrow />
            </MagneticLink>
            <MagneticLink
              href={QUOTE_SECTION_HREF}
              className={buttonClass({ variant: "ghost" })}
            >
              Get a Free Quote
            </MagneticLink>
          </div>
          <ul className={styles.heroFeatures}>
            {TRUST_FEATURES.map(({ title, Icon }) => (
              <li key={title} className={styles.heroFeature}>
                <div className={styles.heroFeatureIcon}>
                  <Icon />
                </div>
                {title}
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.heroQuote} id="quote">
          <QuoteForm />
        </div>
      </div>
      <svg
        className={styles.heroWaxDrip}
        viewBox="0 0 1440 44"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0 44V14c60 0 70 18 120 18s55-24 110-24 60 30 105 30 50-26 105-26 65 20 115 20 55-18 105-18 60 28 110 28 55-30 105-30 60 22 110 22 55-20 105-20 60 26 110 26 55-22 105-22 60 16 95 16v30Z"
        />
      </svg>
    </section>
  );
}

/* ---------- About ---------- */

const PHOTOS = [
  {
    src: "/images/home/colourful-candle-boxes.webp",
    alt: "Colourful custom candle boxes in green, pink and navy",
  },
  {
    src: "/images/home/green-jar-kraft-box.webp",
    alt: "Green jar candle beside its kraft custom box",
  },
  {
    src: "/images/home/kraft-tuck-end-boxes.jpg",
    alt: "Kraft candle tuck-end boxes",
  },
];

function About() {
  return (
    <section className="section" id="about">
      <div className={classNames("container", styles.aboutGrid)}>
        <Reveal from="left" className={styles.aboutCollage}>
          {PHOTOS.map((photo) => (
            <figure key={photo.src} className={styles.aboutPhoto}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 820px) 65vw, 400px"
              />
            </figure>
          ))}
        </Reveal>
        <Reveal from="right" className={styles.aboutCopy}>
          <SectionHeading
            title="Custom Candle Packaging"
            highlight="Made to Fit Your Brand"
          />
          <p>
            Whether you&apos;re a small candle business, an established luxury
            brand, or an online candle retailer, your packaging should reflect
            the quality of your candles.
          </p>
          <p>
            Our custom printed candle boxes are designed to accommodate votive,
            pillar, taper, jar, tealight, and scented candles.
          </p>
          <p>
            From attractive candle packaging boxes for retail shelves to
            protective candle boxes for eCommerce businesses, we help candle
            makers create memorable unboxing experiences, strengthen brand
            recognition, and leave a lasting impression on their customers.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Products ---------- */

const TILT_DEGREES = 9;

function ProductCard({ product }: { product: Product }) {
  const tiltHandlers = usePointerTransform(
    (x, y) =>
      `perspective(900px) rotateY(${x * TILT_DEGREES}deg) rotateX(${-y * TILT_DEGREES}deg) translateY(-6px)`,
  );

  return (
    <article className={styles.productCard} {...tiltHandlers}>
      <div className={styles.productImage}>
        <span className={styles.productTag}>{product.tag}</span>
        <Image
          src={product.image}
          alt={product.alt}
          fill
          sizes="(max-width: 540px) 92vw, (max-width: 1020px) 46vw, 300px"
        />
      </div>
      <div className={styles.productBody}>
        <h3>{product.name}</h3>
        <BulletList items={product.highlights} />
        <div className={styles.productAction}>
          <QuoteLink
            subject={product.name}
            className={buttonClass({ size: "small" })}
          >
            Customize Now <ButtonArrow />
          </QuoteLink>
        </div>
      </div>
    </article>
  );
}

function Products() {
  return (
    <section className={classNames("section", styles.products)} id="products">
      <div className="container">
        <Reveal>
          <SectionHeading
            centered
            title="Candle Box Packaging for"
            highlight="Every Candle Style"
            lead="Discover our candle packaging solutions tailored to fit every candle shape, from delicate tea lights to luxury jars:"
          />
        </Reveal>
        <div className={styles.productsGrid}>
          {PRODUCTS.map((product) => (
            <Reveal key={product.name}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Mailer boxes ---------- */

interface MailerFeatureRowProps {
  feature: MailerFeature;
  photoSide: "left" | "right";
}

function MailerFeatureRow({ feature, photoSide }: MailerFeatureRowProps) {
  const { title, paragraphs, image, alt } = feature;
  const photoOnLeft = photoSide === "left";

  return (
    <div
      className={classNames(styles.mailerRow, photoOnLeft && styles.mailerPhotoLeft)}
    >
      <Reveal from={photoOnLeft ? "right" : "left"} className={styles.mailerCard}>
        <h3>{title}</h3>
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </Reveal>
      <Reveal from={photoSide} className={styles.mailerPhoto}>
        <figure>
          <Image src={image} alt={alt} fill sizes="(max-width: 820px) 92vw, 460px" />
        </figure>
      </Reveal>
    </div>
  );
}

function MailerBoxes() {
  const [firstFeature, secondFeature] = MAILER_FEATURES;

  return (
    <section className={classNames("section", styles.mailer)} id="mailer-boxes">
      <div className={classNames("container", styles.mailerContent)}>
        <Reveal className={styles.mailerText}>
          <h2>Turn Every Delivery Into a Memorable Brand Experience</h2>
          <p>
            Truly captivate your customers&apos; attention with every product
            you send in custom mailer boxes. This type of packaging solution
            does more than simply showcase your brand or product; it creates an
            everlasting unboxing experience for your customers while giving your
            brand a professional vibe.
          </p>
          <p>
            These boxes work perfectly across industries to ship products and
            deliver a customer experience. They are perfect for ecommerce
            orders, subscription boxes, retail displays, corporate gifts, and
            promotional kits.
          </p>
        </Reveal>

        <MailerFeatureRow feature={firstFeature} photoSide="right" />

        <Reveal className={styles.mailerText}>
          <h2>Stylish, Durable, &amp; Eye-Catching Mailing Boxes</h2>
          <p>
            Do your products require protection while also needing to arrive in
            style? Custom printed mailer boxes are the perfect approach. Our
            custom mailer boxes are designed with your product&apos;s unique
            requirements in mind, so with each shipment, you can leave a lasting
            impression on your customers.
          </p>
          <p>
            Our custom printed mailer boxes are made from E-flute 32 ECT
            corrugated cardboard with a flute thickness of 1/16. However, if you
            need to ship a heavyweight product, we also have an option of
            B-flute (1/8&quot;) corrugated cardboard that can withstand heavy
            products while ensuring safe delivery and the same unboxing
            experience.
          </p>
          <p>
            Not only this, but you can also print your mailer boxes with branded
            logos, artwork, and custom artwork, as we use digital and offset
            printing techniques. Also, you can enhance the overall appeal with
            the right finishing and add-on options, such as:
          </p>
          <BulletList items={MAILER_FINISHES} />
        </Reveal>

        <MailerFeatureRow feature={secondFeature} photoSide="left" />
      </div>
    </section>
  );
}

/* ---------- Ordering process ---------- */

function Process() {
  return (
    <section className="section" id="process">
      <div className="container">
        <Reveal>
          <SectionHeading
            centered
            eyebrow="How It Works"
            title="Easy"
            highlight="Ordering Process"
            lead="Ordering the perfect candle packaging is easy when you partner with us. Here are the steps:"
          />
        </Reveal>
        <div className={styles.processSteps}>
          {PROCESS_STEPS.map(({ title, description, Icon }, index) => (
            <Reveal key={title} className={styles.processStep} delay={index * 0.13}>
              <div className={styles.processIcon}>
                <span className={styles.processNumber}>{index + 1}</span>
                <Icon size={36} />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Dieline studio ---------- */

const CUT_COLOR = "#32513c";
const FOLD_COLOR = "#ef5958";
const MAGNET_COLOR = "#ffb347";

const PANEL_FILLS: Record<PanelTone, string> = {
  default: "rgba(182,176,210,.28)",
  front: "rgba(255,179,71,.30)",
  lid: "rgba(182,176,210,.45)",
  window: "rgba(255,255,255,.85)",
};

interface DielineDrawingProps {
  dieline: Dieline;
  ref?: Ref<SVGSVGElement>;
}

/**
 * Styled with SVG attributes rather than CSS, so the same markup can be
 * downloaded and opened in Illustrator or Figma.
 */
function DielineDrawing({ dieline, ref }: DielineDrawingProps) {
  const { name, panels, folds, circles = [], notes = [] } = dieline;

  return (
    <svg
      ref={ref}
      viewBox="0 0 640 380"
      role="img"
      aria-label={`${name} dieline`}
      fontFamily="sans-serif"
      fontSize={11}
      fontWeight={700}
      letterSpacing=".88"
      textAnchor="middle"
    >
      {panels.map(({ x, y, width, height, label, tone = "default" }) => (
        <g key={`${x}-${y}`}>
          <rect
            x={x}
            y={y}
            width={width}
            height={height}
            fill={PANEL_FILLS[tone]}
            stroke={CUT_COLOR}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          {label && (
            <text x={x + width / 2} y={y + height / 2 + 4} fill={CUT_COLOR}>
              {label}
            </text>
          )}
        </g>
      ))}

      {circles.map(({ cx, cy, r, kind }) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r={r}
          fill={kind === "magnet" ? MAGNET_COLOR : "none"}
          stroke={kind === "magnet" ? CUT_COLOR : FOLD_COLOR}
          strokeWidth={2}
          strokeDasharray={kind === "magnet" ? undefined : "5 4"}
        />
      ))}

      {notes.map(({ x, y, text }) => (
        <text key={text} x={x} y={y} fill={FOLD_COLOR}>
          {text}
        </text>
      ))}

      {folds.map(([x1, y1, x2, y2]) => (
        <line
          key={`${x1}-${y1}-${x2}-${y2}`}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={FOLD_COLOR}
          strokeWidth={1.6}
          strokeDasharray="6 5"
        />
      ))}
    </svg>
  );
}

function downloadSvg(svg: SVGSVGElement, fileName: string) {
  const markup = new XMLSerializer().serializeToString(svg);
  const url = URL.createObjectURL(new Blob([markup], { type: "image/svg+xml" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function DielineStudio() {
  const drawingRef = useRef<SVGSVGElement>(null);
  const [dieline, setDieline] = useState(DIELINES[0]);
  const [previewOpen, setPreviewOpen] = useState(false);

  function selectDieline(id: string) {
    setDieline(DIELINES.find((item) => item.id === id) ?? DIELINES[0]);
  }

  function handleDownload() {
    if (!drawingRef.current) return;
    downloadSvg(drawingRef.current, `${dieline.id}-candle-box-dieline.svg`);
  }

  return (
    <section className="section section-flush-top" id="dielines">
      <div className="container">
        <Reveal>
          <div className={styles.dielineCard}>
            <div>
              <SectionHeading
                eyebrow="Dieline Studio"
                title="Ready to Design Your"
                highlight="Candle Packaging?"
                lead="Select a dieline template for your candle box and place your artwork accordingly to see how it will look. Preview each structure, then download the template to start designing."
              />
              <div className={styles.dielineControls}>
                <select
                  aria-label="Choose dieline template"
                  value={dieline.id}
                  onChange={(event) => selectDieline(event.target.value)}
                >
                  {DIELINES.map(({ id, name }) => (
                    <option key={id} value={id}>
                      {name}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className={buttonClass({ variant: "ghost" })}
                  onClick={() => setPreviewOpen(true)}
                >
                  View Template
                </button>
                <button
                  type="button"
                  className={buttonClass()}
                  onClick={handleDownload}
                >
                  Download SVG <ButtonArrow symbol="↓" />
                </button>
              </div>
              <p className={styles.dielineNote}>
                Downloads the dieline as a scalable SVG you can open in
                Illustrator or Figma.
              </p>
            </div>
            <div className={styles.dielineStage}>
              {/* The key replays the entrance animation for each template. */}
              <DielineDrawing key={dieline.id} ref={drawingRef} dieline={dieline} />
            </div>
          </div>
        </Reveal>
      </div>

      <Modal
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title={`${dieline.name} — Dieline`}
      >
        <div className={styles.dielineStage}>
          <DielineDrawing dieline={dieline} />
        </div>
        <p className={styles.dielineModalNote}>
          Solid lines are cut lines, dashed coral lines are fold/crease lines.
          Keep artwork inside the panels and extend backgrounds 3&nbsp;mm past
          every cut edge for bleed.
        </p>
      </Modal>
    </section>
  );
}

/* ---------- Customizer ---------- */

const MAX_THICKNESS_MM = 3;
const SCALE_LABELS = ["Thin", "0.5", "1.0", "1.5", "2.0", "2.5", "3.0 mm · Fluted"];

function MaterialPicker() {
  const [activeIndex, setActiveIndex] = useState(0);
  const material = MATERIALS[activeIndex];
  const thicknessPercent = (material.thicknessMm / MAX_THICKNESS_MM) * 100;

  return (
    <>
      <div className={styles.materialSamples}>
        {MATERIALS.map(({ name, bestFor, image }, index) => (
          <button
            key={name}
            type="button"
            className={styles.materialSample}
            aria-pressed={index === activeIndex}
            onClick={() => setActiveIndex(index)}
          >
            <Image
              src={image}
              alt=""
              fill
              sizes="(max-width: 900px) 92vw, 440px"
            />
            <b>{name}</b>
            <small>{bestFor}</small>
          </button>
        ))}
      </div>

      <div className={styles.materialDetails} aria-live="polite">
        <div key={material.name} className={styles.materialSummary}>
          <span className={styles.materialEyebrow}>
            Sample {String(activeIndex + 1).padStart(2, "0")} · {material.bestFor}
          </span>
          <h3>{material.name}</h3>
          <BulletList items={material.highlights} large />
        </div>
        <div>
          <div className={styles.materialThicknessLabel}>
            <span>Thickness</span>
            <span>{material.thicknessLabel}</span>
          </div>
          <div className={styles.materialTrack}>
            <div className={styles.materialFill} style={{ width: `${thicknessPercent}%` }} />
          </div>
          <div className={styles.materialScale} aria-hidden="true">
            {SCALE_LABELS.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function OptionGrid({ options }: { options: OptionCard[] }) {
  return (
    <div className={styles.customizerOptions}>
      {options.map(({ title, description }) => (
        <div key={title} className={styles.customizerOption}>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      ))}
    </div>
  );
}

function ColorSwatches() {
  return (
    <ul className={styles.customizerSwatches}>
      {COLOR_SWATCHES.map(({ name, note, background }) => (
        <li key={name} className={styles.customizerSwatch}>
          <div className={styles.customizerSwatchColor} style={{ background }} />
          <b>{name}</b>
          <small>{note}</small>
        </li>
      ))}
    </ul>
  );
}

const TABS = [
  { id: "materials", label: "Materials", content: <MaterialPicker /> },
  {
    id: "printing",
    label: "Printing",
    content: <OptionGrid options={PRINTING_OPTIONS} />,
  },
  { id: "colors", label: "Colors", content: <ColorSwatches /> },
  {
    id: "finishing",
    label: "Finishing Options",
    content: <OptionGrid options={FINISHING_OPTIONS} />,
  },
  { id: "add-ons", label: "Add-Ons", content: <OptionGrid options={ADD_ONS} /> },
];

function Customizer() {
  const [activeIndex, setActiveIndex] = useState(0);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;

    const nextIndex = (activeIndex + step + TABS.length) % TABS.length;
    setActiveIndex(nextIndex);
    document.getElementById(`tab-${TABS[nextIndex].id}`)?.focus();
  }

  return (
    <section className={classNames("section", styles.customizer)} id="customize">
      <div className="container">
        <Reveal>
          <SectionHeading
            centered
            eyebrow="Make It Yours"
            title="Design Your Personalized"
            highlight="Candle Boxes Today"
            lead="Follow our simple guide to selecting the best specifications for your candle packaging."
          />
        </Reveal>
        <Reveal>
          <div
            className={styles.customizerTabs}
            role="tablist"
            aria-label="Packaging options"
            onKeyDown={handleKeyDown}
          >
            {TABS.map(({ id, label }, index) => (
              <button
                key={id}
                id={`tab-${id}`}
                type="button"
                role="tab"
                className={styles.customizerTab}
                aria-selected={index === activeIndex}
                aria-controls={`panel-${id}`}
                tabIndex={index === activeIndex ? 0 : -1}
                onClick={() => setActiveIndex(index)}
              >
                {label}
              </button>
            ))}
          </div>
        </Reveal>
        {TABS.map(({ id, content }, index) => (
          <div
            key={id}
            id={`panel-${id}`}
            role="tabpanel"
            className={styles.customizerPanel}
            aria-labelledby={`tab-${id}`}
            hidden={index !== activeIndex}
          >
            {content}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- FAQs ---------- */

interface FaqItemProps {
  faq: Faq;
  defaultOpen?: boolean;
}

function FaqItem({ faq, defaultOpen = false }: FaqItemProps) {
  const [open, setOpen] = useState(defaultOpen);
  const answerId = useId();

  return (
    <div className={classNames(styles.faqItem, open && styles.faqOpen)}>
      <h3>
        <button
          type="button"
          className={styles.faqQuestion}
          aria-expanded={open}
          aria-controls={answerId}
          onClick={() => setOpen(!open)}
        >
          {faq.question}
          <span className={styles.faqChevron} aria-hidden="true">
            ▾
          </span>
        </button>
      </h3>
      <div id={answerId} className={styles.faqAnswer}>
        <div>
          <p>{faq.answer}</p>
        </div>
      </div>
    </div>
  );
}

/** The first row starts open to show how the list works. */
const INITIALLY_OPEN = 2;

function Faqs() {
  return (
    <section className="section section-flush-top" id="faq">
      <div className="container">
        <Reveal>
          <SectionHeading
            centered
            eyebrow="Good Questions"
            title="Frequently Asked Questions About"
            highlight="Custom Candle Boxes"
            lead="We've answered all the common questions you may have before ordering custom candle packaging."
          />
        </Reveal>
        <div className={styles.faqGrid}>
          {FAQS.map((faq, index) => (
            <Reveal key={faq.question} delay={(index % 2) * 0.08}>
              <FaqItem faq={faq} defaultOpen={index < INITIALLY_OPEN} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Page ---------- */

export default function HomePage() {
  return (
    <main id="top">
      <Hero />
      <About />
      <Products />
      <MailerBoxes />
      <Process />
      <DielineStudio />
      <Customizer />
      <Faqs />
    </main>
  );
}
