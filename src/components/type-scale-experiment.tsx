"use client";

import { useState } from "react";
import styles from "./type-scale-experiment.module.css";

const defaultSize = 52;

export default function TypeScaleExperiment() {
  const [size, setSize] = useState(defaultSize);

  return (
    <div className={styles.experiment}>
      <p className={styles.sampleLabel}>TYPE SAMPLE / DEMO TEXT</p>
      <p className={styles.sample} style={{ fontSize: `${size}px` }}>
        Shape follows scale.
      </p>
      <div className={styles.controls}>
        <label htmlFor="type-scale-size">
          <span>Display type size</span>
          <output htmlFor="type-scale-size">{size} px</output>
        </label>
        <input
          id="type-scale-size"
          type="range"
          min="32"
          max="72"
          step="2"
          value={size}
          onChange={(event) => setSize(Number(event.currentTarget.value))}
          aria-describedby="type-scale-help"
        />
        <div className={styles.controlFooter}>
          <span id="type-scale-help">Use the arrow keys to adjust the sample.</span>
          <button type="button" onClick={() => setSize(defaultSize)} disabled={size === defaultSize}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
