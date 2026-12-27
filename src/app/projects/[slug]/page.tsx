import Link from "next/link";
import { notFound } from "next/navigation";
import { createPageMetadata } from "@/lib/page-metadata";
import { getProjectBySlug, projects } from "@/content/projects";
import styles from "../projects.module.css";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return createPageMetadata(
      "Project not found — HENDRIX",
      "The requested project could not be found on HENDRIX.",
    );
  }

  return createPageMetadata(`${project.title} — HENDRIX`, project.summary);
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((item) => item.slug === slug);
  const project = getProjectBySlug(slug);

  if (!project || projectIndex < 0) {
    notFound();
  }

  const previousProject = projects[(projectIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(projectIndex + 1) % projects.length];

  return (
    <article className={`container ${styles.detailPage}`}>
      <Link className={styles.backLink} href="/projects">
        <span aria-hidden="true">←</span> All projects
      </Link>

      <header className={styles.detailHeader}>
        <p className="eyebrow">{project.category}</p>
        <h1>{project.title}</h1>
        <p className={styles.detailSummary}>{project.summary}</p>
        <p className={styles.detailStatus}>{project.status}</p>
      </header>

      <div className={styles.detailBody}>
        <section className={styles.detailSection} aria-labelledby="overview-title">
          <h2 id="overview-title">Overview</h2>
          <p className={styles.detailText}>{project.overview}</p>
        </section>

        {project.motivation && (
          <section className={styles.detailSection} aria-labelledby="motivation-title">
            <h2 id="motivation-title">Motivation</h2>
            <p className={styles.detailText}>{project.motivation}</p>
          </section>
        )}

        {project.approach && (
          <section className={styles.detailSection} aria-labelledby="approach-title">
            <h2 id="approach-title">Approach</h2>
            <p className={styles.detailText}>{project.approach}</p>
          </section>
        )}

        {project.documentedScope?.length ? (
          <section className={styles.detailSection} aria-labelledby="scope-title">
            <h2 id="scope-title">{project.documentedScopeLabel ?? "Documented scope"}</h2>
            <ul className={styles.scopeList}>
              {project.documentedScope.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        ) : null}

        {project.contribution && (
          <section className={styles.detailSection} aria-labelledby="contribution-title">
            <h2 id="contribution-title">My contribution</h2>
            <p className={styles.detailText}>{project.contribution}</p>
          </section>
        )}

        {project.technologies?.length ? (
          <section className={styles.detailSection} aria-labelledby="technology-title">
            <h2 id="technology-title">Technologies noted</h2>
            <ul className={styles.scopeList}>
              {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
          </section>
        ) : null}

        {project.recognition && (
          <section className={styles.detailSection} aria-labelledby="recognition-title">
            <h2 id="recognition-title">Recognition</h2>
            <p className={styles.detailText}>{project.recognition}</p>
          </section>
        )}

        {project.mediaNote && (
          <section className={styles.detailSection} aria-labelledby="media-title">
            <h2 id="media-title">Project media</h2>
            <p className={styles.detailText}>{project.mediaNote}</p>
          </section>
        )}

        {project.links.length > 0 && (
          <section className={styles.detailSection} aria-labelledby="links-title">
            <h2 id="links-title">Project links</h2>
            <div className={styles.detailLinks}>
              {project.links.map((link) => (
                <a className={styles.textLink} href={link.href} key={link.href} target="_blank" rel="noreferrer">
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </section>
        )}

        {project.detailsToConfirm?.length ? (
          <section className={`${styles.detailSection} ${styles.confirmationSection}`} aria-labelledby="confirmation-title">
            <h2 id="confirmation-title">Details to confirm</h2>
            <ul className={styles.confirmationList}>
              {project.detailsToConfirm.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        ) : null}
      </div>

      <nav className={styles.projectNavigation} aria-label="Browse other projects">
        <Link className={styles.projectNavigationItem} href={`/projects/${previousProject.slug}`}>
          <span>Previous project</span>
          <strong>{previousProject.title}</strong>
        </Link>
        <Link className={styles.projectNavigationItem} href={`/projects/${nextProject.slug}`}>
          <span>Next project</span>
          <strong>{nextProject.title}</strong>
        </Link>
      </nav>
    </article>
  );
}
