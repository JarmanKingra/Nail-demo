
"use client";

import { useEffect, useState } from "react";
import styles from "./gallary.module.css";

const galleryImages = [
  {
    src: "/images/gallary-1.png",
    alt: "Elegant floral nail art",
  },
  {
    src: "/images/gallery-2.png",
    alt: "Premium glitter nail extensions",
  },
  {
    src: "/images/gallery-3.png",
    alt: "Luxury pedicure finish",
  },
  {
    src: "/images/gallary-4.png",
    alt: "Artistic burgundy and gold nails",
  },
  {
    src: "/images/gallery-5.png",
    alt: "Beautiful floral nail design",
  },
  {
    src: "/images/gallery-6.png",
    alt: "Classic pink manicure",
  },
  {
    src: "/images/gallery-7.png",
    alt: "Detailed luxury nail art",
  },
  {
    src: "/images/gallery-8.png",
    alt: "Premium nail polish collection",
  },
  {
    src: "/images/gallery-9.png",
    alt: "Elegant manicure with delicate details",
  },
];

export default function Gallery() {
  const [activeImage, setActiveImage] = useState(null);

  // Close lightbox using Escape key
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveImage(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <section className={styles.gallery} id="gallery">

      {/* Decorative Background Elements */}
      <div className={styles.decorationTop}></div>
      <div className={styles.decorationBottom}></div>

      {/* Heading */}
      <div className={styles.heading}>

        <div className={styles.eyebrow}>
          <span></span>
          <p>GALLERY</p>
          <span></span>
        </div>

        <h2>Our Work</h2>

        <p className={styles.subtitle}>
          A glimpse of the beautiful nails we create with love.
        </p>

        <div className={styles.heartDivider}>
          <span></span>
          <span className={styles.heart}>♥</span>
          <span></span>
        </div>

      </div>

      {/* Gallery Grid */}
      <div className={styles.galleryGrid}>

        {galleryImages.map((image, index) => (
          <button
            key={image.src}
            type="button"
            className={styles.galleryItem}
            onClick={() => setActiveImage(index)}
            aria-label={`View image ${index + 1}: ${image.alt}`}
          >

            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              className={styles.galleryImage}
            />

            <div className={styles.imageHover}>
              <span>View Image</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M15 3H21V9M21 3L13 11M10 5H5C3.9 5 3 5.9 3 7V19C3 20.1 3.9 21 5 21H17C18.1 21 19 20.1 19 19V14"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

          </button>
        ))}

      </div>

      {/* View More */}
      <div className={styles.viewMore}>
        <span></span>

        <a  className={styles.viewButton}>
          View More Gallery

          <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5 12H19M13 6L19 12L13 18"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>

        <span></span>
      </div>

      {/* Lightbox */}
      {activeImage !== null && (
        <div
          className={styles.lightbox}
          onClick={() => setActiveImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image preview"
        >

          <button
            type="button"
            className={styles.closeButton}
            onClick={() => setActiveImage(null)}
            aria-label="Close image"
          >
            ×
          </button>

          <button
            type="button"
            className={styles.prevButton}
            aria-label="Previous image"
            onClick={(event) => {
              event.stopPropagation();
              setActiveImage(
                (activeImage - 1 + galleryImages.length) %
                galleryImages.length
              );
            }}
          >
            ‹
          </button>

          <div
            className={styles.lightboxContent}
            onClick={(event) => event.stopPropagation()}
          >
            <img
              key={galleryImages[activeImage].src}
              src={galleryImages[activeImage].src}
              alt={galleryImages[activeImage].alt}
              className={styles.lightboxImage}
            />

            <p className={styles.imageCounter}>
              {String(activeImage + 1).padStart(2, "0")}
              {" / "}
              {String(galleryImages.length).padStart(2, "0")}
            </p>
          </div>

          <button
            type="button"
            className={styles.nextButton}
            aria-label="Next image"
            onClick={(event) => {
              event.stopPropagation();
              setActiveImage(
                (activeImage + 1) % galleryImages.length
              );
            }}
          >
            ›
          </button>

        </div>
      )}

    </section>
  );
}
