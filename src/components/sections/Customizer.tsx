"use client";

import Image from "next/image";
import { type KeyboardEvent, type ReactNode, useId, useState } from "react";
import BulletList from "@/components/ui/BulletList";
import Reveal from "@/components/ui/Reveal";
import {
  ADD_ONS,
  COLOR_SWATCHES,
  FINISHING_OPTIONS,
  MATERIALS,
  PRINTING_OPTIONS,
} from "@/data/customization";
import { classNames } from "@/lib/class-names";
import type { OptionCard } from "@/types";
import styles from "@/app/allCss/template/customizer.module.css";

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

/** Simple cards used on the product pages. */
function MaterialCards() {
  return (
    <ul className={styles.materialCards}>
      {MATERIALS.map(({ name, shortName, image, highlights }) => (
        <li key={name} className={styles.materialCard}>
          <Image
            src={image}
            alt={`${name} sample`}
            width={480}
            height={320}
            sizes="(max-width: 560px) 88vw, (max-width: 1020px) 44vw, 270px"
          />
          <h3>{shortName ?? name}</h3>
          <ul>
            {highlights.slice(0, 2).map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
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

interface PhotoCard {
  title: string;
  text: string;
  image?: string;
  /** Fills the photo area when there is no image. */
  background?: string;
}

/** Cards with a photo on top, used on the product pages. */
function PhotoCards({ cards }: { cards: PhotoCard[] }) {
  return (
    <ul className={styles.photoCards}>
      {cards.map(({ title, text, image, background }) => (
        <li key={title} className={styles.photoCard}>
          <div className={styles.photoCardImage} style={{ background }}>
            {image && (
              <Image
                src={image}
                alt={title}
                fill
                sizes="(max-width: 560px) 92vw, (max-width: 1020px) 46vw, 490px"
              />
            )}
          </div>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ul>
  );
}

function toPhotoCards(options: OptionCard[]): PhotoCard[] {
  return options.map(({ title, description, image }) => ({
    title,
    text: description,
    image,
  }));
}

const HOME_TABS = [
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

const PRODUCT_TABS = [
  { id: "materials", label: "Materials", content: <MaterialCards /> },
  {
    id: "printing",
    label: "Printing",
    content: <PhotoCards cards={toPhotoCards(PRINTING_OPTIONS)} />,
  },
  {
    id: "colors",
    label: "Colors",
    content: (
      <PhotoCards
        cards={COLOR_SWATCHES.map(({ name, note, image, background }) => ({
          title: name,
          text: note,
          image,
          background,
        }))}
      />
    ),
  },
  {
    id: "finishing",
    label: "Finishing Options",
    content: <PhotoCards cards={toPhotoCards(FINISHING_OPTIONS)} />,
  },
  {
    id: "add-ons",
    label: "Add-Ons",
    content: <PhotoCards cards={toPhotoCards(ADD_ONS)} />,
  },
];

interface CustomizerProps {
  id?: string;
  variant?: "home" | "product";
  heading: ReactNode;
}

export default function Customizer({
  id: sectionId,
  variant = "home",
  heading,
}: CustomizerProps) {
  const isProduct = variant === "product";
  // Unique per copy, because Next.js can keep two pages in memory at once.
  const uid = useId();
  const tabs = isProduct ? PRODUCT_TABS : HOME_TABS;
  const [activeIndex, setActiveIndex] = useState(0);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;

    const nextIndex = (activeIndex + step + tabs.length) % tabs.length;
    setActiveIndex(nextIndex);
    document.getElementById(`${uid}tab-${tabs[nextIndex].id}`)?.focus();
  }

  return (
    <section
      className={classNames(
        "section",
        styles.customizer,
        isProduct && styles.productVariant,
      )}
      id={sectionId}
    >
      <div className={classNames("container", styles.customizerContent)}>
        <Reveal>{heading}</Reveal>
        <Reveal>
          <div
            className={styles.customizerTabs}
            role="tablist"
            aria-label="Packaging options"
            onKeyDown={handleKeyDown}
          >
            {tabs.map(({ id, label }, index) => (
              <button
                key={id}
                id={`${uid}tab-${id}`}
                type="button"
                role="tab"
                className={styles.customizerTab}
                aria-selected={index === activeIndex}
                aria-controls={`${uid}panel-${id}`}
                tabIndex={index === activeIndex ? 0 : -1}
                onClick={(event) => {
                  setActiveIndex(index);
                  // On phones the tabs scroll sideways, so centre the chosen one.
                  event.currentTarget.scrollIntoView({
                    behavior: "smooth",
                    block: "nearest",
                    inline: "center",
                  });
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </Reveal>
        {tabs.map(({ id, content }, index) => (
          <div
            key={id}
            id={`${uid}panel-${id}`}
            role="tabpanel"
            className={styles.customizerPanel}
            aria-labelledby={`${uid}tab-${id}`}
            hidden={index !== activeIndex}
          >
            {content}
          </div>
        ))}
      </div>
    </section>
  );
}
