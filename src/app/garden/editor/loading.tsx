import styles from "./editor.module.css";

export default function GardenEditorLoading() {
  return (
    <div className={"container " + styles.editorContent}>
      <p className="eyebrow" role="status">Loading your entries…</p>
    </div>
  );
}
