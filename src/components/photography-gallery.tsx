"use client";

import Image from "next/image";
import { useRef, useState, type MouseEvent } from "react";
import type { Photograph } from "@/content/photographs";
import styles from "./photography-gallery.module.css";

export default function PhotographyGallery({ photographs }: { photographs: Photograph[] }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const selectedPhotograph = selectedIndex === null ? undefined : photographs[selectedIndex];

  function openPhotograph(index: number, event: MouseEvent<HTMLButtonElement>) {
    openerRef.current = event.currentTarget;
    setSelectedIndex(index);
    dialogRef.current?.showModal();
  }

  function closePhotograph() {
    dialogRef.current?.close();
  }

  function handleDialogClose() {
    setSelectedIndex(null);
    window.requestAnimationFrame(() => openerRef.current?.focus());
  }

  function movePhotograph(direction: -1 | 1) {
    setSelectedIndex((current) => {
      if (current === null || photographs.length < 2) return current;
      return (current + direction + photographs.length) % photographs.length;
    });
  }

  if (photographs.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p className="eyebrow">THE COLLECTION IS GROWING</p>
        <h3>Photographs will find their place here.</h3>
        <p>Original images will be added as they are ready to share.</p>
      </div>
    );
  }

  return (
    <>
      <ul className={styles.galleryGrid} aria-label="Hendrix Photos collection">
        {photographs.map((photograph, index) => (
          <li
            className={styles.galleryItem}
            data-orientation={photograph.orientation}
            key={photograph.id}
          >
            <figure className={styles.photoFigure}>
              <button
                className={styles.photoButton}
                type="button"
                onClick={(event) => openPhotograph(index, event)}
                aria-label={`View photograph: ${photograph.title}`}
              >
                <span className={styles.photoFrame} data-orientation={photograph.orientation}>
                  <Image
                    src={photograph.src}
                    alt={photograph.alt}
                    fill
                    sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 33vw"
                    className={styles.photoImage}
                  />
                </span>
              </button>
              <figcaption className={styles.photoCaption}>
                <span className={styles.photoTitle}>{photograph.title}</span>
                <span className={styles.photoCollection}>
                  {photograph.collection}{photograph.date ? ` · ${photograph.date}` : ""}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        className={styles.viewerDialog}
        ref={dialogRef}
        aria-labelledby="photograph-viewer-title"
        onClose={handleDialogClose}
      >
        {selectedPhotograph && (
          <div className={styles.viewerContent}>
            <div className={styles.viewerTopline}>
              <p className="eyebrow">HENDRIX PHOTOS / {selectedPhotograph.collection}</p>
              <button
                className={styles.viewerClose}
                type="button"
                onClick={closePhotograph}
                aria-label="Close photograph and return to gallery"
                autoFocus
              >
                <span aria-hidden="true">←</span> Back to gallery
              </button>
            </div>

            <figure className={styles.viewerFigure}>
              <div className={styles.viewerImageFrame} data-orientation={selectedPhotograph.orientation}>
                <Image
                  src={selectedPhotograph.src}
                  alt={selectedPhotograph.alt}
                  fill
                  sizes="(max-width: 760px) 100vw, 1040px"
                  className={styles.viewerImage}
                />
              </div>
              <figcaption className={styles.viewerCaption}>
                <h2 id="photograph-viewer-title">{selectedPhotograph.title}</h2>
                <p>{selectedPhotograph.caption}</p>
                <div className={styles.viewerMetadata}>
                  <span>{selectedPhotograph.collection}</span>
                  {selectedPhotograph.date && <span>{selectedPhotograph.date}</span>}
                  {selectedPhotograph.location && <span>{selectedPhotograph.location}</span>}
                </div>
              </figcaption>
            </figure>

            {photographs.length > 1 && (
              <nav className={styles.viewerNavigation} aria-label="Browse photographs">
                <button type="button" onClick={() => movePhotograph(-1)}>
                  <span aria-hidden="true">←</span> Previous
                </button>
                <button type="button" onClick={() => movePhotograph(1)}>
                  Next <span aria-hidden="true">→</span>
                </button>
              </nav>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
