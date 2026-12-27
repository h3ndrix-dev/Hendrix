import { createPageMetadata } from "@/lib/page-metadata";
import TypeScaleExperiment from "@/components/type-scale-experiment";
import styles from "./playground.module.css";

export const metadata = createPageMetadata(
  "Playground — HENDRIX",
  "Small, functional interface experiments from HENDRIX.",
);

export default function PlaygroundPage() {
  return (
    <div className={`container ${styles.playgroundPage}`}>
      <header className={styles.pageHeader}>
        <p className="eyebrow">HENDRIX / PLAYGROUND</p>
        <h1>Small things to try.</h1>
        <p className={styles.pageIntro}>
          A space for interface experiments and small interactive explorations. This first demo tests how display type feels at different sizes.
        </p>
      </header>

      <section className={styles.experimentSection} aria-labelledby="type-experiment-title">
        <div className={styles.experimentIntro}>
          <p className="eyebrow">01 / TYPE SCALE · DEMO</p>
          <h2 id="type-experiment-title">Scale changes the voice.</h2>
          <p>Adjust the sample headline to see how its weight and line breaks shift in the same layout.</p>
        </div>
        <TypeScaleExperiment />
      </section>
    </div>
  );
}
