import type { ReactNode } from "react";
import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { requireGardenUser } from "@/lib/garden-auth";
import { signOutGarden } from "./actions";
import styles from "./editor.module.css";

export const metadata = {
  title: "Garden editor — HENDRIX",
  robots: { index: false, follow: false },
};

async function GardenEditorShell({ children }: { children: ReactNode }) {
  await connection();
  await requireGardenUser();

  return (
    <div className={styles.editorShell}>
      <header className={styles.editorBar}>
        <div className={styles.editorBarInner}>
          <div>
            <p className="eyebrow">PRIVATE GARDEN</p>
            <p className={styles.editorName}>HENDRIX / EDITOR</p>
          </div>
          <nav className={styles.editorNav} aria-label="Garden editor">
            <Link href="/garden/editor">All entries</Link>
            <Link href="/garden">View public Garden</Link>
            <form action={signOutGarden}>
              <button className={styles.navButton} type="submit">
                Sign out
              </button>
            </form>
          </nav>
        </div>
      </header>
      <div className={"container " + styles.editorContent}>
        {children}
      </div>
    </div>
  );
}

function EditorLoading() {
  return (
    <div className={"container " + styles.editorContent}>
      <p className="eyebrow" role="status">
        Opening your Garden…
      </p>
    </div>
  );
}

export default function GardenEditorLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Suspense fallback={<EditorLoading />}>
      <GardenEditorShell>{children}</GardenEditorShell>
    </Suspense>
  );
}