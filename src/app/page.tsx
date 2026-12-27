import Link from "next/link";
import Image from "next/image";
import { createPageMetadata } from "@/lib/page-metadata";
import { photographs } from "@/content/photographs";
import styles from "./page.module.css";

export const metadata = createPageMetadata(
  "HENDRIX — Technology, creativity, and everything in between",
  "HENDRIX is the personal digital space of Testimony Moronkola, exploring software engineering, photography, writing, and creative technology.",
);

const projects = [
  {
    number: "01",
    name: "NairaSense",
    category: "Student budgeting",
    description:
      "A student-focused budget tracker for understanding monthly spending and organizing everyday expenses.",
    href: "https://h3ndrix-dev.github.io/Naira-Sense/",
    linkLabel: "Visit the live project",
    status: "Live project",
  },
  {
    number: "02",
    name: "Crowd Campus",
    category: "Project funding",
    description:
      "A Solana-based platform concept where students and developers showcase projects for potential funding, while investors assess and vote or bid on projects.",
    contribution:
      "Frontend development, project management, and quality assurance.",
  },
  {
    number: "03",
    name: "Fusion AI Tutor",
    category: "Education concept",
    description:
      "An education-focused concept for helping FUT Minna students learn through course materials and AI assistance.",
    status: "Concept",
  },
  {
    number: "04",
    name: "Hendrix-F1-Game",
    category: "Browser reflex game",
    description:
      "A JavaScript reaction-time test built around an F1 starting-light sequence.",
    href: "/projects/hendrix-f1-game",
    linkLabel: "View project case study",
    status: "Not currently available to play online",
  },
] as const;

const interests = [
  "Software engineering",
  "Artificial intelligence",
  "Photography",
  "Creative technology",
] as const;

export default function Home() {
  return (
    <div className={styles.homepage}>
      <section className={`container ${styles.hero}`} aria-labelledby="home-title">
        <p className={`eyebrow ${styles.heroEyebrow}`}>
          HENDRIX · A PERSONAL DIGITAL SPACE
        </p>

        <h1 id="home-title">
          A mind exploring <span className={styles.accent}>technology,</span>{" "}
          creativity and everything in between.
        </h1>

        <div className={styles.heroBottom}>
          <p className={styles.heroIntro}>
            I’m Testimony — a Software Engineering student interested in
            building useful digital experiences, exploring ideas, and
            documenting the world through photography.
          </p>

          <nav className={styles.heroLinks} aria-label="Explore HENDRIX">
            <Link className={styles.textLink} href="/#about">
              About <span aria-hidden="true">↓</span>
            </Link>
            <Link className={styles.textLink} href="/#projects">
              Projects <span aria-hidden="true">↓</span>
            </Link>
            <Link className={styles.textLink} href="/photography">
              Photography <span aria-hidden="true">↗</span>
            </Link>
          </nav>
        </div>
      </section>

      <section
        className={styles.section}
        id="about"
        aria-labelledby="about-title"
      >
        <div className={`container ${styles.sectionGrid}`}>
          <div className={styles.sectionHeading}>
            <p className="eyebrow">01 / ABOUT</p>
            <h2 id="about-title">A little about me.</h2>
          </div>

          <div className={styles.sectionBody}>
            <p className={styles.lede}>
              I study Software Engineering at Federal University of Technology
              Minna. I’m interested in building useful digital experiences,
              exploring ideas, and documenting the world through photography.
            </p>

            <Link className={styles.textLink} href="/#projects">
              A few things I’ve worked on{" "}
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section
        className={styles.section}
        id="projects"
        aria-labelledby="projects-title"
      >
        <div className={`container ${styles.projectsSection}`}>
          <div className={styles.projectsHeading}>
            <div>
              <p className="eyebrow">02 / SELECTED WORK</p>
              <h2 id="projects-title">Projects and ideas.</h2>
            </div>

            <p className={styles.sectionSummary}>
              A mix of things I’ve built, contributed to, and am still thinking
              through.
            </p>
          </div>

          <div className={styles.projectList}>
            {projects.map((project) => (
              <article className={styles.project} key={project.name}>
                <p className={styles.projectNumber} aria-hidden="true">
                  {project.number}
                </p>

                <div className={styles.projectMain}>
                  <p className="eyebrow">{project.category}</p>
                  <h3>{project.name}</h3>
                  <p className={styles.projectDescription}>
                    {project.description}
                  </p>

                  {"contribution" in project && (
                    <p className={styles.contribution}>
                      <span>My contribution</span> {project.contribution}
                    </p>
                  )}
                </div>

                <div className={styles.projectAside}>
                  {"status" in project && (
                    <span className={styles.projectStatus}>
                      {project.status}
                    </span>
                  )}

                  {"href" in project &&
                    (project.href.startsWith("/") ? (
                      <Link
                        className={styles.textLink}
                        href={project.href}
                      >
                        {project.linkLabel}{" "}
                        <span aria-hidden="true">↗</span>
                      </Link>
                    ) : (
                      <a
                        className={styles.textLink}
                        href={project.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {project.linkLabel}{" "}
                        <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className={styles.section}
        id="photography"
        aria-labelledby="photography-title"
      >
        <div className={`container ${styles.sectionGrid}`}>
          <div className={styles.sectionHeading}>
            <p className="eyebrow">03 / PHOTOGRAPHY</p>
            <h2 id="photography-title">Hendrix Photos.</h2>

            <p className={styles.smallCopy}>
              Photography is an important creative practice. A collection of
              moments, places, and stories captured through my lens.
            </p>
          </div>

          <div className={styles.photoGrid}>
            {photographs.slice(0, 3).map((photo, index) => (
              <Link
                className={`${styles.photoPlaceholder} ${
                  index === 0 ? styles.photoPlaceholderLarge : ""
                }`}
                href="/photography"
                key={photo.id}
                aria-label={`View ${photo.title} in the photography archive`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  style={{ objectFit: "cover" }}
                />
              </Link>
            ))}
          </div>

          <Link
            className={`${styles.textLink} ${styles.photoArchiveLink}`}
            href="/photography"
          >
            Explore Hendrix Photos <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section
        className={styles.section}
        id="journal"
        aria-labelledby="journal-title"
      >
        <div className={`container ${styles.sectionGrid}`}>
          <div className={styles.sectionHeading}>
            <p className="eyebrow">04 / JOURNAL</p>
            <h2 id="journal-title">Notes for later.</h2>
          </div>

          <div className={styles.emptyState}>
            <p className="eyebrow">NO ENTRIES YET</p>
            <p>
              Observations, learning notes, and creative writing will live here
              when there’s something to share.
            </p>
            <p>
              <Link className={styles.textLink} href="/journal">
                Visit the journal archive{" "}
                <span aria-hidden="true">↗</span>
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="exploring-title">
        <div className={`container ${styles.sectionGrid}`}>
          <div className={styles.sectionHeading}>
            <p className="eyebrow">05 / IN PROGRESS</p>
            <h2 id="exploring-title">Currently exploring.</h2>
          </div>

          <ul className={styles.interestList}>
            {interests.map((interest) => (
              <li key={interest}>{interest}</li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.contactSection}`}
        id="contact"
        aria-labelledby="contact-title"
      >
        <div className={`container ${styles.contactInner}`}>
          <div>
            <p className="eyebrow">06 / CONTACT</p>
            <h2 id="contact-title">Have something in mind?</h2>
            <p className={styles.contactCopy}>
              For project conversations and other enquiries, choose a contact
              method or public profile.
            </p>
          </div>

          <Link className={styles.contactLink} href="/contact">
            Get in touch <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </div>
  );
}