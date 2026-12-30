"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProductPhoto } from "@/types";
import styles from "@/app/allCss/productCss/product.module.css";

/** One large photo, with small photos below to switch between them. */
export default function ProductGallery({ photos }: { photos: ProductPhoto[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const photo = photos[activeIndex];

  return (
    <>
      <div className={styles.photo}>
        <Image
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(max-width: 900px) 92vw, 590px"
          loading="eager"
        />
      </div>
      <div className={styles.thumbnails}>
        {photos.map(({ src, alt }, index) => (
          <button
            key={src}
            type="button"
            className={styles.thumbnail}
            aria-label={`Show photo ${index + 1}: ${alt}`}
            aria-pressed={index === activeIndex}
            onClick={() => setActiveIndex(index)}
          >
            <Image src={src} alt="" fill sizes="100px" />
          </button>
        ))}
      </div>
    </>
  );
}
