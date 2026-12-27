import Link from "next/link";
import { createPageMetadata } from "@/lib/page-metadata";
import { projects } from "@/content/projects";
import styles from "./projects.module.css";

export const metadata = createPageMetadata(
  "Projects — HENDRIX",
  "Selected software projects, concepts, and interactive work by Testimony Moronkola.",
);

export default function ProjectsPage() {
  return (
    <div className={`container ${styles.projectsPage}`}>
      <header className={styles.indexHeader}>
        <p className="eyebrow">HENDRIX / PROJECTS</p>
        <h1>Projects, concepts, and experiments.</h1>
        <p>
          A closer look at a few things I’ve built, contributed to, or am still developing as ideas. Each entry keeps its status and available details clear.
        </p>
      </header>

      <div className={styles.projectList}>
        {projects.map((project, index) => (
          <article className={styles.projectEntry} key={project.slug}>
            <span className={styles.projectNumber} aria-hidden="true">0{index + 1}</span>
            <div className={styles.projectContent}>
              <p className="eyebrow">{project.category}</p>
              <h2><Link href={`/projects/${project.slug}`}>{project.title}</Link></h2>
              <p className={styles.projectSummary}>{project.summary}</p>
              {project.contribution && (
                <p className={styles.projectContribution}>
                  <span>My contribution</span> {project.contribution}
                </p>
              )}
            </div>
            <div className={styles.projectActions}>
              <span className={styles.projectStatus}>{project.status}</span>
              <Link className={styles.textLink} href={`/projects/${project.slug}`}>
                View case study <span aria-hidden="true">↗</span>
              </Link>
              {project.links.map((link) => (
                <a className={styles.textLink} href={link.href} key={link.href} target="_blank" rel="noreferrer">
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>

      <p className={styles.indexFooter}>
        <Link className={styles.textLink} href="/">Back to HENDRIX home <span aria-hidden="true">↗</span></Link>
      </p>
    </div>
  );
}
