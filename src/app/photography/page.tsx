import { createPageMetadata } from "@/lib/page-metadata";
import PhotographyGallery from "@/components/photography-gallery";
import { photographs } from "@/content/photographs";
import styles from "./photography.module.css";

export const metadata = createPageMetadata(
  "Photography — Hendrix Photos",
  "Hendrix Photos is Testimony Moronkola’s collection for original photographs and visual stories.",
);

export default function PhotographyPage() {
  return (
    <div className={`container ${styles.photographyPage}`}>
      <header className={styles.pageHeader}>
        <p className="eyebrow">HENDRIX PHOTOS / VISUAL JOURNAL</p>
        <h1>A way of looking.</h1>
        <p className={styles.pageIntro}>
          Photography is one of the ways I slow down and pay attention. Hendrix Photos is where I’m gathering original images and visual stories as the collection grows.
        </p>
      </header>

      <section className={styles.gallerySection} aria-labelledby="gallery-title">
        <div className={styles.galleryHeading}>
          <p className="eyebrow">THE ARCHIVE</p>
          <h2 id="gallery-title">Photographs and moments.</h2>
        </div>
        <PhotographyGallery photographs={photographs} />
      </section>
    </div>
  );
}
