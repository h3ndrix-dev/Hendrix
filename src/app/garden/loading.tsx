import styles from "./garden.module.css";

export default function GardenLoading() {
  return (
    <div className={"container " + styles.gardenPage}>
      <div className={styles.emptyState} role="status">
        <p className="eyebrow">GATHERING NOTES</p>
        <p>Loading published ideas…</p>
      </div>
    </div>
  );
}
